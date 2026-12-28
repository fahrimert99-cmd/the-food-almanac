"""l4_hazirla.py N : Wan modelinin N. yarisini (1/2) hizlandirma LoRA'siyla birlestirir, 8 bit olarak diske yazar (bellek icin tek tek)."""
import torch, sys, gc, time
from diffusers import WanImageToVideoPipeline, WanTransformer3DModel
from safetensors.torch import save_file
torch.set_grad_enabled(False); n=int(sys.argv[1]); bf=torch.bfloat16; t0=time.time()
P=WanImageToVideoPipeline.from_pretrained('Wan-AI/Wan2.2-I2V-A14B-Diffusers',text_encoder=None,tokenizer=None,vae=None,transformer_2=None,torch_dtype=bf,
  transformer=WanTransformer3DModel.from_pretrained('cbensimon/Wan2.2-I2V-A14B-bf16-Diffusers',subfolder=['transformer','transformer_2'][n-1],torch_dtype=bf))
P.load_lora_weights('Kijai/WanVideo_comfy',weight_name='Lightx2v/lightx2v_I2V_14B_480p_cfg_step_distill_rank128_bf16.safetensors',adapter_name='l')
P.transformer.fuse_lora(lora_scale=[3.0,1.0][n-1],adapter_names=['l']); P.transformer.unload_lora(); gc.collect()
P.transformer.enable_layerwise_casting(storage_dtype=torch.float8_e4m3fn,compute_dtype=bf); gc.collect()
S={k:v.contiguous() for k,v in P.transformer.state_dict().items()}; save_file(S,f'/content/kre/t{n}.safetensors'); print('HAZIR',n,len(S),sorted({str(v.dtype) for v in S.values()}),round(time.time()-t0),'sn',flush=True)
