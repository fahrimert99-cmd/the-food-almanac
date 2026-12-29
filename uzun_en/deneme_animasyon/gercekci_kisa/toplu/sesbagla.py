"""sesbagla.py ad=klip[:bas] ... : cekimin dogal sesini baska klipten alir (secim.json ses_klip/ses_bas)"""
import os,sys; B=os.environ.get('CALISMA','.').rstrip('/')+'/'; sys.path.insert(0,B); os.chdir(B)
import json,sys,cekim as T
VK={c[0]:v for v,(s,L) in T.C.items() for c in L}
for a in sys.argv[1:]:
    ad,r=a.split('='); r=r.split(':'); f=f'{VK[ad]}/secim.json'; S=json.load(open(f)); S.setdefault(ad,{})
    if r[0]=='-': S[ad].pop('ses_klip',None); S[ad].pop('ses_bas',None)
    else: S[ad]['ses_klip']=r[0]; S[ad]['ses_bas']=int(r[1]) if len(r)>1 else 3
    json.dump(S,open(f,'w'),indent=0,sort_keys=True)
