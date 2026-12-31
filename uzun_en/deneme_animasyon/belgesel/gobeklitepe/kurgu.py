"""kurgu.py [ses props render bitir srt] : zaman.json + secim.json + ses/ + klip/ + sahne/ -> CALISMA/gobeklitepe.mp4 (1920x1080, 24 kare/sn)
secim.json: {"04":{"klip":"c04_7","bas":3,"db":-30,"ses_klip":"c04_8","ses_bas":0}, "02":{"odak":[50,40],"hareket":"içeri"}}"""
import json,os,sys,subprocess,shutil,numpy as np,concurrent.futures as cf
C=os.environ['CALISMA'].rstrip('/')+'/'; R=C+'remotion/'; sys.path.insert(0,os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../../araclar')); import ortak as O,hazirla as H
Z=json.load(open(C+'zaman.json')); J=json.load(open('cekim.json')); M={c['no']:c for b in J['bolumler'] for c in b['L']}; S=json.load(open(C+'secim.json')) if os.path.exists(C+'secim.json') else {}
AD=sys.argv[1:] or ['ses','props','render','bitir','srt']; SR=48000; TOP=Z['toplam']; KARE=round(TOP*24); FF=['ffmpeg','-y','-v','error']
def pcm(f,af='anull'): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-af',af,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout,'f4').reshape(-1,2)
def yaz(f,a): subprocess.run(FF+['-f','f32le','-ac','2','-ar',str(SR),'-i','-','-c:a','pcm_s16le',f],input=np.clip(a,-1,1).astype('f4').tobytes(),check=True)
if 'ses' in AD:
    n=round(TOP*SR); A=np.zeros((n+SR*3,2),'f4'); D=A.copy()
    for i,t in enumerate(Z['bolum']): x=pcm(f'{C}ses/b{i}.mp3'); q=round(t*SR); A[q:q+len(x)]+=x
    for x in Z['L']:
        s=S.get(x['no'],{})
        if x['tur']!='K' or not s.get('klip'): continue
        k=pcm(f"{C}klip/{s.get('ses_klip',s['klip'])}.mp4",'highpass=f=70,lowpass=f=13000'); b=s.get('ses_bas',s.get('bas',3)); k=k[round(b/24*SR):round((b+x['k1']-x['k0'])/24*SR)].copy()
        r=20*np.log10(np.sqrt((k**2).mean())+1e-7); t=20*np.log10(np.abs(k).max()+1e-7); g=min(s.get('db',-30)-r,22,-3-t); m=round(.3*SR); k[:m]*=np.linspace(0,1,m)[:,None]; k[-m:]*=np.linspace(1,0,m)[:,None]; q=round(x['k0']/24*SR); D[q:q+len(k)]+=k*10**(g/20); print(x['no'],'doğal ses',round(r),'->',round(r+g),'dB')
    yaz(C+'anlatim.wav',A[:n]); yaz(C+'dogal.wav',D[:n]); mz,ms=H.muzik(TOP,Z['bolum'],[]); O.wav_yaz(C+'muzik.wav',mz,ms); H.karisim(C+'anlatim.wav',C+'muzik.wav',C+'karisim.wav')
    subprocess.run(FF+['-i',C+'karisim.wav','-i',C+'dogal.wav','-i',C+'anlatim.wav','-filter_complex',f'[2:a]aresample=48000[k];[1:a][k]sidechaincompress=threshold=0.02:ratio=3:attack=15:release=300[d];[0:a]aresample=48000,aformat=channel_layouts=stereo[a];[a][d]amix=inputs=2:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=9,aresample=48000,afade=t=out:st={TOP-2.5}:d=2.5[o]','-map','[o]','-c:a','pcm_s16le',C+'son.wav'],check=True)
if 'props' in AD:
    L=[]
    for x in Z['L']:
        s=S.get(x['no'],{}); d=dict(no=x['no'],tur=x['tur'],k0=x['k0'],k1=x['k1'],hareket=s.get('hareket',x['hareket']))
        if x['tur']=='K' and s.get('klip'): shutil.copy(f"{C}klip/{s['klip']}.mp4",f"{R}public/klip/c{x['no']}.mp4"); d['bas']=s.get('bas',3)
        elif x['tur']=='K': d.update(tur='G',hareket='içeri')   # klip gelmeden ön izleme
        if s.get('odak'): d['odak']=s['odak']
        L.append(d)
    k0={x['no']:x['k0'] for x in Z['L']}; ilk=[b['L'][0]['no'] for b in J['bolumler']]; Y=[dict(k0=k0['08']+4,k1=k0['10']-6,ana="Göbeklitepe'de Bir Gün",ust='Yaklaşık 11 bin yıl önce')]
    for i,(b,ad) in enumerate(zip(J['bolumler'][1:6],['Şafak','Taş ocağı','Taşıma','Taşların içi','Şölen'])): Y.append(dict(k0=k0[ilk[i+1]]+6,k1=k0[ilk[i+1]]+90,ana=ad))
    json.dump(dict(fps=24,kare=KARE,cekimler=L,yazilar=Y,bitis=Z['L'][-1]['k1']),open(C+'props.json','w'),ensure_ascii=False); print(KARE,'kare')
if 'render' in AD:   # PARCA parca, ayni anda ES tane; var olan parcayi yeniden cizmez (degisiklikten sonra out/p*.mp4 sil)
    P,ES=int(os.environ.get('PARCA','12')),int(os.environ.get('ES','2')); os.makedirs(R+'out',exist_ok=True); s=[round(i*KARE/P) for i in range(P+1)]
    def bir(i):
        o=f'out/p{i:02d}.mp4'
        if os.path.exists(R+o): return i,'var'
        r=subprocess.run(['./node_modules/.bin/remotion','render','src/indexBelgesel.tsx','Belgesel',f'out/_p{i:02d}.mp4',f'--props={C}props.json',f'--frames={s[i]}-{s[i+1]-1}','--concurrency=2','--crf=16','--muted','--log=error','--browser-executable=/opt/pw-browsers/chromium'],cwd=R,capture_output=True,text=True)
        if r.returncode==0: os.rename(f'{R}out/_p{i:02d}.mp4',R+o)
        return i,(r.stdout+r.stderr)[-300:] or 'tamam'
    with cf.ThreadPoolExecutor(ES) as ex:
        for x in ex.map(bir,[int(q) for q in os.environ['YALNIZ'].split(',')] if os.environ.get('YALNIZ') else range(P)): print(*x,flush=True)
if 'bitir' in AD:
    F=sorted(f for f in os.listdir(R+'out') if f.startswith('p') and f.endswith('.mp4')); open(C+'liste.txt','w').write(''.join(f"file '{R}out/{f}'\n" for f in F))
    subprocess.run(FF+['-f','concat','-safe','0','-i',C+'liste.txt','-i',C+'son.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',C+'gobeklitepe.mp4'],check=True)
    print(subprocess.run(f"ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,nb_frames,pix_fmt -of csv=p=0 {C}gobeklitepe.mp4; ffmpeg -hide_banner -nostats -i {C}gobeklitepe.mp4 -vn -af ebur128=peak=true -f null - 2>&1 | grep -E 'I:|Peak:' | tail -2",shell=True,capture_output=True,text=True).stdout)
if 'srt' in AD:
    t=lambda s: f'{int(s//3600):02d}:{int(s%3600//60):02d}:{int(s%60):02d},{int(s%1*1000):03d}'; open(C+'gobeklitepe.srt','w').write('\n'.join(f"{i+1}\n{t(x['bas'])} --> {t(x['ses_son']+.15)}\n{M[x['no']]['anlatim']}\n" for i,x in enumerate(Z['L'])))
