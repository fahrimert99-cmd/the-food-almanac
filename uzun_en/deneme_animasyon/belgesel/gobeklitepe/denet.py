"""denet.py : bitmis videodan cekim basina bir kare (4 sayfa), siyah/donuk kare ve parca eki denetimi"""
import json,os,subprocess
from PIL import Image,ImageDraw
C=os.environ['CALISMA']+'/'; L=json.load(open(C+'zaman.json'))['L']; w,h=480,270; V=C+'gobeklitepe.mp4'
K=[(x['no'],x['k0']+(x['k1']-x['k0'])//2) for x in L]; s='+'.join(f'eq(n,{k})' for _,k in K)
r=subprocess.run(['ffmpeg','-v','error','-i',V,'-vf',f"select='{s}',scale={w}:{h}",'-fps_mode','passthrough','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout; n=w*h*3; print(len(r)//n,'kare')
for p in range(4):
    A=K[p*28:p*28+28]; I=Image.new('RGB',(w*4,h*-(-len(A)//4))); d=ImageDraw.Draw(I)
    for i,(no,k) in enumerate(A): j=p*28+i; x,y=i%4*w,i//4*h; I.paste(Image.frombytes('RGB',(w,h),r[j*n:j*n+n]),(x,y)); d.text((x+4,y+3),f'{no}  {k/24/60:.0f}:{k/24%60:04.1f}' if 0 else f'{no} {int(k/24//60)}:{int(k/24%60):02d}',fill='yellow')
    I.save(f'{C}d{p+1}.jpg',quality=86)
