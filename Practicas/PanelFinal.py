"""Simulación de HUD. Python 3.10+, Pillow, ruta de una fuente y carpeta nueva."""
import sys, json
from pathlib import Path
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont

@lru_cache(None)
def font(px):
    return ImageFont.truetype(sys.argv[1], px)

def intersect(a,b):
    return all(a[i]<b[i+2] and b[i]<a[i+2] for i in (0,1))

def cuadro(w,h,escala,estado,margen,adaptar,dibujo=False):
    im=Image.new('RGB',(w,h),'#132b34')
    g=ImageDraw.Draw(im)
    alto=32 if margen else 0
    pie=18 if margen else 0
    lateral=24 if margen and w>h else 0
    espacio=(lateral,alto,w-lateral,h-pie)
    controles=[(lateral,h-pie-123,lateral+120,h-pie),(w-lateral-120,h-pie-123,w-lateral,h-pie)]
    libre=w-2*lateral
    errores=set()
    def caja(r,color,radio=8):
        g.rounded_rectangle(r,radio,fill=color)
    def etiqueta(r,s,f,c,medir=True):
        x,y,u,v=r
        l,t,rr,b=f.getbbox(s)
        X=(x+u-rr-l)//2
        Y=(y+v-b-t)//2
        if medir and (X+l<x+4 or X+rr>u-4 or Y+t<y+2 or Y+b>v-2):
            errores.add('texto')
        g.text((X,Y),s,font=f,fill=c)
    cx=w//2
    cy=(alto+h-pie)//2
    if dibujo:
        for i in range(12):
            g.line((0,cy+i*18,w,cy+i*18),fill='#23444b')
        for i in range(-7,8):
            g.line((cx+i*18,cy,cx+i*100,h),fill='#23444b')
        for x in [cx-110,cx+91]:
            caja((x,cy-34,x+19,cy+60),'#975938',2)
            caja((x-3,cy+46,x+22,cy+64),'#465f63',1)
        g.polygon([(cx-144,cy-30),(cx,cy-88),(cx+144,cy-30),(cx+130,cy-16),(cx,cy-64),(cx-130,cy-16)],fill='#bd794a')
        caja((cx-56,cy-39,cx+56,cy+54),'#472c29',20)
        caja((cx-40,cy-24,cx+40,cy+44),'#241e25',15)
        for j in range(5):
            x=cx-24+j*12
            g.polygon([(x-10,cy+34),(x,cy-12+(j%2)*14),(x+11,cy+34)],fill='#fc963d')
        caja((cx-50,cy+34,cx+50,cy+48),'#874434',2)
        if margen:
            caja((0,0,w,alto),'#070f19',0)
            caja((0,h-pie,w,h),'#070f19',0)
        for i,(x,y,u,v) in enumerate(controles):
            g.rounded_rectangle((x,y,u-1,v-1),18,outline='#749798',width=2)
            g.ellipse((x+20,y+21,u-20,v-22),fill='#11232c',outline='#6d9498')
            etiqueta((x,y,u,v),['Mover','Saltar'][i],font(14),'#e6f2ef',False)
    f=font(round(16*escala))
    filas=[('Forja',estado),('Gasto','Confirmado')]
    ancho=max(f.getlength(a) for a,b in filas)+max(f.getlength(b) for a,b in filas)+48
    if adaptar:
        cw=min(libre-24,max(222,int(ancho+1)))
        fila=round(16*escala)+11
        ch=2*fila+10
        x=lateral+12
        y=alto+7
    else:
        cw=min(w-24,226 if h<440 else 300)
        ch=68 if h<440 else 87
        x,y=12,alto+6
        fila=(ch-10)//2
    tarjeta=(x,y,x+cw,y+ch)
    caja(tarjeta,'#0b1924')
    for i,(a,b) in enumerate(filas):
        yy=y+5+i*fila
        sep=x+(round(max(f.getlength(k) for k,v in filas))+23 if adaptar else 84)
        etiqueta((x+4,yy,sep,yy+fila),a,f,'#f7f4e6')
        etiqueta((sep,yy,x+cw-6,yy+fila),b,f,'#f7bd65' if b=='Sin confirmar' else '#84dfc3')
    accion='Consultar estado' if estado=='Sin confirmar' else 'Forjar de nuevo'
    if adaptar and w>h and libre-260<int(f.getlength(accion)+31):
        accion='Consultar' if estado=='Sin confirmar' else 'Forjar'
    if adaptar:
        bw=max(148,int(f.getlength(accion)+31))
        bh=max(50,round(16*escala)+24)
        # Si el hueco es estrecho, elevar el botón sobre ambas zonas de control.
        bottom=pie+(135 if libre-240<bw+20 else 12)
    else:
        bw,bh=(148 if w<540 else 184),50
        bottom=134 if w<540 else 24
    bx=(w-bw)//2
    boton=(bx,h-bottom-bh,bx+bw,h-bottom)
    caja(boton,'#ffc470',13)
    etiqueta(boton,accion,f,'#2a211b')
    for r in (boton,tarjeta):
        if any(intersect(r,c) for c in controles): errores.add('controles')
        if any(r[i]<espacio[i] or r[i+2]>espacio[i+2] for i in (0,1)): errores.add('zona segura')
    if intersect(boton,tarjeta): errores.add('paneles')
    foco=(cx-40,cy-24,cx+40,cy+44)
    if any(intersect(r,foco) for r in (boton,tarjeta)): errores.add('fuego')
    if min(bw,bh)<48: errores.add('tamaño')
    return dict(fallos=sorted(errores),boton=boton,tarjeta=tarjeta),im

def ejecutar():
    salida=Path(sys.argv[2])
    salida.mkdir(exist_ok=False)
    casos=[]
    for w,h in [(320,568),(374,666),(390,844),(539,374),(540,374),(568,320),(666,374),(844,390)]:
        for escala in [1,1.25,1.5]:
            for estado in ['Sin confirmar','Confirmado']:
                for margen in [False,True]:
                    args=(w,h,escala,estado,margen)
                    a,b=[cuadro(*args,c)[0] for c in (False,True)]
                    casos.append(dict(args=args,antes=a,despues=b))
    (salida/'casos.json').write_text(json.dumps(casos,ensure_ascii=False,indent=2),encoding='utf8')
    for k in ('antes','despues'):
        print(k,len(casos),sum(bool(x[k]['fallos']) for x in casos))
        print({e:sum(e in x[k]['fallos'] for x in casos) for e in ['texto','controles','zona segura','paneles','fuego']})
    for i,(w,h,estado) in enumerate([(374,666,'Sin confirmar'),(539,374,'Sin confirmar'),(540,374,'Sin confirmar'),(666,374,'Confirmado')]):
        for v in (False,True):
            cuadro(w,h,1.5,estado,True,v,True)[1].save(salida/f'{i}-{int(v)}.png')
    for esc in (1,1.25,1.5):
        for v in (False,True):
            y=[cuadro(w,374,esc,'Sin confirmar',True,v)[0]['boton'][1] for w in (539,540)]
            print(esc,v,abs(y[1]-y[0]))
            if v: assert y[0]==y[1]
    limite=0
    for estado in ['Sin confirmar','Confirmado']:
        for escala in (1,1.25,1.5):
            for margen in (False,True):
                previa=None
                for w in range(480,845):
                    r,_=cuadro(w,320,escala,estado,margen,True)
                    assert not r['fallos'],(w,escala,estado,r)
                    y=r['boton'][1]
                    if previa is not None: limite=max(limite,abs(y-previa))
                    previa=y
    print('Barrido de 4380 vistas. Salto vertical máximo',limite)
    assert limite==0
    cuadro(510,320,1.5,'Sin confirmar',True,True,True)[1].save(salida/'borde.png')
    assert len(casos)==96 and any(c['antes']['fallos'] for c in casos)
    assert not any(c['despues']['fallos'] for c in casos)
if __name__=='__main__':
    ejecutar()
