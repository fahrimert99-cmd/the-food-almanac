"""muzik.py : kodla uretilen gizemli belgesel muzigi (telif yok, ~2 dk surer). uret(toplam, bolum_baslari, davul) -> (stereo dizi, 44100)
davul: bolum basina None | "agir" | "yuruyus" | "kalp" | "solen". Hazir bir muzik dosyasi kullanmak icin proje.json -> muzik.dosya
Katmanlar: derin ugultu (Re), hicaz renkli yavas akorlar, ney benzeri ezgi, tel (Karplus-Strong), cerceve davul, bolum girislerinde kabaris + derin vurus, 5 sn'lik yanki."""
import numpy as np
from scipy.signal import fftconvolve,butter,sosfilt
SR=44100; hz=lambda m: 440*2**((m-69)/12)
def alc(x,f,n=2): return sosfilt(butter(n,f,'low',fs=SR,output='sos'),x,axis=0)
def yuk(x,f,n=2): return sosfilt(butter(n,f,'high',fs=SR,output='sos'),x,axis=0)
def ekle(A,x,t,g=1,pan=0):   # pan -1..1
    i=int(t*SR); x=x[:max(0,len(A)-i)]; a=(pan+1)*np.pi/4; A[i:i+len(x),0]+=x*g*np.cos(a)*1.414; A[i:i+len(x),1]+=x*g*np.sin(a)*1.414
def ney(notalar,rng):   # [(midi,sure)]: kaymali, nefesli, titresimli tek nefes
    n=int(sum(s for _,s in notalar)*SR); m=np.zeros(n); e=np.zeros(n); i=0
    for k,(p,s) in enumerate(notalar):
        L=int(s*SR); m[i:i+L]=p; t=np.linspace(0,1,L); e[i:i+L]=.62+.38*np.sin(np.pi*np.clip(t*1.05,0,1))**.7; i+=L
    g=int(.09*SR); m=np.convolve(np.pad(m,g,'edge'),np.hanning(2*g+1)/np.hanning(2*g+1).sum(),'valid')[:n]; e=np.convolve(np.pad(e,g,'edge'),np.ones(2*g+1)/(2*g+1),'valid')[:n]
    t=np.arange(n)/SR; vib=.16*np.sin(2*np.pi*(4.7*t+.25*np.sin(2*np.pi*.21*t)))*np.clip((t-.5)/1.2,0,1); f=hz(m+vib); ph=2*np.pi*np.cumsum(f)/SR
    ton=np.sin(ph)+.34*np.sin(2*ph+.4)+.17*np.sin(3*ph+1)+.05*np.sin(4*ph)
    nef=rng.normal(0,1,n); nef=yuk(alc(nef,2600),500); nef/=np.abs(nef).max()+1e-9
    z=np.clip(t/.35,0,1)**1.3*np.clip((t[-1]-t)/.9,0,1)**1.2; return (ton*.8+nef*(.34+.3*np.exp(-t/.25)))*e*z
def tel(p,sure,rng,yumusak=.5):   # Karplus-Strong
    N=int(SR/hz(p)); b=rng.uniform(-1,1,N); b=np.convolve(np.r_[b,b],np.ones(5)/5,'same')[:N]; n=int(sure*SR); o=np.empty(n+N); o[:N]=b; k=.9975 if p<55 else .9955
    for i in range(N,n+N,N): j=min(N,n+N-i); s=o[i-N:i]; o[i:i+j]=(k*((1-yumusak*.5)*s+yumusak*.5*np.roll(s,1)))[:j]
    return o[:n]*np.exp(-np.arange(n)/SR/(sure*.45))
def davul(guc,rng,f0=62):
    n=int(2.2*SR); t=np.arange(n)/SR; f=f0*(1+.9*np.exp(-t/.035)); x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.55); d=alc(rng.normal(0,1,n),900)*np.exp(-t/.05)*.5; return (x+d)*guc
def yanki(x,sure=5.2,rng=None):
    n=int(sure*SR); t=np.arange(n)/SR; ir=rng.normal(0,1,(n,2))*np.exp(-t*6.0/sure)[:,None]*np.clip(t/.03,0,1)[:,None]; ir=yuk(alc(ir,3200),140); ir/=np.sqrt((ir**2).sum(0)); return np.stack([fftconvolve(x[:,c],ir[:,c])[:len(x)] for c in (0,1)],1)
# hicaz (Re): Re Mib Fa# Sol La Sib Do
EZGI=[[(69,1.6),(70,.7),(69,.6),(67,.7),(66,1.5),(63,.7),(62,3.0)],[(62,1.4),(63,.6),(66,.9),(67,2.6)],[(74,2.0),(72,.6),(70,.7),(69,2.8)],[(67,1.1),(66,.6),(67,.5),(69,2.4),(67,.7),(66,.7),(63,.8),(62,2.8)],
      [(69,2.6),(67,.6),(70,.8),(69,3.0)],[(66,1.2),(67,.6),(66,.6),(63,1.0),(62,3.4)],[(62,1.0),(66,.8),(69,1.2),(70,.7),(69,3.2)]]
AKOR=[[38,45,50,54],[38,46,51,55],[36,43,48,51],[38,45,50,57],[43,50,55,58],[39,46,51,55],[38,45,52,57],[38,45,50,54]]
PLAN0=[ # bolum basina: ugultu, pad, ney arasi sn, tel arasi sn, davul turu
 dict(u=1.0,p=.75,ney=17,tel=9,d=None),dict(u=.75,p=.9,ney=21,tel=6.5,d=None),dict(u=.95,p=.7,ney=26,tel=8,d='agir'),dict(u=1.05,p=.8,ney=30,tel=9,d='yuruyus'),dict(u=1.15,p=.9,ney=18,tel=11,d='kalp'),dict(u=.85,p=.9,ney=20,tel=6,d='solen'),dict(u=.9,p=1.0,ney=15,tel=10,d=None)]
def uret(top,B,davullar=None,tohum=11):
    PLAN=[dict(PLAN0[i%len(PLAN0)],d=(davullar or [None]*len(B))[i] if davullar else PLAN0[i%len(PLAN0)]["d"]) for i in range(len(B))]
    rng=np.random.default_rng(tohum); n=int(top*SR); K=np.zeros((n,2)); W=np.zeros((n,2)); t=np.arange(n)/SR; S=list(B)+[top]
    ug=np.interp(t,[x for i,b in enumerate(B) for x in (b+4 if i else 0,S[i+1]-3)],[q['u'] for q in PLAN for _ in (0,1)]); pg=np.interp(t,[x for i,b in enumerate(B) for x in (b+4 if i else 0,S[i+1]-3)],[q['p'] for q in PLAN for _ in (0,1)])
    for c in (0,1):   # ugultu: hafif akortsuz tellerden kalin zemin
        x=np.zeros(n)
        for p,g in ((26,.55),(38,.5),(45,.2),(50,.10)):
            for d in (-.06,.05): f=hz(p+d*(1 if c else -1)); l=.7+.3*np.sin(2*np.pi*(.031+.007*p/10)*t+p+c*1.3+d*9); x+=g*l*sum(np.sin(2*np.pi*f*h*t+h*c)/h**1.7 for h in (1,2,3,4,5))
        K[:,c]+=.036*x*ug
    hava=np.stack([alc(yuk(rng.normal(0,1,n),220),700) for _ in (0,1)],1); hava*=(.5+.5*np.sin(2*np.pi*.043*t+1))[:,None]**2; W+=hava*.02
    bl=11.0
    for b in range(int(top/bl)+1):   # yavas akorlar
        t0=b*bl-1.5; L=int((bl+5)*SR); q=np.arange(L)/SR; e=np.clip(q/4.5,0,1)**1.5*np.clip((bl+5-q)/5,0,1)**1.5; A=AKOR[b%len(AKOR)]
        for j,p in enumerate(A[1:]+[A[-1]+12]):
            for d,pan in ((.05,-.6),(-.05,.6)):
                f=hz(p+d); x=(np.sin(2*np.pi*f*q)+.35*np.sin(4*np.pi*f*q+1)*(.6+.4*np.sin(2*np.pi*.13*q+j))+.12*np.sin(6*np.pi*f*q))*e*(.034 if j<3 else .010); i=max(0,int(t0*SR)); x=x[i-int(t0*SR):]
                x=x[:n-i]; ekle(W,x*pg[i:i+len(x)],i/SR,1,pan)
    for i,b in enumerate(B):
        P=PLAN[i%len(PLAN)]; son=S[i+1]
        if i:   # kabaris + derin vurus
            L=int(3.2*SR); q=np.linspace(0,1,L); x=alc(rng.normal(0,1,L),1400)*q**3*.10+np.sin(2*np.pi*np.cumsum(hz(38+12*q**2))/SR)*q**3*.05; ekle(W,x,b-3.2)
            ekle(K,davul(.42,rng,46),b); ekle(W,davul(.42,rng,46),b)
        z=b+(1.0 if i==0 else -1.0); k=0
        while z<son-9: ekle(W,ney(EZGI[(i*2+k)%len(EZGI)],rng),z,.092,rng.uniform(-.3,.3)); z+=P['ney']*rng.uniform(.85,1.2); k+=1
        z=b+5
        while z<son-4:
            G=rng.choice([38,45,50,51,54,55,57,62],rng.integers(1,4)); 
            for j,p in enumerate(G): ekle(W,tel(int(p),3.8,rng),z+j*.42+rng.uniform(0,.05),.15,rng.uniform(-.7,.7))
            z+=P['tel']*rng.uniform(.8,1.3)
        if P['d']:
            D={'agir':(6.0,[(0,.26),(.55,.13)]),'yuruyus':(4.2,[(0,.27),(1.4,.12),(2.1,.19),(3.5,.10)]),'kalp':(5.2,[(0,.17),(.42,.10)]),'solen':(3.0,[(0,.22),(.75,.09),(1.125,.12),(1.5,.17),(2.25,.10),(2.625,.08)])}[P['d']]; z=b+8
            while z<son-6:
                h=np.clip((z-b-8)/16,.35,1)
                for a,g in D[1]: x=davul(g*h*rng.uniform(.85,1.1),rng,58 if a==0 else 84); ekle(K,x*.7,z+a,1,.15); ekle(W,x*.7,z+a,1,-.15)
                z+=D[0]
    # seyrek cam/kase tinisi
    z=9.0
    while z<top-8: p=int(rng.choice([74,75,81,86])); q=np.arange(int(6*SR))/SR; x=sum(g*np.sin(2*np.pi*hz(p)*r*q)*np.exp(-q/s) for r,g,s in ((1,1,1.9),(2.76,.4,.9),(5.4,.15,.4)))*np.clip(q/.02,0,1); ekle(W,x,z,.02,rng.uniform(-.8,.8)); z+=rng.uniform(13,24)
    o=K+W*.55+yanki(W,rng=rng)*.95; o=yuk(o,28); o*=np.clip(t/2.5,0,1)[:,None]*np.clip((top-t)/4,0,1)[:,None]; o=np.tanh(o/np.percentile(np.abs(o),99.9)*.8); return o/np.abs(o).max()*.8,SR
