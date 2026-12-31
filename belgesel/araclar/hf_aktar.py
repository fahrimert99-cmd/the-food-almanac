"""hf_aktar.py : Colab ile bulut oturumu arasinda dosya tasir; Colab adresine ag izni gerekmez (kart cikmaz).
Dosyalar kullanicinin Hugging Face hesabindaki gizli `almanac-aktarim` deposundan gecer. Hesap anahtari yalnizca bu ortamda
(vekil ekler) kullanilir; Colab'a sureli, tek dosyalik adresler verilir.
  adres(ozetler)        -> {ad: yukleme adresi}   ozetler: {ad: [sha256, boy]}
  kaydet(ozetler)       -> yuklenen dosyalari depoya yazar
  indir(adlar, klasor)  -> depodan bu ortama indirir
  gonder(dosyalar)      -> bu ortamdan depoya yukler, Colab icin 1 saatlik indirme adreslerini dondurur
  sil(adlar)            -> depodan siler"""
import json,subprocess,hashlib,os,concurrent.futures as cf
def _c(*a,**k):   # bulut oturumunda anahtari vekil ekler; GitHub Actions'ta HF_TOKEN
    h=['-H','Authorization: Bearer '+os.environ['HF_TOKEN']] if os.environ.get('HF_TOKEN') and any(str(x).startswith('https://huggingface.co/') for x in a) else []
    return subprocess.run(['curl','-sS','--retry','3','-m',str(k.get('t',60)),*h,*a],capture_output=True,text=True)
KIM=json.loads(_c('https://huggingface.co/api/whoami-v2').stdout)['name']; DEPO=f'datasets/{KIM}/almanac-aktarim'; KOK='https://huggingface.co/'
def _json(y,d,tur='application/json'):
    r=_c('-X','POST',KOK+y,'-H','Content-Type: '+tur,'-H','Accept: '+tur,'--data-binary',d if isinstance(d,str) else json.dumps(d)); 
    try: return json.loads(r.stdout)
    except Exception: raise RuntimeError((r.stdout or r.stderr)[:300].replace(KIM,'KULLANICI'))
def ozet(f): return [hashlib.sha256(open(f,'rb').read()).hexdigest(),os.path.getsize(f)]
def _toplu(O): return {o['oid']:o for o in _json(DEPO+'.git/info/lfs/objects/batch',{'operation':'upload','transfers':['basic'],'ref':{'name':'refs/heads/main'},'hash_algo':'sha256','objects':[{'oid':h,'size':b} for h,b in O.values()]},'application/vnd.git-lfs+json')['objects']}
def adres(O):
    T=_toplu(O); return {ad:(T[h].get('actions') or {}).get('upload',{}).get('href') for ad,(h,b) in O.items()}   # None: dosya zaten depoda
def kaydet(O,not_='aktarim'):
    L=[{'key':'header','value':{'summary':not_}}]+[{'key':'lfsFile','value':{'path':ad,'algo':'sha256','oid':h,'size':b}} for ad,(h,b) in O.items()]
    r=_json('api/'+DEPO+'/commit/main','\n'.join(json.dumps(x) for x in L),'application/x-ndjson')
    if not r.get('commitOid'): raise RuntimeError(str(r)[:300].replace(KIM,'KULLANICI'))
    return r['commitOid'][:10]
def _koy(a): f,u=a; return f,_c('-X','PUT','-H','Content-Type:','-T',f,'-o','/dev/null','-w','%{http_code}',u,t=1200).stdout
def gonder(F):
    O={os.path.basename(f):ozet(f) for f in F}; A=adres(O)
    with cf.ThreadPoolExecutor(6) as ex:
        for f,k in ex.map(_koy,[(f,A[os.path.basename(f)]) for f in F if A[os.path.basename(f)]]):
            if k!='200': raise RuntimeError(f'{os.path.basename(f)} yuklenemedi: {k}')
    kaydet(O); return {ad:indirme(ad) for ad in O}
def indirme(ad): return _c('-o','/dev/null','-w','%{redirect_url}',f'{KOK}{DEPO}/resolve/main/{ad}').stdout
def indir(L,k='.'):
    os.makedirs(k,exist_ok=True)
    def bir(ad): return ad,_c('-L','-o',f'{k}/{ad}','-w','%{http_code} %{size_download}',f'{KOK}{DEPO}/resolve/main/{ad}',t=1200).stdout
    with cf.ThreadPoolExecutor(6) as ex: return dict(ex.map(bir,L))
def sil(L): return _json('api/'+DEPO+'/commit/main','\n'.join(json.dumps(x) for x in [{'key':'header','value':{'summary':'temizlik'}}]+[{'key':'deletedFile','value':{'path':a}} for a in L]),'application/x-ndjson').get('commitOid','')[:10]
def al(O,k='in/klip'):   # kopru.paket() ozetini alir: paketi kaydeder, indirir, acar, parmak izini dogrular, depodan siler
    kaydet(O); r=indir(list(O),'/tmp/hf_paket'); L=[]
    for ad,(h,b) in O.items():
        f='/tmp/hf_paket/'+ad
        if ozet(f)!=[h,b]: raise RuntimeError(f'{ad} bozuk indi: {r[ad]}')
        os.makedirs(k,exist_ok=True); L+=subprocess.run(['tar','-xvf',f,'-C',k],capture_output=True,text=True,check=True).stdout.split(); os.remove(f)
    sil(list(O)); return L
if __name__=='__main__':
    import sys   # hf_aktar.py girdi KLASOR... | adres AD OZET BOY | al AD OZET BOY [klasor]
    if sys.argv[1]=='girdi':
        subprocess.run(['tar','-cf','/tmp/girdi.tar',*sys.argv[2:]],check=True); print(gonder(['/tmp/girdi.tar'])['girdi.tar'])
    elif sys.argv[1]=='adres': print(adres({sys.argv[2]:[sys.argv[3],int(sys.argv[4])]})[sys.argv[2]])
    elif sys.argv[1]=='al': print(al({sys.argv[2]:[sys.argv[3],int(sys.argv[4])]},*sys.argv[5:6]))
