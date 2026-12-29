# isci: /content/is/*.sh islerini calistirir; /content/dur olusana kadar oturum mesgul kalir
import os,time,subprocess,glob
os.makedirs('/content/is',exist_ok=True); E=dict(os.environ); E.pop('MPLBACKEND',None); E['PYTORCH_CUDA_ALLOC_CONF']='expandable_segments:True'; E['PYTHONUNBUFFERED']='1'; E['HF_HUB_DISABLE_PROGRESS_BARS']='1'
while not os.path.exists('/content/dur'):
    try:
        for f in sorted(glob.glob('/content/is/*.sh')):
            if os.path.exists(f+'.log'): continue
            subprocess.Popen(['bash',f],stdout=open(f+'.log','w'),stderr=subprocess.STDOUT,env=E,start_new_session=True)
        time.sleep(2)
    except KeyboardInterrupt: pass
