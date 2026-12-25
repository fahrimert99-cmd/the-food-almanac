"""Batch text-to-image with FLUX.2 [klein] 4B: one GPU run renders a whole list of prompts."""
import json
import os
import tempfile
import time

import gradio as gr
import spaces
import torch
from diffusers import Flux2KleinPipeline

pipe = Flux2KleinPipeline.from_pretrained("black-forest-labs/FLUX.2-klein-4B", torch_dtype=torch.bfloat16)
pipe.to("cuda")


def gpu_seconds(jobs, seconds):
    return max(10, min(int(seconds), 120))


@spaces.GPU(duration=gpu_seconds)
def render(jobs, seconds):
    start, folder, files, times = time.time(), tempfile.mkdtemp(), [], []
    for job in json.loads(jobs):
        # Stop early instead of being cut off: finished images are always returned.
        longest = max(times, default=0)
        if time.time() - start + longest * 1.3 > gpu_seconds(jobs, seconds) - 3:
            break
        t = time.time()
        image = pipe(prompt=job["prompt"], width=int(job["w"]), height=int(job["h"]), num_inference_steps=4,
                     guidance_scale=1.0, generator=torch.Generator("cuda").manual_seed(int(job.get("seed", 0)))).images[0]
        path = os.path.join(folder, f"{job['id']}.jpg")
        image.save(path, quality=95)
        files.append(path)
        times.append(round(time.time() - t, 2))
    return files, {"seconds": times, "total": round(time.time() - start, 2)}


with gr.Blocks() as demo:
    jobs = gr.Textbox(label="jobs", lines=8, value='[{"id": "test", "prompt": "a bowl of fruit", "w": 1344, "h": 768}]')
    seconds = gr.Number(label="seconds", value=60)
    button = gr.Button("Render")
    out_files, out_info = gr.File(file_count="multiple", label="images"), gr.JSON(label="info")
    button.click(render, [jobs, seconds], [out_files, out_info], api_name="render")

demo.launch(show_error=True)
