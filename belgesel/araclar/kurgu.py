"""kurgu.py --proje SLUG [adimlar: muzik ses props render teslim srt] : CALISMA/{ses,sec,klip}/ + secim.json -> CALISMA/SLUG.mp4 (1920x1080, 24 kare/sn), SLUG_telefon.mp4, SLUG.srt
secim.json: {"04":{"klip":"c04_7","bas":3,"db":-30,"ses_klip":"c04_8","hiz":1.4}, "02":{"odak":[50,40],"hareket":"içeri"}}. Klip secilmemis K cekimi duragan gorselle dolar (on izleme).
Ortam: PARCA (12) render parcasi, ES (2) ayni anda, YALNIZ=0,3 yalnizca bu parcalar. Var olan parcayi yeniden cizmez: degisiklikten sonra out/pNN.mp4 sil."""
import concurrent.futures as cf,os,shutil,subprocess,numpy as np
import ortak as O
P,a=O.arguman(__doc__,('adim',dict(nargs='*'))); C=P.is_; Z=P.zaman(); S=P.secim(); AD=a.adim or ['muzik','ses','props','render','teslim','srt']; SR=48000; TOP=Z['toplam']; KARE=round(TOP*24); R=O.KOK+'/remotion/'; PUB=C+'public/'; MZ=P.a.get('muzik',{})
if 'muzik' in AD:
    if MZ.get('dosya'):   # hazir (telifsiz) parca: basa sararak uzatilir
        O.ff('-stream_loop','-1','-i',P.yol+MZ['dosya'],'-t',str(TOP),'-af',f'afade=t=in:d=2,afade=t=out:st={TOP-4}:d=4','-ar','44100','-ac','2',C+'muzik.wav')
    else: import muzik; x,sr=muzik.uret(TOP,Z['bolum'],MZ.get('davul')); O.wav(C+'muzik.wav',x,sr)
    print('muzik',O.lufs(C+'muzik.wav'))
if 'ses' in AD:
    n=round(TOP*SR); A=np.zeros((n+SR*3,2),'f4'); D=A.copy()
    for i,t in enumerate(Z['bolum']): x=O.pcm(f"{C}ses/b{i}{O.oku(f'{C}ses/b{i}.json')['uzanti']}"); q=round(t*SR); A[q:q+len(x)]+=x
    for x in Z['L']:
        s=S.get(x['no'],{})
        if x['tur']!='K' or not s.get('klip'): continue
        k=O.pcm(f"{C}klip/{s.get('ses_klip',s['klip'])}.mp4",af='highpass=f=70,lowpass=f=13000'); b=s.get('ses_bas',s.get('bas',3)); k=k[round(b/24*SR):round((b+x['k1']-x['k0'])/24*SR)].copy()
        if not len(k): continue
        r=20*np.log10(np.sqrt((k**2).mean())+1e-7); t=20*np.log10(np.abs(k).max()+1e-7); g=min(s.get('db',-30)-r,22,-3-t); m=min(round(.3*SR),len(k)//3); k[:m]*=np.linspace(0,1,m)[:,None]; k[-m:]*=np.linspace(1,0,m)[:,None]; q=round(x['k0']/24*SR); D[q:q+len(k)]+=k*10**(g/20)
    O.wav(C+'anlatim.wav',A[:n]); O.wav(C+'dogal.wav',D[:n]); ga=-15.6-O.lufs(C+'anlatim.wav')[0]; gm=MZ.get('duzey',-20)-O.lufs(C+'muzik.wav')[0]
    fc=(f"[0:a]aresample=48000,volume={ga}dB,asplit=3[n][s1][s2];[1:a]aresample=48000,volume={gm}dB,equalizer=f=2200:t=q:w=0.8:g=-4[m];[m][s1]sidechaincompress=threshold=0.03:ratio=2.2:attack=60:release=900:knee=6[md];"
        "[2:a]aresample=48000[d];[d][s2]sidechaincompress=threshold=0.02:ratio=3:attack=15:release=300[dd];[n][md][dd]amix=inputs=3:normalize=0,aresample=192000,alimiter=limit=0.8:attack=5:release=60:level=false,aresample=48000[o]")
    O.ff('-i',C+'anlatim.wav','-i',C+'muzik.wav','-i',C+'dogal.wav','-filter_complex',fc,'-map','[o]','-c:a','pcm_s16le',C+'son.wav'); print('ses (LUFS, tepe dB)',O.lufs(C+'son.wav'))
if 'props' in AD:
    os.makedirs(PUB+'sahne',exist_ok=True); os.makedirs(PUB+'klip',exist_ok=True); shutil.copytree(R+'public/fonts',PUB+'fonts',dirs_exist_ok=True); L=[]; yok=[]
    for x in Z['L']:
        s=S.get(x['no'],{}); g=f"{C}sec/c{x['no']}.jpg"; d=dict(no=x['no'],tur=x['tur'],k0=x['k0'],k1=x['k1'],hareket=s.get('hareket',x['hareket']))
        if x['tur']=='K' and s.get('klip'): shutil.copy(f"{C}klip/{s['klip']}.mp4",f"{PUB}klip/c{x['no']}.mp4"); d['bas']=s.get('bas',3); d.update(hiz=s['hiz']) if s.get('hiz') else None
        else:
            if x['tur']=='K': d.update(tur='G',hareket='içeri')
            if os.path.exists(g): shutil.copy(g,PUB+'sahne/')
            else: yok.append(x['no'])
        if s.get('odak'): d['odak']=s['odak']
        L.append(d)
    if yok: raise SystemExit(f'gorsel yok: {yok}')
    k0={x['no']:x['k0'] for x in Z['L']}; Y=[]; bc=P.a.get('baslik_cekim')
    if bc: Y.append(dict(k0=k0[bc[0]]+4,k1=k0[bc[1]]-6,ana=P.a['baslik'],**({'ust':P.a['ust_yazi']} if P.a.get('ust_yazi') else {})))
    for b,ad in zip(P.J['bolumler'],P.a.get('bolum_yazilari') or []):
        if ad: k=k0[b['L'][0]['no']]; Y.append(dict(k0=k+6,k1=k+90,ana=ad))
    O.yaz(C+'props.json',dict(fps=24,kare=KARE,cekimler=L,yazilar=Y,bitis=L[-1]['k1'])); print(KARE,'kare')
if 'render' in AD:
    if not os.path.exists(R+'node_modules'): subprocess.run(['npm','ci','--no-audit','--no-fund'],cwd=R,check=True,stdout=subprocess.DEVNULL)
    N,ES=int(os.environ.get('PARCA','12')),int(os.environ.get('ES','2')); s=[round(i*KARE/N) for i in range(N+1)]; tar=os.environ.get('TARAYICI','/opt/pw-browsers/chromium'); tar=[f'--browser-executable={tar}'] if os.path.exists(tar) else []
    def bir(i):
        o=f'{C}out/p{i:02d}.mp4'
        if os.path.exists(o): return i,'var'
        for cc in (2,1):   # tarayici arada bir kopuyor: ikinci deneme tek sekmeyle
            r=subprocess.run(['./node_modules/.bin/remotion','render','src/index.tsx','Belgesel',o+'.p.mp4',f'--props={C}props.json',f'--public-dir={PUB}',f'--frames={s[i]}-{s[i+1]-1}',f'--concurrency={cc}','--crf=16','--muted','--log=error',*tar],cwd=R,capture_output=True,text=True)
            if r.returncode==0: break
        if r.returncode==0: os.rename(o+'.p.mp4',o)
        return i,(r.stdout+r.stderr)[-300:] or 'tamam'
    L=[int(q) for q in os.environ['YALNIZ'].split(',')] if os.environ.get('YALNIZ') else range(N)
    with cf.ThreadPoolExecutor(ES) as ex:
        for x in ex.map(bir,L): print(*x,flush=True)
if 'teslim' in AD:   # parcalari birlestirir, renk araligini duzeltir (Remotion pc/bt601 verir), sesi ekler. 10 dk video icin ~20 dk
    F=sorted(f for f in os.listdir(C+'out') if f.startswith('p') and f.endswith('.mp4') and '.p.' not in f); open(C+'liste.txt','w').write(''.join(f"file '{C}out/{f}'\n" for f in F)); o=f'{C}{P.slug}.mp4'
    O.ff('-f','concat','-safe','0','-i',C+'liste.txt','-i',C+'son.wav','-map','0:v','-map','1:a','-vf','scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int+bicubic,format=yuv420p','-c:v','libx264','-preset','medium','-crf','20','-profile:v','high','-bf','2','-g','48','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',o)
    O.ff('-i',o,'-c:v','libx264','-preset','faster','-crf','25','-maxrate','3500k','-bufsize','7000k','-g','48','-c:a','copy','-movflags','+faststart',f'{C}{P.slug}_telefon.mp4'); print(o,os.path.getsize(o)//10**6,'MB',O.lufs(o))
if 'srt' in AD:
    t=lambda s: f'{int(s//3600):02d}:{int(s%3600//60):02d}:{int(s%60):02d},{int(s%1*1000):03d}'; open(f'{C}{P.slug}.srt','w').write('\n'.join(f"{i+1}\n{t(x['bas'])} --> {t(x['ses_son']+.15)}\n{P.M[x['no']]['anlatim']}\n" for i,x in enumerate(Z['L'])))
