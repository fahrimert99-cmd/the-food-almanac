# hafif ses efektleri: boncuk tıkırtısı, geçiş hışırtısı, rakam vurgusu -> karışıma çok düşük seviyede eklenir
import json, wave, subprocess, numpy as np
SR = 48000; Z = json.load(open("zaman.json")); C = {c["ad"]: c for c in Z["cumle"]}
k = lambda ad, w: next(q[1] for q in C[ad]["kelime"] if q[0].lower().startswith(w))
n = int(Z["sure"] * SR); x = np.zeros((n, 2)); r = np.random.default_rng(4)
def ekle(t, s, pan=.5):
    i = int(t * SR); s = s[:max(0, n - i)]; x[i:i + len(s), 0] += s * (1 - pan) * 1.4; x[i:i + len(s), 1] += s * pan * 1.4
def tik(f, g):
    t = np.arange(int(.09 * SR)) / SR; return g * np.sin(2 * np.pi * f * t) * np.exp(-t * 70)
def hisir(sn, g):
    m = int(sn * SR); a = np.convolve(r.normal(size=m), np.ones(24) / 24, "same"); return g * a * np.sin(np.pi * np.arange(m) / m) ** 2
def vur(g):
    t = np.arange(int(.5 * SR)) / SR; return g * (np.sin(2 * np.pi * (70 + 90 * np.exp(-t * 22)) * t) * np.exp(-t * 9) + .25 * np.sin(2 * np.pi * 1320 * t) * np.exp(-t * 12))
for ad, N, b, s, p, f in (("tup1", 64, C["tup1"]["bas"] + .45, k("tup1", "of") + .35, .3, 1900), ("tup2", 165, k("tup2", "chilled"), k("tup2", "grams,") + .35, .7, 2500)):
    for i in range(N): ekle(b + (s - b - .5) * i / N + .36, tik(f * r.uniform(.85, 1.2), .035 * r.uniform(.5, 1)), p)
for t in (C["nisasta"]["bas"] - .6, C["tup1"]["bas"] - .55, C["bonus"]["bas"] - .6): ekle(t, hisir(.8, .22))
for t in (k("kase", "18") - .02, k("tup2", "two") - .1): ekle(t, vur(.2))
for i in range(15): ekle(k("kase", "15") - .12 + i * .045, tik(700 + i * 45, .03), .3 + .1 * (i % 5))
w = wave.open("efekt.wav", "w"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "karisim.wav", "-i", "efekt.wav", "-filter_complex", "[0:a][1:a]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.84:level=disabled[o]", "-map", "[o]", "son_ses.wav"], check=True)
