"""yaziprova.py KOD [cekim,..] : basliklarin yuze binip binmedigini gorur; arka_KOD.mp4 + props.json'dan cekim basina bir tek kare cizer -> lev/yp_KOD.jpg"""
import subprocess,sys,os,json,cv2,numpy as np,cekim as T,yazi
from concurrent.futures import ThreadPoolExecutor
V=sys.argv[1]; B=os.path.dirname(os.path.abspath(__file__))+'/'; K=T.kareler(V); se=sys.argv[2].split(',') if len(sys.argv)>2 else list(K); br=open(B+'../g25/tarayici').read().strip(); os.makedirs(B+'lev/yp',exist_ok=True)
Y=[(x[0]*24,bool(x[1])) for x in yazi.Y[V]]
def kare(a):   # basligin tam gorundugu kare
    b,n=K[a]; s=[y for y,v in Y if v and b-1<=y+14<b+n-6]; return int(max(b+n//2,(s[0]+16) if s else 0)) if not s or s[0]+16<b+n-4 else b+n//2
def ciz(a):
    f=kare(a); y=f'{B}lev/yp/{V}_{a}.jpg'; subprocess.run(['./node_modules/.bin/remotion','still','src/indexKisa.tsx','Kisa',y,f'--frame={f}',f'--props={B}{V}/props.json','--image-format=jpeg','--log=error','--browser-executable='+br],cwd=B+'remotion',capture_output=True,timeout=55); k=cv2.resize(cv2.imread(y),(247,439),interpolation=cv2.INTER_AREA); return cv2.putText(k,f'{a} {f}',(4,434),0,.45,(0,255,255),1,cv2.LINE_AA)
with ThreadPoolExecutor(3) as X: L=list(X.map(ciz,se))
while len(L)%8: L.append(np.zeros_like(L[0]))
cv2.imwrite(f'{B}lev/yp_{V}.jpg',np.vstack([np.hstack(L[j:j+8]) for j in range(0,len(L),8)]),[1,90]); print(len(se))
