'use strict'
const assert=require('node:assert/strict')
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const paso=(p,l,a)=>[p[0]+l*Math.cos(a),p[1]+l*Math.sin(a)]
const rad=Math.PI/180
function curva(t,claves){
 for(let i=1;i<claves.length;i++){
  let [ta,a]=claves[i-1],[tb,b]=claves[i]
  if(t<=tb){
   let u=(t-ta)/(tb-ta)
   return a+(b-a)*u*u*(3-2*u)
  }
 }
 return claves.at(-1)[1]
}
// Intersección de dos círculos iguales. La rama fija evita invertir el codo o la rodilla.
function junta(a,b,l,signo){
 let d=dist(a,b)
 if(d>2*l+1e-9||d<1e-8)throw Error('Fuera de alcance')
 let h=signo*Math.sqrt(Math.max(0,l*l-d*d/4))
 return [(a[0]+b[0])/2-(b[1]-a[1])*h/d,(a[1]+b[1])/2+(b[0]-a[0])*h/d]
}
const apoyos=[[-.32,.08],[.32,.08]]
function pose(t,modo,avance,retorno=0){
 const valor=(a,b,c)=>a+(1-retorno)*(curva(t,[[0,a],[.32,b],[.5,c],[.59,c],[1.06,a]])-a)
 const y=valor(.89,.94,.79), pedido=valor(0,-.09,avance)
 const limite=Math.sqrt(.97**2-(y-.08)**2)-.32
 const x=modo==='ajuste'?Math.min(limite,Math.max(-limite,pedido)):pedido
 const pelvis=[x,y], hombro=paso(pelvis,.51,rad*valor(82,96,60))
 const pies=apoyos.map(([u,v])=>[u+(modo==='arrastre'?x:0),v])
 const rodillas=pies.map(p=>junta(pelvis,p,.49,1))
 const mano=[valor(.56,.24,.87),valor(1.17,1.65,.91)]
 const codo=junta(hombro,mano,.38,-1)
 const cabeza=paso(mano,.53,rad*valor(25,68,0))
 const libre=paso(hombro,.33,rad*valor(223,265,195))
 const puno=paso(libre,.35,rad*valor(268,332,218))
 const deriva=Math.max(...pies.map((p,i)=>dist(p,apoyos[i])))
 const error=Math.max(...rodillas.flatMap((p,i)=>[Math.abs(dist(p,pelvis)-.49),Math.abs(dist(p,pies[i])-.49)]),
  Math.abs(dist(hombro,codo)-.38),Math.abs(dist(codo,mano)-.38))
 return {t,pelvis,hombro,pies,rodillas,mano,codo,cabeza,libre,puno,deriva,error,recorte:Math.abs(pedido-x)}
}
function prueba(modo,avance,fps,fase){
 const tiempos=new Set([0,.32,.5,.59,1.06])
 for(let i=0;(i+fase)/fps<1.06;i++)tiempos.add((i+fase)/fps)
 let serie
 try{serie=[...tiempos].sort((a,b)=>a-b).map(t=>pose(t,modo,avance))}
 catch(e){if(e.message!=='Fuera de alcance')throw e;return 'inalcanzable'}
 const max=k=>Math.max(...serie.map(p=>p[k]))
 if(max('deriva')>1e-6)return 'deslizamiento'
 assert(max('error')<1e-8)
 const fin=serie.at(-1)
 for(const k of ['pelvis','hombro','mano','codo','cabeza','libre','puno'])assert(dist(serie[0][k],fin[k])<1e-8)
 for(const p of serie){
  assert(p.cabeza[1]>=.91-1e-9)
  if(p.t>=.5&&p.t<=.59){
   assert(dist(p.cabeza,[1.4,.91])<1e-8)
   assert(p.puno[0]<p.pelvis[0])
  }
 }
 return 'ok'
}
module.exports={pose,dist}
if(require.main===module){
assert.throws(()=>junta([0,0],[0,0],1,1))
const resumen=[]
for(const modo of ['arrastre','fijo','ajuste'])for(const avance of [.18,.34,.49]){
 let totales={}
 for(const fps of [15,24,30,60,120])for(const fase of [0,.25,.5,.75]){
  let r=prueba(modo,avance,fps,fase)
  totales[r]=(totales[r]||0)+1
 }
 console.log(modo,avance,totales)
 resumen.push({modo,avance,totales})
 assert.equal(totales[modo==='arrastre'?'deslizamiento':modo==='fijo'&&avance>.34?'inalcanzable':'ok'],20)
}
if(process.argv[2]){
 const series=['arrastre','ajuste'].map(m=>Array.from({length:107},(_,i)=>pose(i/100,m,.49)))
 require('node:fs').writeFileSync(process.argv[2],JSON.stringify({resumen,series}),{flag:'wx'})
}
}
