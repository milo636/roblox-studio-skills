'use strict'
// Plano del golpe. La cabeza y los obstáculos se aproximan con discos.
const assert=require('node:assert/strict')
const rad=Math.PI/180, R=2.4, radio=.14, inicio=.32, fin=.50, alto=68*rad
const polar=(a,r=R)=>[r*Math.cos(a),r*Math.sin(a)]
const obst=(a,r=R,b=.09)=>[...polar(a*rad,r),b]
const casos=[
 ['libre',[],true],
 ['poste',[obst(34)],false],
 ['borde',[obst(42,2.61)],false],
 ['inicio',[obst(68)],false],
 ['fuera',[obst(34,2.64)],true],
 ['solo cámara',[[.6,0,.18]],true],
 ['dos postes',[obst(21),obst(54)],false],
 ['tangente',[obst(32,2.63)],false],
 ['cancelado',[],false,.44],
 ['al límite',[],false,.50]
]
// Barrido angular descendente, sin cruzar el corte de ±pi.
function contacto([x,y,b]){
 const d=Math.hypot(x,y), s=b+radio
 if(Math.hypot(x-R*Math.cos(alto),y-R*Math.sin(alto))<=s+1e-10)return alto
 if(!d||Math.abs(d-R)>s+1e-10)return -1
 const ancho=Math.acos(Math.max(-1,Math.min(1,(R*R+d*d-s*s)/(2*R*d))))
 const a=Math.atan2(y,x)
 return a-ancho<=alto && a+ancho>=0 ? Math.min(alto,a+ancho) : -1
}
const arco=t=>alto*(1-Math.min(1,Math.max(0,(t-inicio)/(fin-inicio)))**2)
function ensayo([nombre,obs,esperado,cancelar=Infinity],fps,metodo,desfase){
 const visible=!obs.some(([x,y,b])=>Math.hypot(x-Math.max(-3,Math.min(R,x)),y)<=b)
 const tope=Math.max(-1,...obs.map(contacto))
 const bloqueo=tope<0?Infinity:inicio+(fin-inicio)*Math.sqrt(1-tope/alto)
 const cuadros=[]
 let estado='carga',pulsos=0,a=alto
 for(let i=0;i<2+fps*.65;i++){
  const t=(i+desfase)/fps
  let pulso=0
  if(t>=inicio && ['carga','bajada'].includes(estado)){
   estado='bajada'
   a=arco(t)
   const [x,y]=polar(a)
   const choque=metodo==='arco'?bloqueo:metodo==='cuadro'&&obs.some(([u,v,b])=>Math.hypot(x-u,y-v)<=b+radio)?t:Infinity
   if(cancelar<=Math.min(t,choque,fin)){estado='cancelado';a=arco(cancelar)}
   else if(choque<=t){estado='bloqueado';if(metodo==='arco')a=tope}
   else if(t>=fin){
    estado=metodo==='cámara'&&!visible?'oculto':'impacto'
    if(estado==='impacto'){pulsos++;pulso=1}
   }
  }
  cuadros.push({t,a,estado,pulso})
 }
 return {nombre,obs,visible,esperado,fps,metodo,desfase,pulsos,ok:pulsos===Number(esperado),cuadros}
}
const datos=[]
for(const c of casos)for(const fps of [10,15,24,30,60,120])for(const f of [0,.25,.5,.75])
 for(const m of ['cámara','cuadro','arco'])datos.push(ensayo(c,fps,m,f))
for(const metodo of ['cámara','cuadro','arco']){
 const s=datos.filter(d=>d.metodo===metodo), fallos=s.filter(d=>!d.ok)
 console.log(metodo,fallos.length,'de',s.length,[...new Set(fallos.map(d=>d.nombre))])
 assert.equal(s.length,240)
 assert(metodo==='arco'?fallos.length===0:fallos.length>0)
}
for(const d of datos.filter(d=>d.metodo==='arco')){
 const ultimo=d.cuadros.at(-1)
 assert.equal(ultimo.estado,d.esperado?'impacto':['cancelado','al límite'].includes(d.nombre)?'cancelado':'bloqueado')
 if(d.nombre==='dos postes')assert(ultimo.a>54*rad)
 for(const c of d.cuadros){
  if(c.pulso)assert(c.t>=fin&&c.t<fin+1/d.fps+1e-9&&c.a===0)
  if(d.nombre!=='inicio')for(const [x,y,b] of d.obs){
   const [u,v]=polar(c.a)
   assert(Math.hypot(x-u,y-v)>=b+radio-1e-8)
  }
 }
}
if(process.argv[2])require('node:fs').writeFileSync(process.argv[2],JSON.stringify(datos),{flag:'wx'})
