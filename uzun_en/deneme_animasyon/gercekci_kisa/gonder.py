"""gonder.py yerel uzak [yerel uzak ...] : dosyalari makineye yollar (once .tmp adiyla, sonra tasir)"""
import os,sys,json,base64,urllib.request,concurrent.futures as cf
D=os.environ.get('CALISMA','.').rstrip('/'); U=open(D+'/url').read().strip(); H={'X-Colab-Runtime-Proxy-Token':open(D+'/tok').read().strip(),'Content-Type':'application/json'}
def bir(a):
    y,u=a; v=json.dumps({'type':'file','format':'base64','content':base64.b64encode(open(y,'rb').read()).decode()}).encode()
    for d in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(f'{U}/api/contents/content/{u}',data=v,method='PUT',headers=H),timeout=90) as r: return f'{u} {r.status}'
        except Exception as e: h=f'{u} HATA {type(e).__name__} {getattr(e,"code","")}'
    return h
A=sys.argv[1:]
with cf.ThreadPoolExecutor(4) as ex: print('\n'.join(ex.map(bir,zip(A[::2],A[1::2]))))
