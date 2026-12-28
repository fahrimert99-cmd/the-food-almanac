# isler: /content/kre/cizim.json = [[ad, tarif, tohum], ...] -> /content/kre/g/ad.jpg (1344x768)
import torch, json, time, gc
from diffusers import Flux2KleinPipeline
p=Flux2KleinPipeline.from_pretrained('black-forest-labs/FLUX.2-klein-4B',torch_dtype=torch.bfloat16).to('cuda')
for ad,tarif,s in json.load(open('/content/kre/cizim.json')):
    t=time.time(); im=p(prompt=tarif,width=1344,height=768,num_inference_steps=4,guidance_scale=1.0,generator=torch.Generator('cuda').manual_seed(s)).images[0]; im.save(f'/content/kre/g/{ad}.jpg',quality=95); print(ad,round(time.time()-t,1),flush=True)
del p; gc.collect(); torch.cuda.empty_cache()
