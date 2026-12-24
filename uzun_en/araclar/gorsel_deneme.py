#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""NVIDIA görsel modeli denemesi (üretim hattına dokunmaz): uzun_en/gorsel_deneme.json'daki model, bir projenin
sahne tarifleriyle denenir; sürümdeki mevcut (Cloudflare) görsellerle yan yana levha yapılır.

Önce modelin kabul ettiği boyut ve adım sayısı bulunur (hata gövdesi yazdırılır), sonra görseller hattaki gibi iki
iş parçacığıyla üretilir. JSON'da "istekler": [[ad, model, istek gövdesi], ...] varsa yalnızca onlar gönderilir (başka
model ya da ayar karşılaştırması). Model her tarifi filtreliyorsa görseller siyahtır ("boş True"). Kullanım: gorsel_deneme.py CIKTI_KLASORU [MEVCUT_GORSELLER_KLASORU]
"""
import concurrent.futures as cf, hashlib, json, os, sys, time, urllib.error, urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gorsel as G  # noqa: E402
import nvidia_gorsel as NA  # noqa: E402
import ortak as O  # noqa: E402
from PIL import Image, ImageStat  # noqa: E402


YASAK_ALAN = set()      # modelin "Extra inputs are not permitted" dediği alanlar: sonraki isteklerde gönderilmez


def iste(model, govde, timeout=180):
    """(durum, görsel baytları | None, açıklama, saniye). Modelin reddettiği alanlar çıkarılıp yeniden denenir."""
    while True:
        r = _iste({k: v for k, v in govde.items() if k not in YASAK_ALAN}, model, timeout)
        try:
            yeni = {d["loc"][-1] for d in json.loads(r[2])["detail"] if d["type"] == "extra_forbidden"} if r[0] == 422 else set()
        except Exception:
            yeni = set()
        if not yeni - YASAK_ALAN:
            return r
        YASAK_ALAN.update(yeni)
        print(f"model bu alanları kabul etmiyor: {sorted(yeni)}")


def _iste(govde, model, timeout):
    hdr = {"Content-Type": "application/json", "Accept": "application/json", "Authorization": f"Bearer {NA._anahtar()}"}
    t = time.time()
    try:
        d = NA._nvcf_iste(f"https://ai.api.nvidia.com/v1/genai/{model}", json.dumps(govde).encode(), hdr, timeout)
    except urllib.error.HTTPError as he:
        sinir = {k: v for k, v in he.headers.items() if "limit" in k.lower() or "retry" in k.lower()}
        return he.code, None, he.read().decode(errors="replace")[:700] + (f" {sinir}" if sinir else ""), time.time() - t
    except Exception as e:
        return 0, None, str(e)[:200], time.time() - t
    ham = NA._base64_cikar(d)
    ozet = json.dumps(d, default=str)
    sebep = [a.get("finishReason") or a.get("finish_reason") for a in d.get("artifacts", []) if isinstance(a, dict)]
    return 200, ham, f"bitiş {sebep}" if ham else ozet[:300], time.time() - t


def istekler(ayar, cikti):
    """[ad, model, istek gövdesi] listesi: ayar ve model karşılaştırması. Filtre sonucu ve parlaklık yazdırılır."""
    def dene(x):
        ad, model, govde = x
        kod, ham, not_, sn = _iste(govde, model, 60)
        im = ""
        if ham:
            yol = os.path.join(cikti, f"istek_{ad}.jpg")
            with open(yol, "wb") as f:
                f.write(ham)
            g = Image.open(yol)
            im = f"boyut {g.size}, ortalama parlaklık {ImageStat.Stat(g.convert('L')).mean[0]:.0f}, "
        print(f"{ad} [{model}]: HTTP {kod}, {sn:.1f} sn, {im}{not_[:330]}")

    with cf.ThreadPoolExecutor(max_workers=3) as ex:
        list(ex.map(dene, ayar["istekler"]))


def main():
    ayar = O.json_oku(os.path.join(O.KOK, "gorsel_deneme.json"), {})
    cikti = sys.argv[1]
    mevcut = sys.argv[2] if len(sys.argv) > 2 else ""
    os.makedirs(cikti, exist_ok=True)
    model = ayar["model"]
    proje = O.json_oku(os.path.join(O.proje_dir(ayar["proje"]), "proje.json"))
    hedefler = {str(k): pr for k, pr, _ in G._hedefler(proje, cikti)}
    sahneler = [str(x) for x in ayar["gorseller"]]
    if ayar.get("istekler"):                                  # yalnızca bu istekler denenir
        return istekler(ayar, cikti)
    rapor = {"model": model, "yoklama": [], "gorseller": []}

    # 1) Kabul edilen boyut ve adım
    secim, ilk = None, None
    for w, h in ayar["boyutlar"]:
        for adim in ayar["adimlar"]:
            govde = {"prompt": hedefler[sahneler[0]], "width": w, "height": h, "seed": 0}
            if adim:
                govde["steps"] = adim
            kod, ham, not_, sn = iste(model, govde)
            print(f"yoklama {w}x{h} adım {adim}: HTTP {kod}, {sn:.1f} sn, {not_}")
            rapor["yoklama"].append({"boyut": [w, h], "adim": adim, "kod": kod, "sn": round(sn, 1), "not": not_})
            if ham:
                ilk = hashlib.sha1(ham).hexdigest()
                secim = (w, h, adim)
                break
            if kod in (401, 402, 403, 404, 410):
                break
        if secim or kod in (401, 402, 403, 404, 410):
            break
    if not secim:
        print(f"SONUÇ: {model} kullanılamıyor")
        O.json_yaz(os.path.join(cikti, "rapor.json"), rapor)
        return

    # 2) Hattaki gibi iki iş parçacığıyla üretim
    w, h, adim = secim

    def uret(is_):
        ad, pr, bw, bh = is_
        govde = {"prompt": pr, "width": bw, "height": bh, "seed": 0}
        if adim:
            govde["steps"] = adim
        kod, ham, not_, sn = iste(model, govde)
        yol, boyut, bos = os.path.join(cikti, f"yeni_{ad}.jpg"), None, None
        if ham:
            if ad == sahneler[0]:
                print(f"aynı tarif ikinci kez: {'AYNI görsel' if hashlib.sha1(ham).hexdigest() == ilk else 'farklı görsel'}")
            with open(yol + ".ham", "wb") as f:
                f.write(ham)
            boyut, bos = Image.open(yol + ".ham").size, G._bos_mu(yol + ".ham")
            Image.open(yol + ".ham").convert("RGB").save(yol, "JPEG", quality=92)
            os.remove(yol + ".ham")
        print(f"{ad}: HTTP {kod}, {sn:.1f} sn, boyut {boyut}, boş {bos}, {not_}")
        return {"ad": ad, "kod": kod, "sn": round(sn, 1), "boyut": boyut, "bos": bos, "not": not_}

    isler = [(k, hedefler[k], w, h) for k in sahneler]
    dikey = next((s for s in proje["sahneler"] if str(s["id"]) == sahneler[0]), None)
    if dikey:
        isler.append((f"dikey_{sahneler[0]}", G.dikey_prompt(dikey), h, w))
    t = time.time()
    with cf.ThreadPoolExecutor(max_workers=2) as ex:
        rapor["gorseller"] = list(ex.map(uret, isler))
    iyi = [r for r in rapor["gorseller"] if r["boyut"] and not r["bos"]]
    rapor["secim"], rapor["toplam_sn"] = secim, round(time.time() - t, 1)
    print(f"SONUÇ: {model} {w}x{h} adım {adim}: {len(iyi)}/{len(isler)} görsel, {rapor['toplam_sn']} sn")
    O.json_yaz(os.path.join(cikti, "rapor.json"), rapor)

    # 3) Yan yana levha: solda mevcut (Cloudflare), sağda yeni model
    satir = []
    for k in sahneler:
        ad = "kapak" if k == "kapak" else f"{int(k):02d}"
        ciftler = [os.path.join(mevcut, f"{ad}.jpg"), os.path.join(cikti, f"yeni_{k}.jpg")]
        kare = Image.new("RGB", (1300, 366), "white")
        for i, y in enumerate(ciftler):
            if os.path.exists(y):
                im = Image.open(y).convert("RGB")
                im.thumbnail((640, 366))
                kare.paste(im, (i * 660, 0))
        satir.append(kare)
    levha = Image.new("RGB", (1300, 376 * len(satir)), "black")
    for i, s in enumerate(satir):
        levha.paste(s, (0, 376 * i))
    levha.save(os.path.join(cikti, "levha.jpg"), "JPEG", quality=88)


if __name__ == "__main__":
    main()
