"""seslendir.py KOD... : metin.py'deki anlatimi kanalin sesiyle (Kokoro) okur; altyazi, muzik ve sureleri araclar/kisa.py ile ayni yontemle cikarir -> CALISMA/KOD/
Ortam: Python 3.12, `uv pip install -c uzun_en/ses_kilit.txt torch==2.15.0 kokoro soundfile numpy pillow scipy`. Model dosyalari (hexgrad/Kokoro-82M: config.json, kokoro-v1_0.pth,
voices/am_michael.pt) CALISMA/kk altina curl -L ile indirilir (kitapligin kendi indiricisi izinsiz bir adrese gidiyor)."""
import sys,os,json,hashlib,numpy as np
B=os.environ.get('CALISMA','.').rstrip('/'); R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..')); sys.path[:0]=[B,R+'/araclar']
import ortak as O,hazirla as H,ses as S; from hizalama import harita_dp; from kisa import satirlar,BAS,ARA,PARCA_ARA,SON,SERIT
from metin import V
import kokoro.model as km,kokoro.pipeline as kp
KK=B+'/kk/'; km.hf_hub_download=kp.hf_hub_download=lambda repo_id,filename,**k: KK+filename   # dosyalar elle indirildi
m=O.marka(); motor,ses,hiz=S.ayarlar({},m); yaz=S.sentezci(motor,ses,hiz,B); print(motor,ses,hiz); os.makedirs(B+'/wav',exist_ok=True)
for kod in sys.argv[1:] or V:
    v=V[kod]; p=O.proje(v['slug']); duz=p.get('seslendirme_duzelt') or {}; D=f'{B}/{kod}'; os.makedirs(D,exist_ok=True); t=BAS; P=[]; A=[]; L=[]; kanca=None; sr=None
    for i,(C,b,e) in enumerate(v['P']):
        bas=t
        for k,c in enumerate(C):
            s=c
            for x,y in duz.items(): s=s.replace(x,y)
            f=f"{B}/wav/{hashlib.sha1(f'{motor}|{ses}|{hiz}|{s}'.encode()).hexdigest()[:12]}.wav"
            if not os.path.exists(f): yaz(s,f)
            sure,dur=S.kirp_ve_olc(f); x,r=O.wav_oku(f); sr=sr or r; L.append((t,x)); A+=satirlar(c,sure,harita_dp(c,sure,dur,duz),t); kanca=kanca or t+sure; t+=sure+(ARA if k+1<len(C) else 0)
        bb={('not' if q=='not_' else q):w for q,w in b.items()} if b else None
        P.append(dict(gorsel='kisa/01',bas=round(bas,3),son=round(t,3),kutu=None,odak=50,etiket=e,baslik=bb,dikey=True,yer=None,kaydir=False)); t+=PARCA_ARA if i+1<len(v['P']) else 0
    serit=round(max(kanca,t-SERIT),3); top=t+SON; a=np.zeros(int(top*sr)+sr)
    for t0,x in L: q=int(t0*sr); a[q:q+len(x)]+=x
    O.wav_yaz(D+'/kisa_anlatim.wav',a,sr); mz,ms=H.muzik(top,[0],[],kaydir=2+list(V).index(kod)); O.wav_yaz(D+'/kisa_muzik.wav',mz,ms); H.karisim(D+'/kisa_anlatim.wav',D+'/kisa_muzik.wav',D+'/kisa_ses.wav')
    O.json_yaz(D+'/kisa_props.json',dict(fps=30,toplam=round(top,3),baslik=v['kanca'],kanal=m['ad'],parcalar=P,altyazi=A,kapanis=round(top,3),serit=serit,kanca_son=round(kanca,3),kapak=None))
    n=sum(len(c.split()) for C,_,_ in v['P'] for c in C); print(f'== {kod}: {top:.1f} sn, {n} kelime')
    for q in P: print('  ',q['bas'],q['son'],round(q['son']-q['bas'],1),(q['baslik'] or {}).get('satirlar'))
