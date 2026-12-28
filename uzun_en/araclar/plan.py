#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Takvim ve durum: hangi video, hangi aşamada, hangi yayın slotuna? (GitHub Actions'ın ilk işi)

  python3 uzun_en/araclar/plan.py              # karar ver, GITHUB_OUTPUT'a yaz, gerekiyorsa yeni projeyi başlat
  python3 uzun_en/araclar/plan.py --goster     # yalnızca durumu yazdır

Yayın: marka.json -> yayin.gunler / yayin.saat_utc (varsayılan Salı ve Cuma 14:00 UTC).
Üretim, slottan en çok URETIM_ONCE saat önce başlar (tek seferlik erken başlatma: calistir.json -> "uretim_once_saat"). Aşamalar: senaryo -> varlik -> sahne -> render -> yuklendi
(YouTube kotası doluysa render sonrası yukleme_bekliyor: video GitHub sürümünde bekler, kota açılınca yüklenir).
Önde üretim: yayınlanmayı bekleyen (slotu gelecekte) video sayısı marka.json "onde_uretim_azami"dan
(varsayılan 4; 0 = önde üretim kapalı) azsa, sıradaki boş slotun videosu erkenden üretilip zamanlanmış yüklenir. Slota ACIL saatten fazla
varken ("onde" çıktısı) iş yalnızca Claude kotasıyla yürür: kota bitince yedek modele geçilmez, sonraki çalıştırma bekler.
Sınıra ulaşıldıysa yarıda kalmış aktif proje de bekletilir; slota URETIM_ONCE saat kala kaldığı aşamadan devam eder.
Slota az kaldıysa (SABLON_ESIK) ya da sahne tasarımı defalarca kesildiyse kalan sahneler otomatik şablonla çizilir;
video yine zamanında yayınlanır.
"""
import argparse, datetime as dt, json, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak as O  # noqa: E402

URETIM_ONCE = 72          # saat: slottan en çok bu kadar önce üretime başla
ACIL = 72                 # saat: slota bundan az kaldıysa yedek model (Gemini) ve şablon devreye girebilir
ONDE_AZAMI = 4            # yayınlanmayı bekleyen en çok video (marka.json "onde_uretim_azami" ile değişir)
EN_AZ_ONCE = 5            # saat: bundan yakın slota yeni video yetiştirilmez
SABLON_ESIK = 14          # saat: slota bundan az kaldıysa sahne tasarımı atlanır (şablon)
SAHNE_DENEME = 3          # sahne aşaması en çok bu kadar çalıştırma alır
GORSEL_BEKLE = 30         # saat: görseller çoğunlukla yedek kaynaktan geldiyse slota bundan fazla varken beklenir
KOTA_YOKLA = 3            # saat: kaliteli görsel kaynakları tükendiyse bu kadar sonra yeniden yoklanır (Cloudflare kotası 00:00
                          # UTC'de değil, kullanımdan yaklaşık 24 saat sonra açılıyor: 9 ve 23 Kasım, 25 Aralık 2026'da ölçüldü)
YEDEK_SONRA = 26          # saat: kota her gün yenilenir; bu kadar süredir kaliteli görsel gelmiyorsa Cloudflare durmuş demektir
YEDEK_SURE = 8            # saat: acil yedek (uzun_en_gorsel_yedek.yml) görselleri üretirken hat en çok bu kadar bekler
ASAMALAR = ["senaryo", "varlik", "sahne", "render", "yuklendi"]
# YouTube kotası doluyken render edilen video: GitHub sürümünde arşivli, kota açılınca yukle.py --tamamla yükler.
# Üretim açısından bitmiş sayılır (hat sıradaki videoya geçer).
BEKLIYOR = "yukleme_bekliyor"
BITTI = ("yuklendi", BEKLIYOR)
GRUP_SAYISI = int(os.environ.get("UZUN_SAHNE_GRUP", "8") or 8)
SLUG_DESEN = re.compile(r"[a-z0-9][a-z0-9-]{1,79}")   # slug'ı yapay zekâ üretir; kabuk/yol/kod enjeksiyonuna karşı


def slug_gecerli(slug):
    return isinstance(slug, str) and bool(SLUG_DESEN.fullmatch(slug))


def simdi():
    z = os.environ.get("UZUN_SIMDI")                     # test için
    return dt.datetime.fromisoformat(z.replace("Z", "+00:00")) if z else dt.datetime.now(dt.timezone.utc)


def iso(t):
    return t.astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def tarih(s):
    return dt.datetime.fromisoformat(s.replace("Z", "+00:00"))


def slotlar(bas, gun=None):
    """Yayın günlerindeki slotlar; varsayılan ufuk 6 hafta, önde üretim sınırı büyükse ona yetecek kadar uzar
    (haftada 2 slot: sınır 13 iken 6 hafta yetmiyor, "boş slot yok" deyip üretimi durduruyordu — 30 Ekim)."""
    if gun is None:
        gun = max(42, onde_azami() * 4)
    y = O.marka().get("yayin", {})
    gunler = y.get("gunler", [1, 4])
    sa, dk = (int(x) for x in y.get("saat_utc", "14:00").split(":"))
    g0 = bas.replace(hour=0, minute=0, second=0, microsecond=0)
    out = []
    for i in range(gun):
        g = g0 + dt.timedelta(days=i)
        if g.weekday() in gunler:
            t = g.replace(hour=sa, minute=dk)
            if t > bas:
                out.append(t)
    return out


def ileride(d, t):
    """Slotu gelecekte olan (üretimde ya da yüklenip yayın bekleyen) video sayısı."""
    return sum(1 for v in d["videolar"].values()
               if v.get("slot") and v.get("asama") != "iptal" and tarih(v["slot"]) > t)


def onde_azami():
    return int(O.marka().get("onde_uretim_azami", ONDE_AZAMI))


def dolu_slotlar(d):
    return {v.get("slot") for v in d["videolar"].values() if v.get("slot")}


def konu_sec():
    k = O.json_oku(os.path.join(O.KOK, "konular.json"), {"konular": []})
    for x in k["konular"]:
        if x.get("durum", "bekliyor") == "bekliyor":
            if not slug_gecerli(x.get("slug")):
                O.log(f"geçersiz slug atlandı: {x.get('slug')!r} (yalnızca a-z, 0-9 ve '-')")
                continue
            return x
    return None


def konu_isaretle(slug, durum):
    yol = os.path.join(O.KOK, "konular.json")
    k = O.json_oku(yol, {"konular": []})
    for x in k["konular"]:
        if x["slug"] == slug:
            x["durum"] = durum
    O.json_yaz(yol, k)


def sahne_gruplari(slug, n=GRUP_SAYISI):
    """Tasarlanmamış (taslak) sahneleri n dengeli gruba böler; kart sahneleri ucuz olduğundan yarım sayılır."""
    from ortak import taslak_mi
    p = O.proje(slug)
    if not p:
        return []
    kaynak = os.path.join(O.proje_dir(slug), "sahneler")
    eksik = [s for s in p["sahneler"] if taslak_mi(os.path.join(kaynak, f"S{s['id']:02d}.tsx"))]
    if not eksik:
        return []
    n = max(1, min(n, len(eksik) // 4 or 1))
    agirlik = [0.5 if s.get("tip") == "kart" else 1.0 for s in eksik]
    hedef = sum(agirlik) / n
    gruplar, cur, w = [], [], 0.0
    for s, a in zip(eksik, agirlik):                      # ardışık sahneler aynı ajanda kalsın (süreklilik)
        cur.append(s["id"])
        w += a
        if w >= hedef - 1e-9 and len(gruplar) < n - 1:
            gruplar.append(cur)
            cur, w = [], 0.0
    if cur:
        gruplar.append(cur)
    return [{"no": i + 1, "sahneler": ",".join(map(str, g))} for i, g in enumerate(gruplar)]


def karar(d, t):
    """(slug, asama, slot, sablon, neden) — yapılacak iş yoksa slug None."""
    aktif = d.get("aktif")
    m = O.marka()
    yeni_tek = False
    if not m.get("uretim_durdur") or m.get("uretim_tek") != "yeni":
        if d.pop("tek_yeni", None):                  # "yeni" bir sonraki kullanımda yeniden tek video başlatabilsin
            O.durum_yaz(d)
    if m.get("uretim_durdur"):                       # kanal sahibinin isteğiyle; yüklenmiş videoların yayını sürer
        tek = m.get("uretim_tek")                    # durdurulmuşken yalnızca bu aktif proje bitirilir (tek video)
        if tek == "yeni":                            # durdurulmuşken tek bir YENİ video: başlayan proje kaydedilir
            tek = d.get("tek_yeni")
            yeni_tek = not tek and not (aktif and d["videolar"].get(aktif, {}).get("asama") not in BITTI)
        if yeni_tek:
            O.log("üretim durdurulmuş; tek yeni video başlatılıyor (marka.json uretim_tek: yeni)")
        elif not (tek and aktif == tek and d["videolar"].get(tek, {}).get("asama") not in BITTI):
            return None, None, None, False, "üretim durduruldu (marka.json uretim_durdur: true)"
        else:
            O.log(f"üretim durdurulmuş; yalnızca {tek} bitiriliyor (marka.json uretim_tek)")
    if aktif and d["videolar"].get(aktif, {}).get("asama") not in BITTI:
        v = d["videolar"][aktif]
        slot = tarih(v["slot"]) if v.get("slot") else t
        if slot - t < dt.timedelta(hours=1):              # slot yok ya da kaçtı: bir sonraki boş slota kaydır
            bos = [s for s in slotlar(t) if iso(s) not in dolu_slotlar(d) and s - t >= dt.timedelta(hours=EN_AZ_ONCE)]
            if bos:
                v["slot"] = iso(bos[0])
                slot = bos[0]
                O.log(f"slot kaçtı -> {v['slot']}")
        asama = v.get("asama", "senaryo")
        kalan = (slot - t).total_seconds() / 3600
        # Görsel kotası bittiyse (NVIDIA hata veriyor ve Cloudflare günlük kotası doldu) her saat boşuna denemek yerine
        # kota yenilenene kadar beklenir; sonra varlik aşaması hazır görsel ve sesle kaldığı yerden devam eder.
        if (asama == "varlik" and v.get("gorsel_bekle") and tarih(v["gorsel_bekle"]) > t and kalan > GORSEL_BEKLE
                and (os.environ.get("UZUN_ZORLA") or "").strip() not in ASAMALAR):
            return None, None, v["slot"], False, (f"aktif proje {aktif}: görsel kotası bitti, "
                                                  f"{v['gorsel_bekle']} sonrası kaldığı yerden devam eder")
        diger = ileride(d, t) - 1                         # bu projenin dışında yayın bekleyenler
        if (kalan > URETIM_ONCE and diger >= onde_azami()
                and (os.environ.get("UZUN_ZORLA") or "").strip() not in ASAMALAR):
            return None, None, v["slot"], False, (f"aktif proje {aktif} ({asama}) bekletiliyor: slota {kalan:.0f} saat, "
                                                  f"önde {diger} video hazır (en çok {onde_azami()}); "
                                                  f"slota {URETIM_ONCE} saat kala kaldığı yerden devam eder")
        sablon = asama == "sahne" and (kalan < SABLON_ESIK or v.get("sahne_deneme", 0) >= SAHNE_DENEME)
        if sablon:
            asama = "render"
        return aktif, asama, v["slot"], sablon, f"aktif proje, slota {kalan:.0f} saat"
    bos = [s for s in slotlar(t) if iso(s) not in dolu_slotlar(d) and s - t >= dt.timedelta(hours=EN_AZ_ONCE)]
    if not bos:
        return None, None, None, False, "boş slot yok"
    kalan = (bos[0] - t).total_seconds() / 3600
    if kalan > URETIM_ONCE:
        n = ileride(d, t)
        if n >= onde_azami():
            return None, None, iso(bos[0]), False, (f"sıradaki slot {iso(bos[0])} ({kalan:.0f} saat sonra) — "
                                                    f"önde {n} video hazır, yeterli")
        O.log(f"önde üretim: yayın bekleyen {n} video (en çok {onde_azami()}), sıradaki slot {iso(bos[0])}")
    # kuyrukta senaryosu hazır (ör. elle eklenmiş) bir proje var mı?
    for slug, v in d["videolar"].items():
        if v.get("asama") not in BITTI and not v.get("slot") and slug_gecerli(slug):
            v["slot"] = iso(bos[0])
            d["aktif"] = slug
            if yeni_tek:
                d["tek_yeni"] = slug
            return slug, v.get("asama", "senaryo"), v["slot"], False, "kuyruktaki proje başlatıldı"
    k = konu_sec()
    if not k:
        return "__konu__", "konu", iso(bos[0]), False, "konu havuzu boş: ajan önce yeni konular önerecek"
    slug = k["slug"]
    d["videolar"][slug] = {"slot": iso(bos[0]), "asama": "senaryo", "baslangic": iso(t), "sahne_deneme": 0}
    d["aktif"] = slug
    if yeni_tek:
        d["tek_yeni"] = slug
    konu_isaretle(slug, "uretimde")
    return slug, "senaryo", iso(bos[0]), False, f"yeni proje: {slug}"


def gorsel_yedek(v, t):
    """Görsel aşaması yine kaliteli görselsiz bitti: acil yedek (GitHub makinesinde yerel FLUX) başlasın mı?

    İlk arızanın zamanı "gorsel_ilk"te durur. Cloudflare kotası her gün yenilendiği için olağan kota beklemesi
    YEDEK_SONRA saati geçmez; geçtiyse kaynak durmuştur. Başlarsa hat YEDEK_SURE saat bekletilir (yedek bitince kendisi açar);
    yedek de başarısız olursa aynı süre dolmadan yeniden başlatılmaz (art arda başlatma döngüsü olmasın)."""
    ilk = v.setdefault("gorsel_ilk", iso(t))
    son = v.get("gorsel_yedek")
    if t - tarih(ilk) < dt.timedelta(hours=YEDEK_SONRA) or (son and t - tarih(son) < dt.timedelta(hours=YEDEK_SURE)):
        return False
    v["gorsel_yedek"] = iso(t)
    v["gorsel_bekle"] = iso(t + dt.timedelta(hours=YEDEK_SURE))
    return True


def gorsel_ertele(v, t):
    """Görsel kotası bitti: proje KOTA_YOKLA saat bekletilir, sonra hat kaldığı yerden yeniden dener."""
    v["gorsel_bekle"] = iso(t + dt.timedelta(hours=KOTA_YOKLA))
    return v["gorsel_bekle"]


def uyandirma(d, t):
    """Aktif proje görsel kotası için bekliyorsa bekleme zamanı (uzun_en_uyandir.yml hattı o an başlatır); yoksa ""."""
    v = d["videolar"].get(d.get("aktif") or "", {})
    b = v.get("gorsel_bekle")
    return b if v.get("asama") == "varlik" and b and tarih(b) > t else ""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--goster", action="store_true")
    ap.add_argument("--asama-yaz", nargs=2, metavar=("SLUG", "ASAMA"), help="aşamayı güncelle (iş akışı kullanır)")
    ap.add_argument("--sahne-deneme", metavar="SLUG", help="sahne aşaması deneme sayacını artır")
    ap.add_argument("--gorsel-bekle", metavar="SLUG",
                    help="görseller zayıfken beklenmeli mi? (çıkış 0: evet, slota GORSEL_BEKLE saatten fazla var)")
    ap.add_argument("--gorsel-ertele", metavar="SLUG",
                    help="görsel kotası bitti: proje KOTA_YOKLA saat bekletilir, sonra yeniden denenir")
    ap.add_argument("--gorsel-yedek", metavar="SLUG",
                    help="kaliteli görsel gelmedi: acil yedek başlasın mı? (çıkış 0: evet, YEDEK_SONRA saattir gelmiyor)")
    ap.add_argument("--gorsel-devam", metavar="SLUG", help="acil yedek bitti: görsel beklemesini kaldır")
    a = ap.parse_args()
    d = O.durum()
    if a.gorsel_yedek:
        v = d["videolar"].setdefault(a.gorsel_yedek, {})
        basla = gorsel_yedek(v, simdi())
        O.durum_yaz(d)
        O.log(f"{a.gorsel_yedek}: kaliteli görsel {v['gorsel_ilk']} tarihinden beri gelmiyor -> "
              + ("acil yedek başlıyor" if basla else f"beklenir (acil yedek ilk arızadan {YEDEK_SONRA} saat sonra)"))
        sys.exit(0 if basla else 1)
    if a.gorsel_devam:
        d["videolar"].get(a.gorsel_devam, {}).pop("gorsel_bekle", None)
        return O.durum_yaz(d)
    if a.gorsel_bekle:
        v = d["videolar"].get(a.gorsel_bekle, {})
        kalan = (tarih(v["slot"]) - simdi()).total_seconds() / 3600 if v.get("slot") else 0
        bekle = kalan > GORSEL_BEKLE
        O.log(f"slota {kalan:.0f} saat; görsel yeniden denemesi için " + ("beklenir" if bekle else "zaman yok, devam"))
        sys.exit(0 if bekle else 1)
    if a.gorsel_ertele:
        v = d["videolar"].setdefault(a.gorsel_ertele, {})
        zaman = gorsel_ertele(v, simdi())
        O.durum_yaz(d)
        return O.log(f"{a.gorsel_ertele}: görsel kotası bitti, {zaman} sonrası kaldığı yerden devam")
    if a.asama_yaz:
        slug, asama = a.asama_yaz
        v = d["videolar"].setdefault(slug, {})
        v["asama"] = asama
        v.pop("gorsel_bekle", None)
        v.pop("gorsel_ilk", None)
        v.pop("gorsel_yedek", None)
        if asama in BITTI and d.get("aktif") == slug:
            d["aktif"] = d.pop("sonraki", None)      # araya giren video bitti: yarım kalan proje sürer (yukle.degistir_istegi)
        if asama == "iptal":
            d["aktif"] = None
        O.durum_yaz(d)
        return O.log(f"{slug}: {asama}")
    if a.sahne_deneme:
        v = d["videolar"].setdefault(a.sahne_deneme, {})
        v["sahne_deneme"] = v.get("sahne_deneme", 0) + 1
        O.durum_yaz(d)
        return
    t = simdi()
    if a.goster:
        print(json.dumps(d, ensure_ascii=False, indent=2))
        print("sıradaki slotlar:", [iso(s) for s in slotlar(t)[:6]])
        return
    zorla = (os.environ.get("UZUN_ZORLA") or "").strip()
    global URETIM_ONCE
    cyol = os.path.join(O.KOK, "calistir.json")
    calistir = O.json_oku(cyol, {}) or {}
    if calistir.get("uretim_once_saat"):                 # tek seferlik: sıradaki videoyu erken başlat
        URETIM_ONCE = int(calistir["uretim_once_saat"])
    slug, asama, slot, sablon, neden = karar(d, t)
    if calistir.get("uretim_once_saat") and neden.startswith("yeni proje"):
        calistir.pop("uretim_once_saat")
        O.json_yaz(cyol, calistir)
        O.log("erken başlatma kullanıldı; calistir.json'dan kaldırıldı")
    if zorla in ASAMALAR and slug and slug != "__konu__":
        asama = zorla
        sablon = sablon or zorla == "render"           # elle "render": kalan sahneler şablonla çizilir
    O.log(f"karar: {neden} -> {slug or '-'} / {asama or '-'} (slot {slot or '-'}){' [şablon]' if sablon else ''}")
    if slug and slug != "__konu__":
        O.durum_yaz(d)
    is_var = bool(slug) and asama not in (None, *BITTI)
    no = ASAMALAR.index(asama) if asama in ASAMALAR else 9
    onde = bool(slot) and tarih(slot) - t > dt.timedelta(hours=ACIL)
    cikti = {"is": str(is_var).lower(), "slug": slug or "", "asama": asama or "", "asama_no": str(no), "slot": slot or "",
             "sablon": str(sablon).lower(), "onde": str(onde).lower(), "uyandir": "" if slug else uyandirma(d, t)}
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a") as f:
            for k, v in cikti.items():
                f.write(f"{k}={v}\n")
    print(json.dumps(cikti, ensure_ascii=False))


if __name__ == "__main__":
    main()
