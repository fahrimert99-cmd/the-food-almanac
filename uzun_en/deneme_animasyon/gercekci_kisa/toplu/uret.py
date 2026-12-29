"""uret.py : Colab tarafi yardimcilari (isler, secim, kontrol levhasi, paket)"""
import os,json,glob,shutil,subprocess,hashlib,time,sys
sys.path.insert(0,'/content/is'); import cekim as T
from PIL import Image,ImageDraw
I='/content/is/'; [os.makedirs(I+k,exist_ok=True) for k in ('g','v','aday','sec','klip','metin')]
H={}   # duzeltilmis tarifler: {ad:(gorsel,hareket)}
CK={c[0]:(v,c) for v,(s,L) in T.C.items() for c in L}
def W(f,d): json.dump(d,open(f+'.p','w'),ensure_ascii=False); os.rename(f+'.p',f)
def kart(tohum=(1,2,3,4)):
    for k,(w,h,i) in T.KART.items(): W(f'{I}g/00_{k}.json',dict(ad='k_'+k,w=w,h=h,tohum=list(tohum),istem=i))
def cekim(adlar,tohum=(11,12,13),istem=None,ek=''):
    for a in adlar:
        v,c=CK[a]; g=istem or c[4]
        if not g: continue
        W(f"{I}g/{'2' if c[2] else '1'}_{a}{ek}.json",dict(ad=a+ek,w=1088,h=1920,tohum=list(tohum),istem=T.S+T.DUZ[c[3]]+g,ref=[f'{I}sec/{r}.jpg' for r in c[2]]))
def refsiz(v=None): return [a for a,(x,c) in CK.items() if not c[2] and c[4] and v in (None,x)]
def refli(v=None): return [a for a,(x,c) in CK.items() if c[2] and v in (None,x)]
def sec(hedef,aday): shutil.copy(f'{I}aday/{aday}.jpg',f'{I}sec/{hedef}.jpg')
def klip(a,tohum=7,istem=None,ek='',resim=None,kare=None,on='5'):
    v,c=CK[a]; n=T.kareler(v)[a][1]; ad=f'{a}{ek}_{tohum}'
    W(f'{I}v/{on}_{ad}.json',dict(ad=ad,resim=f'{I}sec/{resim or a}.jpg',kare=kare or T.klip_kare(n),istem='Photorealistic premium documentary footage, one continuous shot. '+(istem or c[5])+' No speech, no music.',tohum=tohum,w=1088,h=1920))
def levha(adlar,ad,sut=6,w=300):   # aday gorsellerin kontrol levhasi
    F=[f for a in adlar for f in sorted(glob.glob(f'{I}aday/{a}_*.jpg')) if f.split('/')[-1].rsplit('_',1)[0]==a]
    if not F: return None
    h=round(w*1920/1088); r=-(-len(F)//sut); L=Image.new('RGB',(sut*w,r*h),'black'); d=ImageDraw.Draw(L)
    for i,f in enumerate(F):
        im=Image.open(f); k=min(w/im.width,h/im.height); im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS); x,y=(i%sut)*w,(i//sut)*h; L.paste(im,(x,y)); d.rectangle((x,y,x+92,y+16),fill='black'); d.text((x+3,y+3),f.split('/')[-1][:-4],fill='yellow')
    y=f'{I}{ad}.jpg'; L.save(y,quality=86); return y
def paketle(F):
    ad=f'p{int(time.time())}.tar'; subprocess.run(['tar','-cf','/content/'+ad,*[x for f in F for x in ('-C',os.path.dirname(f),os.path.basename(f))]],check=True); b=open('/content/'+ad,'rb').read(); print(json.dumps([ad,hashlib.sha256(b).hexdigest(),len(b)]),len(F),'dosya')
def yolla(ad,u):
    r=subprocess.run(['curl','-sS','--retry','3','-X','PUT','-H','Content-Type:','-T','/content/'+ad,'-o','/dev/null','-w','%{http_code}',u],capture_output=True,text=True); print('yollandi',ad,r.stdout,r.stderr[:100])
G='/content/gonderildi.txt'
def klipler(bekle=0,en_az=1):   # yeni klipleri paketler
    t=time.time()
    while True:
        e=set(open(G).read().split()) if os.path.exists(G) else set(); N=[f for f in sorted(glob.glob(I+'klip/*.mp4')) if '.p.' not in f and os.path.basename(f) not in e]
        if len(N)>=en_az or time.time()-t>bekle: break
        time.sleep(1)
    if N: paketle(N); open(G,'a').write('\n'.join(os.path.basename(f) for f in N)+'\n')
    print('kalan is',len([f for f in glob.glob(I+'v/*.json') if not os.path.exists(f[:-5]+'.bitti')]),'| yeni',[os.path.basename(f)[:-4] for f in N])
def durum(n=3):
    for f in sorted(glob.glob(I+'*.sh.log')): print(os.path.basename(f),'|',' / '.join(x.strip()[:150] for x in open(f,errors='ignore').read().strip().split('\n')[-n:]))
    print(subprocess.run('nvidia-smi --query-gpu=name,memory.used,memory.total,utilization.gpu --format=csv,noheader; free -g|sed -n 2p; df -h /content|tail -1',shell=True,capture_output=True,text=True).stdout)
