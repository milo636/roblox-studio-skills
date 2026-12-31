'use strict'
const assert=require('node:assert/strict')
const modos=['compartido','filtrado','aislado']
function canal(modo,acciones){
 let actual=null,efecto=null
 const cola=[]
 const agregar=(t,tipo,id)=>cola.push({t,tipo,id})
 for(const {id,inicio,corte,demora,limpieza} of acciones){
  agregar(inicio,'inicio',id)
  if(corte!=null)agregar(inicio+corte,'cancelado',id)
  agregar(inicio+500,'impacto',id)
  agregar(inicio+500+demora,'impacto',id)
  agregar(inicio+limpieza,'limpiar',id)
 }
 cola.sort((a,b)=>a.t-b.t)
 const emisiones=[]
 function cuadro(t){
  while(cola.length&&cola[0].t<=t){
   const e=cola.shift()
   if(e.tipo==='inicio'){actual={id:e.id,resuelto:false};efecto=null;continue}
   if(e.tipo==='limpiar'){
    if(modo!=='aislado'||efecto?.id===e.id)efecto=null
    continue
   }
   if(modo!=='compartido'&&(actual.id!==e.id||actual.resuelto))continue
   actual.resuelto=true
   efecto={...e,tipo:modo==='compartido'?'impacto':e.tipo}
   emisiones.push(efecto)
  }
  if(efecto&&t-efecto.t>=260)efecto=null
  return efecto
 }
 return {cuadro,emisiones}
}
function caso(corte,demora,limpieza,segundo){
 return [{id:'A',inicio:0,corte,demora,limpieza},
  {id:'B',inicio:880,corte:segundo,demora:30,limpieza:2000}]
}
function evaluar(modo,acciones,fps,fase){
 const {cuadro,emisiones}=canal(modo,acciones)
 const plan=acciones.map(a=>({id:a.id,t:a.inicio+Math.min(a.corte??Infinity,500),
  tipo:a.corte!=null&&a.corte<=500?'cancelado':'impacto'}))
 let diferencias=0
 const visibles=[0,0]
 for(let i=0;i<=Math.ceil(2100*fps/1000);i++){
  const t=(i+fase)*1000/fps
  const visto=cuadro(t),esperado=plan.find(e=>t>=e.t&&t<e.t+260)
  if(visto?.id!==esperado?.id||visto?.tipo!==esperado?.tipo)diferencias++
  if(visto)visibles[visto.id==='A'?0:1]++
 }
 const orden=emisiones.length===2&&emisiones.every((x,i)=>x.id===plan[i].id&&x.tipo===plan[i].tipo&&x.t===plan[i].t)
 return {diferencias,orden,visibles,ok:!diferencias&&orden&&Math.min(...visibles)>=3}
}
const resultados=[]
for(const modo of modos){
 for(const corte of [499,500,501,null])for(const demora of [0,550,900])
 for(const limpieza of [800,1420,1800])for(const segundo of [null,499])
 for(const fps of [15,30,60])for(const fase of [0,.5]){
  const r=evaluar(modo,caso(corte,demora,limpieza,segundo),fps,fase)
  resultados.push({modo,corte,demora,limpieza,segundo,fps,fase,...r})
 }
 const grupo=resultados.filter(r=>r.modo===modo)
 const malos=grupo.filter(r=>!r.ok)
 console.log(modo,malos.length,'fallos de',grupo.length,'errores de emisión',grupo.filter(r=>!r.orden).length)
 assert.equal(malos.length,{compartido:432,filtrado:144,aislado:0}[modo])
}
if(process.argv[2]){
 const series=modos.map(m=>{
  const c=canal(m,caso(499,550,1420,null))
  return Array.from({length:101},(_,i)=>c.cuadro(20*i))
 })
 require('node:fs').writeFileSync(process.argv[2],JSON.stringify({resultados,series}),{flag:'wx'})
}
