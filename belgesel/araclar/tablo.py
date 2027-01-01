"""tablo.py --proje SLUG : cekim.txt -> cekim.json + CALISMA/senaryo.html (1. onay sayfasi) + tahmini sureler.
cekim.txt: "# Bolum adi" satiri ve her cekim icin  TUR|KART|anlatim|gorsel tarifi (EN)|hareket
  TUR K = canli klip (en cok ~3,2 sn anlatim; proje.json -> klip_en_cok_sn ile 5,6 sn'ye kadar uzar), G = duragan gorsel. KART = ornek gorselin harfi (proje.json -> kartlar) ya da -
  hareket: K icin Ingilizce hareket + "Audio: ..." tarifi; G icin iceri/disari/saga/sola/yukari (Turkce harflerle: içeri, dışarı, sağa, sola, yukarı)
Istege bagli ceviri.txt (her satir bir cekim): onay sayfasinda anlatimin altinda Turkcesi gorunur."""
import html,os
import ortak as O
P,_=O.arguman(__doc__); HIZ=P.a['ses'].get('harf_sn',13.5); ARA=2.5; t=1.0; B=[]; no=0; KAR=P.a.get('kartlar',{}); hata=[]; EK=P.a.get('klip_en_cok_sn',3.25); EN=round(EK-.15,1) if EK>3.3 else 3.2; CV=open(P.yol+'ceviri.txt',encoding='utf8').read().strip().split('\n') if os.path.exists(P.yol+'ceviri.txt') else []
for l in open(P.yol+'cekim.txt',encoding='utf8').read().split('\n'):
    if l.startswith('#'):
        if B: t+=ARA
        B.append(dict(ad=l[1:].strip(),L=[])); continue
    if not l.strip(): continue
    if l.count('|')!=4: hata.append('5 alan yok: '+l[:70]); continue
    k,r,a,g,h=[x.strip() for x in l.split('|')]; no+=1; s=(len(a)+1)/HIZ
    if k not in 'KG' or (r!='-' and r not in KAR): hata.append(f'{no:02d}: tur ya da kart yanlis ({k},{r})')
    if k=='G' and h not in ('içeri','dışarı','sağa','sola','yukarı'): hata.append(f'{no:02d}: bilinmeyen kamera hareketi {h!r}')
    B[-1]['L'].append(dict(no=f'{no:02d}',tur=k,kart=r,bas=round(t,1),sure=round(s,1),anlatim=a,gorsel=g,hareket=h)); t+=s
if CV and len(CV)!=no: hata.append(f'ceviri.txt {len(CV)} satir, cekim {no}')
if hata: raise SystemExit('\n'.join(hata))
C=[c for b in B for c in b['L']]; K=[c for c in C if c['tur']=='K']; ref=sum(c['kart']!='-' for c in C); harf=sum(len(c['anlatim'])+1 for c in C); adet=P.a.get('aday',4)
gor=(ref*adet*13.2+(len(C)-ref)*adet*8.4)/60; kar=lambda c:-(-(max(3.1,c['sure'])*24+10)//8)*8+1; klp=sum(kar(c)*2.41 for c in K)/60+6
O.yaz(P.yol+'cekim.json',dict(onek=P.a['gorsel_onek'],kartlar=KAR,bolumler=B))
print(f"{len(C)} cekim: {len(K)} klip + {len(C)-len(K)} duragan | {harf} harf | ~{t/60:.1f} dk | L4: gorsel ~{gor:.0f} dk, klip ~{klp:.0f} dk, kurulum ve yeniden uretim payi ~40 dk"); print(EN,'sn ustu klip:',[(c['no'],c['sure']) for c in K if c['sure']>EN],'| hareketli sure payi %',round(100*sum(c['sure'] for c in K)/sum(c['sure'] for c in C)),'| en uzun duragan',max([c['sure'] for c in C if c['tur']=='G'] or [0]))
dk=lambda x:f'{int(x)//60}:{int(x)%60:02d}'; e=html.escape
H=f'''<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(P.a["baslik"])}</title><style>
body{{font:16px/1.55 system-ui,sans-serif;background:#120e08;color:#d1d2d1;margin:0 auto;max-width:820px;padding:24px 16px}}h1{{line-height:1.2}}h2{{margin-top:36px;border-bottom:1px solid #4b362d;padding-bottom:6px}}
.c{{display:grid;grid-template-columns:64px 1fr;gap:4px 12px;padding:10px 0;border-bottom:1px solid #2a211a}}.z{{color:#928e8d;font-size:14px}}.k b{{color:#e8a35c}}.g{{color:#a59a90;font-size:13px}}p{{margin:0}}.v{{color:#e0b88a}}</style>
<h1>{e(P.a["baslik"])}</h1><p>{len(C)} çekim: {len(K)} canlı klip (turuncu), {len(C)-len(K)} durağan görsel. Tahmini süre {t/60:.1f} dakika, {harf} harf. Kesin zamanlar seslendirmeden sonra belli olur.</p>'''
for b in B:
    H+=f"<h2>{e(b['ad'])}</h2>"
    for c in b['L']: H+=f"<div class='c {'k' if c['tur']=='K' else ''}'><div class=z><b>{c['no']}</b><br>{dk(c['bas'])}<br>{c['sure']} sn</div><div><p>{e(c['anlatim'])}</p>{'<p class=v>'+e(CV[int(c['no'])-1])+'</p>' if CV else ''}<p class=g>{e(c['gorsel'])}</p><p class=g>{'Klip: ' if c['tur']=='K' else 'Kamera: '}{e(c['hareket'])}{' · Kart: '+e(KAR[c['kart']]['ad']) if c['kart']!='-' else ''}</p></div></div>"
open(P.is_+'senaryo.html','w',encoding='utf8').write(H); print(P.is_+'senaryo.html')
