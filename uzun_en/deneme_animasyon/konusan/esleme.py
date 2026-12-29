"""esleme.py : /content/is/klip/*.mp4 icin agiz-ses uyumu olcer (SyncNet): kayma (kare) ve guven"""
import sys,os,glob,json,subprocess,time,types; R='/content/syncnet_python'; sys.path.insert(0,R); os.chdir(R)
import numpy as np
for a,t in (('int',int),('float',float),('bool',bool),('object',object)):
    if a not in np.__dict__: setattr(np,a,t)
import cv2,torch
from scipy.signal import medfilt
from detectors import S3FD
from SyncNetInstance import SyncNetInstance
S=SyncNetInstance(); S.loadParameters('data/syncnet_v2.model'); F=S3FD(device='cuda'); print('OLCUM HAZIR',flush=True)
def olc(f,a=0,n=None):
    ad=os.path.basename(f)[:-4]; g=f'/content/olc_{ad}_{a}'; c=cv2.VideoCapture(f); L=[]
    while True:
        ok,k=c.read()
        if not ok: break
        L.append(k)
    L=L[a:a+n] if n else L[a:]; B=[]
    for k in L:
        s=640/k.shape[1]; d=F.detect_faces(cv2.cvtColor(cv2.resize(k,None,fx=s,fy=s),cv2.COLOR_BGR2RGB),conf_th=.8,scales=[1.0]); B.append(max((x[:4]/s for x in d),key=lambda b:(b[2]-b[0])*(b[3]-b[1])) if len(d) else (B[-1] if B else None))
    i0=next(i for i,b in enumerate(B) if b is not None); B=np.array([b if b is not None else B[i0] for b in B]); m=lambda v: medfilt(v,min(13,len(v)-1+len(v)%2))
    s=m(np.maximum(B[:,3]-B[:,1],B[:,2]-B[:,0])/2); y=m((B[:,1]+B[:,3])/2); x=m((B[:,0]+B[:,2])/2); cs=.4; w=cv2.VideoWriter(g+'.avi',cv2.VideoWriter_fourcc(*'MJPG'),24,(224,224))
    for k,bs,yy,xx in zip(L,s,y,x):
        p=int(bs*(1+2*cs)); k=np.pad(k,((p,p),(p,p),(0,0)),'constant',constant_values=110); yy+=p; xx+=p; w.write(cv2.resize(k[int(yy-bs):int(yy+bs*(1+2*cs)),int(xx-bs*(1+cs)):int(xx+bs*(1+cs))],(224,224)))
    w.release(); subprocess.run(['ffmpeg','-y','-v','error','-i',g+'.avi','-ss',str(a/24),'-t',str(len(L)/24),'-i',f,'-map','0:v','-map','1:a','-r','25','-c:v','mjpeg','-q:v','2','-c:a','pcm_s16le','-ar','16000','-ac','1',g+'_25.avi'],check=True)
    o=types.SimpleNamespace(tmp_dir='/content/olc_tmp',reference=f'{ad}_{a}',batch_size=20,vshift=12); k,c,_=S.evaluate(o,videofile=g+'_25.avi'); return int(k),round(float(c),2)
PAR=dict(A=[(0,69)],B=[(6,50),(62,57)],C=[(6,42),(53,40)])
while not os.path.exists('/content/o_dur'):
    for f in sorted(glob.glob('/content/is/klip/*.mp4')):
        j=f[:-4]+'.json'
        if '.p.' in f or os.path.exists(j): continue
        ad=os.path.basename(f)[:-4]; r={}
        try: r['tum']=olc(f)
        except Exception as e: r['tum']=repr(e)[:200]
        for a,n in PAR.get(ad.lstrip('df')[0],[]):
            try: r[f'{a}+{n}']=olc(f,a,n)
            except Exception as e: r[f'{a}+{n}']=repr(e)[:120]
        json.dump(r,open(j,'w')); print('OLCUM',ad,r,flush=True)
    time.sleep(2)
