"""esitle.py HEDEF_DEPO [--uygula] : ortak cekirdegi oteki depoya kopyalar. kanal.json, yukle.json ve projeler/ HER DEPONUN KENDISINDIR, dokunulmaz.
Iki kanalin deposunda ayni belgesel/ klasoru vardir, yalnizca YouTube kanali farklidir."""
import filecmp,os,shutil,sys
import ortak as O
if len(sys.argv)<2: sys.exit(__doc__)
H=sys.argv[1].rstrip('/')+'/'; U='--uygula' in sys.argv; D=os.path.dirname(O.KOK)+'/'; OZEL=('belgesel/kanal.json','belgesel/yukle.json','belgesel/gizle.json','belgesel/projeler/','belgesel/marka/'); F=['.github/workflows/belgesel_yukle.yml']
for k,_,L in os.walk(O.KOK): F+=[os.path.relpath(f'{k}/{f}',D) for f in L if not any(x in k+'/' for x in ('node_modules/','__pycache__/'))]
n=0
for f in sorted(F):
    if f.startswith(OZEL) or (os.path.exists(H+f) and filecmp.cmp(D+f,H+f,False)): continue
    n+=1; print('farkli' if os.path.exists(H+f) else 'yeni',f)
    if U: os.makedirs(os.path.dirname(H+f),exist_ok=True); shutil.copy2(D+f,H+f)
print('esit' if not n else f'{n} dosya '+('kopyalandi' if U else 'esitlenecek (--uygula)'))
