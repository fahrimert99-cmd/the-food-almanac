"""denet.py V : bitmis videoyu denetler: cekim basina bir kare levhasi (yazilariyla), donuk bolge, sicrama, kesme yerleri"""
import os,sys; B=os.environ.get('CALISMA','.').rstrip('/')+'/'; sys.path.insert(0,B); os.chdir(B)
import subprocess,sys,numpy as np,cv2,cekim as T
V=sys.argv[1]; f=f'{V}/flow_kisa.mp4'; W=180; K=T.kareler(V)
b=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf',f'crop=1080:640:0:560,scale={W}:106:flags=area,format=gray','-f','rawvideo','-'],capture_output=True); assert not b.stderr,b.stderr[:300]
v=np.frombuffer(b.stdout,'u1').reshape(-1,106,W).astype('f4'); d=np.abs(np.diff(v,axis=0)).mean((1,2)); print('kare',len(v),'beklenen',round(T.C[V][0]*24))
r=0; S=[]
for i,x in enumerate(d):
    r=r+1 if x<.04 else 0
    if r==6: S.append(i-4)
print('donuk (6+ kare):',S)
for ad,(a,n) in K.items():
    q=d[a:a+n-1]; m=np.median(q); j=[(a+i+1,round(float(x),1)) for i,x in enumerate(q) if x>max(7*m,8)]
    if j: print('sicrama?',ad,j[:6])
print('zayif kesme:',[(ad,round(float(d[a-1]),1)) for ad,(a,n) in K.items() if a>0 and d[a-1]<=1.2])
c=cv2.VideoCapture(f); F={}; ist={a+n//2:ad for ad,(a,n) in K.items()}; i=0
while True:
    ok,k=c.read()
    if not ok: break
    if i in ist: F[ist[i]]=cv2.resize(k,(280,498),interpolation=cv2.INTER_AREA)
    i+=1
L=[F[a] for a in K]; s=7
while len(L)%s: L.append(np.zeros_like(L[0]))
cv2.imwrite(f'lev/son_{V}.jpg',np.vstack([np.hstack(L[j:j+s]) for j in range(0,len(L),s)]),[1,87])
