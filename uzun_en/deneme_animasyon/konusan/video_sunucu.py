"""video_sunucu.py : /content/is/v/*.json islerinden klip uretir (LTX-2.3 22B damitilmis, fp8, agirliklar bellekten karta akitilir; LTX=2.5 ortam degiskeniyle yeni surum).
Is: {ad,resim,kare(8k+1),istem,tohum,w,h[,ses][,mod][,cfg][,fps][,guc]}. "ses" verilirse karakter o sesle konusur; verilmezse klip kendi dogal sesini de uretir."""
import json,glob,os,time,hashlib,torch,traceback,logging
logging.basicConfig(level=logging.WARNING)
from ltx_core.loader.registry import ModelRegistry
from ltx_core.loader.placement import RetentionPolicy,Placement
from ltx_core.components.guiders import MultiModalGuiderParams
from ltx_core.quantization.fp8_cast import build_policy
from ltx_pipelines.a2vid_two_stage import A2VidPipelineTwoStage
from ltx_pipelines.distilled import DistilledPipeline
from ltx_pipelines.utils.blocks import PromptEncoder
from ltx_pipelines.utils.constants import DISTILLED_SIGMAS,DEFAULT_NEGATIVE_PROMPT
from ltx_pipelines.utils.media_io import encode_media_segments
from ltx_pipelines.utils.model_paths import ModelPaths
from ltx_pipelines.utils.types import ImageConditioningInput,OffloadMode
W='/content/w'; dev=torch.device('cuda'); S25=os.environ.get('LTX','2.3')=='2.5'; Y=f'{W}/ltx25/'; CK=Y+'diffusion_models/ltx-2.5-22b-distilled-transformer-bf16.safetensors' if S25 else f'{W}/ltx-2.3-22b-distilled-1.1.safetensors'; [os.makedirs(f'/content/is/{k}',exist_ok=True) for k in ('v','klip','metin')]
while not os.path.exists('/content/MODEL_TAMAM'): time.sleep(2)
mp=ModelPaths.from_split(transformer_path=CK,text_encoder_path=Y+'text_encoders/gemma4-12b-with-proj-ltx-2.5-bf16.safetensors',video_vae_path=Y+'vae/ltx-2.5-video-vae-bf16.safetensors',audio_vae_path=Y+'vae/ltx-2.5-audio-vae-bf16.safetensors') if S25 else ModelPaths.from_monolith(CK,f'{W}/gemma'); B={}
UST=Y+'latent_upscale_models/ltx-2.5-latent-spatial-upscaler-x2-bf16-1.0.safetensors' if S25 else f'{W}/ltx-2.3-spatial-upscaler-x2-1.1.safetensors'
def yol(m): return '/content/is/metin/'+hashlib.sha1(m.encode()).hexdigest()+'.pt'
class Metin:   # tarifleri bir kez okur, diske yazar
    def __call__(self,ps,**k):
        E=[p for p in dict.fromkeys(ps) if not os.path.exists(yol(p))]
        if E:
            t=time.time(); pe=PromptEncoder(mp,torch.bfloat16,dev,offload_mode=OffloadMode.DISK if B else OffloadMode.CPU)   # ilk toplu okumada bellek bos: cok daha hizli
            import gc,ltx_pipelines.utils.blocks.prompt_encoder as PE   # okuyucu bir kez yuklenir (~110 sn), tarifler 8'erli okunur (12 ve ustu L4 bellegini tasirdi)
            with pe._text_encoder_ctx() as te, PE.gpu_model(pe._build_embeddings_processor(),alloc_trim_strategy=pe._alloc_trim_strategy) as ep:
                for i in range(0,len(E),8):
                    G=E[i:i+8]; R=te.encode(G)
                    while R:
                        hs,m=R.pop(0); o=ep.process_hidden_states(hs,m); torch.save(o,yol(G[len(G)-len(R)-1])); del hs,m,o
                    del R; gc.collect(); torch.cuda.empty_cache()
            print('metin',len(E),round(time.time()-t),'sn',flush=True)
        return [torch.load(yol(p),map_location='cuda',weights_only=False) for p in ps]
OR=dict(model_paths=mp,spatial_upsampler_path=UST,loras=[],device=dev,quantization=build_policy(CK),offload_mode=OffloadMode.CPU,registry=ModelRegistry(placement_policy=RetentionPolicy(active=Placement(torch.device('cpu'),pin_memory=True))))
def boru(k):
    if k not in B: B[k]=A2VidPipelineTwoStage(distilled_lora=[],**OR) if k=='ses' else DistilledPipeline(**OR); B[k].prompt_encoder=Metin()
    return B[k]
def uret(d,y):
    fps=float(d.get('fps',24)); im=[ImageConditioningInput.at(d['resim'],0,d.get('guc',1.0),d.get('crf'))] if d.get('resim') else []; O=dict(prompt=d['istem'],seed=d['tohum'],height=d['h'],width=d['w'],num_frames=d['kare'],frame_rate=fps,images=im)
    if d.get('ses'):
        P=MultiModalGuiderParams(cfg_scale=d.get('cfg',1.0),stg_scale=0.0,stg_blocks=[],rescale_scale=0.0,modality_scale=d.get('mod',1.0),skip_step=0)
        s,_,_=boru('ses').stream_chunks(negative_prompt=DEFAULT_NEGATIVE_PROMPT,num_inference_steps=8,video_guider_params=P,audio_path=d['ses'],audio_max_duration=d['kare']/fps,stage_1_sigmas=DISTILLED_SIGMAS,**O)
    else: s,_,_=boru('dogal').stream_chunks(**O)
    encode_media_segments(s,fps=fps,output_path=y,video_chunks_number=None,crf=12,preset='medium')
print('VIDEO HAZIR',flush=True)
while not os.path.exists('/content/v_dur'):
    H=[]
    for f in sorted(glob.glob('/content/is/v/*.json')):
        if os.path.exists(f[:-5]+'.bitti'): continue
        try: H.append((f,json.load(open(f))))
        except Exception: pass
    if H:
        with torch.inference_mode(): Metin()([d['istem'] for _,d in H]+([DEFAULT_NEGATIVE_PROMPT] if any(d.get('ses') for _,d in H) else []))
        f,d=H[0]; t=time.time(); torch.cuda.reset_peak_memory_stats(); y=f"/content/is/klip/{d['ad']}.mp4"
        try:
            with torch.inference_mode(): uret(d,y+'.p.mp4')
            os.rename(y+'.p.mp4',y); print('KLIP',d['ad'],round(time.time()-t),'sn, kart',round(torch.cuda.max_memory_allocated()/1e9,1),'GB',flush=True)
        except Exception: print('KLIP HATA',d['ad'],flush=True); traceback.print_exc()
        open(f[:-5]+'.bitti','w').close(); torch.cuda.empty_cache()
    time.sleep(1)
print('VIDEO KAPANDI',flush=True)
