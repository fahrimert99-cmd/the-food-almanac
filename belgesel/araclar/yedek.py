"""yedek.py --proje SLUG koy|al ses|gorsel|klip|video ... : buyuk dosyalari gizli aktarim deposunda saklar (SLUG_ses.tar, SLUG_gorsel.tar, SLUG_klip.tar, SLUG.mp4 + SLUG.srt)"""
import os,subprocess
import ortak as O,hf_aktar as H
P,a=O.arguman(__doc__,('yon',dict(choices=['koy','al'])),('ne',dict(nargs='+',choices=['ses','gorsel','klip','video']))); C=P.is_; K={'ses':['ses'],'gorsel':['sec'],'klip':['klip']}
for n in a.ne:
    F=[f'{P.slug}.mp4',f'{P.slug}.srt'] if n=='video' else [f'{P.slug}_{n}.tar']
    if a.yon=='koy':
        if n!='video': subprocess.run(['tar','-cf',C+F[0],'-C',C,*K[n]],check=True)
        for f in F: H.gonder([C+f])
    else:
        r=H.indir(F,C); assert all(v.startswith('200') for v in r.values()),r
        if n!='video': subprocess.run(['tar','-xf',C+F[0],'-C',C],check=True)
    print(a.yon,F)
