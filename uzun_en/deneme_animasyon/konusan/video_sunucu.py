"""video_sunucu.py : /content/is/v/*.json islerinden, verilen sesle konusan klip uretir
LTX-2.3 22B (damitilmis), fp8, agirliklar bellekten karta akitilir. Is: {ad,resim,ses,kare,istem,tohum,w,h,mod,cfg}"""
import json,glob,os,time,hashlib,torch,traceback,logging
logging.basicConfig(level=logging.WARNING)
from ltx_core.loader.registry import ModelRegistry
from ltx_core.loader.placement import RetentionPolicy,Placement
from ltx_core.components.guiders import MultiModalGuiderParams
from ltx_core.quantization.fp8_cast import build_policy
from ltx_pipelines.a2vid_two_stage import A2VidPipelineTwoStage
from ltx_pipelines.utils.blocks import PromptEncoder
from ltx_pipelines.utils.constants import DISTILLED_SIGMAS,DEFAULT_NEGATIVE_PROMPT
from ltx_pipelines.utils.media_io import encode_media_segments
from ltx_pipelines.utils.model_paths import ModelPaths
from ltx_pipelines.utils.types import ImageConditioningInput,OffloadMode
W='/content/w'; dev=torch.device('cuda'); CK=f'{W}/ltx-2.3-22b-distilled-1.1.safetensors'; [os.makedirs(f'/content/is/{k}',exist_ok=True) for k in ('v','klip','metin')]
while not os.path.exists('/content/MODEL_TAMAM'): time.sleep(2)
mp=ModelPaths.from_monolith(CK,f'{W}/gemma'); t0=time.time()
def yol(m): return '/content/is/metin/'+hashlib.sha1(m.encode()).hexdigest()+'.pt'
class Metin:
    def __call__(self,ps,**k):
        E=[p for p in dict.fromkeys(ps) if not os.path.exists(yol(p))]
        if E:
            t=time.time(); pe=PromptEncoder(mp,torch.bfloat16,dev,offload_mode=OffloadMode.DISK)
            for p,o in zip(E,pe(E)): torch.save(o,yol(p))
            print('metin',len(E),round(time.time()-t),'sn',flush=True)
        return [torch.load(yol(p),map_location='cuda',weights_only=False) for p in ps]
kayit=ModelRegistry(placement_policy=RetentionPolicy(active=Placement(torch.device('cpu'),pin_memory=True)))
boru=A2VidPipelineTwoStage(model_paths=mp,distilled_lora=[],spatial_upsampler_path=f'{W}/ltx-2.3-spatial-upscaler-x2-1.1.safetensors',loras=[],device=dev,quantization=build_policy(CK),registry=kayit,offload_mode=OffloadMode.CPU)
boru.prompt_encoder=Metin(); print('VIDEO HAZIR',round(time.time()-t0),'sn',flush=True)
while not os.path.exists('/content/v_dur'):
    H=[]
    for f in sorted(glob.glob('/content/is/v/*.json')):
        if os.path.exists(f[:-5]+'.bitti'): continue
        try: H.append((f,json.load(open(f))))
        except Exception: pass
    if H:
        with torch.inference_mode(): Metin()([d['istem'] for _,d in H]+[DEFAULT_NEGATIVE_PROMPT])
        f,d=H[0]; t=time.time(); torch.cuda.reset_peak_memory_stats()
        try:
            with torch.inference_mode():
                P=MultiModalGuiderParams(cfg_scale=d.get('cfg',1.0),stg_scale=0.0,stg_blocks=[],rescale_scale=d.get('rescale',0.0),modality_scale=d.get('mod',1.0),skip_step=0)
                s,_,_=boru.stream_chunks(prompt=d['istem'],negative_prompt=DEFAULT_NEGATIVE_PROMPT,seed=d['tohum'],height=d['h'],width=d['w'],num_frames=d['kare'],frame_rate=24.0,num_inference_steps=8,video_guider_params=P,images=[ImageConditioningInput.at(d['resim'],0,d.get('guc',1.0),d.get('crf'))],audio_path=d['ses'],audio_max_duration=d['kare']/24.0,stage_1_sigmas=DISTILLED_SIGMAS)
                y=f"/content/is/klip/{d['ad']}.mp4"; encode_media_segments(s,fps=24.0,output_path=y+'.p.mp4',video_chunks_number=None,crf=12,preset='medium'); os.rename(y+'.p.mp4',y)
            print('KLIP',d['ad'],round(time.time()-t),'sn, kart',round(torch.cuda.max_memory_allocated()/1e9,1),'GB',flush=True)
        except Exception: print('KLIP HATA',d['ad'],flush=True); traceback.print_exc()
        open(f[:-5]+'.bitti','w').close(); torch.cuda.empty_cache()
    time.sleep(1)
print('VIDEO KAPANDI',flush=True)
