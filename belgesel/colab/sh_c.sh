python3 - <<'P'
import time; t=time.time()
from huggingface_hub import snapshot_download
snapshot_download('black-forest-labs/FLUX.2-klein-4B',ignore_patterns=['flux-2*','*.png','*.jpg']); open('/content/FLUX_TAMAM','w').close(); print('flux indi',round(time.time()-t),'sn',flush=True)
P
python3 /content/is/y/gorsel_sunucu.py
