"""sonbak.py KOD : bitmis videodan cekim basina 3 kare (basi, ortasi, sonu) -> lev/sb_KOD_*.jpg ; yazilar ve kesme yerleri bir arada gorulur"""
import cv2,numpy as np,sys,cekim as T
V=sys.argv[1]; K=T.kareler(V); I=[]
for a,(b,n) in K.items(): I+=[(b+2,a),(b+n//2,a),(b+n-3,a)]
D=dict(I); v=cv2.VideoCapture(f'{V}/flow_kisa.mp4'); F=[]; i=0
while True:
    ok,k=v.read()
    if not ok: break
    if i in D: k=cv2.resize(k,(247,439),interpolation=cv2.INTER_AREA); cv2.putText(k,f'{D[i]} {i}',(4,434),0,.45,(0,255,255),1,cv2.LINE_AA); F.append(k)
    i+=1
while len(F)%24: F.append(np.zeros_like(F[0]))
for s in range(0,len(F),24): cv2.imwrite(f'lev/sb_{V}_{s//24}.jpg',np.vstack([np.hstack(F[s+j:s+j+8]) for j in (0,8,16)]),[1,90])
print(len(F)//24,'levha')
