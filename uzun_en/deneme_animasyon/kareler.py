"""kareler.py SAHNE KLIP GORSEL SANIYE [hiz=1.0] [ileri-geri] [arasiz] [bolge=x0,y0,x1,y1;...] : klibi 30 kare/sn 1920x1080 karelere cevirir -> SAHNE klasoru
Duran yerlerde orijinal cizim kalir, yalnizca hareket eden yerler klipten gelir."""
import subprocess, sys, os, json, shutil, math, numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
from scipy.ndimage import gaussian_filter, maximum_filter
hedef, klip, gorsel, sure = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4])
hiz = float(sys.argv[5]) if len(sys.argv) > 5 else 1.0; ger = 'ileri-geri' in sys.argv
K = 1 if 'arasiz' in sys.argv else 6; W, H = 1920, 1080        # arasiz: ara kare uretilmez (ince detayli ve dogal hizli kliplerde leke birakmaz)
ES, YAY = (3, 4) if 'arasiz' in sys.argv else (7, 10)
w, h, fr, nk = subprocess.run(['ffprobe','-v','error','-count_frames','-show_entries','stream=width,height,r_frame_rate,nb_read_frames','-of','csv=p=0',klip],capture_output=True,text=True).stdout.strip().split(',')[:4]
w, h, fps = int(w), int(h), eval(fr)
ham = subprocess.run(['ffmpeg','-v','error','-i',klip,'-vf',f'minterpolate=fps={fps*K}:mi_mode=mci:mc_mode=aobmc:vsbmc=1' if K > 1 else 'null','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True,check=True).stdout
F = np.frombuffer(ham, np.uint8).reshape(-1, h, w, 3)
still = np.asarray(Image.open(gorsel).convert('RGB').resize((W, H), Image.LANCZOS)).astype(np.float32)
s = max(w/W, h/H); ox, oy = (W*s-w)/2, (H*s-h)/2                 # iste.py ile ayni kirpma
def buyut(a):                                                     # klip karesini gorselin tam konumuna yerlestirir
    return np.asarray(Image.fromarray(a).transform((W, H), Image.AFFINE, (s, 0, -ox, 0, s, -oy), Image.BICUBIC)).astype(np.float32)
yy, xx = np.mgrid[0:H, 0:W]; ic = np.clip(np.minimum.reduce([(xx*s-ox), (w-1-(xx*s-ox)), (yy*s-oy), (h-1-(yy*s-oy))])/6, 0, 1).astype(np.float32)
ic0 = ic
for x in sys.argv:                                                # bolge=x0,y0,x1,y1[;...]: hareket yalnizca bu kutularda (yumusak kenar)
    if x.startswith('bolge='):
        b = np.zeros((H, W), np.float32)
        for q in x[6:].split(';'): x0, y0, x1, y1 = map(int, q.split(',')); b[max(0,y0):y1, max(0,x0):x1] = 1
        ic = ic*gaussian_filter(b, 14)
f0 = F[0].astype(np.float32); B0 = buyut(F[0]); G0 = gaussian_filter(f0, (3.5, 3.5, 0)); I = np.asarray(ic0 > 0.99, np.float32)[..., None]; renk = gaussian_filter((still-B0)*I, (40, 40, 0))/np.maximum(gaussian_filter(I, (40, 40, 0)), 1e-3)      # yumusak renk duzeltmesi
def yer(t):
    T = (len(F)-1)/(fps*K)/hiz
    if ger: return (1-math.cos(math.pi*min(t/T, max(1, round(sure/T)))))/2
    u = min(1, t/T); return u
def kare(i):
    a = F[min(len(F)-1, int(round(yer(i/30)*(len(F)-1))))]
    d = np.abs(gaussian_filter(a.astype(np.float32), (3.5, 3.5, 0))-G0).max(2)      # ince cizgi titresimi degil, gercek yer degisimi
    d = gaussian_filter(maximum_filter(d, 9 if K > 1 else 15), 4); m = np.clip((d-ES)/YAY, 0, 1); m = m*m*(3-2*m)
    m = buyut(np.repeat((m*255).astype(np.uint8)[..., None], 3, 2))[..., :1]/255*ic[..., None]
    out = still*(1-m)+(buyut(a)+renk)*m
    Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(f'{hedef}/{i:04d}.jpg', quality=94, subsampling=0); return float(m.mean())
if __name__ == '__main__':
    shutil.rmtree(hedef, ignore_errors=True); os.makedirs(hedef); n = round(sure*30)
    with ProcessPoolExecutor(4) as p: o = list(p.map(kare, range(n), chunksize=8))
    print(hedef, n, 'kare; hareketli alan ort %', round(100*sum(o)/n, 1), 'en cok %', round(100*max(o), 1))
