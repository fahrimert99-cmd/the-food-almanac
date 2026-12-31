"""ortak.py : ayarlar ve yollar. Proje ayari = kanal.json (kanalin varsayilanlari) + projeler/SLUG/proje.json (o filmde degisenler).
Calisma klasoru (buyuk dosyalar, repoya girmez): $BELGESEL_IS/SLUG, varsayilan ~/belgesel_is/SLUG"""
import json,os,subprocess,sys,argparse
KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def oku(f): return json.load(open(f,encoding='utf-8'))
def yaz(f,d): json.dump(d,open(f,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
def birles(a,b):
    o=dict(a)
    for k,v in b.items(): o[k]=birles(o[k],v) if isinstance(v,dict) and isinstance(o.get(k),dict) else v
    return o
class Proje:
    def __init__(s,slug):
        if not slug or not slug.replace('-','').isalnum(): sys.exit(f'gecersiz proje adi: {slug!r}')
        s.slug=slug; s.yol=f'{KOK}/projeler/{slug}/'; s.kanal=oku(KOK+'/kanal.json'); s.a=birles(s.kanal.get('varsayilan',{}),oku(s.yol+'proje.json'))
        s.is_=os.path.expanduser(os.environ.get('BELGESEL_IS','~/belgesel_is'))+f'/{slug}/'
        for k in ('ses','sec','klip','out'): os.makedirs(s.is_+k,exist_ok=True)
        s.J=oku(s.yol+'cekim.json') if os.path.exists(s.yol+'cekim.json') else None
        s.M={c['no']:c for b in s.J['bolumler'] for c in b['L']} if s.J else {}
    def secim(s): f=s.yol+'secim.json'; return oku(f) if os.path.exists(f) else {}
    def zaman(s): return oku(s.yol+'zaman.json')
def arguman(aciklama,*ek):
    p=argparse.ArgumentParser(description=aciklama,formatter_class=argparse.RawDescriptionHelpFormatter); p.add_argument('--proje',required=True)
    for a,k in ek: p.add_argument(a,**k)
    a=p.parse_args(); return Proje(a.proje),a
def ff(*a,**k): return subprocess.run(['ffmpeg','-y','-v','error',*a],check=True,**k)
def pcm(f,sr=48000,ch=2,af='anull'):
    import numpy as np
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-af',af,'-f','f32le','-ac',str(ch),'-ar',str(sr),'-'],capture_output=True,check=True).stdout,'f4'); return x.reshape(-1,ch) if ch>1 else x
def wav(f,a,sr=48000):
    import numpy as np
    a=np.asarray(a,'f4'); ff('-f','f32le','-ac',str(1 if a.ndim==1 else a.shape[1]),'-ar',str(sr),'-i','-','-c:a','pcm_s16le',f,input=np.clip(a,-1,1).tobytes())
def lufs(f):
    r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-vn','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    return float(r.rsplit('I:',1)[1].split('LUFS')[0]),float(r.rsplit('Peak:',1)[1].split('dBFS')[0])
