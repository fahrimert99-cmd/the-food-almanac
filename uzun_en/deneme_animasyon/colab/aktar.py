"""aktar.py indir|yukle URL TOKEN_DOSYASI uzak yerel  (token ekrana yazilmaz)"""
import sys,json,base64,urllib.request
_,is_,url,tf,uzak,yerel=sys.argv; H={'X-Colab-Runtime-Proxy-Token':open(tf).read().strip()}
if is_=='indir':
    with urllib.request.urlopen(urllib.request.Request(f'{url}/files/{uzak}',headers=H),timeout=120) as r: b=r.read()
    open(yerel,'wb').write(b); print('indi',yerel,len(b))
else:
    v=json.dumps({'type':'file','format':'base64','content':base64.b64encode(open(yerel,'rb').read()).decode()}).encode()
    r=urllib.request.urlopen(urllib.request.Request(f'{url}/api/contents/{uzak}',data=v,method='PUT',headers={**H,'Content-Type':'application/json'}),timeout=120); print('yuklendi',uzak,r.status)
