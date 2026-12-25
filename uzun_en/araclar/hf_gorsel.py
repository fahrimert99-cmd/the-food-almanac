#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Hugging Face ZeroGPU ile görsel üretimi: Cloudflare kotası dolunca aynı model (FLUX.2 [klein] 4B), ekran kartında.

Kanal sahibinin hesabındaki özel "almanac-gorsel" sayfası (kodu: uzun_en/hf_sayfa) bir istekte bütün listeyi üretir:
görsel başına ~1,5 sn, 54 görsel ~80 sn. Ücretsiz hesapta günde 5 dakika ekran kartı süresi var (ilk kullanımdan 24 saat
sonra yenilenir); hak bitince istek reddedilir, ücret çıkmaz. Ek paket gerekmez (Gradio'nun düz HTTP arayüzü).
Env: HF_TOKEN (yoksa kaynak atlanır); isteğe bağlı UZUN_HF_SPACE (hesap/sayfa).
"""
import json, os, re, time, urllib.error, urllib.request

SAYFA = "almanac-gorsel"
EN_COK = 110            # saniye: tek istekte ayrılan ekran kartı süresi (sayfanın sınırı 120)
GORSEL_SN, PAY = 1.7, 12     # görsel başına ayrılan süre ve ısınma payı (ölçülen: 1,45 ve ~3 sn)
ACILMA = 600            # saniye: uyuyan sayfanın açılması için en çok bekleme
YANIT = 600             # saniye: bir isteğin (sıra beklemesi dahil) en çok süresi
_durum = {"kapali": "", "sayfa": None}


def _token():
    return re.sub(r"\s", "", os.environ.get("HF_TOKEN") or "")


def var_mi():
    return bool(_token())


def tukendi():
    """Hak bitti ya da sayfa çalışmıyor: bu çalıştırmada bir daha denenmez."""
    return bool(_durum["kapali"])


def _kapat(neden):
    _durum["kapali"] = neden
    print(f"      (Hugging Face bu çalıştırmada kapatıldı: {neden[:300]})")


def _ac(url, veri=None, timeout=60):
    """Anahtar yalnızca Hugging Face adreslerine gider."""
    if not re.match(r"https://(huggingface\.co|[a-z0-9-]+\.hf\.space)/", url + "/"):
        raise RuntimeError(f"beklenmeyen adres: {url[:80]}")
    h = {"Authorization": f"Bearer {_token()}", "x-hf-authorization": f"Bearer {_token()}"}
    if veri is not None:
        veri, h["Content-Type"] = json.dumps(veri).encode(), "application/json"
    return urllib.request.urlopen(urllib.request.Request(url, data=veri, headers=h), timeout=timeout)


def _json(url):
    with _ac(url) as r:
        return json.loads(r.read().decode())


def _sayfa():
    """Sayfanın adresi; uyuyorsa uyandırılır ve açılması beklenir. Açılamazsa RuntimeError."""
    if _durum["sayfa"]:
        return _durum["sayfa"]
    kimlik = os.environ.get("UZUN_HF_SPACE", "").strip() or f"{_json('https://huggingface.co/api/whoami-v2')['name']}/{SAYFA}"
    adres = _json(f"https://huggingface.co/api/spaces/{kimlik}")["host"]
    son = time.time() + ACILMA
    while True:
        asama = _json(f"https://huggingface.co/api/spaces/{kimlik}/runtime").get("stage", "")
        if asama == "RUNNING":
            _durum["sayfa"] = adres
            return adres
        if asama == "PAUSED" or asama.endswith("_ERROR") or time.time() > son:
            raise RuntimeError(f"sayfa çalışmıyor ({asama})")
        try:
            _ac(adres, timeout=30).close()                    # ziyaret, uyuyan sayfayı uyandırır
        except Exception:
            pass
        time.sleep(15)


def _calistir(adres, isler, sure):
    """Tek istek: [(ad, dosya adresi)]. Sayfanın hatası RuntimeError olarak yükselir."""
    govde = json.dumps([{"id": ad, "prompt": pr, "w": w, "h": h, "seed": t} for ad, pr, w, h, t in isler])
    with _ac(f"{adres}/gradio_api/call/render", {"data": [govde, sure]}) as r:
        no = json.loads(r.read().decode())["event_id"]
    olay, son = "", time.time() + YANIT
    with _ac(f"{adres}/gradio_api/call/render/{no}", timeout=120) as r:
        for satir in r:                                       # sayfa beklerken düzenli "heartbeat" gönderir
            if time.time() > son:
                raise RuntimeError(f"{YANIT} saniyede yanıt gelmedi")
            s = satir.decode().rstrip("\n")
            if s.startswith("event:"):
                olay = s[6:].strip()
            elif s.startswith("data:") and olay == "complete":
                return [(os.path.splitext(d["orig_name"])[0], d["url"]) for d in json.loads(s[5:])[0] or []]
            elif s.startswith("data:") and olay == "error":
                raise RuntimeError(s[5:].strip() or "bilinmeyen hata")
    raise RuntimeError("yanıt yarıda kesildi")


def toplu(isler, klasor):
    """isler: [(ad, tarif, w, h, tohum)] -> {ad: dosya yolu}. Hak bitene kadar üretir; hata hattı durdurmaz."""
    alinan, kalan, sinir = {}, [(str(i[0]), *i[1:]) for i in isler], EN_COK
    while kalan and var_mi() and not tukendi():
        parti = kalan[:max(1, int((sinir - PAY) / GORSEL_SN))]
        sure = min(sinir, round(PAY + GORSEL_SN * len(parti)))
        try:
            dosyalar = _calistir(_sayfa(), parti, sure)
            for ad, url in dosyalar:
                yol = os.path.join(klasor, f"{ad}.hf")
                with _ac(url) as r, open(yol, "wb") as f:
                    f.write(r.read())
                alinan[ad] = yol
        except Exception as e:
            govde = e.read().decode(errors="replace")[:300] if isinstance(e, urllib.error.HTTPError) else ""
            hata = f"{type(e).__name__}: {e} {govde}".strip()
            # Hugging Face istenen sürenin 1,5 katını kalan haktan ayırır ve yetmezse nedenini bildirmeden ("null")
            # reddeder: ret ekran kartı süresi harcamaz, bu yüzden kalan hakka sığana kadar daha kısa parça istenir.
            if isinstance(e, RuntimeError) and _durum["sayfa"] and sure * 0.6 >= PAY + GORSEL_SN:
                sinir = int(sure * 0.6)
                continue
            _kapat(hata)
            break
        once = len(kalan)
        kalan = [i for i in kalan if i[0] not in alinan]
        if len(kalan) == once:
            _kapat("sayfa görsel döndürmedi")
    return alinan
