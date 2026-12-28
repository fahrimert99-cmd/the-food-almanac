#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Canlandırılmış sahneler: projeler/SLUG/animasyon/ klasöründeki kısa klipleri (Wan 2.2, deneme_animasyon/) videonun
tam çözünürlüklü karelerine çevirir. Klasörü olmayan projelerde hiçbir şey yapmaz; hazirla.py render'dan önce çağırır.

animasyon/ayar.json: [{"sahne": 1, "klip": "01.mp4", "hiz": 0.48, "arasiz": false, "bolge": [[x0, y0, x1, y1]]}]
- hiz: 1 doğal hız, 0.5 yarı hız (ara kareler üretilir). Klip sahneden kısaysa son karede durur.
- arasiz: ara kare üretilmez (ince ayrıntılı kliplerde ara kare leke bırakıyor) ve hareket maskesi genişler.
- gorsel: (isteğe bağlı) bu sahnede sürümdeki NN.jpg yerine animasyon/ klasöründeki bu çizim kullanılır; "klip" yoksa sahne
  hareketsiz kalır, yalnızca çizimi değişir (1920x1080 JPG).
- bolge: hareket yalnızca bu kutularda (1920x1080 piksel, yumuşak kenar); gerisi orijinal çizim kalır.
Klibin ilk karesi her zaman sabit çizimin kendisi olmalı (hareket ona göre ölçülür); bozuk kareler klipten çıkarılır.
Duran yerlerde orijinal keskin çizim korunur, yalnızca gerçekten hareket eden yerler klipten alınır.
"""
import json, multiprocessing, os, shutil, subprocess, sys
from concurrent.futures import ProcessPoolExecutor

import numpy as np
from PIL import Image, ImageFilter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak as O  # noqa: E402

W, H, FPS, ARA = 1920, 1080, 30, 6
_is = {}


def _bulanik(a, s):
    """Gauss bulanıklığı (ayrılabilir çekirdek, kenarda yansıma)."""
    r = int(3 * s + 0.5)
    k = np.exp(-np.arange(-r, r + 1) ** 2 / (2 * s * s)).astype(np.float32)
    k /= k.sum()
    for eksen in (0, 1):
        p = np.pad(a, [(r, r) if i == eksen else (0, 0) for i in range(a.ndim)], mode="symmetric")
        n = a.shape[eksen]
        a = sum(w * (p[i:i + n] if eksen == 0 else p[:, i:i + n]) for i, w in enumerate(k))
    return a


def _klip_oku(yol, ara):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,r_frame_rate",
                        "-of", "csv=p=0", yol], capture_output=True, text=True, check=True).stdout.strip().split(",")
    w, h, (pay, payda) = int(r[0]), int(r[1]), map(int, r[2].split("/"))
    fps = pay / payda
    vf = ["-vf", f"minterpolate=fps={fps * ARA}:mi_mode=mci:mc_mode=aobmc:vsbmc=1"] if ara else []
    ham = subprocess.run(["ffmpeg", "-v", "error", "-i", yol, *vf, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(ham, np.uint8).reshape(-1, h, w, 3), fps * (ARA if ara else 1)


def _buyut(a):
    """Klip karesini görseldeki tam yerine büyütür (klip, görselin ortadan kırpılmış hâlidir)."""
    s, ox, oy = _is["geo"]
    return np.asarray(Image.fromarray(a).transform((W, H), Image.AFFINE, (s, 0, -ox, 0, s, -oy), Image.BICUBIC), np.float32)


def _hazirla(gorsel, klip, ayar, hedef):
    ara = not ayar.get("arasiz")
    F, fps = _klip_oku(klip, ara)
    h, w = F.shape[1:3]
    s = max(w / W, h / H)
    # Klip 16'nın katı boyutta olduğu için görselin kenarından birkaç piksel dışarıda kalır: kenar uzatılır (yoksa kenara
    # değen hareketli nesnenin altında orijinalden ince bir çizgi kalıyor)
    pay = 8
    F = np.pad(F, ((0, 0), (pay, pay), (pay, pay), (0, 0)), mode="edge")
    ox, oy = (W * s - w) / 2 - pay, (H * s - h) / 2 - pay
    h, w = F.shape[1:3]
    _is.update(F=F, geo=(s, ox, oy), ara=ara, adim=fps * float(ayar.get("hiz", 1)) / FPS, hedef=hedef)
    asil = np.asarray(Image.open(gorsel).convert("RGB").resize((W, H), Image.LANCZOS), np.float32)
    x, y = np.arange(W) * s - ox, np.arange(H) * s - oy                    # klibin (ve payın) dışı: orijinal
    ic = np.clip(np.minimum(np.minimum(x, w - 1 - x)[None], np.minimum(y, h - 1 - y)[:, None]) / 6, 0, 1).astype(np.float32)
    ilk = _buyut(F[0])
    # Klibin genel renk kayması: yalnızca klibin içinden ölçülür (kenar dahil edilirse parlak hale kalıyor)
    k = 8
    a = lambda z: z[:H // k * k, :W // k * k].reshape(H // k, k, W // k, k, -1).mean((1, 3))   # noqa: E731
    m = (ic > 0.99).astype(np.float32)[..., None]
    kucuk = _bulanik(a((asil - ilk) * m), 40 / k) / np.maximum(_bulanik(a(m), 40 / k), 1e-3)
    renk = np.stack([np.asarray(Image.fromarray(kucuk[..., c].astype(np.float32)).resize((W, H), Image.BICUBIC))
                     for c in range(3)], -1)
    if ayar.get("bolge"):
        b = np.zeros((H, W), np.uint8)
        for x0, y0, x1, y1 in ayar["bolge"]:
            b[max(0, y0):y1, max(0, x0):x1] = 255
        ic = ic * np.asarray(Image.fromarray(b).filter(ImageFilter.GaussianBlur(14)), np.float32) / 255
    _is.update(asil=asil, renk=renk, ic=ic[..., None], ilk=_bulanik(F[0].astype(np.float32), 3.5))


def _kare(i):
    F, ara = _is["F"], _is["ara"]
    a = F[min(len(F) - 1, int(round(i * _is["adim"])))]
    # Bulanık fark: ince tarama çizgilerinin titreşimi değil, gerçek yer değiştirme "hareket" sayılır
    d = np.abs(_bulanik(a.astype(np.float32), 3.5) - _is["ilk"]).max(2)
    d = np.asarray(Image.fromarray(np.clip(d * 4, 0, 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9 if ara else 15)), np.float32)
    esik, yay = (7, 10) if ara else (3, 4)
    m = np.clip((_bulanik(d, 4) / 4 - esik) / yay, 0, 1)
    m = m * m * (3 - 2 * m)
    m = _buyut(np.repeat((m * 255).astype(np.uint8)[..., None], 3, 2))[..., :1] / 255 * _is["ic"]
    son = _is["asil"] * (1 - m) + (_buyut(a) + _is["renk"]) * m
    Image.fromarray(np.clip(son, 0, 255).astype(np.uint8)).save(os.path.join(_is["hedef"], f"{i:04d}.jpg"), quality=94, subsampling=0)
    return float(m.mean())


def _sahne(gorsel, klip, ayar, sure, hedef):
    os.makedirs(hedef)
    _hazirla(gorsel, klip, ayar, hedef)
    n = int(round(sure * FPS))
    with ProcessPoolExecutor(os.cpu_count() or 2, mp_context=multiprocessing.get_context("fork")) as p:   # veri kopyalanmadan geçer
        alan = list(p.map(_kare, range(n), chunksize=8))
    _is.clear()
    return n, sum(alan) / n


def uret(slug, sahneler, gecis, gorsel_dir, public):
    """Kareleri public/img/anim/NN/ altına yazar; tam.gen.json "animasyon" bölümünü döndürür ({} = animasyon yok)."""
    kok = os.path.join(public, "img", "anim")
    shutil.rmtree(kok, ignore_errors=True)
    klasor = os.path.join(O.proje_dir(slug), "animasyon")
    cikti, bul = {}, {s["id"]: s for s in sahneler}
    for a in O.json_oku(os.path.join(klasor, "ayar.json"), []) or []:
        s = bul.get(a["sahne"])
        gorsel = os.path.join(klasor, a["gorsel"]) if a.get("gorsel") else os.path.join(gorsel_dir, f"{a['sahne']:02d}.jpg")
        if a.get("gorsel") and os.path.exists(gorsel):              # düzeltilmiş çizim, klip olmasa da kullanılır
            shutil.copyfile(gorsel, os.path.join(public, "img", "tam", f"{a['sahne']:02d}.jpg"))
        if not a.get("klip"):
            O.log(f"✓ animasyon: sahne {a['sahne']} düzeltilmiş çizimle (hareketsiz)")
            continue
        klip = os.path.join(klasor, a["klip"])
        if not s or not os.path.exists(gorsel) or not os.path.exists(klip):
            O.log(f"! animasyon: sahne {a['sahne']} atlandı (sahne, görsel ya da klip yok) — sabit görsel kullanılır")
            continue
        # Sahne, geçiş boyunca hem başta hem sonda görünür: kareler geçişi de kapsar
        bas = int(round(max(0, s["bas"] - gecis) * FPS))
        n, alan = _sahne(gorsel, klip, a, s["bas"] + s["sure"] + gecis - bas / FPS, os.path.join(kok, f"{a['sahne']:02d}"))
        cikti[f"tam/{a['sahne']:02d}"] = {"bas": bas, "n": n}
        O.log(f"✓ animasyon: sahne {a['sahne']}, {n} kare, hareketli alan %{100 * alan:.0f}")
    return cikti


if __name__ == "__main__":
    print(json.dumps(O.json_oku(os.path.join(O.proje_dir(sys.argv[1]), "animasyon", "ayar.json"), []), ensure_ascii=False))
