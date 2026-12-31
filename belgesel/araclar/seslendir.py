"""seslendir.py --proje SLUG [--bolum 0,3] : dis ses. cekim.json -> CALISMA/ses/bN.{mp3|wav} + bN.json (harf zamanlari). Metni degismeyen bolumu yeniden okutmaz.
Motorlar (proje.json / kanal.json -> ses.motor):
  kokoro  ucretsiz, ticari kullanim serbest (Apache 2.0). Yalnizca Ingilizce harf zamani verir. pip install "kokoro>=0.9" soundfile ; dosyalar Hugging Face'ten iner. Yabanci adlar: ses.telaffuz {"Göbekli Tepe": "ɡəbˈɛkli tˈɛpA"}
  eleven  ElevenLabs (anahtari ortam ekler ya da ELEVENLABS_API_KEY). UCRETSIZ PLANDA TICARI KULLANIM YOK: kanal.json -> "ticari": true iken yalnizca "yayinlanmaz": true projede calisir"""
import base64,hashlib,json,os,re,subprocess,sys
import ortak as O
P,a=O.arguman(__doc__,('--bolum',dict(default=''))); V=P.a['ses']; D=P.is_+'ses/'
if V['motor']=='eleven' and P.kanal.get('ticari',True) and not P.a.get('yayinlanmaz') and not V.get('ucretli_plan'): sys.exit('ElevenLabs ucretsiz plani ticari kanalda kullanilamaz: motoru "kokoro" yap (ucretli plan varsa ses.ucretli_plan: true)')
def eleven(m,yol):
    g=json.dumps(dict(text=m,model_id=V.get('model','eleven_v4'),language_code=P.a.get('dil','en'),seed=7,voice_settings=dict(stability=.5,similarity_boost=.8,speed=V.get('hiz',1.0))))
    r=subprocess.run(['curl','-sS','-m','280','-X','POST',f"https://api.elevenlabs.io/v1/text-to-speech/{V['ses']}/with-timestamps?output_format=mp3_44100_128",'-H','xi-api-key: '+os.environ.get('ELEVENLABS_API_KEY','dummy'),'-H','content-type: application/json','-d','@-'],input=g,capture_output=True,text=True)
    try: d=json.loads(r.stdout); s=base64.b64decode(d['audio_base64'])
    except Exception: sys.exit('ElevenLabs HATA '+r.stdout[:300]+r.stderr[:200])
    open(yol+'.mp3','wb').write(s); z=d['alignment']; return z['character_start_times_seconds'],z['character_end_times_seconds'],'.mp3'
_k={}
def kokoro(m,yol):
    import numpy as np
    if not _k:
        import kokoro.model as km,kokoro.pipeline as kp,urllib.request
        def al(repo_id,filename,**k):   # kitapligin kendi indiricisi izinsiz adrese gidebiliyor; duz indirme
            f=os.path.expanduser('~/.cache/belgesel_kokoro/')+filename
            if not os.path.exists(f): os.makedirs(os.path.dirname(f),exist_ok=True); subprocess.run(['curl','-fsSL','--retry','3','-o',f+'.p',f'https://huggingface.co/{repo_id}/resolve/main/{filename}'],check=True); os.rename(f+'.p',f)
            return f
        km.hf_hub_download=kp.hf_hub_download=al; _k['p']=kp.KPipeline(lang_code=V['ses'][0],repo_id='hexgrad/Kokoro-82M')
    S=[None]*len(m); E=[None]*len(m); Y=[]; t=0.0; i=0
    g=m
    for w,f_ in (V.get('telaffuz') or {}).items(): g=g.replace(w,f'[{w}](/{f_}/)')   # misaki yazimi: harf zamanlari ozgun metinde kalir
    for r in _k['p'](g,voice=V['ses'],speed=V.get('hiz',1.0)):
        x=r.audio.numpy()
        for w in r.tokens or []:
            q=m.find(w.text,i)
            if q<0 or q-i>40 or w.start_ts is None or w.end_ts is None: continue
            n=len(w.text); d=(w.end_ts-w.start_ts)/n
            for j in range(n): S[q+j]=t+w.start_ts+d*j; E[q+j]=t+w.start_ts+d*(j+1)
            i=q+n
        Y.append(x); t+=len(x)/24000
    if sum(s is not None for s in S)<.6*len(m): sys.exit('Kokoro harf zamani veremedi (Ingilizce disi metin?)')
    son=0.0
    for j in range(len(m)):   # bosluk ve noktalama: onceki harfin sonu
        if S[j] is None: S[j]=E[j]=son
        son=E[j]
    O.wav(yol+'.wav',np.concatenate(Y),24000); return S,E,'.wav'
for i,b in enumerate(P.J['bolumler']):
    if a.bolum and str(i) not in a.bolum.split(','): continue
    m=' '.join(c['anlatim'] for c in b['L']); iz=hashlib.sha1(json.dumps([m,V],sort_keys=True).encode()).hexdigest()[:12]; f=f'{D}b{i}'
    if os.path.exists(f+'.json') and O.oku(f+'.json').get('iz')==iz: print(i,'hazir'); continue
    s,e,u=(kokoro if V['motor']=='kokoro' else eleven)(m,f)
    if len(s)!=len(m): sys.exit(f'bolum {i}: harf sayisi tutmuyor ({len(s)}/{len(m)})')
    O.yaz(f+'.json',dict(iz=iz,metin=m,uzanti=u,bas=s,son=e)); print(i,len(m),'harf',round(e[-1],1),'sn',flush=True)
