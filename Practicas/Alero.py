"""Ejecutar junto a PorticoFinal.py con -- SALIDA --acabado."""
import runpy, json, math, sys
from pathlib import Path
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

if '--acabado' not in sys.argv:
    raise ValueError('Falta --acabado')
base = runpy.run_path(str(Path(__file__).with_name('PorticoFinal.py')))
sc, box, b, out = (base[k] for k in ('sc','box','b','out'))
cam = sc.camera
cam.data.type = 'PERSP'
cam.data.lens = 38
box(0,-1.26,1.49,8.4,2.2,.16,base['tile'])
box(0,-2,1.26,8.3,.42,.3,base['cedar'])
box(0,-2.35,1.48,8.42,.06,.13,base['copper'])
postes = []
puntos = {'centro':[Vector((0,-.69,0))]}
for k in (-1,1):
    postes.append((k,box(0,-2,-1.54,.48,.48,5.3,base['oak'])))
    for z in (-3.9,.86):
        postes.append((k,box(0,-2,z,.56,.56,.19,base['iron'])))
    a = k*.72
    puntos[str(k)] = [Vector((u*math.cos(a)+v*math.sin(a),-.577-.062*(k+1),
                               v*math.cos(a)-u*math.sin(a)))
                      for u in (-.21,-.105,0,.105,.21) for v in (.47,.54,.61)]

# Identificar cada cabeza por su centro antes de medir oclusiones.
cabezas = {}
for lado in ('-1','1'):
    centro = puntos[lado][7]
    objetos = [o for o in sc.objects if o.type=='MESH' and (o.location-centro).length<.001]
    assert len(objetos)==1
    cabezas[lado] = objetos[0]

def medir(p,lado):
    q = world_to_camera_view(sc,cam,p)
    if not (q.z>0 and 0<=q.x<=1 and 0<=q.y<=1):
        return False
    d = p-cam.location
    hit,_,_,_,o,_ = sc.ray_cast(graph,cam.location,d.normalized(),distance=d.length)
    if lado in cabezas:
        return bool(hit and o.original == cabezas[lado])
    return bool(hit and o.data.materials[0] == base['gold'])

filas = []
for etapa,x in [('antes',1.9),('despues',3.55)]:
    for k,o in postes:
        o.location.x = k*x
    for altura in (-1.8,-.6):
        for grados in range(-55,56):
            a = math.radians(grados)
            cam.location = (9*math.sin(a),-.65-9*math.cos(a),altura)
            cam.rotation_euler = (Vector((0,-.65,-.65))-cam.location).to_track_quat('-Z','Y').to_euler()
            b.context.view_layer.update()
            graph = b.context.evaluated_depsgraph_get()
            cuenta = {n:sum(medir(p,n) for p in ps) for n,ps in puntos.items()}
            ok = min(cuenta['-1'],cuenta['1'])>=12
            filas.append(dict(etapa=etapa,z=altura,angulo=grados,ok=ok,**cuenta))
            if altura == -1.8 and grados in (-52,-47,0,52):
                sc.render.filepath = str(out/f'{etapa}_{grados}.png')
                b.ops.render.render(write_still=True)
(out/'medidas.json').write_text(json.dumps(filas,indent=2),encoding='utf8')
for etapa in ('antes','despues'):
    serie = [r for r in filas if r['etapa']==etapa]
    fallos = [r for r in serie if not r['ok']]
    print(etapa,len(fallos),'fallos, con centro visible',sum(r['centro'] for r in fallos))
    assert len(serie)==222 and all(r['ok'] for r in serie if r['angulo']==0)
    if etapa=='antes':
        assert any(r['centro'] for r in fallos)
    else:
        assert not fallos
