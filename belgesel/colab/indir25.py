"""indir25.py : LTX-2.5 dosyalarini (71 GB, L4'te ~3,5 dk) /content/w/ltx25 altina indirir; aria2c ister (apt-get install aria2).
Resmi sayfa (Lightricks/LTX-2.5) kullanici onayi ister; lisans kopyalamaya izin verdigi icin herkese acik kopyalardan alinir ve
her dosyanin parmak izi (sha256) resmi listeyle karsilastirilir. "FARKLI!" yazarsa o dosyayi kullanma."""
import json,os,subprocess,sys,time,urllib.request,concurrent.futures as cf
t=time.time(); W='/content/w/ltx25/'; de=lambda *a: print(round(time.time()-t),'sn',*a,flush=True); KOPYA=('unsloth/LTX-2.5-GGUF','yuvraj108c/LTX-2.5')
F=['vae/ltx-2.5-audio-vae-bf16.safetensors','vae/ltx-2.5-video-vae-bf16.safetensors','latent_upscale_models/ltx-2.5-latent-spatial-upscaler-x2-bf16-1.0.safetensors',
   'text_encoders/gemma4-12b-with-proj-ltx-2.5-bf16.safetensors','diffusion_models/ltx-2.5-22b-distilled-transformer-bf16.safetensors']
def bilgi(r): return json.load(urllib.request.urlopen(f'https://huggingface.co/api/models/{r}?blobs=true',timeout=30))
def liste():
    R={s['rfilename']:(s.get('size'),(s.get('lfs') or {}).get('sha256')) for s in bilgi('Lightricks/LTX-2.5')['siblings']}; D={r:bilgi(r) for r in KOPYA}; L=[]
    for f in F:
        b,h=R[f]; r,n=next((r,s['rfilename']) for r in KOPYA for s in D[r]['siblings'] if (s.get('lfs') or {}).get('sha256')==h); L.append((f,f"https://huggingface.co/{r}/resolve/{D[r]['sha']}/{n}",b,h))
    return L
def indir(a):
    f,u,b,_=a; y=W+f; os.makedirs(os.path.dirname(y),exist_ok=True)
    for _ in range(3):
        subprocess.run(['aria2c','-q','-c','-x16','-s16','-k8M','--file-allocation=none','--allow-overwrite=true','-d',os.path.dirname(y),'-o',os.path.basename(y),u])
        if os.path.exists(y) and os.path.getsize(y)==b: de(f,round(b/1e9,1),'GB'); return True
    return False
def iz(a): return a[0],subprocess.run(['sha256sum',W+a[0]],capture_output=True,text=True).stdout.split(' ')[0]==a[3]
if __name__=='__main__':
    L=liste()
    if '--liste' in sys.argv: [print(f,u.split('/')[3],round(b/1e9,2),'GB') for f,u,b,_ in L]; sys.exit()
    with cf.ThreadPoolExecutor(5) as ex: T=list(ex.map(indir,L))
    if not all(T): sys.exit('INDIRME HATA')
    open('/content/MODEL_TAMAM','w').close(); de('MODEL TAMAM')
    with cf.ThreadPoolExecutor(5) as ex:
        for f,o in ex.map(iz,L): de('parmak izi',f,'resmi ile ayni' if o else 'FARKLI!')
