"""gorsel_sunucu.py : /content/is/g/*.json islerini cizer (FLUX.2 klein 4B); /content/g_dur olusunca kapanir"""
import json,torch,time,glob,os,traceback
from PIL import Image
from diffusers import Flux2KleinPipeline
torch.set_grad_enabled(False); [os.makedirs(f'/content/is/{k}',exist_ok=True) for k in ('g','aday')]
while not os.path.exists('/content/FLUX_TAMAM'): time.sleep(2)
t0=time.time(); p=Flux2KleinPipeline.from_pretrained('black-forest-labs/FLUX.2-klein-4B',torch_dtype=torch.bfloat16).to('cuda'); p.set_progress_bar_config(disable=True); print('GORSEL HAZIR',round(time.time()-t0),'sn',flush=True)
while not os.path.exists('/content/g_dur'):
    for f in sorted(glob.glob('/content/is/g/*.json')):
        b=f[:-5]+'.bitti'
        if os.path.exists(b): continue
        try: d=json.load(open(f))
        except Exception: continue
        try:
            ref=[Image.open(x).convert('RGB') for x in d.get('ref',[])]
            ref=[r.resize((round(r.width*k/16)*16,round(r.height*k/16)*16),Image.LANCZOS) for r in ref for k in [min(1,1024/max(r.size))]]
            for s in d['tohum']:
                t=time.time(); im=p(prompt=d['istem'],image=ref or None,width=d['w'],height=d['h'],num_inference_steps=d.get('adim',4),guidance_scale=1.0,max_sequence_length=512,generator=torch.Generator('cpu').manual_seed(s)).images[0]
                y=f"/content/is/aday/{d['ad']}_{s}.jpg"; im.save(y+'.p','JPEG',quality=95,subsampling=0); os.rename(y+'.p',y); print(d['ad'],s,round(time.time()-t,1),'sn',flush=True)
        except Exception: print('GORSEL HATA',f); traceback.print_exc()
        open(b,'w').close()
    time.sleep(1)
print('GORSEL KAPANDI',flush=True)
