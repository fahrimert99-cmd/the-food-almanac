"""isle.py : Colab tarafi. Girdi paketi /content/is altina acilinca:
  kart()                        karakter ve mekan kartlari (4 aday) -> sec('k_T','k_T_1')
  gorsel([no..])                cekim gorselleri; istem/ref/ek ile yeniden cizim -> al('01_14 02_12')
  klip([no..], tohum, istem)    canli klipler (boyu cekim.json -> kare, yoksa 81; dogal sesli); once butun isleri yaz, sonra sh_d'yi baslat
  levhalar()                    yeni adaylarin kontrol levhalari + paket;  durum()  makineyi ayakta tutan yoklama"""
import json,os,glob,shutil,subprocess,sys
sys.path.insert(0,'/content/is/y'); import kopru
from PIL import Image,ImageDraw
I='/content/is/'; J=json.load(open(I+'cekim.json')); C={c['no']:c for b in J['bolumler'] for c in b['L']}; P=J['onek'].rstrip()+' '; KART=J.get('kartlar',{}); SC={}; gor=set()
for k in ('g','v','aday','sec','klip','metin'): os.makedirs(I+k,exist_ok=True)
def W(f,d): json.dump(d,open(f+'.p','w'),ensure_ascii=False); os.rename(f+'.p',f)
def kart(adlar=None,tohum=(1,2,3,4)):
    for k in adlar or KART: w,h=KART[k]['boy']; W(f'{I}g/00_{k}{tohum[0]}.json',dict(ad='k_'+k,w=w,h=h,tohum=list(tohum),istem=P+KART[k]['tarif']))
def gorsel(nolar=None,tohum=(11,12,13,14),istem=None,ek='',ref=None):   # ref: kart harfi; '-' = orneksiz (kamera acisi serbest kalir)
    for n in nolar or C:
        r=(C[n]['kart'] if ref is None else ref).strip('-'); g=istem or C[n]['gorsel']
        if r and KART.get(r,{}).get('boy',[1,1])[0]>1200: g='In the same place and style as image 1, but a new camera view: '+g
        W(f"{I}g/{'2' if r else '1'}_{n}{ek}.json",dict(ad=f'c{n}{ek}',w=1920,h=1088,tohum=list(tohum),istem=P+g,ref=[f'{I}sec/k_{r}.jpg'] if r else []))
def sec(hedef,aday): shutil.copy(f'{I}aday/{aday}.jpg',f'{I}sec/{hedef}.jpg')
def al(s):   # '04b_24 05_14' -> sec/c04.jpg, sec/c05.jpg
    for x in s.split(): n=x[:2]; sec('c'+n,'c'+x); SC[n]='c'+x
    print(len(SC),'secili, eksik:',[n for n in C if n not in SC])
def klip(nolar=None,tohum=7,istem=None,ek='',resim=None):
    for n in nolar or [n for n,c in C.items() if c['tur']=='K']: W(f'{I}v/{n}{ek}_{tohum}.json',dict(ad=f'c{n}{ek}_{tohum}',resim=f"{I}sec/{resim or 'c'+n}.jpg",kare=C[n].get('kare',81),istem='Photorealistic documentary footage, one continuous shot, natural available light. '+(istem or C[n]['hareket'])+' No speech, no music.',tohum=tohum,w=1920,h=1088))
def levha(adlar,ad,sut=4,w=480):
    F=[f for a in adlar for f in sorted(glob.glob(f'{I}aday/{a}_*.jpg')) if os.path.basename(f).rsplit('_',1)[0]==a]; h=round(w*1088/1920); L=Image.new('RGB',(sut*w,max(1,-(-len(F)//sut))*h)); d=ImageDraw.Draw(L)
    for i,f in enumerate(F): im=Image.open(f); im.thumbnail((w,h)); x,y=i%sut*w,i//sut*h; L.paste(im,(x,y)); d.rectangle((x,y,x+70,y+14),fill='black'); d.text((x+3,y+1),os.path.basename(f)[:-4],fill='yellow')
    L.save(f'{I}klip/{ad}.jpg',quality=85)
def levhalar(n=7,adet=4):
    G={}
    for f in glob.glob(I+'aday/*.jpg'): G.setdefault(os.path.basename(f).rsplit('_',1)[0],[]).append(f)
    H=sorted(k for k,v in G.items() if k not in gor and len(v)>=adet)
    for i in range(0,len(H),n): levha(H[i:i+n],f'lev_{H[i]}_{H[min(i+n,len(H))-1]}')
    gor.update(H); kopru.paket('.jpg')
def gorselleri_paketle():   # secilen butun gorseller, tam boy: klip/sec_*.jpg
    for f in glob.glob(I+'sec/*.jpg'): shutil.copy(f,I+'klip/sec_'+os.path.basename(f))
    W(I+'klip/secilen.json',SC); kopru.paket(('.jpg','secilen.json'))
def durum(k=1):
    for f in sorted(glob.glob(I+'*.sh.log')): print(os.path.basename(f),'|',' / '.join(x.strip()[:130] for x in open(f,errors='ignore').read().strip().split('\n')[-k:]))
    s=lambda q: len(glob.glob(I+q)); print('aday',s('aday/*.jpg'),'| gorsel isi',s('g/*.bitti'),'/',s('g/*.json'),'| klip isi',s('v/*.bitti'),'/',s('v/*.json'),subprocess.run('nvidia-smi --query-gpu=memory.used,utilization.gpu --format=csv,noheader; free -g|sed -n 2p',shell=True,capture_output=True,text=True).stdout)
