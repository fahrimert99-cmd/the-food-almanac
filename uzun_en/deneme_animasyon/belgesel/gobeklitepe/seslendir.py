"""seslendir.py : cekim.json -> CALISMA/ses/bN.{mp3,json} (ElevenLabs eleven_v4, harf zamanlariyla). Var olan bolumu yeniden okutmaz."""
import json,os,subprocess,base64,sys
D=os.environ['CALISMA']+'/ses/'; os.makedirs(D,exist_ok=True); J=json.load(open('cekim.json'))
for i,b in enumerate(J['bolumler']):
    if os.path.exists(D+f'b{i}.json'): continue
    m=' '.join(c['anlatim'] for c in b['L']); g=json.dumps(dict(text=m,model_id='eleven_v4',language_code='tr',seed=7,voice_settings=dict(stability=0.5,similarity_boost=0.8,speed=1.05)))
    r=subprocess.run(['curl','-sS','-m','280','-X','POST','https://api.elevenlabs.io/v1/text-to-speech/JBFqnCBsd6RMkjVDRZzb/with-timestamps?output_format=mp3_44100_128','-H','xi-api-key: dummy','-H','content-type: application/json','-d',g],capture_output=True,text=True)
    try: d=json.loads(r.stdout); ses=base64.b64decode(d['audio_base64'])
    except Exception: sys.exit(f'bolum {i} HATA '+r.stdout[:400]+r.stderr[:200])
    open(D+f'b{i}.mp3','wb').write(ses); a=d['alignment']; json.dump(dict(metin=m,a=a),open(D+f'b{i}.json','w'),ensure_ascii=False); print(i,len(m),len(a['characters']),''.join(a['characters'])==m,a['character_end_times_seconds'][-1],flush=True)
