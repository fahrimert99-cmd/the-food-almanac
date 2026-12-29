"""elbak.py cikti.jpg klip:kare,kare,..:x0,x1,y0,y1 ...  : el/yuz yakin plan levhasi (her satir bir klip)"""
import cv2,numpy as np,sys,os
B=os.path.dirname(os.path.abspath(__file__))+'/'
def F(k):
    v=cv2.VideoCapture(f'{B}klip/{k}.mp4'); L=[]
    while True:
        ok,f=v.read()
        if not ok: return L
        L.append(f)
W=1980; R=[]
for a in sys.argv[2:]:
    k,I,c=a.split(':'); I=[int(i) for i in I.split(',')]; x0,x1,y0,y1=[int(q) for q in c.split(',')]; L=F(k); w=W//len(I); h=round((y1-y0)*w/(x1-x0))
    if h>520: w=round(w*520/h); h=520
    s=np.hstack([cv2.putText(cv2.resize(L[min(i,len(L)-1)][y0:y1,x0:x1],(w,h),interpolation=cv2.INTER_AREA),f'{k} {i}',(4,16),0,.5,(0,255,255),1,cv2.LINE_AA) for i in I]); R.append(np.hstack([s,np.zeros((h,W-s.shape[1],3),'u1')]))
o=np.vstack(R); cv2.imwrite(B+sys.argv[1],o,[1,90]); print(o.shape)
