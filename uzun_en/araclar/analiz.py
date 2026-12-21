#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Kanal analizi: The Food Almanac videolarının YouTube verilerini toplar (yalnızca okur).

  python3 uzun_en/araclar/analiz.py      # uzun_en/analiz/<tarih>.json yazar

Toplananlar:
- Data API: anlık abone, izlenme ve video sayıları.
- Analytics API (yalnızca yayin.json'daki videolar; eski kanalın verisi karışmaz):
  - video başına izlenme, izlenme süresi, ortalama izleme, abone kazanımı;
  - ülke, trafik kaynağı, abone/abone olmayan, cihaz, yaş ve cinsiyet kırılımları;
  - günlük seyir ve izleyici tutma eğrisi.
- Reporting API: gösterim ve tıklama oranı (video ve ülke bazında). İlk çalıştırmada rapor işi açılır.
- Shorts (kisa_yayin.json, kisa_2_yayin.json) ayrı bölümlerde (kisa_*): izlenme, kaydırmadan izlenen (engagedViews),
  trafik kaynağı, abone durumu, ülke, günlük seyir ve izleyici tutma. Uzun video bölümleri değişmez.
- analiz/rakipler.json'daki örnek kanalların herkese açık verisi: abone, son videolar, başlık, süre, izlenme.
Gelir verisi bilerek alınmaz, çünkü repo herkese açık. Analytics verisi YouTube'da 2–3 gün gecikmeli oluşur.
Bir sorgu başarısız olursa hatası rapora yazılır, diğerleri sürer.
"""
import csv
import datetime as dt
import glob
import io
import os
import re
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak as O  # noqa: E402
import youtube_api as YY  # noqa: E402
from googleapiclient.discovery import build  # noqa: E402
from googleapiclient.errors import HttpError  # noqa: E402
from googleapiclient.http import MediaIoBaseDownload  # noqa: E402

CIKTI = os.path.join(O.KOK, "analiz")
RAKIPLER = os.path.join(CIKTI, "rakipler.json")     # örnek alınan kanallar (herkese açık veri)
DENEME = 4                                  # 5xx/429 gibi geçici Google hatalarında artan beklemeyle tekrar
ERISIM_RAPORU = "channel_reach_basic_a1"   # Reporting API: gösterim + tıklama oranı (video, ülke, abone durumu)
TEMEL = ("views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,"
         "subscribersGained,subscribersLost,likes,comments,shares")


def videolar():
    v = []
    for y in glob.glob(os.path.join(O.PROJELER, "*", "yayin.json")):
        d = O.json_oku(y, {}) or {}
        if d.get("video_id"):
            v.append({"slug": os.path.basename(os.path.dirname(y)), "id": d["video_id"],
                      "baslik": d.get("baslik", ""), "slot": d.get("slot") or ""})
    return sorted(v, key=lambda x: x["slot"])


def kisalar():
    """Shorts'lar (kisa_yayin.json, kisa_2_yayin.json): uzun videolardan ayrı raporlanır."""
    v = []
    for y in glob.glob(os.path.join(O.PROJELER, "*", "kisa*_yayin.json")):
        d = O.json_oku(y, {}) or {}
        if d.get("video_id"):
            no = int(re.search(r"kisa_?(\d*)_yayin", os.path.basename(y)).group(1) or 1)
            v.append({"slug": os.path.basename(os.path.dirname(y)), "no": no, "id": d["video_id"],
                      "baslik": d.get("baslik", ""), "slot": d.get("slot") or "", "uzun_id": d.get("uzun_id", "")})
    return sorted(v, key=lambda x: x["slot"])


def sorgu(ya, **k):
    try:
        r = ya.reports().query(ids="channel==MINE", **k).execute(num_retries=DENEME)
        adlar = [h["name"] for h in r.get("columnHeaders", [])]
        return {"satirlar": [dict(zip(adlar, s)) for s in (r.get("rows") or [])]}
    except Exception as e:  # noqa: BLE001 — her sorgunun hatası rapora yazılır
        return {"hata": str(e)[:500]}


def rakip(yt, handle, en_cok=50):
    """Örnek/rakip kanalın herkese açık verisi (Data API, ~3 birim): kanal bilgisi ve son videoları."""
    try:
        r = yt.channels().list(part="snippet,statistics,contentDetails", forHandle=handle).execute(num_retries=DENEME)
        if not r.get("items"):
            return {"hata": f"{handle} bulunamadı"}
        k = r["items"][0]
        sn, st = k["snippet"], k.get("statistics", {})
        up = k["contentDetails"]["relatedPlaylists"]["uploads"]
        ids = [i["contentDetails"]["videoId"] for i in yt.playlistItems().list(
            part="contentDetails", playlistId=up, maxResults=en_cok).execute(num_retries=DENEME).get("items", [])]
        vids = []
        if ids:
            r = yt.videos().list(part="snippet,statistics,contentDetails", id=",".join(ids)).execute(num_retries=DENEME)
            for v in r.get("items", []):
                vs, vt = v["snippet"], v.get("statistics", {})
                vids.append({"id": v["id"], "baslik": vs["title"], "yayin": vs["publishedAt"],
                             "sure": v["contentDetails"].get("duration"), "dil": vs.get("defaultAudioLanguage"),
                             "izlenme": vt.get("viewCount"), "begeni": vt.get("likeCount"),
                             "yorum": vt.get("commentCount"), "etiketler": (vs.get("tags") or [])[:12],
                             "aciklama": vs.get("description", "")[:300]})
        return {"id": k["id"], "ad": sn["title"], "handle": sn.get("customUrl"), "acilis": sn.get("publishedAt"),
                "ulke": sn.get("country"), "aciklama": sn.get("description", "")[:600],
                "abone": st.get("subscriberCount"), "izlenme": st.get("viewCount"), "video_sayisi": st.get("videoCount"),
                "videolar": sorted(vids, key=lambda x: x["yayin"], reverse=True)}
    except Exception as e:  # noqa: BLE001
        return {"hata": str(e)[:500]}


GUNLUK_DOSYA = "gunluk_gosterim.json"      # kümülatif: video -> gün -> gösterim ve tıklama oranı (kapak/başlık etkisini ölçmek için)


def gun_topla(birikim, satir):
    """Reporting API CSV satırını {video: {gün: [gösterim, gösterim×tıklama]}} içine ekler (ülke satırları toplanır)."""
    v, d = satir.get("video_id"), satir.get("date", "")
    if not v or not d:
        return
    g = float(satir.get("video_thumbnail_impressions") or 0)
    o = float(satir.get("video_thumbnail_impressions_ctr") or 0)
    x = birikim.setdefault(v, {}).setdefault(d, [0.0, 0.0])
    x[0] += g
    x[1] += g * o


def gun_ozet(birikim):
    return {v: {d: {"g": int(x[0]), "c": round(x[1] / x[0], 4) if x[0] else None} for d, x in sorted(g.items())}
            for v, g in birikim.items()}


def gunluk_birlestir(yeni, klasor):
    """Günlük gösterim verisini kümülatif dosyaya yazar: aynı günün verisi yenisiyle değişir, eski günler kalır
    (Reporting API raporlarını yalnızca sınırlı süre tutar)."""
    yol = os.path.join(klasor, GUNLUK_DOSYA)
    mevcut = O.json_oku(yol, {}) or {}
    tum = mevcut.get("video", {})
    for v, gunler in yeni.items():
        tum.setdefault(v, {}).update(gunler)
    O.json_yaz(yol, {"not": "video_id -> YYYYMMDD -> {g: gösterim, c: tıklama oranı (gösterim ağırlıklı)}. "
                            "Ölçmek için: uzun_en/araclar/kapak_etkisi.py", "video": tum})
    return sum(len(g) for g in tum.values())


def gosterim(kimlik, ids, bas):
    """Gösterim ve tıklama oranı (Analytics API vermez): Reporting API'nin günlük 'channel_reach_basic_a1' raporları.
    İlk çalıştırmada rapor işi oluşturulur; YouTube ilk raporları birkaç gün içinde üretir."""
    try:
        yr = build("youtubereporting", "v1", credentials=kimlik, cache_discovery=False)
        isler = yr.jobs().list().execute(num_retries=DENEME).get("jobs", [])
        j = next((x for x in isler if x.get("reportTypeId") == ERISIM_RAPORU), None)
        if not j:
            # Yeniden deneme yok: hata sonrası tekrar, çift rapor işi açabilir (sonraki çalıştırma zaten dener).
            yr.jobs().create(body={"reportTypeId": ERISIM_RAPORU, "name": "food-almanac-reach"}).execute()
            return {"durum": "rapor işi oluşturuldu; YouTube ilk raporları birkaç gün içinde üretir"}
        raporlar, sayfa = [], None
        while True:
            r = yr.jobs().reports().list(jobId=j["id"], pageToken=sayfa).execute(num_retries=DENEME)
            raporlar += r.get("reports", [])
            sayfa = r.get("nextPageToken")
            if not sayfa:
                break
        son = {}                                    # aynı gün yeniden üretilen raporlardan yalnızca en yenisi
        for rp in raporlar:
            g_ = rp.get("startTime", "")[:10]
            if g_ >= bas and rp.get("createTime", "") >= son.get(g_, {}).get("createTime", ""):
                son[g_] = rp
        video, ulke, gunler, gunluk = {}, {}, set(), {}
        for rp in son.values():
            # Ücretsiz katman dakikada sınırlı istek kabul eder (29 Kasım 2026: 45 günlük rapor arka arkaya
            # indirilince 429). İndirmeler arasında kısa bekleme; 429'da dakikanın dolmasını bekleyip tekrar dene.
            for deneme in range(4):
                try:
                    istek = yr.media().download(resourceName=" ")
                    istek.uri = rp["downloadUrl"]
                    tampon = io.BytesIO()
                    indir = MediaIoBaseDownload(tampon, istek, chunksize=-1)
                    bitti = False
                    while not bitti:
                        _, bitti = indir.next_chunk(num_retries=DENEME)
                    break
                except HttpError as e:
                    if e.resp.status != 429 or deneme == 3:
                        raise
                    time.sleep(65)
            time.sleep(1.5)
            for satir in csv.DictReader(io.StringIO(tampon.getvalue().decode("utf-8"))):
                if satir.get("video_id") not in ids:
                    continue
                gun_topla(gunluk, satir)
                g = float(satir.get("video_thumbnail_impressions") or 0)
                o = float(satir.get("video_thumbnail_impressions_ctr") or 0)
                gunler.add(satir.get("date", ""))
                for anahtar, sozluk in ((satir["video_id"], video), (satir.get("country_code") or "?", ulke)):
                    t = sozluk.setdefault(anahtar, {"gosterim": 0.0, "tiklama": 0.0})
                    t["gosterim"] += g
                    t["tiklama"] += g * o
        ozet = lambda d: {k: {"gosterim": int(v["gosterim"]),  # noqa: E731
                              "tiklama_orani": round(v["tiklama"] / v["gosterim"], 4) if v["gosterim"] else None}
                          for k, v in sorted(d.items(), key=lambda kv: -kv[1]["gosterim"])}
        return {"rapor_sayisi": len(raporlar), "gunler": sorted(gunler), "video": ozet(video),
                "ulke": dict(list(ozet(ulke).items())[:25]), "_gunluk": gun_ozet(gunluk),
                "not": "tiklama_orani, YouTube'un CSV'deki video_thumbnail_impressions_ctr birimiyle gösterim ağırlıklı ortalamadır"}
    except Exception as e:  # noqa: BLE001
        return {"hata": str(e)[:500]}


def main():
    simdi = dt.datetime.now(dt.timezone.utc)
    bitis = simdi.date().isoformat()
    vs = videolar()
    yayinda = [v for v in vs if v["slot"] and v["slot"] <= simdi.strftime("%Y-%m-%dT%H:%M:%SZ")]
    bas = min([v["slot"][:10] for v in vs] + [bitis])
    kimlik = YY._kimlik()
    yt = build("youtube", "v3", credentials=kimlik, cache_discovery=False)
    ya = build("youtubeAnalytics", "v2", credentials=kimlik, cache_discovery=False)

    R = {"tarih": simdi.strftime("%Y-%m-%dT%H:%M:%SZ"), "aralik": [bas, bitis], "videolar": vs,
         "yayinda": [v["id"] for v in yayinda]}
    try:
        k = yt.channels().list(part="statistics", mine=True).execute(num_retries=DENEME)["items"][0]["statistics"]
        R["kanal"] = {x: k.get(x) for x in ("subscriberCount", "viewCount", "videoCount")}
        R["anlik"] = {}
        for i in range(0, len(vs), 50):  # videos.list en çok 50 kimlik kabul eder
            r = yt.videos().list(part="statistics", id=",".join(v["id"] for v in vs[i:i + 50])).execute(
                num_retries=DENEME)
            R["anlik"].update({x["id"]: x.get("statistics", {}) for x in r.get("items", [])})
    except Exception as e:  # noqa: BLE001
        R["kanal"] = {"hata": str(e)[:500]}

    R["rakipler"] = {h: rakip(yt, h) for h in (O.json_oku(RAKIPLER, {}) or {}).get("kanallar", [])}

    # Erişim denetimi: kanal düzeyinde son 7 gün (Analytics API açık mı, izin var mı?)
    R["erisim"] = sorgu(ya, startDate=(simdi.date() - dt.timedelta(days=7)).isoformat(), endDate=bitis,
                        metrics="views")
    if vs:
        f = "video==" + ",".join(v["id"] for v in vs)
        A = dict(startDate=bas, endDate=bitis, filters=f)
        R["video"] = sorgu(ya, metrics=TEMEL, dimensions="video", sort="-views", maxResults=200, **A)
        R["ulke"] = sorgu(ya, metrics="views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage",
                          dimensions="country", sort="-views", maxResults=25, **A)
        R["trafik"] = sorgu(ya, metrics="views,estimatedMinutesWatched,averageViewDuration",
                            dimensions="insightTrafficSourceType", sort="-views", **A)
        R["abone_durumu"] = sorgu(ya, metrics="views,averageViewDuration,averageViewPercentage",
                                  dimensions="subscribedStatus", **A)
        R["cihaz"] = sorgu(ya, metrics="views,estimatedMinutesWatched", dimensions="deviceType", sort="-views", **A)
        R["yas_cinsiyet"] = sorgu(ya, metrics="viewerPercentage", dimensions="ageGroup,gender", **A)
        R["gunluk"] = sorgu(ya, metrics="views,estimatedMinutesWatched,subscribersGained,subscribersLost",
                            dimensions="day", sort="day", **A)
        R["izleyici_tutma"] = {v["id"]: sorgu(ya, metrics="audienceWatchRatio,relativeRetentionPerformance",
                                              dimensions="elapsedVideoTimeRatio", startDate=bas, endDate=bitis,
                                              filters=f"video=={v['id']}") for v in yayinda}
        # Video bazında trafik kaynağı + 'ilgili video' ayrıntısı (izleyici Shorts'tan mı geliyor? analiz 16 Kasım 2026)
        R["video_trafik"] = {v["id"]: {
            "kaynak": sorgu(ya, metrics="views,estimatedMinutesWatched,averageViewDuration",
                            dimensions="insightTrafficSourceType", sort="-views", startDate=bas, endDate=bitis,
                            filters=f"video=={v['id']}"),
            "ilgili": sorgu(ya, metrics="views,averageViewDuration", dimensions="insightTrafficSourceDetail",
                            sort="-views", maxResults=10, startDate=bas, endDate=bitis,
                            filters=f"video=={v['id']};insightTrafficSourceType==RELATED_VIDEO"),
        } for v in yayinda}

        R["gosterim"] = gosterim(kimlik, {v["id"] for v in vs}, bas)
        gun = R["gosterim"].pop("_gunluk", None)          # rapora girmez, kümülatif dosyaya gider
        if gun:
            print(f"günlük gösterim dosyası: {gunluk_birlestir(gun, CIKTI)} video-gün")

    # Shorts: ayrı bölüm (kanal izlenmesinin çoğu buradan geliyor)
    ks = kisalar()
    kyayinda = [v for v in ks if v["slot"] and v["slot"] <= simdi.strftime("%Y-%m-%dT%H:%M:%SZ")]
    R["kisa_videolar"] = ks
    if ks:
        try:
            R["kisa_anlik"] = {}
            for i in range(0, len(ks), 50):
                r = yt.videos().list(part="statistics", id=",".join(v["id"] for v in ks[i:i + 50])).execute(
                    num_retries=DENEME)
                R["kisa_anlik"].update({x["id"]: x.get("statistics", {}) for x in r.get("items", [])})
        except Exception as e:  # noqa: BLE001
            R["kisa_anlik"] = {"hata": str(e)[:500]}
    if kyayinda:
        kb = min(v["slot"][:10] for v in kyayinda)
        K = dict(startDate=kb, endDate=bitis, filters="video==" + ",".join(v["id"] for v in kyayinda))
        R["kisa_video"] = sorgu(ya, metrics=TEMEL, dimensions="video", sort="-views", maxResults=200, **K)
        # engagedViews: Shorts'ta kaydırmadan izlenen görüntülemeler (API desteklemezse hata yazılır)
        R["kisa_izlenen"] = sorgu(ya, metrics="views,engagedViews", dimensions="video", sort="-views", **K)
        R["kisa_trafik"] = sorgu(ya, metrics="views,estimatedMinutesWatched", dimensions="insightTrafficSourceType",
                                 sort="-views", **K)
        R["kisa_abone_durumu"] = sorgu(ya, metrics="views,averageViewPercentage", dimensions="subscribedStatus", **K)
        R["kisa_ulke"] = sorgu(ya, metrics="views", dimensions="country", sort="-views", maxResults=15, **K)
        R["kisa_gunluk"] = sorgu(ya, metrics="views,subscribersGained", dimensions="day", sort="day", **K)
        R["kisa_tutma"] = {v["id"]: sorgu(ya, metrics="audienceWatchRatio", dimensions="elapsedVideoTimeRatio",
                                          startDate=kb, endDate=bitis, filters=f"video=={v['id']}")
                           for v in kyayinda}

    os.makedirs(CIKTI, exist_ok=True)
    yol = os.path.join(CIKTI, f"{bitis}.json")
    O.json_yaz(yol, R)
    hatalar = {a: b["hata"][:160] for a, b in R.items() if isinstance(b, dict) and "hata" in b}
    print(f"rapor: {os.path.relpath(yol, O.REPO)} | {len(vs)} video ({len(yayinda)} yayında), {len(ks)} Shorts "
          f"({len(kyayinda)} yayında) | kanal: {R.get('kanal')}")
    print("Analytics erişimi:", "TAMAM" if "satirlar" in R["erisim"] else f"HATA — {R['erisim']['hata'][:300]}")
    for a, b in hatalar.items():
        print(f"  sorgu hatası [{a}]: {b}")
    sys.exit(0 if "satirlar" in R["erisim"] else 1)


if __name__ == "__main__":
    main()
