"""Batch image-to-video with Wan 2.2 I2V A14B: one GPU run animates a list of images."""
import base64
import io
import json
import os

# The precompiled blocks only fit diffusers 0.38/0.39 (memory layout of hidden_states changed in 0.40).
# With this check a mismatch raises an error instead of returning noise.
os.environ["AOTI_RUNTIME_CHECK_INPUTS"] = "1"

import subprocess
import tempfile
import time

import gradio as gr
import imageio_ffmpeg
import numpy as np
import spaces
import torch
from diffusers.models.transformers.transformer_wan import WanTransformer3DModel
from diffusers.pipelines.wan.pipeline_wan_i2v import WanImageToVideoPipeline
from PIL import Image
from torchao.quantization import Float8DynamicActivationFloat8WeightConfig, Int8WeightOnlyConfig, quantize_

BASE = "cbensimon/Wan2.2-I2V-A14B-bf16-Diffusers"
AOT = "cbensimon/WanTransformer3DModel-sm120-cu130-raa"
LORA = dict(pretrained_model_name_or_path_or_dict="Kijai/WanVideo_comfy",
            weight_name="Lightx2v/lightx2v_I2V_14B_480p_cfg_step_distill_rank128_bf16.safetensors")
FPS = 16

pipe = WanImageToVideoPipeline.from_pretrained(
    "Wan-AI/Wan2.2-I2V-A14B-Diffusers",
    transformer=WanTransformer3DModel.from_pretrained(BASE, subfolder="transformer", torch_dtype=torch.bfloat16, device_map="cuda"),
    transformer_2=WanTransformer3DModel.from_pretrained(BASE, subfolder="transformer_2", torch_dtype=torch.bfloat16, device_map="cuda"),
    torch_dtype=torch.bfloat16,
).to("cuda")
pipe.load_lora_weights(**LORA, adapter_name="high")
pipe.load_lora_weights(**LORA, adapter_name="low", load_into_transformer_2=True)
pipe.set_adapters(["high", "low"], adapter_weights=[1.0, 1.0])
pipe.fuse_lora(adapter_names=["high"], lora_scale=3.0, components=["transformer"])
pipe.fuse_lora(adapter_names=["low"], lora_scale=1.0, components=["transformer_2"])
pipe.unload_lora_weights()
quantize_(pipe.text_encoder, Int8WeightOnlyConfig())
quantize_(pipe.transformer, Float8DynamicActivationFloat8WeightConfig())
quantize_(pipe.transformer_2, Float8DynamicActivationFloat8WeightConfig())
spaces.aoti_load(module=pipe.transformer, repo_id=AOT)
spaces.aoti_load(module=pipe.transformer_2, repo_id=AOT)


def gpu_seconds(jobs, seconds):
    return max(5, min(int(seconds), 180))


@spaces.GPU(duration=gpu_seconds)
def animate(jobs, seconds):
    start, out, times = time.time(), [], []
    for job in jobs:
        # Stop early instead of being cut off: finished clips are always returned.
        if time.time() - start + max(times, default=0) * 1.15 > gpu_seconds(jobs, seconds) - 3:
            break
        t = time.time()
        image = Image.open(io.BytesIO(base64.b64decode(job["image"]))).convert("RGB")
        frames = pipe(image=image, prompt=job["prompt"], negative_prompt=job.get("negative", ""), width=image.width,
                      height=image.height, num_frames=int(job["frames"]), guidance_scale=1.0, guidance_scale_2=1.0,
                      num_inference_steps=int(job.get("steps", 4)), output_type="np",
                      generator=torch.Generator("cuda").manual_seed(int(job.get("seed", 0)))).frames[0]
        out.append((job["id"], (np.asarray(frames) * 255).round().astype(np.uint8)))
        times.append(round(time.time() - t, 2))
    return out, {"seconds": times, "total": round(time.time() - start, 2)}


def render(jobs, seconds):
    clips, info = animate(json.loads(jobs), seconds)
    folder, files = tempfile.mkdtemp(), []
    for name, frames in clips:            # encoded after the GPU is released
        path = os.path.join(folder, f"{name}.mp4")
        n, h, w, _ = frames.shape
        subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}",
                        "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-crf", "10", "-pix_fmt", "yuv420p", path],
                       input=frames.tobytes(), check=True)
        files.append(path)
    return files, info


with gr.Blocks() as demo:
    jobs = gr.Textbox(label="jobs", lines=8)
    seconds = gr.Number(label="seconds", value=60)
    button = gr.Button("Render")
    out_files, out_info = gr.File(file_count="multiple", label="clips"), gr.JSON(label="info")
    button.click(render, [jobs, seconds], [out_files, out_info], api_name="render")

demo.launch(show_error=True)
