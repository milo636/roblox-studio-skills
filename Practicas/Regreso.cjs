'use strict'
const assert=require('node:assert/strict')
const inicio=300,vida=260,fin=inicio+vida
const metodos=['reiniciar','pausar','origen']
function vista(t,causa,salida,vuelta){
 const ausente=t>=salida&&t<vuelta
 const x=causa==='paneo'&&ausente?-120:180
 const cargado=causa!=='descarga'||!ausente
 const tapado=causa==='poste'&&ausente
 return {x,cargado,tapado,visible:cargado&&!tapado&&x>=0&&x<360}
}
function simular(metodo,causa,salida,vuelta,demora,fps,fase){
 assert(Number.isFinite(fase)&&fps>0)
 let recibido=false,edad=null,anterior=null,fallos=0,tardios=0
 const cuadros=[]
 for(let i=0;i<=fps*1.3;i++){
  const t=1000*(i+fase)/fps
  const v=vista(t,causa,salida,vuelta)
  if(!recibido&&t>=inicio+demora){recibido=true;edad=t-inicio}
  if(recibido){
   if(metodo==='origen')edad=t-inicio
   else if(anterior&&anterior.recibido){
    if(metodo==='reiniciar'&&!anterior.visible&&v.visible)edad=0
    else if(metodo!=='pausar'||anterior.visible)edad+=t-anterior.t
   }
  }
  const faseMs=recibido&&v.visible&&edad<vida-1e-8?edad:null
  const esperado=v.visible&&t>=inicio+demora&&t<fin?t-inicio:null
  if((faseMs===null)!==(esperado===null)||Math.abs(faseMs-esperado)>1e-6)fallos++
  if(t>=fin&&faseMs!==null)tardios++
  anterior={t,...v,recibido,faseMs,esperado}
  cuadros.push(anterior)
 }
 return {fallos,tardios,cuadros}
}
const resumen=[]
for(const metodo of metodos){
 for(const causa of ['paneo','poste','descarga','control'])
 for(const salida of [250,360])for(const vuelta of [440,559,560,760])
 for(const demora of [0,120,320])for(const fps of [15,30,60])for(const fase of [0,.5]){
  const {fallos,tardios}=simular(metodo,causa,salida,vuelta,demora,fps,fase)
  if(causa==='control'||metodo==='origen')assert.equal(fallos,0)
  resumen.push({metodo,causa,salida,vuelta,demora,fps,fase,fallos,tardios})
 }
 const grupo=resumen.filter(r=>r.metodo===metodo)
 console.log(metodo,grupo.length,'casos',grupo.filter(r=>r.fallos).length,'con error',grupo.filter(r=>r.tardios).length,'con efecto vencido')
 assert.equal(grupo.some(r=>r.fallos>0),metodo!=='origen')
}
const ejemplos=[440,760].map(v=>metodos.map(m=>simular(m,'paneo',360,v,0,50,0).cuadros))
assert.equal(ejemplos[0][2][22].faseMs,140)
assert.equal(ejemplos[1][2][38].faseMs,null)
assert.equal(ejemplos[0][2][28].faseMs,null)
if(process.argv[2])require('node:fs').writeFileSync(process.argv[2],JSON.stringify({resumen,ejemplos}),{flag:'wx'})
