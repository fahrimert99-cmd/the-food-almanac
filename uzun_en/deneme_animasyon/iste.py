"""iste.py SANIYE KARE GENISLIK YUKSEKLIK ad... : isler.json'daki sahneleri tek istekte canlandirir -> k/AD.mp4
Calisma klasorunde g/NN.jpg (sahne gorselleri) olmali. HF_TOKEN gerekir."""
import base64, io, json, os, sys, time, urllib.request
KOK = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(KOK, '..', 'araclar'))
import hf_gorsel as HF
from PIL import Image
sn, kare, w, h, adlar = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5:]
T = json.load(open(os.path.join(KOK, 'isler.json'))); isler = []
for a in adlar:
    j = T[a]; im = Image.open(f"g/{j['gorsel']}.jpg").convert('RGB'); s = max(w/im.width, h/im.height)
    im = im.resize((round(im.width*s), round(im.height*s)), Image.LANCZOS); x, y = (im.width-w)//2, (im.height-h)//2
    b = io.BytesIO(); im.crop((x, y, x+w, y+h)).save(b, 'PNG')
    isler.append({'id': a, 'image': base64.b64encode(b.getvalue()).decode(), 'prompt': j['tarif'], 'frames': kare, 'steps': j.get('adim', 4), 'seed': j.get('tohum', 7)})
os.environ['UZUN_HF_SPACE'] = HF._json('https://huggingface.co/api/whoami-v2')['name'] + '/almanac-animasyon'
adres = HF._sayfa(); t = time.time()                 # uyuyan sayfayi uyandirir (acilis ~5 dk)
with HF._ac(f"{adres}/gradio_api/call/render", {'data': [json.dumps(isler), sn]}) as r: no = json.loads(r.read())['event_id']
olay = ''
with HF._ac(f"{adres}/gradio_api/call/render/{no}", timeout=400) as r:
    for satir in r:
        s = satir.decode().rstrip('\n')
        if s.startswith('event:'): olay = s[6:].strip()
        elif s.startswith('data:') and olay == 'error': print('RET/HATA', s[5:].strip()[:600], round(time.time()-t), 'sn'); sys.exit(2)
        elif s.startswith('data:') and olay == 'complete':
            dos, bilgi = json.loads(s[5:]); os.makedirs('k', exist_ok=True)
            for d in dos or []:
                with HF._ac(d['url']) as q, open('k/'+d['orig_name'], 'wb') as f: f.write(q.read())
            print('tamam', bilgi, [d['orig_name'] for d in dos or []], round(time.time()-t), 'sn'); break
