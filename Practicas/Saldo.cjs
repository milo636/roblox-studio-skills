// Dos intenciones ya resueltas por una autoridad en memoria. Solo se recupera la vista.
'use strict'
const assert=require('node:assert/strict')
function simular({a,b,modo,fps},seguro){
  const inicial=4
  const uno={rev:1,saldo:inicial+Number(a),recibos:{A:a}}
  const dos={rev:2,saldo:uno.saldo-Number(b),recibos:{A:a,B:b}}
  // Se pierde la respuesta de A. B comienza al reconectar a los 400 ms.
  const eventos=[{t:670,dato:{...dos,recibos:{B:b}},directo:true}]
  if(modo==='temprana')eventos.push({t:510,dato:uno})
  if(modo==='vieja')eventos.push({t:910,dato:uno})
  if(modo==='error')eventos.push({t:880,dato:null})
  if(modo==='doble')eventos.push({t:720,dato:dos},{t:850,dato:dos})
  if(modo!=='incompleta')eventos.push({t:1210,dato:dos})
  eventos.sort((x,y)=>x.t-y.t)
  const cuadros=[], errores=new Set(), estados={A:null,B:null}
  let saldo=inicial, rev=0, premios=0, compras=0
  for(let i=0;i<=2*fps;i++){
    const ms=i*1000/fps
    while(eventos.length&&eventos[0].t<=ms){
      const {dato,directo}=eventos.shift()
      if(!dato){
        if(!seguro)saldo=0
      }else if(seguro){
        if(dato.rev>rev){rev=dato.rev;saldo=dato.saldo}
        // Resultados finales inmutables de esta sesión. Recuperar A sin reproducir VFX.
        for(const [id,ok] of Object.entries(dato.recibos)){
          if(estados[id]!==null)continue
          estados[id]=ok
          if(directo&&ok&&id==='B')compras++
        }
      }else{
        if(dato.saldo>saldo)premios++
        saldo=dato.saldo
        rev=dato.rev
        if(directo){estados.B=dato.recibos.B;compras+=Number(estados.B)}
        if(ms>=400)estados.A=saldo>inicial
      }
      if(estados.B!==null&&saldo!==dos.saldo)errores.add('retroceso')
      if(estados.A!==null&&estados.A!==a)errores.add('atribución')
      if(premios)errores.add('premio histórico')
    }
    cuadros.push({ms,saldo,rev,...estados,premios,compras})
  }
  assert.equal(saldo,dos.saldo)
  assert.equal(estados.B,b)
  assert.equal(compras,Number(b))
  if(estados.A!==(modo==='incompleta'?null:a))errores.add('estado de A')
  return {errores:[...errores],cuadros}
}
function matriz(){
  const filas=[]
  for(const modo of ['temprana','vieja','error','doble','incompleta'])
    for(const a of [false,true])for(const b of [false,true])for(const fps of [24,30,60]){
      const config={a,b,modo,fps}
      const antes=simular(config,false), despues=simular(config,true)
      assert(despues.cuadros.every(c=>c.premios===0))
      filas.push({...config,antes:antes.errores,despues:despues.errores})
    }
  assert.equal(filas.length,60)
  assert(filas.some(c=>c.a&&c.b&&c.antes.includes('atribución')))
  assert(filas.some(c=>c.antes.includes('retroceso')))
  assert(filas.every(c=>!c.despues.length))
  return filas
}
if(require.main===module){
  const filas=matriz()
  for(const modo of [...new Set(filas.map(c=>c.modo)),'total']){
    const grupo=filas.filter(c=>modo==='total'||c.modo===modo)
    console.log(modo,grupo.length,grupo.filter(c=>c.antes.length).length,grupo.filter(c=>c.despues.length).length)
  }
}
module.exports={simular,matriz}
