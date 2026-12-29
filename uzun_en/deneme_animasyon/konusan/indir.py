import sys,time,threading
from huggingface_hub import hf_hub_download, snapshot_download
t=time.time(); de=lambda *a: print(round(time.time()-t),'sn',*a,flush=True); W='/content/w'
def flux(): snapshot_download('black-forest-labs/FLUX.2-klein-4B',ignore_patterns=['flux-2*','*.png','*.jpg']); open('/content/FLUX_TAMAM','w').close(); de('flux')
def gemma(): snapshot_download('Lightricks/gemma-3-12b-it-qat-q4_0-unquantized',local_dir=W+'/gemma'); de('gemma')
def ust(): hf_hub_download('Lightricks/LTX-2.3','ltx-2.3-spatial-upscaler-x2-1.1.safetensors',local_dir=W); de('buyutucu')
def ltx(): hf_hub_download('Lightricks/LTX-2.3','ltx-2.3-22b-distilled-1.1.safetensors',local_dir=W); de('ltx')
flux(); H=[]; T=[threading.Thread(target=lambda f=f: (f(),H.append(1))) for f in (ltx,gemma,ust)]; [x.start() for x in T]; [x.join() for x in T]
if len(H)==3: open('/content/MODEL_TAMAM','w').close(); de('MODEL TAMAM')
else: de('INDIRME HATA')
