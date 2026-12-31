"""onay.py --proje SLUG : CALISMA/sec/ (cNN.jpg, k_X.jpg) -> CALISMA/gorseller.html (tek sayfa, 2. onay)"""
import base64,html,io,os
import ortak as O
from PIL import Image
P,_=O.arguman(__doc__); C=P.is_
def b(f,w=520): im=Image.open(f).convert('RGB'); im=im.resize((w,round(w*im.height/im.width)),Image.LANCZOS); o=io.BytesIO(); im.save(o,'JPEG',quality=80); return 'data:image/jpeg;base64,'+base64.b64encode(o.getvalue()).decode()
H=f'''<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{html.escape(P.a["baslik"])}: görseller</title><style>
body{{font:15px/1.45 system-ui,sans-serif;background:#120e08;color:#d1d2d1;margin:0 auto;max-width:1200px;padding:20px 14px}}h2{{margin:34px 0 12px}}.i{{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px 12px}}
figure{{margin:0}}img{{width:100%;display:block;border-radius:4px}}figcaption{{padding-top:5px;color:#b9b2a9;font-size:13.5px}}b{{color:#fff}}.k b{{color:#f0a860}}</style><h1>{html.escape(P.a["baslik"])}: bütün görseller</h1><p>Turuncu numaralar hareketli klip olacak, diğerleri yavaş kamera hareketiyle gösterilecek.</p><h2>Karakterler ve mekânlar</h2><div class="i">'''
for k,v in P.a.get('kartlar',{}).items():
    if os.path.exists(f'{C}sec/k_{k}.jpg'): H+=f'<figure><img src="{b(f"{C}sec/k_{k}.jpg")}" alt="{html.escape(v["ad"])}"><figcaption><b>{html.escape(v["ad"])}</b></figcaption></figure>'
for q in P.J['bolumler']:
    H+=f'</div><h2>{html.escape(q["ad"])}</h2><div class="i">'
    for c in q['L']: H+=f'<figure class="{"k" if c["tur"]=="K" else ""}"><img loading="lazy" src="{b(C+"sec/c"+c["no"]+".jpg")}" alt=""><figcaption><b>{c["no"]}</b> {html.escape(c["anlatim"])}</figcaption></figure>'
open(C+'gorseller.html','w').write(H+'</div>'); print(C+'gorseller.html',os.path.getsize(C+'gorseller.html')//1000,'KB')
