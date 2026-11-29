"""Deneme: Flow'suz hareketli gravür, Kaggle'ın ücretsiz GPU'sunda (T4 16 GB) Wan 2.2 TI2V-5B ile.

Bu dosya GitHub Actions'ta (wan_kaggle.yml) Kaggle'a "kernel" olarak gönderilir; __ISLER__ yerine isler.json gelir.
Gravürler sürümden indirilir, klipler /kaggle/working/ altına yazılır; iş akışı onları geri alır.
T4'te bellek yetmediği için modeller CPU'ya boşaltılarak (offload) ve 480p'de çalışır.
"""
import json
import os
import subprocess
import sys
import time
import urllib.request

subprocess.run([sys.executable, "-m", "pip", "install", "-q", "diffusers==0.35.2", "transformers==4.51.3",
                "accelerate==1.6.0", "ftfy", "sentencepiece", "imageio[ffmpeg]"], check=True)

import torch  # noqa: E402
from diffusers import AutoencoderKLWan, WanImageToVideoPipeline  # noqa: E402
from diffusers.utils import export_to_video  # noqa: E402
from PIL import Image  # noqa: E402

ISLER = json.loads(r'''__ISLER__''')
SURUM = "https://github.com/fahrimert99-cmd/the-food-almanac/releases/download/uzun-en-eggs-and-cholesterol/"
MODEL = "Wan-AI/Wan2.2-TI2V-5B-Diffusers"
G, Y, KARE, FPS, ADIM = 480, 832, 81, 24, 30
NEGATIF = ("photorealistic photo, 3d render, cgi, color shift, oversaturated, blurry, morphing, warping shapes, "
           "distorted objects, extra objects appearing, text, letters, watermark, logo, camera shake, zoom, "
           "flickering, low quality, jpeg artifacts")
CIKTI = "/kaggle/working"

print("GPU:", torch.cuda.get_device_name(0), flush=True)
t0 = time.time()
vae = AutoencoderKLWan.from_pretrained(MODEL, subfolder="vae", torch_dtype=torch.float32)
pipe = WanImageToVideoPipeline.from_pretrained(MODEL, vae=vae, torch_dtype=torch.float16)
pipe.enable_model_cpu_offload()
pipe.vae.enable_tiling()
print(f"model yüklendi {time.time() - t0:.0f} sn", flush=True)


def hazirla(yol):
    img = Image.open(yol).convert("RGB")
    o, (w, h) = G / Y, img.size
    if w / h > o:
        yw = int(h * o); img = img.crop(((w - yw) // 2, 0, (w - yw) // 2 + yw, h))
    else:
        yh = int(w / o); img = img.crop((0, (h - yh) // 2, w, (h - yh) // 2 + yh))
    return img.resize((G, Y), Image.LANCZOS)


for j in ISLER:
    yol = os.path.join(CIKTI, j["gorsel"])
    urllib.request.urlretrieve(SURUM + j["gorsel"], yol)
    t = time.time()
    kareler = pipe(image=hazirla(yol), prompt=j["prompt"], negative_prompt=NEGATIF, height=Y, width=G,
                   num_frames=KARE, guidance_scale=5.0, num_inference_steps=ADIM,
                   generator=torch.Generator("cpu").manual_seed(j.get("tohum", 0))).frames[0]
    export_to_video(kareler, os.path.join(CIKTI, f"{j['ad']}.mp4"), fps=FPS)
    print(f"{j['ad']}: {time.time() - t:.0f} sn", flush=True)
    os.remove(yol)
print("bitti", flush=True)
