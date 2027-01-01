"""zaman.py --proje SLUG : harf zamanlarindan kesin kesme cizelgesi -> projeler/SLUG/zaman.json (24 kare/sn). Bolumler arasi bosluk duragan cekime verilir; klip 72-78 kare; proje.json -> klip_en_cok_sn verilirse o kadar uzar ve uretilecek kare sayisi cekim.json'a (kare) yazilir."""
import ortak as O
P,_=O.arguman(__doc__); BAS,ARA=1.0,2.2; EN_AZ,EN_COK=72,max(78,round(P.a.get('klip_en_cok_sn',3.25)*24)); t=BAS; L=[]; S=[]
for i,b in enumerate(P.J['bolumler']):
    a=O.oku(f'{P.is_}ses/b{i}.json'); p=0; S.append(round(t,3))
    for c in b['L']:
        n=len(c['anlatim']); L.append(dict(no=c['no'],tur=c['tur'],hareket=c['hareket'],bas=t+a['bas'][p],ses_son=t+a['son'][p+n-1],bolum=i,ilk=p==0)); p+=n+1
    t+=a['son'][-1]+ARA
for i,x in enumerate(L):   # kesme: sonraki cumleden 0,12 sn once
    x['k0']=0 if i==0 else L[i-1]['k1']
    if i+1==len(L): x['k1']=x['k0']+EN_COK if x['tur']=='K' else round((x['ses_son']+1.5)*24); break
    y=L[i+1]; e=y['bas']-.12
    if y['ilk'] and y['tur']=='G': e=x['ses_son']+(.35 if x['tur']=='K' else 1.1)
    x['k1']=round(e*24)
    if x['tur']=='K': x['k1']=min(max(x['k1'],x['k0']+EN_AZ),x['k0']+EN_COK)
top=max(L[-1]['k1']/24,L[-1]['ses_son'])+1.5; O.yaz(P.yol+'zaman.json',dict(toplam=top,bolum=S,L=L))
print('toplam',round(top,1),'sn; klip kareleri',[(x['no'],x['k1']-x['k0']) for x in L if x['tur']=='K']); g=sorted((round((x['k1']-x['k0'])/24,1),x['no']) for x in L if x['tur']=='G'); print('en kisa/uzun duragan',g[:1],g[-1:]); k=[x['no'] for x in L if x['k1']-x['k0']<30]; print('COK KISA cekim:',k) if k else None
K={x['no']:x['k1']-x['k0'] for x in L if x['tur']=='K'}   # LTX 8k+1 kare ister; bas ve son icin pay
for b in P.J['bolumler']:
    for c in b['L']:
        if c['no'] in K: c['kare']=max(81,-(-(K[c['no']]+3)//8)*8+1)
O.yaz(P.yol+'cekim.json',P.J)
