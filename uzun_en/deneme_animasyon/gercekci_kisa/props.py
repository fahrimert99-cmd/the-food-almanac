"""props.py : gercekci surumun Remotion verisi (kisa.py ciktisindan)"""
import os,json
D=os.environ.get('CALISMA','.').rstrip('/')+'/'; v=json.load(open(os.environ.get('KISA','.').rstrip('/')+'/kisa_props.json'))
v['fps']=24; v['arka']='arka.mp4'; v['kapak']=None; P=v['parcalar']
P[3]['baslik']={'satirlar':['HEAT','MATTERS']}; P[3]['etiket']=None; P[4]['etiket']='Rat study · Song & Milner · 2001'
json.dump(v,open(D+'props.json','w'),ensure_ascii=False); print(len(P),'parca',v['toplam'],'sn')
