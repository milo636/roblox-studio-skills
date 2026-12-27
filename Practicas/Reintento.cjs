// Protocolo didáctico en memoria para una interacción sin valor económico.
'use strict'
const assert = require('node:assert/strict')
const modos=['normal','sin pedido','sin respuesta','tardía','sin conexión','doble']
function ejecutar({modo,acepta,fps},seguro){
  const recibos=new Map(), mostrados=new Set(), cola=[], cuadros=[]
  let saldo=0, visible=0, avisos=0, envios=0, estado='Esperando', fin=false
  function pedir(ms){
    const id=seguro?'A':'A'+envios
    envios++
    if(modo==='sin pedido' && envios===1)return
    if(!recibos.has(id)){
      if(acepta)saldo++
      recibos.set(id,{id,acepta,total:saldo})
    }
    if(modo==='sin conexión'||(modo==='sin respuesta' && envios===1))return
    const t=ms+(modo==='tardía' && envios===1?1050:160)
    cola.push({...recibos.get(id),t})
    if(modo==='doble')cola.push({...recibos.get(id),t:t+50})
    cola.sort((a,b)=>a.t-b.t)
  }
  pedir(0)
  for(let f=0;f<=2*fps;f++){
    const ms=1000*f/fps
    while(cola.length && cola[0].t<=ms){
      const r=cola.shift()
      if(seguro && mostrados.has(r.id))continue
      mostrados.add(r.id)
      visible=r.total
      avisos+=Number(r.acepta)
      fin=true
      estado=r.acepta?'Confirmado':'Rechazado'
    }
    if(!fin && ms>=600 && envios===1){
      estado=seguro?'Verificando':'Repitiendo'
      pedir(ms)
    }
    if(!fin && ms>=1300)estado=seguro?'Sin confirmar':'Falló'
    cuadros.push({ms,estado,saldo,visible,avisos,envios})
  }
  const espera=modo==='sin conexión'
  const esperado=Number(acepta&&!espera)
  const errores=[]
  if(saldo!==Number(acepta))errores.push('saldo')
  if(visible!==esperado)errores.push('pantalla')
  if(avisos!==esperado)errores.push('avisos')
  if(estado!==(espera?'Sin confirmar':acepta?'Confirmado':'Rechazado'))errores.push('estado')
  assert(envios<=2)
  return {errores,cuadros}
}
function matriz(){
  const lista=[]
  for(const modo of modos)for(const acepta of [false,true])for(const fps of [24,30,60]){
    const c={modo,acepta,fps}
    lista.push({...c,antes:ejecutar(c,false).errores,despues:ejecutar(c,true).errores})
  }
  assert.equal(lista.length,36)
  assert(lista.every(c=>!c.despues.length))
  assert(lista.some(c=>c.modo==='tardía'&&c.antes.includes('saldo')))
  assert(lista.some(c=>c.modo==='doble'&&c.antes.includes('avisos')))
  assert(lista.every(c=>c.modo!=='sin pedido'||!c.antes.length))
  return lista
}
if(require.main===module){
  const lista=matriz()
  for(const modo of [...modos,'total']){
    const filas=lista.filter(c=>modo==='total'||c.modo===modo)
    console.log(modo,filas.length,filas.filter(c=>c.antes.length).length,filas.filter(c=>c.despues.length).length)
  }
}
module.exports={ejecutar,matriz}
