'use strict'
const assert=require('node:assert/strict')
const modos=['unico','capas','historial']
function prueba(modo,{volver,reemplazo,breve,demora,copia,fps,fase},guardar=false){
 const gen=reemplazo?2:1
 const A={id:'A',g:1,t:200,fin:1100,tipo:'calor',n:1}
 const B={id:'B',g:gen,t:420,fin:620,tipo:'chispas',n:2}
 const C={id:'C',g:gen,t:540,fin:740,tipo:'calor',n:3}
 const cola=[{e:A,t:200},{e:B,t:420+demora}]
 if(breve)cola.push({e:C,t:540})
 if(copia)cola.push({e:A,t:810})
 cola.sort((a,b)=>a.t-b.t)
 const activos=new Map(),historial=new Map(),cuadros=[]
 let errores=0,revivido=0,perdido=0
 const clave=e=>e.g+'/'+(modo==='unico'?'todo':e.tipo)
 // Ningún mensaje de este modelo es válido más de 900 ms desde su origen.
 function limpiar(t){
  for(const [k,e] of activos)if(t>=e.fin)activos.delete(k)
  for(const [k,e] of historial)if(t>=e.t+900)historial.delete(k)
 }
 for(let i=0;i<=Math.ceil(fps*1.55);i++){
  const t=(i+fase)*1000/fps
  while(cola.length&&cola[0].t<=t){
   const {e,t:llega}=cola.shift()
   limpiar(llega)
   const k=clave(e)
   if(e.fin<=llega||e.n<=(historial.get(k)?.n??activos.get(k)?.n??0))continue
   activos.set(k,e)
   if(modo==='historial')historial.set(k,e)
  }
  limpiar(t)
  const g=t<400?1:gen
  const visible=t<350||t>=volver
  const vistos=[...activos.values()].filter(e=>visible&&e.g===g)
  const ids=vistos.map(e=>e.id).sort().join('')
  let esperado=''
  if(visible){
   if(g===1&&t>=200&&t<1100&&(!breve||t<540))esperado+='A'
   if(t>=420+demora&&t<620)esperado+='B'
   if(breve&&t>=540&&t<740)esperado+='C'
  }
  if(ids!==esperado)errores++
  if(ids.includes('A')&&!esperado.includes('A'))revivido++
  if([...esperado].some(x=>!ids.includes(x)))perdido++
  assert(vistos.length<=2)
  if(guardar)cuadros.push({t,g,visible,ids,esperado,efectos:vistos.map(e=>({id:e.id,tipo:e.tipo,edad:t-e.t,vida:e.fin-e.t}))})
 }
 assert.equal(activos.size+historial.size,0)
 return {errores,revivido,perdido,cuadros}
}
const resumen=[]
for(const modo of modos){
 for(const volver of [350,460,620,820,1120])for(const reemplazo of [true,false])
 for(const breve of [true,false])for(const demora of [0,140,260])for(const copia of [true,false])
 for(const fps of [15,30,60])for(const fase of [0,.5]){
  const c={volver,reemplazo,breve,demora,copia,fps,fase}
  const {errores,revivido,perdido}=prueba(modo,c)
  resumen.push({modo,...c,errores,revivido,perdido})
 }
 const grupo=resumen.filter(r=>r.modo===modo)
 console.log(modo,grupo.length,...['errores','revivido','perdido'].map(k=>[k,grupo.filter(r=>r[k]).length]))
 assert.equal(grupo.some(r=>r.errores),modo!=='historial')
}
const ejemplos=modos.map(m=>prueba(m,{volver:460,reemplazo:false,breve:true,demora:0,copia:true,fps:50,fase:0},true).cuadros)
assert.deepEqual(ejemplos.map(s=>s[24].ids),['B','AB','AB'])
assert.deepEqual(ejemplos.map(s=>s[44].ids),['A','A',''])
assert.equal(ejemplos[2][31].ids,'C')
assert.equal(ejemplos[2][37].ids,'')
if(process.argv[2])require('node:fs').writeFileSync(process.argv[2],JSON.stringify({resumen,ejemplos}),{flag:'wx'})
