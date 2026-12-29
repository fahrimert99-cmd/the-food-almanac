"""klip_is.py cekim gorsel tohum [ad] : klip isini yazar (hareket tarifi plan.py + H duzeltmeleri)"""
import os,json,sys,subprocess,plan
D=os.environ.get('CALISMA','.').rstrip('/')+'/'; P={c[0]:c for c in plan.C}; K=plan.kareler()
H={'17':'The silver haired woman waits patiently in her kitchen, she takes a small sip from the white cup, lowers it a little and smiles down at the chopped garlic on the wooden board. Lips closed, calm natural movement. Static camera. Audio: quiet kitchen room tone, no speech, no music.',
'02':'One continuous close-up. The hand presses the heavy granite pestle down and grinds it in small circles, the peeled garlic cloves inside the dark stone mortar crack and are crushed into wet white pulp. The whole garlic bulb and the loose cloves lying on the wooden board stay exactly where they are. Static camera on a tripod, no cuts. Audio: crunchy garlic crushing and heavy stone grinding, no speech, no music.',
'03':'Fast dynamic macro footage. The golden cell in the middle explodes, a jet of clear golden liquid shoots quickly to the upper right and keeps flowing, hundreds of tiny golden droplets race across the dark frame, the surrounding translucent cells are pushed away by the burst, tumble and drift outwards. The camera moves forward quickly. Strong continuous motion. Audio: a wet pop and liquid splashing, no speech, no music.'}
def yaz(c,g,t,ad=None,kare=None):
    ad=ad or f'k{c}_{t}'; n=kare or plan.klip_kare(K[c][1]); d=dict(ad=ad,resim=f'/content/is/sec/{g}.jpg',kare=n,istem='Photorealistic premium food documentary footage. '+H.get(c,P[c][4]),tohum=t,w=1088,h=1920); y=f'{D}isler/v/{ad}.json'; json.dump(d,open(y,'w'),ensure_ascii=False); return [y,f'is/v/{ad}.json']
if __name__=='__main__':
    L=[]
    for a in sys.argv[1:]: c,g,t=a.split(':'); L+=yaz(c,g,int(t))
    print(subprocess.run(['timeout','80','python3',D+'gonder.py']+L,capture_output=True,text=True).stdout)
