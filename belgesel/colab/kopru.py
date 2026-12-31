"""kopru.py : Colab tarafi. cek(adres): girdi paketini /content/is altina acar; paket(): yeni klipleri tek .tar yapar, ozetini yazar;
yolla(ad,adres): paketi yukler, basarirsa klipleri "gonderildi" sayar. Karsi taraf: hf_aktar.py"""
import os,subprocess,hashlib,json,time
K='/content/is'; G=K+'/gonderildi.txt'
def _c(*a): return subprocess.run(['curl','-sS','--retry','3',*a],capture_output=True,text=True)
def cek(u):
    os.makedirs(K+'/klip',exist_ok=True); r=_c('-o','/content/girdi.tar','-w','%{http_code}',u); subprocess.run(['tar','-xf','/content/girdi.tar','-C',K],check=True); print('girdi',r.stdout,sorted(os.listdir(K))[:20])
def paket(bitti='.mp4'):
    eski=set(open(G).read().split()) if os.path.exists(G) else set(); Y=[f for f in sorted(os.listdir(K+'/klip')) if f.endswith(bitti) and '.p.' not in f and f not in eski]
    if not Y: print('{}'); return
    ad=f'paket_{int(time.time())}.tar'; subprocess.run(['tar','-cf','/content/'+ad,'-C',K+'/klip',*Y],check=True); b=open('/content/'+ad,'rb').read(); print(json.dumps({ad:[hashlib.sha256(b).hexdigest(),len(b)]}),Y)
def yolla(ad,u):
    r=_c('-X','PUT','-H','Content-Type:','-T','/content/'+ad,'-o','/dev/null','-w','%{http_code}',u); print(ad,r.stdout)
    if r.stdout=='200': open(G,'a').write(subprocess.run(['tar','-tf','/content/'+ad],capture_output=True,text=True).stdout)
