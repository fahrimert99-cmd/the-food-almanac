"""l4_wan.py isler.json : [[ad, gorsel, tarif, tohum, w, h, kare], ...] -> /content/kre/k/ad.mp4
L4 (23 GB): metin once kodlanir ve bosaltilir; iki model 8 bit saklanip (hesap 16 bit) sirayla karta alinir."""
import torch, time, os, sys, json, subprocess, gc, numpy as np, imageio_ffmpeg
from PIL import Image
from diffusers import WanImageToVideoPipeline, WanTransformer3DModel, AutoencoderKLWan
torch.set_grad_enabled(False); I=json.load(open(sys.argv[1])); t0=time.time(); de=lambda *a: print(f'[{(time.time()-t0)/60:.1f} dk]',*a,flush=True)
M='Wan-AI/Wan2.2-I2V-A14B-Diffusers'; B='cbensimon/Wan2.2-I2V-A14B-bf16-Diffusers'; bf=torch.bfloat16
bos=lambda: (gc.collect(), torch.cuda.empty_cache())
p=WanImageToVideoPipeline.from_pretrained(M,transformer=None,transformer_2=None,vae=None,torch_dtype=bf); p.text_encoder.to('cuda'); E={}
for t in {i[2] for i in I}: E[t]=p.encode_prompt(prompt=t,negative_prompt='',do_classifier_free_guidance=False,device='cuda')[0].cpu()
del p; bos(); de('tarifler kodlandi',len(E))
from accelerate import init_empty_weights
from safetensors.torch import load_file
def yukle(n):
    with init_empty_weights(): m=WanTransformer3DModel.from_config(WanTransformer3DModel.load_config(B,subfolder=['transformer','transformer_2'][n-1]))
    m.load_state_dict(load_file(f'/content/kre/t{n}.safetensors'),strict=True,assign=True); m.eval(); m.enable_layerwise_casting(storage_dtype=torch.float8_e4m3fn,compute_dtype=bf); de('model',n); return m
P=WanImageToVideoPipeline.from_pretrained(M,text_encoder=None,tokenizer=None,vae=AutoencoderKLWan.from_pretrained(M,subfolder='vae',torch_dtype=torch.float32),transformer=yukle(1),transformer_2=yukle(2))
P.enable_model_cpu_offload(); de('model hazir')
for ad,g,tarif,s,w,h,n in I:
    t=time.time(); im=Image.open(g).convert('RGB'); o=max(w/im.width,h/im.height); im=im.resize((round(im.width*o),round(im.height*o)),Image.LANCZOS); x,y=(im.width-w)//2,(im.height-h)//2; im=im.crop((x,y,x+w,y+h))
    try:
        F=P(image=im,prompt_embeds=E[tarif].to('cuda',bf),width=w,height=h,num_frames=n,guidance_scale=1.0,guidance_scale_2=1.0,num_inference_steps=4,output_type='np',generator=torch.Generator('cpu').manual_seed(s)).frames[0]
    except torch.cuda.OutOfMemoryError: de(ad,'BELLEK YETMEDI'); bos(); continue
    F=(np.asarray(F)*255).round().astype(np.uint8)
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),'-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-r','16','-i','-','-c:v','libx264','-crf','12','-pix_fmt','yuv420p',f'/content/kre/k/{ad}.mp4'],input=F.tobytes(),check=True)
    de(ad,F.shape,round(time.time()-t),'sn',round(torch.cuda.max_memory_allocated()/1e9,1),'GB')
de('BITTI')
