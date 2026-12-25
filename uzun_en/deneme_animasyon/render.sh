#!/bin/bash
# render.sh CIKTI KARE_SON "1:klasor 2:klasor ..." : canlandirilan sahneleri gercek videonun acilisina koyar
# Once: varliklar indirilir, hazirla.py --proje SLUG, git apply ortak.patch, npm ci. TARAYICI: headless_shell yolu
export S=$(pwd); export R=${REMOTION:?uzun_en/remotion klasoru}; echo '{}' > $R/src/anim.json; rm -rf $R/public/img/anim; mkdir -p $R/public/img/anim
python3 - "$3" <<'P'
import json,os,sys,shutil
S=os.environ['S']+'/'; R=os.environ['R']+'/'
v=json.load(open(R+'src/tam/tam.gen.json')); B={s['id']:s for s in v['sahneler']}; o={}
for x in sys.argv[1].split():
    i,k=x.split(':'); n=len(os.listdir(S+k)); os.symlink(S+k, f'{R}public/img/anim/{int(i):02d}')
    o[f'tam/{int(i):02d}']={'bas':round((B[int(i)]['bas']-(v['gecis'] if int(i)>1 else B[1]['bas']))*30),'n':n}
json.dump(o,open(R+'src/anim.json','w')); print(o)
P
cd $R && timeout 280 ./node_modules/.bin/remotion render src/index.ts Tam $S/$1 --frames=0-$2 --concurrency=4 --crf=18 --audio-codec=aac --audio-bitrate=192k --browser-executable="$TARAYICI" --log=error 2>&1 | tail -3; ls -la $S/$1
