"""karistir.py MUZIK.wav VIDEO.mp4 CIKTI.mp4 : anlatim + dogal ses + yeni muzik; goruntuye dokunmaz. Muzik anlatimin altinda kisilir, bosluklarda yukselir."""
import os,sys,subprocess
C=os.environ['CALISMA'].rstrip('/')+'/'; m,v,o=sys.argv[1:4]
def olc(f,af='anull'): r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-af',af+',ebur128','-f','null','-'],capture_output=True,text=True).stderr; return float(r.rsplit('I:',1)[1].split('LUFS')[0])
gm=float(os.environ.get('MUZIK','-23'))-olc(m); ga=-15.6-olc(C+'anlatim.wav'); print('muzik kazanci',round(gm,1),'anlatim',round(ga,1))
fc=(f"[0:a]aresample=48000,volume={ga}dB,asplit=3[n][s1][s2];[1:a]aresample=48000,volume={gm}dB,equalizer=f=2200:t=q:w=0.8:g=-4[m];[m][s1]sidechaincompress=threshold=0.03:ratio=2.2:attack=60:release=900:knee=6[md];"
    "[2:a]aresample=48000[d];[d][s2]sidechaincompress=threshold=0.02:ratio=3:attack=15:release=300[dd];[n][md][dd]amix=inputs=3:normalize=0,aresample=192000,alimiter=limit=0.8:attack=5:release=60:level=false,aresample=48000[o]")
subprocess.run(['ffmpeg','-y','-v','error','-i',C+'anlatim.wav','-i',m,'-i',C+'dogal.wav','-filter_complex',fc,'-map','[o]','-c:a','pcm_s16le',C+'son2.wav'],check=True)
subprocess.run(['ffmpeg','-y','-v','error','-i',v,'-i',C+'son2.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',o],check=True); print('son',olc(o),'LUFS')
