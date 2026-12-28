# Colab A100: kurulum + buyuk modeli arka planda indir
import subprocess, sys, os
os.makedirs('/content/kre/g',exist_ok=True); os.makedirs('/content/kre/k',exist_ok=True)
print(subprocess.run('nvidia-smi --query-gpu=name,memory.total --format=csv,noheader; free -g | sed -n 2p; df -h /content | tail -1',shell=True,capture_output=True,text=True).stdout)
print(subprocess.run([sys.executable,'-m','pip','install','-q','diffusers==0.41.0','peft==0.21.3','accelerate','ftfy','sentencepiece','imageio-ffmpeg','hf_transfer'],capture_output=True,text=True).stderr[-800:])
open('/content/kre/indir.py','w').write('''
from huggingface_hub import snapshot_download, hf_hub_download
snapshot_download('cbensimon/Wan2.2-I2V-A14B-bf16-Diffusers',allow_patterns=['transformer/*','transformer_2/*'])
snapshot_download('Wan-AI/Wan2.2-I2V-A14B-Diffusers',ignore_patterns=['transformer/*','transformer_2/*','*.mp4','assets/*'])
hf_hub_download('Kijai/WanVideo_comfy','Lightx2v/lightx2v_I2V_14B_480p_cfg_step_distill_rank128_bf16.safetensors')
print('INDIRILDI',flush=True)
''')
P=subprocess.Popen([sys.executable,'/content/kre/indir.py'],stdout=open('/content/kre/indir.log','w'),stderr=subprocess.STDOUT); print('indirme',P.pid)
