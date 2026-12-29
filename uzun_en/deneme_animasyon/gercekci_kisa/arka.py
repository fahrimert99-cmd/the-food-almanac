"""arka.py : klipleri zaman cizelgesine dizer (1080x1920, 24 kare/sn) ve dogal seslerini tek ize toplar.  Secimler secim.json: {"01":{"klip":"k01_11","bas":4,"ses":1.0}}"""
import cv2,json,subprocess,numpy as np,sys,os,plan
D=os.environ.get('CALISMA','.').rstrip('/')+'/'; S=json.load(open(D+'secim.json')); K=plan.kareler(); SR=48000; O=sys.argv[1] if len(sys.argv)>1 else D+'repo/uzun_en/remotion/public/arka.mp4'
N=round(plan.SON*24); A=np.zeros((round(plan.SON*SR)+SR,2),'f4')
p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s','1080x1920','-r','24','-i','-','-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=yuv420p','-c:v','libx264','-crf','12','-preset','veryfast','-g','12','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',O],stdin=subprocess.PIPE); T=0
for ad,(b,n) in K.items():
    s=S.get(ad,{}); f=D+f"in/klip/{s.get('klip','')}.mp4"; a=s.get('bas',3); L=[]
    if s.get('klip') and os.path.exists(f):
        v=cv2.VideoCapture(f)
        while True:
            ok,k=v.read()
            if not ok: break
            L.append(k)
        g=s.get('ses_klip'); q=s.get('ses_bas',a) if g else a; r=subprocess.run(['ffmpeg','-v','error','-i',D+f'in/klip/{g}.mp4' if g else f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout; x=np.frombuffer(r,'f4').reshape(-1,2)[round(q/24*SR):round((q+n)/24*SR)].copy()   # ses_klip: ses baska klipten (LTX-2.5 bazen sessiz uretiyor)
        if len(x):
            m=min(len(x)//3,round(.06*SR)); x[:m]*=np.linspace(0,1,m)[:,None]; x[-m:]*=np.linspace(1,0,m)[:,None]; i=round(b/24*SR); A[i:i+len(x)]+=x*s.get('ses',1.0)
    elif s.get('gorsel'): L=[cv2.imread(D+s['gorsel'])]*(n+a)
    if not L: L=[np.zeros((1920,1088,3),'u1')]*(n+a)
    if len(L)<a+n: print('KISA',ad,len(L),a+n)
    if s.get('etiket') and L:
        import etiket; L,_=etiket.isle(L,s['etiket'],s.get('etiket_bitis'))
    for i in range(a,a+n):
        k=L[min(i,len(L)-1)]; h,w=k.shape[:2]
        if (w,h)!=(1088,1920): k=cv2.resize(k,(1088,1920),interpolation=cv2.INTER_LANCZOS4)
        if s.get('zum'):   # [baslangic, bitis, merkez x, merkez y]: yavas yaklasma
            z0,z1,cx,cy=s['zum']; q=(i-a)/max(1,n-1); z=z0+(z1-z0)*q; M=np.float32([[z,0,cx*1088*(1-z)],[0,z,cy*1920*(1-z)]]); k=cv2.warpAffine(k,M,(1088,1920),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REPLICATE)
        p.stdin.write(k[:,4:1084].tobytes()); T+=1
p.stdin.close(); p.wait(); import soundfile as sf; sf.write(D+'dogal.wav',A[:round(plan.SON*SR)],SR,subtype='FLOAT'); print('arka',T,'kare, beklenen',N,p.returncode)
