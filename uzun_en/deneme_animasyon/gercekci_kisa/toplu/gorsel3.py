"""gorsel3.py : bekleyen gorsel islerini hizli cizer ve kapanir: once butun tarifleri okur (metin modeli), sonra yalnizca cizim modelini kartta tutar"""
import json,torch,time,glob,os,traceback,gc
from PIL import Image
from diffusers import Flux2KleinPipeline
torch.set_grad_enabled(False)
def bekleyen(): return [f for f in glob.glob('/content/is/v/*.json') if not os.path.exists(f[:-5]+'.bitti')]
while not os.path.exists('/content/FLUX_TAMAM'): time.sleep(1)
t0=time.time(); p=Flux2KleinPipeline.from_pretrained('black-forest-labs/FLUX.2-klein-4B',torch_dtype=torch.bfloat16); p.set_progress_bar_config(disable=True); print('YUKLENDI',round(time.time()-t0),'sn',flush=True)
while bekleyen(): time.sleep(1)
J=[(f,json.load(open(f))) for f in sorted(glob.glob('/content/is/g/*.json')) if not os.path.exists(f[:-5]+'.bitti')]
t0=time.time(); p.text_encoder.to('cuda'); E={}
for f,d in J:
    r=p.encode_prompt(prompt=d['istem'],device=torch.device('cuda'),num_images_per_prompt=1,max_sequence_length=512); E[f]=(r[0] if isinstance(r,(tuple,list)) else r).to('cpu')
p.text_encoder.to('cpu'); p.text_encoder=None; gc.collect(); torch.cuda.empty_cache(); print('METIN',len(J),round(time.time()-t0),'sn',flush=True)
p.transformer.to('cuda'); p.vae.to('cuda'); print('KART',round(torch.cuda.memory_allocated()/1e9,1),'GB',flush=True)
for f,d in J:
    try:
        ref=[Image.open(x).convert('RGB') for x in d.get('ref',[])]
        ref=[r.resize((round(r.width*k/16)*16,round(r.height*k/16)*16),Image.LANCZOS) for r in ref for k in [min(1,1024/max(r.size))]]
        for s in d['tohum']:
            t=time.time(); im=p(prompt=None,prompt_embeds=E[f].to('cuda'),image=ref or None,width=d['w'],height=d['h'],num_inference_steps=d.get('adim',4),guidance_scale=1.0,generator=torch.Generator('cpu').manual_seed(s)).images[0]
            y=f"/content/is/aday/{d['ad']}_{s}.jpg"; im.save(y+'.p','JPEG',quality=95,subsampling=0); os.rename(y+'.p',y); print(d['ad'],s,round(time.time()-t,1),'sn',flush=True)
    except Exception: print('GORSEL HATA',f); traceback.print_exc()
    open(f[:-5]+'.bitti','w').close()
print('GORSEL BITTI',flush=True)
