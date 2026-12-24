#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Aday konuları YouTube'daki gerçek talebe göre puanlar (resmî Data API; arama başına 100 kota birimi).

Girdi : uzun_en/konu_aday.json  {"adaylar": [{"slug", "arama"}]}
Çıktı : uzun_en/analiz/konu_puan.json  (puana göre sıralı)

Her arama için son 18 ayda yayınlanmış, 4–20 dakikalık İngilizce videolara bakılır:
  talep  : ilk sonuçların ortanca izlenmesi
  firsat : 50 binden az aboneli kanalların 10 bin ve üzeri izlenen videolarının sayısı (bizim gibi küçük kanal tutabiliyor mu)
  puan   : log10(talep) + 0,35 × min(firsat, 6)
Başlıklar veridir; yalnızca fikir için saklanır, kopyalanmaz.
"""
import datetime as dt, math, os, statistics, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak as O  # noqa: E402

ADAY = os.path.join(O.KOK, "konu_aday.json")
CIKTI = os.path.join(O.KOK, "analiz", "konu_puan.json")
KUCUK, TUTAN = 50_000, 10_000


def puanla(videolar):
    """videolar: [{"izlenme", "abone", "baslik"}] (arama sırasıyla) -> özet sözlük."""
    if not videolar:
        return {"puan": 0.0, "talep": 0, "firsat": 0, "ornek": []}
    talep = int(statistics.median(v["izlenme"] for v in videolar))
    tutan = [v for v in videolar if v["abone"] is not None and v["abone"] < KUCUK and v["izlenme"] >= TUTAN]
    return {"puan": round(math.log10(max(talep, 1)) + 0.35 * min(len(tutan), 6), 2), "talep": talep, "firsat": len(tutan),
            "ornek": [f"{v['izlenme']} izlenme / {v['abone']} abone: {v['baslik'][:90]}"
                      for v in sorted(tutan or videolar, key=lambda v: -v["izlenme"])[:3]]}


def ara(yt, arama, sonra):
    r = yt.search().list(part="id", q=arama, type="video", videoDuration="medium", order="relevance", publishedAfter=sonra,
                         relevanceLanguage="en", regionCode="US", maxResults=25).execute(num_retries=3)
    ids = [x["id"]["videoId"] for x in r.get("items", []) if x.get("id", {}).get("videoId")]
    if not ids:
        return []
    vs = {x["id"]: x for x in yt.videos().list(part="snippet,statistics", id=",".join(ids)).execute(num_retries=3)["items"]}
    kan = sorted({x["snippet"]["channelId"] for x in vs.values()})
    ab = {}
    for c in yt.channels().list(part="statistics", id=",".join(kan), maxResults=50).execute(num_retries=3).get("items", []):
        s = c["statistics"]
        ab[c["id"]] = None if s.get("hiddenSubscriberCount") else int(s.get("subscriberCount", 0))
    return [{"izlenme": int(vs[i]["statistics"].get("viewCount", 0)), "abone": ab.get(vs[i]["snippet"]["channelId"]),
             "baslik": vs[i]["snippet"]["title"]} for i in ids if i in vs]


def main():
    from googleapiclient.discovery import build
    import youtube_api as YY
    adaylar = (O.json_oku(ADAY, {}) or {}).get("adaylar", [])
    if not adaylar:
        return O.log("konu_aday.json boş")
    yt = build("youtube", "v3", credentials=YY._kimlik(), cache_discovery=False)
    sonra = (dt.datetime.now(dt.timezone.utc) - dt.timedelta(days=548)).strftime("%Y-%m-%dT00:00:00Z")
    out, hata = [], None
    for a in adaylar:
        try:
            out.append({"slug": a["slug"], "arama": a["arama"], **puanla(ara(yt, a["arama"], sonra))})
        except Exception as e:  # noqa: BLE001
            hata = f"{a['slug']}: {str(e)[:200]}"
            O.log(f"durdu — {hata}")
            break
    out.sort(key=lambda x: -x["puan"])
    O.json_yaz(CIKTI, {"tarih": dt.date.today().isoformat(), "hata": hata, "konular": out})
    for x in out:
        print(f"{x['puan']:5.2f}  talep {x['talep']:>8}  küçük kanal {x['firsat']:>2}  {x['slug']}")


if __name__ == "__main__":
    main()
