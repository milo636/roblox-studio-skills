'use strict'
const assert=require('node:assert/strict')
const modos=['llegada','global','filtro','objeto']
function ensayo(modo,{reemplazo,vuelta,a,b,copia,fps,fase}){
 const A={id:'A',gen:1,seq:8,t:300}
 const B={id:'B',gen:reemplazo?2:1,seq:reemplazo?1:9,t:450}
 const cola=[]
 for(const [e,d] of [[A,a],[B,b]])if(d!==null)cola.push({...e,llega:e.t+d})
 if(copia&&a!==null)cola.push({...A,llega:Math.max(530,A.t+a+20)})
 cola.sort((x,y)=>x.llega-y.llega)
 const porObjeto=new Map(),cuadros=[]
 let unico=null,errores=0,ajenos=0,omitidos=0
 for(let i=0;i<=Math.ceil(fps*.9);i++){
  const t=(i+fase)*1000/fps
  const gen=reemplazo&&t>=380?2:1
  const visible=t<340||t>=vuelta
  while(cola.length&&cola[0].llega<=t){
   const e=cola.shift()
   if(t>=e.t+260)continue
   if(modo==='llegada'||!unico||e.seq>unico.seq)unico=e
   if(e.seq>(porObjeto.get(e.gen)?.seq??-1))porObjeto.set(e.gen,e)
  }
  for(const [g,e] of porObjeto)if(t>=e.t+260)porObjeto.delete(g)
  const candidato=modo==='objeto'?porObjeto.get(gen):unico
  const visto=visible&&candidato&&(modo!=='filtro'||candidato.gen===gen)&&t<candidato.t+260?candidato:null
  // Oráculo independiente: de las dos acciones vale la más reciente que ya llegó al blanco visible.
  let esperado=null
  if(visible){
   if(a!==null&&t>=300+a&&t<560&&gen===1)esperado=A
   if(b!==null&&t>=450+b&&t<710&&gen===B.gen)esperado=B
  }
  if(visto?.id!==esperado?.id)errores++
  if(visto&&visto.gen!==gen)ajenos++
  if(!visto&&esperado)omitidos++
  const faseMs=visto?t-visto.t:null
  if(modo==='objeto')assert.equal(faseMs,esperado?t-esperado.t:null)
  cuadros.push({t,gen,visible,x:visible?180:-120,faseMs,id:visto?.id??null,esperado:esperado?.id??null})
 }
 assert.equal(porObjeto.size,0)
 return {errores,ajenos,omitidos,cuadros}
}
const resumen=[]
for(const modo of modos){
 for(const reemplazo of [false,true])for(const vuelta of [400,520,560,740])
 for(const a of [0,200,300,null])for(const b of [0,80,null])for(const copia of [false,true])
 for(const fps of [15,30,60])for(const fase of [0,.5]){
  const caso={reemplazo,vuelta,a,b,copia,fps,fase}
  const {errores,ajenos,omitidos}=ensayo(modo,caso)
  resumen.push({modo,...caso,errores,ajenos,omitidos})
 }
 const g=resumen.filter(x=>x.modo===modo)
 console.log(modo,g.length,...['errores','ajenos','omitidos'].map(k=>[k,g.filter(x=>x[k]).length]))
 assert.equal(g.some(x=>x.errores>0),modo!=='objeto')
}
const ejemplos=[false,true].map(reemplazo=>modos.map(m=>ensayo(m,{
 reemplazo,vuelta:400,a:200,b:0,copia:true,fps:50,fase:0
}).cuadros))
assert.equal(ejemplos[0][0][26].id,'A')
assert.equal(ejemplos[1][1][26].id,'A')
assert.equal(ejemplos[1][2][26].id,null)
assert.equal(ejemplos[1][3][26].id,'B')
assert.equal(ejemplos[1][3][36].id,null)
if(process.argv[2])require('node:fs').writeFileSync(process.argv[2],JSON.stringify({resumen,ejemplos}),{flag:'wx'})
