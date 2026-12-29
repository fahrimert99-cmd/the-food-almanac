"""soluk.py giris cikis x0 x1 y0 y1 [doygunluk] : bolgedeki kirmizi eti cig tavuk pembesine ceker (yumusak maske)"""
import cv2,numpy as np,sys,subprocess,os
B=os.path.dirname(os.path.abspath(__file__))+'/klip/'; g,c=sys.argv[1:3]; x0,x1,y0,y1=[int(a) for a in sys.argv[3:7]]; ds=float(sys.argv[7]) if len(sys.argv)>7 else .55
v=cv2.VideoCapture(f'{B}{g}.mp4'); w,h=int(v.get(3)),int(v.get(4)); M=np.zeros((h,w),'f4'); M[y0:y1,x0:x1]=1; M=cv2.GaussianBlur(M,(0,0),28)
p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x{h}','-r','24','-i','-','-c:v','libx264','-crf','10','-preset','veryfast','-pix_fmt','yuv420p',f'{B}{c}.mp4'],stdin=subprocess.PIPE); n=0
while True:
    ok,f=v.read()
    if not ok: break
    H=cv2.cvtColor(f.astype('f4')/255,cv2.COLOR_BGR2HSV); hu=H[...,0]; s=H[...,1]; r=np.clip(1-np.minimum(hu,360-hu)/28,0,1)*np.clip((s-.18)/.2,0,1); m=cv2.GaussianBlur(r,(0,0),6)*M
    H[...,1]=s*(1-m*(1-ds)); H[...,2]=np.clip(H[...,2]*(1+m*.10),0,1); o=cv2.cvtColor(H,cv2.COLOR_HSV2BGR); p.stdin.write((np.clip(o,0,1)*255+.5).astype('u1').tobytes()); n+=1
p.stdin.close(); p.wait(); print(c,n,'kare')
