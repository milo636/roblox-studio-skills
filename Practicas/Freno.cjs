'use strict'
const {pose,dist}=require('./Apoyo.cjs')
const assert=require('node:assert/strict')
const modos=['corte','mezcla','freno']
const cuerpo=(t,r=0)=>pose(t,'ajuste',.30,r)
const reposo=cuerpo(0)
function muestra(t,c,m){
 if(t<c)return cuerpo(t)
 if(m==='corte')return reposo
 const b=m==='freno'?Math.min(.06,Math.abs(.5-c)):0
 const s=t-c
 if(s<b)return cuerpo(c+s-s*s/(2*b))
 const u=Math.min(1,(s-b)/.36)
 return cuerpo(c+b/2,u*u*(3-2*u))
}
function eventos(c,m){
 const cola=[{t:c,tipo:'cancelar'},{t:.5,tipo:'marca'},{t:.5,tipo:'marca'}].sort((a,b)=>a.t-b.t)
 let activa=true,emitido=false
 return t=>{
  let pulso=false
  while(cola.length&&cola[0].t<=t){
   const e=cola.shift()
   if(e.tipo==='cancelar'){if(m!=='corte')activa=false}
   else if(activa&&!emitido){pulso=true;emitido=true}
  }
  return pulso
 }
}
function prueba(c,m,fps,fase){
 const f=t=>muestra(t,c,m), h=1e-6
 const izq=f(c-h).cabeza, medio=f(c).cabeza, der=f(c+h).cabeza
 const salto=dist(medio,cuerpo(c).cabeza)
 const cambio=Math.hypot(...medio.map((v,i)=>(izq[i]-2*v+der[i])/h))
 const procesar=eventos(c,m)
 let pulsos=0,minimo=Infinity
 for(let i=0;i<=Math.ceil(fps*1.1);i++){
  const t=(i+fase)/fps,p=f(t)
  // El control defectuoso deja vivo el marcador de la pista vieja.
  if(procesar(t))pulsos++

  minimo=Math.min(minimo,p.cabeza[1]-.91)
  assert(p.deriva<1e-8&&p.error<1e-8)
 }
 const fin=f(c+.421)
 for(const k of ['pelvis','hombro','mano','codo','cabeza','libre','puno'])assert(dist(reposo[k],fin[k])<1e-8)
 assert(minimo>=-1e-8)
 if(c<.5)assert(minimo>0)
 const ok=salto<1e-8&&cambio<.01&&pulsos===Number(c>.5)
 return {c,m,fps,fase,salto,cambio,pulsos,minimo,ok}
}
const datos=[]
for(const m of modos){
 for(const c of [.12,.28,.32,.36,.42,.46,.49,.499,.5,.501,.56,.64])
  for(const fps of [15,24,30,60,120])for(const fase of [0,.25,.5,.75])
   datos.push(prueba(c,m,fps,fase))
 const s=datos.filter(d=>d.m===m),fallos=s.filter(d=>!d.ok)
 console.log(m,fallos.length,'/',s.length,'pulsos indebidos',s.filter(d=>d.pulsos&&d.c<=.5).length,
  'salto máximo',Math.max(...s.map(d=>d.salto)),'cambio máximo',Math.max(...s.map(d=>d.cambio)))
 assert(m==='freno'?fallos.length===0:fallos.length>0)
}
if(process.argv[2]){
 const series=['corte','freno'].map(m=>{
  const procesar=eventos(.42,m)
  let ultimo=-1
  return Array.from({length:107},(_,i)=>{
   if(procesar(i/100))ultimo=i
   return {...muestra(i/100,.42,m),destello:ultimo>=0&&i-ultimo<6}
  })
 })
 require('node:fs').writeFileSync(process.argv[2],JSON.stringify({datos,series}),{flag:'wx'})
}
