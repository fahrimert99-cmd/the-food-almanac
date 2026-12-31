"""denet.py --proje SLUG video|klip|anlatim [klip adlari]
  video    bitmis videodan cekim basina bir kare (CALISMA/dN.jpg) + siyah ve donuk kare aramasi
  klip     her klibin 15 karesi (CALISMA/klip_denet.jpg) + ardisik BUTUN karelerde sicrama aramasi
  anlatim  dis sesi yaziya dokup metinle karsilastirir (pip install faster-whisper; model Hugging Face'ten iner). Buldugu farklarin cogu yaziya dokme hatasidir"""
import difflib,os,re,subprocess,numpy as np
import ortak as O
from PIL import Image,ImageDraw
P,a=O.arguman(__doc__,('ne',dict(choices=['video','klip','anlatim'])),('adlar',dict(nargs='*'))); C=P.is_
def kareler(f,vf,w,h): r=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf',vf+f',scale={w}:{h}','-fps_mode','passthrough','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout; return np.frombuffer(r,'u1').reshape(-1,h,w,3)
def sayfa(K,sut,y):   # [(yazi,kare)]
    h,w=K[0][1].shape[:2]; I=Image.new('RGB',(w*sut,h*-(-len(K)//sut))); d=ImageDraw.Draw(I)
    for i,(t,k) in enumerate(K): I.paste(Image.fromarray(k),(i%sut*w,i//sut*h)); d.text((i%sut*w+4,i//sut*h+3),t,fill='yellow')
    I.save(y,quality=87); print(y)
if a.ne=='video':
    L=P.zaman()['L']; V=f'{C}{P.slug}_telefon.mp4'; M=[x['k0']+(x['k1']-x['k0'])//2 for x in L]; F=kareler(V,"select='"+'+'.join(f'eq(n,{m})' for m in M)+"'",480,270)
    K=[(f"{x['no']} {int(m/24//60)}:{int(m/24%60):02d}",f) for x,m,f in zip(L,M,F)]
    for i in range(0,len(K),28): sayfa(K[i:i+28],4,f'{C}d{i//28+1}.jpg')
    r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',V,'-vf','scale=320:-1,blackdetect=d=0.2:pix_th=0.04,freezedetect=n=0.0003:d=1.5','-an','-f','null','-'],capture_output=True,text=True).stderr; print('\n'.join(re.findall(r'(?:black_start|freeze_start|freeze_duration)[^\n]*',r)) or 'siyah/donuk kare yok')
elif a.ne=='klip':
    K=[]
    for n in a.adlar or sorted(f[:-4] for f in os.listdir(C+'klip') if f.endswith('.mp4')):
        F=kareler(f'{C}klip/{n}.mp4','null',384,218); K+=[(f'{n} {i}',F[i]) for i in np.linspace(0,len(F)-1,15).round().astype(int)]; d=np.abs(np.diff(F.astype('f4').mean(3),axis=0)).mean((1,2)); m=np.median(d); print(n,len(F),'kare, sicrama',[i+1 for i,x in enumerate(d) if x>4*m+.3])
    sayfa(K,5,C+'klip_denet.jpg')
else:
    from faster_whisper import WhisperModel
    m=WhisperModel(os.environ.get('WHISPER','small'),device='cpu',compute_type='int8'); dil=P.a.get('dil','en'); n=lambda t: re.sub(r"[^\w ]",' ',(t.replace('İ','i').replace('I','ı') if dil=='tr' else t).lower().replace("'",'')).split()
    for i in range(len(P.J['bolumler'])):
        b=O.oku(f'{C}ses/b{i}.json'); s,_=m.transcribe(O.pcm(f"{C}ses/b{i}{b['uzanti']}",16000,1).copy(),language=dil,beam_size=3); x,y=n(b['metin']),n(' '.join(q.text for q in s)); d=difflib.SequenceMatcher(None,x,y,autojunk=False); print(i,round(d.ratio(),3),[(' '.join(x[p:q]),' '.join(y[r:t])) for o,p,q,r,t in d.get_opcodes() if o!='equal'],flush=True)
