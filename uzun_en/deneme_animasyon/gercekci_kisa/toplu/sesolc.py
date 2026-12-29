"""sesolc.py KLASOR... : kliplerin dogal ses duzeyi (dB RMS, tepe)"""
import subprocess,sys,glob,os,numpy as np,concurrent.futures as cf
def ol(f):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-af','highpass=f=90,lowpass=f=13000','-f','f32le','-ac','1','-ar','24000','-'],capture_output=True).stdout,'f4')
    return os.path.basename(f)[:-4],round(float(20*np.log10(np.sqrt((x**2).mean())+1e-7)),0) if len(x) else -999,round(float(20*np.log10(np.abs(x).max()+1e-7)),0) if len(x) else -999
F=[f for a in sys.argv[1:] for f in sorted(glob.glob(a))]
with cf.ThreadPoolExecutor(4) as e: R=list(e.map(ol,F))
print('SESLI',[r for r in R if r[1]>-45]); print('SESSIZ',[r[0] for r in R if r[1]<=-45])
