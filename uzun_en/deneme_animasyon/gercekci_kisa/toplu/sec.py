"""sec.py : ad=klip[:bas[:kay]] ... -> ilgili V/secim.json'a yazar (bas: klibin ilk kullanilan karesi, kay: asagi kaydirma pikseli)"""
import json,sys,os; B=os.environ.get('CALISMA','.').rstrip('/')+'/'; sys.path.insert(0,B); os.chdir(B); import cekim as T
DB=T.DB   # cekim basina dogal ses hedefi (cekim.py)
VK={c[0]:v for v,(s,L) in T.C.items() for c in L}
for a in sys.argv[1:]:
    ad,r=a.split('='); r=r.split(':'); v=VK[ad]; f=f'{v}/secim.json'; S=json.load(open(f)) if os.path.exists(f) else {}; e=S.get(ad,{}); e.update(klip=r[0],bas=int(r[1]) if len(r)>1 and r[1] else 3,db=DB[ad])
    if len(r)>2: e['kay']=int(r[2])
    S[ad]=e; json.dump(S,open(f,'w'),indent=0,sort_keys=True)
for v,(s,L) in T.C.items():
    S=json.load(open(f'{v}/secim.json')) if os.path.exists(f'{v}/secim.json') else {}; print(v,len(S),'/',len(L),'eksik',[c[0] for c in L if c[0] not in S][:25])
