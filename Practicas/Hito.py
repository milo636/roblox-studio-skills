"""Usar junto a PanelFinal.py. Argumentos: fuente TTF y directorio nuevo."""
import sys,json
from pathlib import Path
from itertools import product
from PIL import Image,ImageDraw
from PanelFinal import cuadro,intersect,font

def vista(w,h,escala,desvio,corregida,render=False,previa=None):
    plano,_=cuadro(w,h,escala,'Sin confirmar',True,True)
    assert not plano['fallos']
    x=w//2+desvio
    y=(h+14)//2
    hito=(x-24,y-96,x+24,y-48)
    fuego=(x-40,y-24,x+40,y+44)
    izq=24 if w>h else 0
    controles=[(izq,h-141,izq+120,h-18),(w-izq-120,h-141,w-izq,h-18)]
    boton=plano['boton']
    f=font(round(16*escala))
    lineas=['Forja','Sin confirmar','Gasto','Confirmado']
    ancho=round(max(map(f.getlength,lineas)))+13
    alto=4*(f.size+4)+12
    opciones=[(plano['tarjeta'],False)]
    for lado in [izq+5,w-izq-5-ancho]:
        opciones.append(((lado,39,lado+ancho,39+alto),True))
    def obstaculos(c):
        return [k for k,r in zip(['hito','fuego','botón','mover','saltar'],[hito,fuego,boton,*controles]) if intersect(c,r)]
    tarjeta,vertical=opciones[0]
    if corregida:
        opciones.sort(key=lambda par:par[0]!=previa)
        for c,v in opciones:
            if not obstaculos(c):
                tarjeta,vertical=c,v
                break
    errores=obstaculos(tarjeta)
    if intersect(boton,hito) or intersect(boton,fuego): errores.append('acción')
    if tarjeta[0]<izq or tarjeta[2]>w-izq or tarjeta[3]>h-18: errores.append('margen')
    resultado=dict(errores=errores,tarjeta=tarjeta,vertical=vertical,hito=hito)
    if not render:return resultado
    im=Image.new('RGB',(w,h),'#10222f')
    g=ImageDraw.Draw(im)
    def rect(r,c,b=4):g.rounded_rectangle(r,b,fill=c)
    def rotulo(r,s,fuente,color):
        l,t,u,b=fuente.getbbox(s)
        assert u-l<=r[2]-r[0] and b-t<=r[3]-r[1],(r,s)
        g.text(((r[0]+r[2]-u-l)//2,(r[1]+r[3]-b-t)//2),s,font=fuente,fill=color)
    rect((0,0,w,31),'#07131d')
    rotulo((0,0,w,31),'DESPUÉS   /   Panel adaptable' if corregida else 'ANTES   /   Panel fijo',font(14),'#a9ced2')
    rect((0,y+43,w,h),'#23414b')
    for i in range(-8,9):g.line((x+i*20,y+43,x+i*70,h),fill='#33505b')
    for a in range(y+55,h,22):g.line((0,a,w,a),fill='#33505b')
    rect((x-99,y-33,x+99,y+44),'#633938')
    for j in range(-3,4):
        rect((x+j*25-11,y-31,x+j*25+11,y+40),'#925039',2)
    for a in (x-109,x+89):
        rect((a,y-40,a+20,y+58),'#bf7852')
        rect((a-4,y+38,a+24,y+59),'#69818a')
    g.polygon([(x-134,y-34),(x,y-96),(x+134,y-34),(x+120,y-17),(x,y-70),(x-120,y-17)],fill='#3b6570',outline='#ffca76',width=4)
    rect((x-46,y-28,x+46,y+44),'#30202a',14)
    for j in range(-2,3):
        a=x+j*13
        g.polygon([(a-12,y+32),(a,y-17+abs(j)*12),(a+11,y+32)],fill=['#ffda63','#ffa33a','#f07136'][abs(j)])
    rect((x-52,y+32,x+52,y+44),'#6e858e')
    g.ellipse(hito,fill='#17374a',outline='#fbc97c',width=3)
    for signo in [-1,1]:
        g.line((x-10*signo,y-61,x+9*signo,y-82),fill='#ffdf99',width=4)
        g.line((x+4*signo,y-87,x+14*signo,y-77),fill='#ffdf99',width=6)
    for c,s in zip(controles,['Mover','Saltar']):
        a,b,u,v=c
        g.ellipse((a+23,b+24,u-23,v-24),fill='#122732',outline='#719aa5')
        rotulo(c,s,font(15),'#d9eeee')
    rect(boton,'#fac677',11)
    rotulo(boton,'Consultar estado' if f.getlength('Consultar estado')+31<=boton[2]-boton[0]+1 else 'Consultar',f,'#2b1c1a')
    rect(tarjeta,'#081824',9)
    a,b,u,v=tarjeta
    for j,s in enumerate(lineas):
        if vertical:
            yy=b+6+j*(f.size+4)
            r=(a+4,yy,u-4,yy+f.size+4)
        else:
            yy=b+5+(j//2)*(f.size+11)
            sep=a+round(max(f.getlength('Forja'),f.getlength('Gasto')))+23
            r=(sep if j%2 else a,yy,u if j%2 else sep,yy+f.size+11)
        rotulo(r,s,f,['#ecf3eb','#ffbd66','#ecf3eb','#75e0bc'][j])
    return im

def gesto(origen,preferido,cambio,salida,doble,seguro):
    activa='Consultar'
    captura=(origen,activa)
    if cambio:activa='Forjar'
    avisos=[]
    for _ in range(1+int(doble)):
        if salida:continue
        if seguro:
            if captura!=(origen,activa):continue
            captura=None
        elif preferido!=origen:continue
        avisos.append(activa)
    return avisos

if __name__=='__main__':
    out=Path(sys.argv[2])
    out.mkdir(exist_ok=False)
    vistas=[]
    for (w,h),e,dx in product([(374,666),(480,320),(510,320),(539,374),(540,374),(666,374),(844,390)],(1,1.25,1.5),(-60,-30,0,30,60)):
        args=(w,h,e,dx)
        vistas.append([args,vista(*args,False),vista(*args,True)])
    entradas=[]
    for args in product(('táctil','teclado','mando'),('táctil','teclado','mando'),(False,True),(False,True),(False,True)):
        esperado=[] if args[2] or args[3] else ['Consultar']
        entradas.append([args,esperado,gesto(*args,False),gesto(*args,True)])
    (out/'datos.json').write_text(json.dumps([vistas,entradas],ensure_ascii=False,indent=2),encoding='utf8')
    for i in [1,2]:
        print('vistas',len(vistas),sum(bool(r[i]['errores']) for r in vistas),'entradas',len(entradas),sum(r[1]!=r[i+1] for r in entradas))
    pasos=[]
    for w in (480,510,539,540,666):
        previa=None
        movimientos=0
        for dx in range(-60,61):
            estado=vista(w,320,1.5,dx,True,previa=previa)
            if previa and previa!=estado['tarjeta']: movimientos+=1
            previa=estado['tarjeta']
            assert not estado['errores'],(w,dx,estado)
            pasos.append((w,dx,estado['tarjeta']))
        print(w,'cambios de tarjeta',movimientos)
        assert movimientos<=1
    (out/'barrido.json').write_text(json.dumps(pasos),encoding='utf8')
    print('Barrido',len(pasos))
    vista(480,320,1.5,0,True,True).save(out/'limite.png')
    for idx,dx in enumerate([-60,0,60]):
        for v in [0,1]:
            vista(510,320,1.5,dx,v,True).save(out/f'{idx}-{v}.png')
    assert any(r[1]['errores'] for r in vistas) and not any(r[2]['errores'] for r in vistas)
    assert any(r[1]!=r[2] for r in entradas) and all(r[1]==r[3] for r in entradas)
