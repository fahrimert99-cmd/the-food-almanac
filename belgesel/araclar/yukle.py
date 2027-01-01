"""yukle.py --proje SLUG [--kontrol] [--kuru] : bitmis filmi YouTube'a yukler. Is akisi: .github/workflows/belgesel_yukle.yml (tetik: belgesel/yukle.json).
Guvenlik: token'in kanali kanal.json -> kanal_id ile AYNI degilse yuklemez; "yayinlanmaz": true projeyi yuklemez; ayni baslik kanalda varsa yuklemez; hep "private" yukler
(yukle.json -> "yayin": "2027-01-12T19:00:00Z" verilirse o saatte kendiliginden acilir). Yapay icerik beyani her zaman acik.
--gizle: belgesel/gizle.json -> "ozel" listesindeki videolari ozel yapar, "ac" listesindekileri yeniden herkese acar. Hicbir video silinmez.
--zamanla VIDEO_ID --yayin SAAT: yuklenmis gizli videoyu o saatte herkese acilacak sekilde zamanlar.
--sayfa: kanal.json -> sayfa: kanal aciklamasi, anahtar kelimeler ve ust gorsel (ad ve profil resmi yalnizca Studio'dan elle degisir).
Ortam: YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN"""
import datetime,os,re,sys,time
import ortak as O
P,a=O.arguman(__doc__,('--video',{}),('--srt',{}),('--kapak',{}),('--zamanla',dict(default='')),('--yayin',dict(default='')),('--kontrol',dict(action='store_true')),('--gizle',dict(action='store_true')),('--sayfa',dict(action='store_true')),('--kuru',dict(action='store_true'))); K=P.kanal; Y=P.a.get('youtube',{})
def ozet(s):
    print(s); f=os.environ.get('GITHUB_STEP_SUMMARY')
    if f: open(f,'a').write(s+'\n\n')
def aciklama():
    p=[Y.get('aciklama','').strip()]
    if Y.get('kaynaklar'): p.append(K.get('kaynak_basligi','Sources')+'\n'+'\n'.join(f'{i}. {k}' for i,k in enumerate(Y['kaynaklar'],1)))
    if P.J and os.path.exists(P.yol+'zaman.json'):   # bolumler (YouTube: ilki 0:00, en az 3 bolum)
        Z=P.zaman(); ad=P.a.get('bolum_yazilari') or []; B=[(0,P.a['baslik'])]+[(int(t),n) for t,n in zip(Z['bolum'],ad) if n and t>9]
        if len(B)>=3: p.append('\n'.join(f'{t//60}:{t%60:02d} {n}' for t,n in B))
    p.append(K['uyari']); e=[re.sub(r'\W','',x).lower() for x in Y.get('etiketler',[])[:3]]; p.append(' '.join('#'+x for x in e if x)); return re.sub('[<>]','','\n\n'.join(x for x in p if x))[:4900]
baslik=(Y.get('baslik') or P.a['baslik'])[:100]; yayin=a.yayin.strip()
if yayin:
    t=datetime.datetime.fromisoformat(yayin.replace('Z','+00:00'))
    if t<datetime.datetime.now(datetime.timezone.utc)+datetime.timedelta(minutes=30): sys.exit('yayin saati en az 30 dk ileride olmali: '+yayin)
govde=dict(snippet=dict(title=baslik,description=aciklama(),tags=Y.get('etiketler',[]),categoryId=str(K.get('kategori','27')),defaultLanguage=P.a.get('dil','en'),defaultAudioLanguage=P.a.get('dil','en')),status=dict(privacyStatus='private',selfDeclaredMadeForKids=False,containsSyntheticMedia=True,**({'publishAt':yayin} if yayin else {})))
if a.kuru: print('kanal:',K['ad'],K['kanal_id']); print(__import__('json').dumps(govde,ensure_ascii=False,indent=1)); sys.exit()
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build
from googleapiclient.errors import HttpError
from googleapiclient.http import MediaFileUpload
yt=build('youtube','v3',credentials=Credentials(None,refresh_token=os.environ['YT_REFRESH_TOKEN'],token_uri='https://oauth2.googleapis.com/token',client_id=os.environ['YT_CLIENT_ID'],client_secret=os.environ['YT_CLIENT_SECRET']))
k=(yt.channels().list(part='snippet,statistics,contentDetails',mine=True).execute().get('items') or [None])[0]
if not k: sys.exit('token bir kanala bagli degil')
ozet(f"### Kanal: {k['snippet']['title']} {k['snippet'].get('customUrl','')} · {k['statistics'].get('subscriberCount','?')} abone · {k['statistics'].get('videoCount','?')} video")
if k['id']!=K['kanal_id']: sys.exit(f"KANAL ESLESMIYOR: token {k['snippet']['title']} ({k['id']}), beklenen {K['ad']} ({K['kanal_id']}). Hicbir sey yuklenmedi.")
ozet('Kanal eslesti: '+K['ad'])
if a.kontrol:
    I=[v['snippet']['resourceId']['videoId'] for v in yt.playlistItems().list(part='snippet',playlistId=k['contentDetails']['relatedPlaylists']['uploads'],maxResults=5).execute().get('items',[])]
    for v in yt.videos().list(part='snippet,status,contentDetails,processingDetails',id=','.join(I)).execute().get('items',[]) if I else []: ozet(f"- {v['id']} {v['snippet']['publishedAt']} {v['snippet']['title']} | {v['status']['privacyStatus']} {v['status'].get('publishAt','')} | {v['contentDetails'].get('duration')} {v['contentDetails'].get('definition')} | islem: {v.get('processingDetails',{}).get('processingStatus')} | yapay icerik: {v['status'].get('containsSyntheticMedia')} | dil: {v['snippet'].get('defaultAudioLanguage')} | aciklama: {len(v['snippet'].get('description',''))} harf, etiket: {len(v['snippet'].get('tags',[]))}")
    ozet('Kontrol modu: hicbir sey yuklenmedi.'); sys.exit()
if a.zamanla:
    v=(yt.videos().list(part='snippet,status',id=a.zamanla).execute().get('items') or [None])[0]
    if not yayin: sys.exit('yayin saati yok')
    if not v or v['snippet']['channelId']!=K['kanal_id'] or v['snippet']['title']!=baslik: sys.exit('video bu kanalda yok ya da basligi bu projenin degil')
    if v['status']['privacyStatus']!='private': sys.exit('video zaten '+v['status']['privacyStatus'])
    yt.videos().update(part='status',body=dict(id=a.zamanla,status=dict(privacyStatus='private',publishAt=yayin,selfDeclaredMadeForKids=False,containsSyntheticMedia=True,embeddable=True,license='youtube',publicStatsViewable=True))).execute()
    st=yt.videos().list(part='status',id=a.zamanla).execute()['items'][0]['status']; ozet(f"Zamanlandi: https://youtu.be/{a.zamanla} {st.get('publishAt')} | {st}"); sys.exit()
if a.sayfa:
    G=K['sayfa']; c=yt.channels().list(part='brandingSettings',id=K['kanal_id']).execute()['items'][0]['brandingSettings'].get('channel',{}); c.pop('title',None); ozet('Eski aciklama:\n'+c.get('description','')[:1000])
    c.update(description=G['aciklama'],keywords=' '.join(f'"{w}"' if ' ' in w else w for w in G['anahtar'])); c.pop('unsubscribedTrailer',None) if G.get('fragman_kaldir') else None; g=dict(id=K['kanal_id'],brandingSettings=dict(channel=c))
    if G.get('banner'): g['brandingSettings']['image']=dict(bannerExternalUrl=yt.channelBanners().insert(media_body=MediaFileUpload(O.KOK+'/'+G['banner'],mimetype='image/jpeg')).execute()['url'])
    yt.channels().update(part='brandingSettings',body=g).execute(); ozet('Kanal sayfasi guncellendi: aciklama, anahtar kelimeler'+(', ust gorsel' if G.get('banner') else '')); sys.exit()
if a.gizle:
    G=O.oku(O.KOK+'/gizle.json'); ALAN=('privacyStatus','embeddable','license','publicStatsViewable','selfDeclaredMadeForKids','containsSyntheticMedia'); n=0; hata=0
    for hedef,L in (('private',G.get('ozel',[])),('public',G.get('ac',[]))):
        V={}
        for i in range(0,len(L),50): V.update({v['id']:v for v in yt.videos().list(part='snippet,status',id=','.join(L[i:i+50])).execute().get('items',[])})
        for i in L:
            v=V.get(i)
            if not v or v['snippet']['channelId']!=K['kanal_id']: ozet(f'- {i}: bu kanalda bulunamadi, atlandi'); continue
            if v['status']['privacyStatus']==hedef and not v['status'].get('publishAt'): print(i,'zaten',hedef); continue
            st={k:x for k,x in v['status'].items() if k in ALAN}; st['privacyStatus']=hedef
            try: yt.videos().update(part='status',body=dict(id=i,status=st)).execute(); n+=1; ozet(f"- {i} {v['snippet']['title'][:60]}: {v['status']['privacyStatus']}{' (zamanli)' if v['status'].get('publishAt') else ''} -> {hedef}")
            except Exception as e: hata+=1; ozet(f'- {i}: degistirilemedi: {str(e)[:120]}')
    ozet(f'{n} video degisti, {hata} hata'); sys.exit(1 if hata else 0)
if P.a.get('yayinlanmaz'): sys.exit('bu proje yayinlanmaz olarak isaretli (proje.json)')
if not a.video or not os.path.exists(a.video): sys.exit('video yok')
for v in yt.playlistItems().list(part='snippet',playlistId=k['contentDetails']['relatedPlaylists']['uploads'],maxResults=50).execute().get('items',[]):
    if v['snippet']['title']==baslik: ozet('Bu baslikla video zaten var, yuklenmedi: https://youtu.be/'+v['snippet']['resourceId']['videoId']); sys.exit()
q=yt.videos().insert(part='snippet,status',body=govde,media_body=MediaFileUpload(a.video,chunksize=16<<20,resumable=True,mimetype='video/mp4')); r=None; n=0
while r is None:
    try: d,r=q.next_chunk(); print('yukleniyor',int(d.progress()*100) if d else 100,'%',flush=True)
    except HttpError as e:
        if e.resp.status<500 or n>5: raise
        n+=1; time.sleep(2**n)
vid=r['id']; ozet(f"Yuklendi (gizli{', yayin '+yayin if yayin else ''}): https://youtu.be/{vid} · https://studio.youtube.com/video/{vid}/edit")
for ad,is_ in (('kapak',lambda: yt.thumbnails().set(videoId=vid,media_body=MediaFileUpload(a.kapak)).execute() if a.kapak and os.path.exists(a.kapak) else ozet('Kapak dosyasi yok, Studio\'dan ekle')),
               ('altyazi',lambda: yt.captions().insert(part='snippet',body=dict(snippet=dict(videoId=vid,language=P.a.get('dil','en'),name='')),media_body=MediaFileUpload(a.srt,mimetype='application/octet-stream')).execute() if a.srt and os.path.exists(a.srt) else None)):
    try: is_()
    except Exception as e: ozet(f'{ad} eklenemedi: {str(e)[:150]}')
