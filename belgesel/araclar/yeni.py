"""yeni.py SLUG "Baslik" : projeler/SLUG icinde bos proje acar (proje.json + ornekli cekim.txt)"""
import os,sys
import ortak as O
if len(sys.argv)<3: sys.exit(__doc__)
s,b=sys.argv[1:3]; d=f'{O.KOK}/projeler/{s}/'
if not s.replace('-','').isalnum() or os.path.exists(d): sys.exit('gecersiz ya da var olan ad')
os.makedirs(d); O.yaz(d+'proje.json',dict(slug=s,baslik=b,ust_yazi='',baslik_cekim=None,bolum_yazilari=[],youtube=dict(baslik=b,aciklama='',kaynaklar=[],etiketler=[]),kartlar={'A':dict(ad='Ana karakter',boy=[1024,1024],tarif='Chest-up portrait of ... Plain dark background.'),'M':dict(ad='Ana mekan',boy=[1920,1088],tarif='Wide view of ... Nobody there.')}))
open(d+'cekim.txt','w').write('# OPENING\nK|M|Short line, under 41 letters.|What the camera sees, in English.|What moves, what must not move. Static camera. Audio: natural sound.\nG|A|One or two full sentences for a still shot, up to about 100 letters.|What the still shows, in English.|içeri\n'); print(d)
