const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path')
const bin=process.argv[2]||process.env.LUAU_BIN||''
const run=(cmd,...args)=>cp.execFileSync(path.join(bin,cmd+(process.platform==='win32'?'.exe':'')),args,{cwd:__dirname,stdio:'inherit'})
const read=n=>fs.readFileSync(path.join(__dirname,n+'.luau'),'utf8').replace(/^\uFEFF/,'')
run('luau-compile','--null','GolpeVisual.luau','AuditarMapa.luau','Ficha.luau','Examen.luau','Laboratorio.server.luau','RedFicha.server.luau','RedCliente.client.luau')
const test='ensayo-'+process.pid+'.luau'
const src=read('Simulacion').replace('-- INSERTAR GOLPE',()=>read('GolpeVisual')).replace('-- INSERTAR MAPA',()=>read('AuditarMapa'))
const file=path.join(__dirname,test)
fs.writeFileSync(file,src,{flag:'wx'})
try{run('luau',test)}finally{fs.unlinkSync(file)}
run('luau','Examen.luau')
