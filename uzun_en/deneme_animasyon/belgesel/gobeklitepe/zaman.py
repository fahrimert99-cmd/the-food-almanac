"""zaman.py : ses/bN.json harf zamanlarindan kesin cekim cizelgesi -> CALISMA/zaman.json (24 kare/sn, kare numaralariyla)"""
import json,os
C=os.environ['CALISMA']+'/'; J=json.load(open('cekim.json')); BAS,ARA,SON=1.0,2.2,4.0; EN_AZ,EN_COK=72,78; t=BAS; L=[]; S=[]
for i,b in enumerate(J['bolumler']):
    a=json.load(open(C+f'ses/b{i}.json'))['a']; p=0; S.append(round(t,3))
    for c in b['L']:
        n=len(c['anlatim']); L.append(dict(no=c['no'],tur=c['tur'],hareket=c['hareket'],bas=t+a['character_start_times_seconds'][p],ses_son=t+a['character_end_times_seconds'][p+n-1],bolum=i,ilk=p==0)); p+=n+1
    t+=a['character_end_times_seconds'][-1]+ARA
top=t-ARA+SON
for i,x in enumerate(L):   # kesme: sonraki cumleden 0,12 sn once; bolum arasi durağan olana verilir
    x['k0']=0 if i==0 else L[i-1]['k1']
    if i+1==len(L): x['k1']=x['k0']+EN_COK; break
    y=L[i+1]; e=y['bas']-.12
    if y['ilk'] and y['tur']=='G' : e=x['ses_son']+(.35 if x['tur']=='K' else 1.1)
    x['k1']=round(e*24)
    if x['tur']=='K': x['k1']=min(max(x['k1'],x['k0']+EN_AZ),x['k0']+EN_COK)   # klip 81 kare
top=L[-1]['k1']/24+1.5   # son 1,5 sn siyah, muzik soner
json.dump(dict(toplam=top,bolum=S,L=L),open(C+'zaman.json','w'),ensure_ascii=False,indent=1)
print('toplam',round(top,1),'sn; klip kareleri',[(x['no'],x['k1']-x['k0']) for x in L if x['tur']=='K']); print('en uzun/kısa durağan',sorted(round((x['k1']-x['k0'])/24,1) for x in L if x['tur']=='G')[::77])
