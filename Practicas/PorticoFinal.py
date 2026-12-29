"""Escena nueva en Blender en segundo plano. Pasar una carpeta de salida libre."""
import bpy as b, math, sys
from pathlib import Path
from math import pi,cos,sin
from mathutils import Vector
if not b.app.background or '--factory-startup' not in sys.argv:
    raise RuntimeError('Usar Blender en segundo plano con inicio de fábrica')
out=Path(sys.argv[sys.argv.index('--')+1]).resolve()
out.mkdir(exist_ok=False)
b.ops.wm.read_factory_settings(use_empty=True)
sc=b.context.scene
sc.render.engine='CYCLES'
sc.cycles.samples=4
sc.cycles.max_bounces=3
sc.cycles.use_denoising=True
sc.render.resolution_x=800
sc.render.resolution_y=560
sc.render.resolution_percentage=100
sc.render.image_settings.file_format='PNG'
sc.world=b.data.worlds.new('Cielo')
sc.world.color=(.24,.29,.36)
def mat(nombre,c,metal=0,r=.6,grano=0):
    m=b.data.materials.new(nombre)
    m.use_nodes=True
    tree=m.node_tree
    p=tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*c,1)
    p.inputs['Metallic'].default_value=metal
    p.inputs['Roughness'].default_value=r
    if grano:
        coord=tree.nodes.new('ShaderNodeTexCoord')
        escala=tree.nodes.new('ShaderNodeVectorMath')
        escala.operation='MULTIPLY'
        escala.inputs[1].default_value=(grano,grano,1)
        noise=tree.nodes.new('ShaderNodeTexNoise')
        noise.inputs['Scale'].default_value=4
        mix=tree.nodes.new('ShaderNodeMixRGB')
        mix.inputs[1].default_value=(*(v*.35 for v in c),1)
        mix.inputs[2].default_value=(*(v*1.38 for v in c),1)
        for a,z in [(coord.outputs['Generated'],escala.inputs[0]),(escala.outputs[0],noise.inputs[0]),(noise.outputs[0],mix.inputs[0]),(mix.outputs[0],p.inputs['Base Color'])]:tree.links.new(a,z)
    return m
oak=mat('Roble',(.34,.115,.043),grano=9)
cedar=mat('Cedro',(.5,.21,.078),grano=7)
iron=mat('Hierro',(.066,.098,.11),.68,.39)
tile=mat('Pizarra',(.048,.15,.17),.14,.44)
copper=mat('Cobre',(.72,.28,.09),.8,.32)
gold=mat('Latón',(.96,.61,.21),.72,.3)
dark=mat('Esmalte petróleo',(.012,.055,.063),.05,.68)
stone=mat('Basalto',(.19,.22,.25),grano=2)
def finish(o,m,r):
    o.data.materials.append(m)
    if r:
        bev=o.modifiers.new('Bisel','BEVEL')
        bev.width=r
        bev.segments=3
        o.modifiers.new('Normales','WEIGHTED_NORMAL')
    return o
def box(x,y,z,w,d,h,m,ang=0,r=.025):
    b.ops.mesh.primitive_cube_add(size=1,location=(x,y,z))
    ob=b.context.object
    ob.dimensions=(w,d,h)
    b.ops.object.transform_apply(location=False,rotation=False,scale=True)
    ob.rotation_euler.y=ang
    return finish(ob,m,r)
def disk(x,y,z,rad,prof,m,r=.01):
    b.ops.mesh.primitive_cylinder_add(vertices=64,radius=rad,depth=prof,location=(x,y,z),rotation=(pi/2,0,0))
    return finish(b.context.object,m,r)
def viga(a,z,x,h,y,w,d,m):
    box((a+x)/2,y,(z+h)/2,w,d,math.hypot(x-a,h-z),m,math.atan2(x-a,h-z))
box(0,1,0,24,.4,20,stone)
for i in range(-12,13):
    z=2.08-abs(i)*.168
    box(i*.38,.56,(z-4)/2,.37,.25,z+4,oak if i%3 else cedar)
viga(-4.45,-.94,4.45,-.94,.13,.35,.42,cedar)
for k in (-1,1):
    box(3.1*k,.08,-2.61,.42,.52,3,oak)
    viga(3*k,-2.37,1.94*k,-1.1,.07,.23,.28,cedar)
    for z in (-1.33,-2.34,-3.65):
        box(3.1*k,.08,z,.51,.58,.14,iron)
        disk(3.1*k,-.23,z,.043,.05,gold)
    box(3.1*k,.08,-3.95,.72,.8,.5,stone)
    viga(0,2.1,4.7*k,.03,.05,.39,.65,oak)
    viga(0,2.28,4.7*k,.21,-.29,.11,.14,copper)
    for j in range(13):
        u=(j+.5)*.37
        box(k*u,.05,2.43-.44*u,.39,1.48,.17,tile,k*math.atan(.44))
    for j in range(9):
        a=(j+.5)*pi/18
        box(k*1.24*cos(a),.19,-2.28+1.24*sin(a),.36,.5,.2,stone,-k*a)
box(0,-.06,2.285,.32,1.56,.52,copper,r=.06)
disk(0,-.38,2.17,.10,.87,iron)
disk(0,-.844,2.17,.047,.07,gold)
box(0,.29,-2.86,2.35,.15,3.55,iron)
for i in range(-3,4):
    box(i*.32,.1,-2.96,.304,.24,3.1,oak if i%2 else cedar)
for k in [-1,1]:
    for j in range(5):
        box(1.24*k,.19,-2.55-.36*j,.38,.48,.345,stone)
    for j in range(2):
        box(k*.58,-.043,-2.58-.83*j,.98,.09,.12,iron)
    disk(k*.2,-.108,-2.92,.093,.09,copper)
disk(0,-.28,0,1.12,.22,iron)
disk(0,-.41,0,1.055,.08,copper)
placa=disk(0,-.47,0,.975,.06,gold)
for j in range(8):
    a=j*pi/4
    disk(1.02*cos(a),-.47,1.02*sin(a),.027,.06,gold)
for k in (-1,1):
    a=k*.72
    def pieza(u,v,w,h):
        box(u*cos(a)+v*sin(a),-.563-.062*(k+1)-(.014 if h<.3 else 0),v*cos(a)-u*sin(a),w,.108,h,gold,a,.022)
    pieza(0,-.098,.135,1.28)
    pieza(0,.54,.59,.245)
    pieza(0,-.694,.199,.138)
b.ops.object.camera_add(location=(0,-10,0),rotation=(pi/2,0,0))
sc.camera=b.context.object
sc.camera.data.type='ORTHO'
def luz(pos,w,tam):
    b.ops.object.light_add(type='AREA',location=pos)
    ob=b.context.object
    ob.data.energy=w
    ob.data.shape='DISK'
    ob.data.size=tam
    ob.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()
    return ob.data
key=luz((-3,-5,5),930,4)
luz((4,-4,1),420,3).color=(.54,.78,1)
luz((0,-1,-3),105,2).color=(1,.25,.055)
if '--acabado' in sys.argv:
    # Impostas entre la última dovela y la primera piedra de cada jamba.
    for k in (-1,1):
        box(k*1.24,.19,-2.32,.46,.55,.15,stone,r=.013)
    box(0,-.035,2.03,.22,.78,.26,oak,r=.015)
    disk(0,-.469,2.02,.081,.095,copper)
    for j in range(-3,4):
        a=j*.32
        h=max(.02,math.sqrt(1.09**2-a*a)-.82)
        box(a,.1,-1.41+h/2,.304,.24,h+.04,oak if j%2 else cedar,r=.008)
    placa.data.materials[0]=dark
    sc.camera.data.ortho_scale=10
    sc.render.filepath=str(out/'acabado.png')
    b.ops.render.render(write_still=True)
    print('LISTA',sc.render.filepath,flush=True)
for luz_id,color in [('neutra',(1,1,1)),('calida',(1,.48,.18))]:
    if '--acabado' in sys.argv: break
    key.color=color
    for nombre,m in [('antes',gold),('despues',dark)]:
        placa.data.materials[0]=m
        for ancho in (10,4,24):
            sc.camera.data.ortho_scale=ancho
            sc.render.filepath=str(out/f'{luz_id}-{nombre}-{ancho}.png')
            b.ops.render.render(write_still=True)
            print('LISTA',sc.render.filepath,flush=True)
