"""Deneme: Flow'suz hareketli gravür. Kanalın FLUX gravürünü Wan 2.2 (TI2V-5B, Apache-2.0) ile canlandırır.

Modal'da (bulut GPU) çalışır; kimlik MODAL_TOKEN_ID / MODAL_TOKEN_SECRET ortam değişkenlerinden okunur.
Model ağırlıkları bir Modal Volume'da saklanır; yalnızca ilk çalıştırma indirir.

  modal run uzun_en/deneyler/wan/wan_i2v.py --isler isler.json --cikti klasor/
isler.json: [{"ad": "kirilma", "gorsel": "dikey_01.jpg", "prompt": "..."}]
"""
import json
import os

import modal

MODEL = "Wan-AI/Wan2.2-TI2V-5B-Diffusers"
G, Y = 704, 1280  # dikey 720p; Wan 32'nin katlarını ister
KARE, FPS = 121, 24  # 5 sn
NEGATIF = ("photorealistic photo, 3d render, cgi, color shift, oversaturated, blurry, morphing, warping shapes, "
           "distorted objects, extra objects appearing, text, letters, watermark, logo, camera shake, zoom, "
           "flickering, low quality, jpeg artifacts")

app = modal.App("food-almanac-wan-deneme")
vol = modal.Volume.from_name("food-almanac-wan-agirlik", create_if_missing=True)
image = (
    modal.Image.debian_slim(python_version="3.11")
    .apt_install("ffmpeg")
    .pip_install("torch==2.5.1", "diffusers==0.35.2", "transformers==4.51.3", "accelerate==1.6.0", "ftfy",
                 "sentencepiece", "imageio[ffmpeg]", "pillow", "huggingface_hub[hf_transfer]>=0.34,<1.0")
    .env({"HF_HOME": "/agirlik", "HF_HUB_ENABLE_HF_TRANSFER": "1"})
)


@app.cls(image=image, gpu="A100-80GB", volumes={"/agirlik": vol}, timeout=1800, scaledown_window=60)
class Wan:
    @modal.enter()
    def yukle(self):
        import torch
        from diffusers import AutoencoderKLWan, WanImageToVideoPipeline
        vae = AutoencoderKLWan.from_pretrained(MODEL, subfolder="vae", torch_dtype=torch.float32)
        self.pipe = WanImageToVideoPipeline.from_pretrained(MODEL, vae=vae, torch_dtype=torch.bfloat16).to("cuda")
        vol.commit()

    @modal.method()
    def uret(self, gorsel: bytes, prompt: str, tohum: int = 0, adim: int = 40) -> bytes:
        import io
        import time

        import torch
        from diffusers.utils import export_to_video
        from PIL import Image

        img = Image.open(io.BytesIO(gorsel)).convert("RGB")
        # 9:16 kaynağı 704x1280'e kırp-ölçekle
        o = G / Y
        w, h = img.size
        if w / h > o:
            yw = int(h * o); img = img.crop(((w - yw) // 2, 0, (w - yw) // 2 + yw, h))
        else:
            yh = int(w / o); img = img.crop((0, (h - yh) // 2, w, (h - yh) // 2 + yh))
        img = img.resize((G, Y), Image.LANCZOS)
        t0 = time.time()
        kareler = self.pipe(image=img, prompt=prompt, negative_prompt=NEGATIF, height=Y, width=G, num_frames=KARE,
                            guidance_scale=5.0, num_inference_steps=adim,
                            generator=torch.Generator("cuda").manual_seed(tohum)).frames[0]
        print(f"üretim {time.time() - t0:.0f} sn")
        export_to_video(kareler, "/tmp/k.mp4", fps=FPS)
        return open("/tmp/k.mp4", "rb").read()


@app.local_entrypoint()
def ana(isler: str, cikti: str):
    os.makedirs(cikti, exist_ok=True)
    w = Wan()
    for j in json.load(open(isler)):
        b = w.uret.remote(open(j["gorsel"], "rb").read(), j["prompt"], j.get("tohum", 0))
        yol = os.path.join(cikti, f"{j['ad']}.mp4")
        open(yol, "wb").write(b)
        print("yazıldı", yol, len(b))
