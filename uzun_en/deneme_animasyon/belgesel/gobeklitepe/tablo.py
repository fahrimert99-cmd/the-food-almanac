"""tablo.py : cekim.txt -> cekim.json (harf oranina gore tahmini sureler) + senaryo.html (onay sayfasi).  Satir: K/G | ornek kart | anlatim | gorsel tarifi | hareket"""
import json,html
ONEK='Photorealistic horizontal still frame, realistic documentary photography, natural available light, true-to-life color, 50mm lens, observational framing, low-key, dark and moody lighting, natural colors, warm color temperature, color palette #120e08, #4b362d, #928e8d, #d1d2d1, #746457. The subject is large and clear, the background stays calm. No text, no letters, no numbers, no logos. '
KART={'T':'Taşçı','N':'Öğütücü kadın','M':'Tepe ve ocak','Y':'Yapının içi','-':''}
KONTROL={'Kimi hesaplar küçük':'15 kişi hesabı Banning 2011 tablosundan, 500 kişi yalnızca popüler kaynaklarda; hangi taş için olduğu doğrulanamadı','Taşın ayağı yuvada':'yuvanın sığlığı arama sonuçlarında doğrulanamadı','En ünlüsünde kanat':'akbaba doğrulandı, akrep ve başsız insan ayrıntısı arama sonuçlarında doğrulanamadı'}   # emin olunmayan bilgiler: sayfada gorunur, okunmaz
HIZ=13.5; ARA=2.5; t=1.0; B=[]; no=0
for l in open('cekim.txt',encoding='utf8').read().split('\n'):
    if l.startswith('#'):
        if B: t+=ARA
        B.append(dict(ad=l[2:],L=[])); continue
    if l.count('|')!=4: continue
    k,r,a,g,h=l.split('|'); no+=1; s=(len(a)+1)/HIZ
    B[-1]['L'].append(dict(no=f'{no:02d}',tur=k,kart=r,bas=round(t,1),sure=round(s,1),anlatim=a,gorsel=g,hareket=h,kontrol=next((v for q,v in KONTROL.items() if a.startswith(q)),None))); t+=s
C=[c for b in B for c in b['L']]; harf=sum(len(c['anlatim'])+1 for c in C); K=[c for c in C if c['tur']=='K']; ref=sum(c['kart']!='-' for c in C)
gor=(ref*4*16+(len(C)-ref)*4*8.5+16*8.5)/60; klp=len(K)*187/60+4
print(f"{len(C)} çekim: {len(K)} klip + {len(C)-len(K)} durağan | {harf} harf | {t/60:.1f} dk | örnekli {ref} | görsel {gor:.0f} dk, klip {klp:.0f} dk"); print('3,2 sn üstü klip:',[(c['no'],c['sure']) for c in K if c['sure']>3.2],'| en uzun durağan',max(c['sure'] for c in C))
json.dump(dict(onek=ONEK,bolumler=B),open('cekim.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
dk=lambda x:f'{int(x)//60}:{int(x)%60:02d}'
H='''<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Göbeklitepe'de Bir Gün</title><style>
body{font:16px/1.55 system-ui,sans-serif;background:#120e08;color:#d1d2d1;margin:0 auto;max-width:820px;padding:24px 16px}h1{line-height:1.2}h2{margin-top:36px;border-bottom:1px solid #4b362d;padding-bottom:6px}
.c{display:grid;grid-template-columns:64px 1fr;gap:4px 12px;padding:10px 0;border-bottom:1px solid #2a211a}.z{color:#928e8d;font-size:14px}.k b{color:#e8a35c}.g{color:#a59a90;font-size:13px}p{margin:0}</style>'''
H+=f"<h1>Göbeklitepe'de Bir Gün</h1><p>{len(C)} çekim: {len(K)} canlı klip (turuncu), {len(C)-len(K)} durağan görsel. Tahmini süre {t/60:.1f} dakika, {harf} harf. Kesin zamanlar seslendirmeden sonra belli olur.</p>"
for b in B:
    H+=f"<h2>{html.escape(b['ad'])}</h2>"
    for c in b['L']:
        e=html.escape; H+=f"<div class='c {'k' if c['tur']=='K' else ''}'><div class=z><b>{c['no']}</b><br>{dk(c['bas'])}<br>{c['sure']} sn</div><div><p>{e(c['anlatim'])}{' <b style=color:#ff8a70>[KONTROL ET: '+e(c['kontrol'])+']</b>' if c['kontrol'] else ''}</p><p class=g lang=en>{e(c['gorsel'])}</p><p class=g>{'Klip: ' if c['tur']=='K' else 'Kamera: '}{e(c['hareket'])}{' · Kart: '+KART[c['kart']] if c['kart']!='-' else ''}</p></div></div>"
open('senaryo.html','w',encoding='utf8').write(H)
