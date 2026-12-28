# Oturumda bir kez: modeli yukler, canlandir(ad, gorsel, tarif, tohum, w, h, kare) tanimlar
import torch, time, os, subprocess, gc, numpy as np, imageio_ffmpeg
from PIL import Image
from diffusers import WanImageToVideoPipeline, WanTransformer3DModel
B='cbensimon/Wan2.2-I2V-A14B-bf16-Diffusers'; L=dict(pretrained_model_name_or_path_or_dict='Kijai/WanVideo_comfy',weight_name='Lightx2v/lightx2v_I2V_14B_480p_cfg_step_distill_rank128_bf16.safetensors')
t=time.time(); T=lambda f: WanTransformer3DModel.from_pretrained(B,subfolder=f,torch_dtype=torch.bfloat16)
pipe=WanImageToVideoPipeline.from_pretrained('Wan-AI/Wan2.2-I2V-A14B-Diffusers',transformer=T('transformer'),transformer_2=T('transformer_2'),torch_dtype=torch.bfloat16)
pipe.load_lora_weights(**L,adapter_name='high'); pipe.load_lora_weights(**L,adapter_name='low',load_into_transformer_2=True)
pipe.set_adapters(['high','low'],adapter_weights=[1.0,1.0])
pipe.fuse_lora(adapter_names=['high'],lora_scale=3.0,components=['transformer']); pipe.fuse_lora(adapter_names=['low'],lora_scale=1.0,components=['transformer_2']); pipe.unload_lora_weights()
gc.collect(); pipe.enable_model_cpu_offload(); print('model hazir',round(time.time()-t),'sn',flush=True)
def canlandir(ad,gorsel,tarif,tohum,w=1024,h=576,kare=81,adim=4):
    t=time.time(); im=Image.open(gorsel).convert('RGB'); s=max(w/im.width,h/im.height); im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS); x,y=(im.width-w)//2,(im.height-h)//2; im=im.crop((x,y,x+w,y+h))
    F=pipe(image=im,prompt=tarif,negative_prompt='',width=w,height=h,num_frames=kare,guidance_scale=1.0,guidance_scale_2=1.0,num_inference_steps=adim,output_type='np',generator=torch.Generator('cuda').manual_seed(tohum)).frames[0]
    F=(np.asarray(F)*255).round().astype(np.uint8); y=f'/content/kre/k/{ad}.mp4'
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),'-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-r','16','-i','-','-c:v','libx264','-crf','12','-pix_fmt','yuv420p',y],input=F.tobytes(),check=True)
    print(ad,F.shape,round(time.time()-t),'sn', round(torch.cuda.max_memory_allocated()/1e9,1),'GB',flush=True)
