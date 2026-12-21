#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Kapak ya da başlık değişikliğinin etkisini ölçer: bir videonun gösterim ve tıklanma oranını değişiklik gününden
önce ve sonra karşılaştırır (günlük veri: uzun_en/analiz/gunluk_gosterim.json, Kanal Analizi iş akışı doldurur).

  python3 uzun_en/araclar/kapak_etkisi.py --proje garlic-blood-pressure --tarih 2026-11-17
  python3 uzun_en/araclar/kapak_etkisi.py --video 5QYM4NhE2b8 --tarih 2026-11-17 [--gun 14]
  python3 uzun_en/araclar/kapak_etkisi.py --proje dark-chocolate-heart --ilk 7   # yayından sonraki ilk 7 gün (videolar arası kıyas)

--tarih değişikliğin gününden sonraki ilk tam gündür (o günden itibaren "sonra" sayılır). --gun: her iki tarafta en çok
kaç gün bakılacağı (varsayılan 14). Tıklanma oranı gösterim ağırlıklı ortalamadır. YouTube verisi 1–3 gün gecikir.
"""
import argparse, json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak as O  # noqa: E402

DOSYA = os.path.join(O.KOK, "analiz", "gunluk_gosterim.json")


def tara(gunler, tarih, adet):
    """gunler: {"YYYYMMDD": {"g": gösterim, "c": oran}}; tarih "YYYYMMDD". -> (önce, sonra) = (gösterim, oran, gün sayısı)"""
    def topla(anahtarlar):
        g = sum(gunler[k]["g"] for k in anahtarlar)
        t = sum(gunler[k]["g"] * (gunler[k]["c"] or 0) for k in anahtarlar)
        return g, (t / g if g else None), len(anahtarlar)
    on = sorted(k for k in gunler if k < tarih)[-adet:]
    son = sorted(k for k in gunler if k >= tarih)[:adet]
    return topla(on), topla(son)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--proje")
    ap.add_argument("--video")
    ap.add_argument("--tarih", help="YYYY-AA-GG (değişiklik günü; --ilk ile kullanılmaz)")
    ap.add_argument("--ilk", type=int, help="verinin ilk N gününün gösterim ve tıklanma oranı (yeni yayınlanan videoları kıyaslamak için)")
    ap.add_argument("--gun", type=int, default=14)
    a = ap.parse_args()
    vid = a.video
    if a.proje:
        vid = (O.json_oku(os.path.join(O.proje_dir(a.proje), "yayin.json"), {}) or {}).get("video_id")
    if not vid:
        sys.exit("--proje (yayınlanmış) ya da --video gerekli")
    veri = (O.json_oku(DOSYA, {}) or {}).get("video", {})
    if vid not in veri:
        sys.exit(f"{vid} için günlük veri yok (dosya: {os.path.relpath(DOSYA, O.REPO)}); analiz bir kez çalışmalı")
    if a.ilk:
        gunler = veri[vid]
        ilk = sorted(gunler)[:a.ilk]
        g = sum(gunler[k]["g"] for k in ilk)
        c = sum(gunler[k]["g"] * (gunler[k]["c"] or 0) for k in ilk) / g if g else None
        print(f"{vid} | ilk {len(ilk)} gün ({ilk[0] if ilk else '-'}..{ilk[-1] if ilk else '-'}): {g} gösterim, tıklanma "
              f"{'-' if c is None else '%' + format(c * 100, '.1f')}")
        return
    if not a.tarih:
        sys.exit("--tarih ya da --ilk gerekli")
    (g0, c0, n0), (g1, c1, n1) = tara(veri[vid], a.tarih.replace("-", ""), a.gun)
    f = lambda c: "-" if c is None else f"%{c * 100:.1f}"                              # noqa: E731
    print(f"{vid} | değişiklik {a.tarih}")
    print(f"  önce : {n0:2d} gün, {g0:6d} gösterim, tıklanma {f(c0)}")
    print(f"  sonra: {n1:2d} gün, {g1:6d} gösterim, tıklanma {f(c1)}")
    if min(g0, g1) < 300:
        print("  UYARI: bir tarafta 300'den az gösterim var; fark rastlantı olabilir, daha çok veri bekleyin")
    elif c0 and c1:
        print(f"  fark : {(c1 - c0) * 100:+.1f} puan")


if __name__ == "__main__":
    main()
