"""yavas.py giris cikis bas son kare [don] : (don: bas..son..bas gidip gelen yumusak hareket, comelme gibi) klibin [bas..son] arasini optik akisla kare sayisina yayar (yavaslatma; tava kaymasi gibi hatalari disarida birakir)"""
import cv2,numpy as np,sys,subprocess,os
B=os.path.dirname(os.path.abspath(__file__))+'/klip/'; g,c,a,b,n=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
v=cv2.VideoCapture(f'{B}{g}.mp4'); L=[]
while True:
    ok,f=v.read()
    if not ok: break
    L.append(f)
L=L[a:b+1]; h,w=L[0].shape[:2]; X,Y=np.meshgrid(np.arange(w,dtype='f4'),np.arange(h,dtype='f4')); D=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); G=[cv2.cvtColor(f,cv2.COLOR_BGR2GRAY) for f in L]; K={}
def ara(i,t):
    if t<.02: return L[i]
    if t>.98: return L[i+1]
    if i not in K: K.clear(); K[i]=(D.calc(G[i],G[i+1],None),D.calc(G[i+1],G[i],None))
    f,r=K[i]; A=cv2.remap(L[i],X-t*f[...,0],Y-t*f[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE); C=cv2.remap(L[i+1],X-(1-t)*r[...,0],Y-(1-t)*r[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    return cv2.addWeighted(A,1-t,C,t,0)
p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x{h}','-r','24','-i','-','-c:v','libx264','-crf','10','-preset','veryfast','-pix_fmt','yuv420p',f'{B}{c}.mp4'],stdin=subprocess.PIPE)
for j in range(n):
    q=(len(L)-1)*float((1+np.cos(2*np.pi*j/(n-1)))/2 if len(sys.argv)>6 else j/(n-1)); i=min(int(q),len(L)-2); p.stdin.write(ara(i,q-i).tobytes())
p.stdin.close(); p.wait(); print(c,n,'kare')
