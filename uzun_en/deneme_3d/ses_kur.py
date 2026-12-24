import json, re, subprocess, sys, wave
import numpy as np
sys.path.insert(0, "../araclar")
import hazirla as H
SR = 24000
P = json.load(open("../projeler/cooling-rice-resistant-starch/proje.json"))
M = {s["id"]: re.split(r"(?<=[a-z%]\.)\s+(?=[A-Z])", s["metin"]) for s in P["sahneler"]}
# (dosya, sahne adı, önceki boşluk)
SIRA = [("01_01", "kase", 0.25), ("06_01", "nisasta", 0.55), ("06_02", "enzim", 0.2), ("07_01", "kristal", 0.35),
        ("07_02", "terim", 0.25), ("08_01", "diren", 0.35), ("08_02", "tip3", 0.2), ("12_01", "tup1", 0.55),
        ("12_03", "tup2", 0.3), ("59_01", "bonus", 0.6), ("59_02", "adim", 0.25)]
SON = 2.2
def agirlik(w):
    x = re.sub(r"[^\w.]", "", w).strip(".")
    ozel = {"0.64": 17, "1.65": 16, "100": 10, "15": 6, "18": 7}
    a = ozel.get(x, max(2.2, len(x))) + 1.0
    return a + (3.0 if w[-1] in ",;:" else 0)
parca, t, zaman = [], 0.0, []
for d, ad, bos in SIRA:
    w = wave.open(f"ses/{d}.wav"); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    assert w.getframerate() == SR and w.getnchannels() == 1
    parca.append(np.zeros(int(bos * SR), np.float32)); t += bos
    metin = M[int(d[:2])][int(d[3:]) - 1]
    ses = np.where(np.abs(x) > 0.012)[0]; b, s = ses[0] / SR, ses[-1] / SR       # baş ve son sessizliği dışarıda bırak
    k = metin.split(); a = np.array([agirlik(q) for q in k]); u = b + np.r_[0, np.cumsum(a)] / a.sum() * (s - b)
    zaman.append({"ad": ad, "bas": round(t, 3), "son": round(t + len(x) / SR, 3), "metin": metin,
                  "kelime": [[q, round(t + u[i], 3), round(t + u[i + 1], 3)] for i, q in enumerate(k)]})
    parca.append(x); t += len(x) / SR
parca.append(np.zeros(int(SON * SR), np.float32)); t += SON
an = np.concatenate(parca)
def yaz(yol, x, sr, ch=1):
    w = wave.open(yol, "w"); w.setnchannels(ch); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
yaz("anlatim.wav", an, SR)
z = {q["ad"]: q for q in zaman}
muz, msr = H.muzik(t, [0, z["tup1"]["bas"]], [z["nisasta"]["bas"] - 0.4, z["tup1"]["bas"] - 0.4, z["bonus"]["bas"] - 0.4])
yaz("muzik.wav", muz, msr, 2)
H.karisim("anlatim.wav", "muzik.wav", "karisim.wav")
json.dump({"sure": round(t, 3), "cumle": zaman}, open("zaman.json", "w"), ensure_ascii=False, indent=1)
print("süre", round(t, 2)); [print(q["ad"], q["bas"], q["son"], q["metin"]) for q in zaman]
