"""esitle.py : makinedeki yeni gorsel, klip ve kayitlari in/ altina indirir (surekli dongu, curl ile)"""
import json,os,time,subprocess,concurrent.futures as cf
D=os.environ.get('CALISMA','.').rstrip('/')
def al(p,y,t):
    U=open(D+'/url').read().strip(); k=f'{D}/.baslik'; open(k,'w').write('X-Colab-Runtime-Proxy-Token: '+open(D+'/tok').read().strip()); os.chmod(k,0o600)
    r=subprocess.run(['curl','-s','-m',str(t),'--retry','2','-o',y,'-H','@'+k,'-w','%{http_code}',U+p],capture_output=True,text=True); return r.stdout=='200'
def bir(a):
    k,n,b=a; y=f'{D}/in/{k}/{n}'; os.makedirs(os.path.dirname(y),exist_ok=True)
    if not al(f'/files/content/is/{k}/{n}' if k!='log' else f'/files/content/is/{n}',y+'.p',60): return 0
    if k!='log' and b and os.path.getsize(y+'.p')!=b: return 0
    os.rename(y+'.p',y); return 1
os.makedirs(D+'/in',exist_ok=True)
while not os.path.exists(D+'/esit_dur'):
    I=[]; h=''
    for k in ('aday','klip',''):
        y=f'{D}/in/liste_{k or "kok"}.json'
        if not al('/api/contents/content/is'+(k and '/'+k)+'?content=1',y,15): h+=f' liste {k or "kok"} yok'; continue
        try: L=json.load(open(y))['content']
        except Exception: continue
        for f in L:
            n,b=f['name'],f.get('size') or 0
            if f['type']=='directory' or n.endswith('.p') or '.p.' in n: continue
            if not k:
                if n.endswith('.log'): I.append(('log',n,0))
            elif not os.path.exists(f'{D}/in/{k}/{n}') or os.path.getsize(f'{D}/in/{k}/{n}')!=b: I.append((k,n,b))
    with cf.ThreadPoolExecutor(6) as ex: s=sum(ex.map(bir,I))
    open(D+'/esit.txt','w').write(f'{time.strftime("%H:%M:%S")} inen {s}/{len(I)}{h}\n'); time.sleep(5)
