"""paket.py --proje SLUG gorsel|klip : Colab girdi paketini kurar, gizli aktarim deposuna koyar ve 1 saatlik indirme adresini yazar.
  gorsel  gorsel sunucusu + LTX kurulumu birlikte baslar (sh_d klip isleri yazilana dek .bekle)
  klip    yalnizca klip ortami; CALISMA/sec icindeki K gorselleri pakete girer (makine kapandiysa buradan surer)"""
import os,shutil
import ortak as O,hf_aktar as H
P,a=O.arguman(__doc__,('ne',dict(choices=['gorsel','klip']))); D=P.is_+'girdi/'; shutil.rmtree(D,ignore_errors=True); os.makedirs(D+'y'); c=O.KOK+'/colab/'
for f in os.listdir(c):
    if f.startswith('__'): continue
    shutil.copy(c+f,D if f in ('isle.py',) or f.startswith('sh_') else D+'y/')
shutil.copy(P.yol+'cekim.json',D)
if a.ne=='gorsel': os.rename(D+'sh_d.sh',D+'sh_d.bekle')
else:
    os.remove(D+'sh_c.sh'); os.makedirs(D+'sec'); [shutil.copy(f'{P.is_}sec/c{n}.jpg',D+'sec/') for n,q in P.M.items() if q['tur']=='K']
t=P.is_+f'{P.slug}_girdi.tar'; os.path.exists(t) and os.remove(t); __import__('subprocess').run(['tar','-cf',t,'-C',D,*sorted(os.listdir(D))],check=True); print(H.gonder([t])[os.path.basename(t)])
