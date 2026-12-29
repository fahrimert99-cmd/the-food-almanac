"""miks.py : anlatim+muzik (kisa_ses.wav) + kliplerin dogal sesi (dogal.wav, anlatimin altinda kisilir) -> son.wav"""
import os,subprocess,sys
D=os.environ.get('CALISMA','.').rstrip('/')+'/'; K=os.environ.get('KISA','.').rstrip('/')+'/'; S=51.25; g=float(sys.argv[1]) if len(sys.argv)>1 else -11
fs=(f'[1:a]highpass=f=90,lowpass=f=13000,volume={g}dB[d];[2:a]aresample=48000,aformat=channel_layouts=stereo[k];[d][k]sidechaincompress=threshold=0.02:ratio=3:attack=15:release=260[dk];'
    f'[0:a]aresample=48000,aformat=channel_layouts=stereo[a];[a][dk]amix=inputs=2:normalize=0,alimiter=limit=0.89:level=false,atrim=0:{S},afade=t=out:st={S-.25}:d=0.25[o]')
subprocess.run(['ffmpeg','-y','-v','error','-i',K+'kisa_ses.wav','-i',D+'dogal.wav','-i',K+'kisa_anlatim.wav','-filter_complex',fs,'-map','[o]','-ar','48000','-c:a','pcm_s16le',D+'son.wav'],check=True)
