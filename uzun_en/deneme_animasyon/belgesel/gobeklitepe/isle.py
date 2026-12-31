"""isle.py : Colab tarafi. isle.kart() / isle.gorsel([no...],tohum) / isle.klip({no:gorsel_adi},tohum) / isle.levha([...]).  Yardimcilar: ../../gercekci_kisa/toplu/uret.py ile ayni klasor duzeni (/content/is)"""
import json,os,glob
from PIL import Image,ImageDraw
I='/content/is/'; J=json.load(open(I+'cekim.json')); C={c['no']:c for b in J['bolumler'] for c in b['L']}; P=J['onek']
for k in ('g','v','aday','sec','klip','metin'): os.makedirs(I+k,exist_ok=True)
KART={'T':(1024,1024,"Chest-up portrait of a 38 year old man of the early Neolithic with shoulder-length dark brown wavy hair, a short dark beard, brown sun-weathered skin and dark eyes, wearing a simple sleeveless tunic of brown animal hide with the seams sewn with sinew. Limestone dust on his skin. Calm serious look, lips closed. Plain dark background."),
'N':(1024,1024,"Chest-up portrait of a 65 year old woman of the early Neolithic with long grey hair in one loose braid, deep wrinkles and brown sun-weathered skin, wearing a simple dark brown animal hide garment and a string of small bone beads. Calm look, lips closed. Plain dark background."),
'M':(1920,1088,"Wide view of a bare rounded limestone hill above a wide dry plain in low evening light, a few low round enclosures of rough dry stone walls with the tops of pale T-shaped pillars, small flat-roofed stone houses around them, a shallow quarry on the bare rock in front. Nobody there."),
'Y':(1920,1088,"Interior of a large round enclosure of rough dry stone walls with a stone bench along the wall, two colossal smooth pale limestone pillars shaped like a capital T stand upright in the middle, each made of a tall slim rectangular shaft and a wide flat rectangular head on top, smaller T-shaped pillars set into the wall. A small fire on the bedrock floor, night. Nobody there.")}
def W(f,d): json.dump(d,open(f+'.p','w'),ensure_ascii=False); os.rename(f+'.p',f)
def kart(tohum=(1,2,3,4),adlar='TNMY'):
    for k in adlar: w,h,i=KART[k]; W(f'{I}g/00_{k}{tohum[0]}.json',dict(ad='k_'+k,w=w,h=h,tohum=list(tohum),istem=P+i))
def gorsel(nolar=None,tohum=(11,12,13,14),istem=None,ek='',ref=None):
    for n in nolar or C:
        c=C[n]; r=c['kart'] if ref is None else ref; g=istem or c['gorsel']
        if r in 'MY' and r: g='In the same place, stone and building style as image 1, but a new camera view: '+g
        W(f"{I}g/{'2' if r not in ('-','') else '1'}_{n}{ek}.json",dict(ad=f'c{n}{ek}',w=1920,h=1088,tohum=list(tohum),istem=P+g,ref=[] if r in ('-','') else [f'{I}sec/k_{r}.jpg']))
def klip(sec,tohum=7,ek='',istem=None):   # sec: {no: secilmis gorselin yolu}
    for n,f in sec.items(): W(f'{I}v/{n}{ek}_{tohum}.json',dict(ad=f'c{n}{ek}_{tohum}',resim=I+f,kare=81,istem='Photorealistic documentary footage, one continuous shot, natural available light. '+(istem or C[n]['hareket'])+' No speech, no music.',tohum=tohum,w=1920,h=1088))
def levha(adlar,ad,sut=4,w=480):
    F=[f for a in adlar for f in sorted(glob.glob(f'{I}aday/{a}_*.jpg')) if os.path.basename(f).rsplit('_',1)[0]==a]; h=round(w*1088/1920); L=Image.new('RGB',(sut*w,-(-len(F)//sut)*h)); d=ImageDraw.Draw(L)
    for i,f in enumerate(F):
        im=Image.open(f); im.thumbnail((w,h)); x,y=i%sut*w,i//sut*h; L.paste(im,(x,y)); d.rectangle((x,y,x+70,y+14),fill='black'); d.text((x+3,y+1),os.path.basename(f)[:-4],fill='yellow')
    y=f'{I}klip/{ad}.jpg'; L.save(y,quality=85); return y
