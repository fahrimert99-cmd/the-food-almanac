"""klipler.py : Colab tarafi. 20 canli klibin isini yazar (secilen gorsele uyan hareket tarifleri)."""
import isle
Hr={'32':"Golden dust drifts slowly through the backlight. The two kneeling men in animal hides rub the rock in front of them with small calm movements, the people far behind barely move. Their hands keep their natural shape. Static camera. Audio: wind and many distant stone strikes.",
'39':"Fine dust drifts through the light past the stone. The big T-shaped stone, the logs and the ropes stay completely still, only one loose rope end moves a little in the wind. Very slow push in. Audio: wind and a creaking rope.",
'46':"The heavy stone block and the two logs tied under it slide together very slowly a little to the left over the bare rock, small pebbles roll and dust rises behind the logs, then they stop. The stone keeps its shape and stays on the logs. Nobody visible. Static camera. Audio: deep heavy scraping of wood on stone.",
'55':"The deep orange evening light slowly fades and the dark shadow creeps across the floor and up the stone wall. The two T-shaped pillars, the bench and the walls do not move and keep their shape. Static camera. Audio: low wind and a distant murmur of a crowd without words.",
'59':"Warm fire light from below flickers over the shaft of the colossal T-shaped stone, thin smoke drifts past, the stars stay still. The stone does not move and keeps its shape. Static camera. Audio: low fire, quiet wind.",
'92':"Wind blows fine dry earth over the flat top of the stone block and small grains roll down its side. The stone does not move. Static camera. Audio: wind and trickling earth."}
K=[n for n,c in isle.C.items() if c['tur']=='K']
def yaz(nolar=None,tohum=7,ek='',istem=None):
    for n in nolar or K: isle.klip({n:f'sec/c{n}.jpg'},tohum,ek,istem or Hr.get(n))
