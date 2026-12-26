// Modelo local de dos acciones. Los tiempos representan finalización de tareas.
const assert = require('node:assert/strict')
function simular({fps, orden, acepta, extra}, corregir) {
  const cola = []
  let total = 0
  const fin = orden === 'AB' ? [350,820] : [1020,820]
  for (let i=0;i<2;i++) {
    const ok = acepta[i] === '1'
    total += Number(ok)
    const dato = {id:'AB'[i], turno:1, propio:true, revision:i+1,total,ok,t:fin[i]}
    cola.push(dato)
    if(extra==='doble') cola.push({...dato,t:dato.t+55})
  }
  if(extra==='ajeno') cola.push({id:'B',turno:1,propio:false,revision:7,total:5,ok:true,t:710})
  if(extra==='antiguo') cola.push({id:'A',turno:0,propio:true,revision:9,total:8,ok:true,t:1120})
  cola.sort((a,b)=>a.t-b.t)
  let revision=0, valor=0, fallos=new Set(), vistos=new Set(), pulsos=[], pasos=[]
  for(let i=0;i<=Math.ceil(fps*1.5);i++){
    const ms=i*1000/fps, actual=ms<500?'A':'B'
    while(cola.length && cola[0].t<=ms){
      const e=cola.shift()
      if(corregir && (!e.propio || e.turno!==1)) continue
      if(!corregir || e.revision>revision){
        if(e.revision<revision) fallos.add('revisión obsoleta')
        valor=e.total
        revision=e.revision
      }
      if(e.ok && (!corregir || !vistos.has(e.id))){
        const destino=corregir?e.id:actual
        pulsos.push({id:destino,ms})
        vistos.add(e.id)
        if(destino!==e.id) fallos.add('destino')
      }
    }
    pasos.push({ms,valor,revision,actual,luz:pulsos.filter(p=>ms-p.ms<145).map(p=>p.id)})
  }
  if(valor!==total) fallos.add('contador')
  for(let j=0;j<2;j++)if(pulsos.filter(p=>p.id==='AB'[j]).length!==Number(acepta[j]))fallos.add('cantidad por acción')
  return {fallos:[...fallos],pasos,pulsos}
}
function matriz(){
  const casos=[]
  for(const fps of [24,30,60])for(const orden of ['AB','BA'])for(const acepta of ['00','01','10','11'])
    for(const extra of ['normal','doble','ajeno','antiguo']){
      const x={fps,orden,acepta,extra}
      casos.push({...x,antes:simular(x,false).fallos,despues:simular(x,true).fallos})
    }
  assert.equal(casos.length,96)
  assert(casos.some(c=>c.antes.length))
  assert(casos.every(c=>!c.despues.length))
  const ejemplo=simular({fps:30,orden:'BA',acepta:'11',extra:'normal'},true)
  assert.deepEqual(ejemplo.pulsos.map(p=>p.id),['B','A'])
  assert.equal(ejemplo.pasos.at(-1).valor,2)
  return casos
}
if(require.main===module){
  const casos=matriz()
  for(const extra of ['normal','doble','ajeno','antiguo',null]){
    const filas=casos.filter(c=>!extra||extra===c.extra)
    console.log(extra||'total',filas.length,'antes',filas.filter(x=>x.antes.length).length,'después',filas.filter(x=>x.despues.length).length)
  }
}
module.exports={simular,matriz}
