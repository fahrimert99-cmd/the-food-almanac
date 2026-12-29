"""kurgu.py V [adim...] : V/secim.json + klip/*.mp4 + V/kisa_*.wav -> bitmis Shorts.  adimlar: arka ses props miks render bitir (varsayilan hepsi)
secim.json: {"t01":{"klip":"t01_7","bas":3,"db":-25,"zum":[1,1.05,.5,.5],"ses_klip":"t01_8","ses_bas":0}}   db: cekimin dogal ses hedefi (dB, RMS)"""
import cv2,json,subprocess,numpy as np,sys,os,soundfile as sf
B=os.environ.get('CALISMA','.').rstrip('/')+'/'; sys.path.insert(0,B); import cekim as T,yazi
R=B+'remotion/'   # uzun_en/remotion kopyasi: npm ci yapilmis, public/fonts dolu; SR=48000; V=sys.argv[1]; D=B+V+'/'; AD=sys.argv[2:] or ['arka','ses','props','miks','render','bitir']
S=json.load(open(D+'secim.json')) if os.path.exists(D+'secim.json') else {}; K=T.kareler(V); SON=T.C[V][0]; N=round(SON*24); FF=['ffmpeg','-y','-v','error']
def oku(f):
    v=cv2.VideoCapture(f); L=[]
    while True:
        ok,k=v.read()
        if not ok: return L
        L.append(k)
if 'arka' in AD:
    p=subprocess.Popen(FF+['-f','rawvideo','-pix_fmt','bgr24','-s','1080x1920','-r','24','-i','-','-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=yuv420p','-c:v','libx264','-crf','12','-preset','veryfast','-g','12','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',f'{R}public/arka_{V}.mp4'],stdin=subprocess.PIPE); n0=0
    for ad,(b,n) in K.items():
        s=S.get(ad,{}); a=s.get('bas',3); L=oku(f"{B}klip/{s['klip']}.mp4") if s.get('klip') else [np.zeros((1920,1088,3),'u1')]*(n+a)
        if len(L)<a+n: print('KISA',ad,len(L),a+n)
        for i in range(a,a+n):
            k=L[min(i,len(L)-1)]
            if s.get('kay'): d=s['kay']; k=np.concatenate([np.repeat(cv2.GaussianBlur(k[:9],(1,9),0)[:1],d,0),k[:-d]])   # konuyu asagi kaydirir (ust zemin duz)
            if s.get('zum'):
                z0,z1,cx,cy=s['zum']; q=(i-a)/max(1,n-1); z=z0+(z1-z0)*q; M=np.float32([[z,0,cx*1088*(1-z)],[0,z,cy*1920*(1-z)]]); k=cv2.warpAffine(k,M,(1088,1920),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REPLICATE)
            p.stdin.write(k[:,4:1084].tobytes()); n0+=1
    p.stdin.close(); p.wait(); print('arka',n0,'kare, beklenen',N)
if 'ses' in AD:
    A=np.zeros((round(SON*SR)+SR,2),'f4'); O=[]
    for ad,(b,n) in K.items():
        s=S.get(ad,{}); 
        if not s.get('klip'): continue
        a=s.get('bas',3); g=s.get('ses_klip'); q=s.get('ses_bas',a) if g else a
        x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f"{B}klip/{g or s['klip']}.mp4",'-af','highpass=f=90,lowpass=f=13000','-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout,'f4').reshape(-1,2)[round(q/24*SR):round((q+n)/24*SR)].copy(); h0=round(n/24*SR)
        while SR*.6<len(x)<h0-SR*.05:   # ses kisa kaldiysa yumusak gecisle basa sarar
            g0=round(.2*SR); r0=np.linspace(0,1,g0)[:,None]; x=np.concatenate([x[:-g0],x[-g0:]*(1-r0)+x[:g0]*r0,x[g0:]])[:max(h0,len(x)-g0) if len(x)*2-g0>h0 else None][:h0]
        if not len(x): continue
        r=20*np.log10(np.sqrt((x**2).mean())+1e-7); t=20*np.log10(np.abs(x).max()+1e-7); h=s.get('db',-40); c=min(h-r,14); c=min(c,-1.5-t) if t+c>-1.5 else c; O.append((ad,round(r),round(r+c)))
        m=min(len(x)//3,round(.06*SR)); x[:m]*=np.linspace(0,1,m)[:,None]; x[-m:]*=np.linspace(1,0,m)[:,None]; i=round(b/24*SR); A[i:i+len(x)]+=x*10**(c/20)
    sf.write(D+'dogal.wav',A[:round(SON*SR)],SR,subtype='FLOAT'); print('dogal ses (olculen -> son dB)',O)
if 'props' in AD:
    v=json.load(open(D+'kisa_props.json')); L=yazi.Y[V]; P=[]
    for i,(b,sat,vu,no,et) in enumerate(L):
        q=dict(satirlar=sat) if sat else None
        if q and vu: q['vurgu']=vu
        if q and no: q['not']=no
        P.append(dict(gorsel='kisa/01',bas=b,son=L[i+1][0] if i+1<len(L) else SON,kutu=None,odak=50,etiket=et,baslik=q,dikey=True,yer=None,kaydir=False))
    v.update(fps=24,arka=f'arka_{V}.mp4',kapak=None,parcalar=P); json.dump(v,open(D+'props.json','w'),ensure_ascii=False)
if 'miks' in AD:
    fs=(f'[1:a]volume=-11dB[d];[2:a]aresample=48000,aformat=channel_layouts=stereo[k];[d][k]sidechaincompress=threshold=0.02:ratio=3:attack=15:release=260[dk];[0:a]aresample=48000,aformat=channel_layouts=stereo[a];'
        f'[a][dk]amix=inputs=2:normalize=0,alimiter=limit=0.89:level=false,atrim=0:{SON},afade=t=out:st={SON-.25}:d=0.25[o]')
    subprocess.run(FF+['-i',D+'kisa_ses.wav','-i',D+'dogal.wav','-i',D+'kisa_anlatim.wav','-filter_complex',fs,'-map','[o]','-ar','48000','-c:a','pcm_s16le',D+'son.wav'],check=True)
if 'render' in AD:
    r=subprocess.run(['./node_modules/.bin/remotion','render','src/indexKisa.tsx','Kisa',f'out/{V}.mp4',f'--props={D}props.json','--concurrency=4','--crf=17','--log=error','--browser-executable='+os.environ.get('TARAYICI','/opt/pw-browsers/chromium')],cwd=R,capture_output=True,text=True); print((r.stdout+r.stderr)[-400:])
if 'bitir' in AD:
    subprocess.run(FF+['-i',f'{R}out/{V}.mp4','-i',D+'son.wav','-map','0:v:0','-map','1:a:0','-vf','scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int+bicubic,format=yuv420p','-c:v','libx264','-preset','medium','-crf','14','-profile:v','high','-bf','2','-g','24','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',D+'flow_kisa.mp4'],check=True)
    print(subprocess.run(f"ffprobe -v error -show_entries format=duration,size:stream=codec_name,pix_fmt,color_range,nb_frames,avg_frame_rate -of csv=p=0 {D}flow_kisa.mp4; ffmpeg -hide_banner -nostats -i {D}flow_kisa.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E 'I:|Peak:' | tail -2",shell=True,capture_output=True,text=True).stdout)
