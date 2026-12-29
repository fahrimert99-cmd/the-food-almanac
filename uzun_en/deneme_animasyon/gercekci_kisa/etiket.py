"""etiket.py : iki damlayi izler, ustlerine marka etiketi koyar; damlalar birlesince etiketler soner"""
import os,cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../assets/font/Inter-ExtraBold.otf')
def hap(m,p=2):
    f=ImageFont.truetype(F,46*p); w=int(f.getlength(m)); W,H=(w+108*p),88*p; im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im); d.rounded_rectangle((0,0,W-1,H-1),radius=H//2,fill=(27,42,68,240)); r=11*p; d.ellipse((30*p,H//2-r,30*p+2*r,H//2+r),fill=(226,176,72,255)); d.text((72*p,H/2),m,font=f,fill=(255,255,255,255),anchor='lm'); return im.resize((W//p,H//p),Image.LANCZOS)
def leke(m):
    m=cv2.morphologyEx(m.astype('u1'),cv2.MORPH_CLOSE,np.ones((25,25),'u1')); n,l,s,c=cv2.connectedComponentsWithStats(m)
    if n<2: return None
    i=1+int(np.argmax(s[1:,4])); return (c[i][0],s[i][1],s[i][2],s[i][4]) if s[i][4]>4000 else None   # merkez x, ust y, genislik, alan
def isle(L,ad=('ALLIINASE','ALLIIN'),bitis=None):   # bitis: etiketlerin sonecegi kare (verilmezse damlalar yaklasinca)
    A,B=hap(ad[0]),hap(ad[1]); O=[]; pa=pb=None; son=None; R=[]
    for i,k in enumerate(L):
        h=cv2.cvtColor(k,cv2.COLOR_BGR2HSV).astype(int); y=slice(500,1500); H,S,V=h[y,:,0],h[y,:,1],h[y,:,2]
        a=leke((H>8)&(H<34)&(S>110)&(V>70)); b=leke((S<60)&(V>150)); R.append((a,b))
    ayrik=[bool(a and b and abs(a[0]-b[0])>.5*(a[2]+b[2])*.92) for a,b in R]; bit=bitis or next((i for i in range(3,len(L)) if not ayrik[i]),len(L)); print('birlesme karesi',bit,'/',len(L))
    for i,k in enumerate(L):
        op=min(1,max(0,(i-3)/7))*min(1,max(0,(bit+2-i)/7)); a,b=R[min(i,bit-1)]
        if op>0 and a and b:
            sab=lambda e,y: np.array([y[0] if e is None or abs(y[0]-e[0])<40 else e[0],y[1] if e is None or abs(y[1]-e[1])<8 else e[1]],float)   # temas baslayinca leke bolunuyor: ani kaymayi yok say
            pa=sab(pa,a) if pa is None else pa*.7+sab(pa,a)*.3; pb=sab(pb,b) if pb is None else pb*.7+sab(pb,b)*.3
            im=Image.fromarray(cv2.cvtColor(k,cv2.COLOR_BGR2RGB)).convert('RGBA'); U=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(U)
            for q,p,dy in ((A,pa,150),(B,pb,150)):
                x,y=p[0],p[1]+500; X=int(np.clip(x-q.width/2,30,k.shape[1]-30-q.width)); Y=int(y-dy-q.height); d.line((x,Y+q.height,x,y-14),fill=(255,255,255,210),width=4); d.ellipse((x-7,y-20,x+7,y-6),fill=(255,255,255,230)); U.alpha_composite(q,(X,Y))
            U.putalpha(U.getchannel('A').point(lambda v: int(v*op))); im.alpha_composite(U); k=cv2.cvtColor(np.array(im.convert('RGB')),cv2.COLOR_RGB2BGR)
        O.append(k)
    return O,bit
if __name__=='__main__':
    D=os.environ.get('CALISMA','.').rstrip('/')+'/'; k=cv2.imread(D+'sec/s04.jpg'); O,b=isle([k]*12); cv2.imwrite(D+'on/e04.jpg',cv2.resize(O[10],(360,635)))
