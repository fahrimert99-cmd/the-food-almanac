"""bak.py cikti.jpg KARE_SAYISI GENISLIK klip... : her klipten esit aralikli kareler (satir basina bir klip); kullanilacak bolumu gosterir"""
import sys,cv2,numpy as np
o,n,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); R=[]
for k in sys.argv[4:]:
    v=cv2.VideoCapture(f'klip/{k}.mp4'); F=[]
    while True:
        ok,f=v.read()
        if not ok: break
        F.append(f)
    h=round(w*1920/1088); s=[]
    for i in np.linspace(0,len(F)-1,n).round().astype(int):
        q=cv2.resize(F[i],(w,h),interpolation=cv2.INTER_AREA); cv2.rectangle(q,(0,0),(w,17),(0,0,0),-1); cv2.putText(q,f'{k} {i}/{len(F)}',(2,13),0,.42,(0,255,255),1,cv2.LINE_AA); s.append(q)
    R.append(np.hstack(s))
cv2.imwrite(o,np.vstack(R),[1,88]); print(np.vstack(R).shape)
