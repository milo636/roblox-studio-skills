"""Compara las doce vistas generadas por Portico.py. Requiere Pillow."""
from PIL import Image
from math import sin,cos
from statistics import median
from pathlib import Path
import sys,json
raiz=Path(sys.argv[1])
def canal(c):
    u=c/255
    return u/12.92 if u<=.04045 else ((u+.055)/1.055)**2.4
def medir(img,ancho):
    assert img.size==(800,560)
    def y(x,z):
        px=int(400+x*800/ancho)
        py=int(280-z*800/ancho)
        return median(sum(p*canal(c) for p,c in zip((.2126,.7152,.0722),img.getpixel((px+i,py+j)))) for i in (-1,0,1) for j in (-1,0,1))
    ratios=[]
    for k in (-1,1):
        a=k*.72
        for u,v in ((-.17,.54),(.17,.54),(0,-.36),(0,-.53)):
            fg=y(u*cos(a)+v*sin(a),v*cos(a)-u*sin(a))
            bg=y(k*.83,0)
            ratios.append((max(fg,bg)+.05)/(min(fg,bg)+.05))
    return ratios
datos=[]
for luz in ['neutra','calida']:
    for ancho in [4,10,24]:
        for variante in ['antes','despues']:
            nombre=f'{luz}-{variante}-{ancho}'
            with Image.open(raiz/(nombre+'.png')) as img:
                valores=medir(img,ancho)
            datos.append(dict(nombre=nombre,mediana=median(valores),muestras=valores))
            print(nombre,round(median(valores),2),flush=True)
(raiz/'medidas.json').write_text(json.dumps(datos,indent=2),encoding='utf8')
for a,b in zip(datos[::2],datos[1::2]):
    assert b['mediana']>=2 and b['mediana']>a['mediana']
assert any(d['mediana']<2 for d in datos[::2])
