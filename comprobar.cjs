const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const read = file => fs.readFileSync(path.join(__dirname,file),'utf8')
const skills = fs.readdirSync(path.join(__dirname,'skills'),{withFileTypes:true}).filter(x=>x.isDirectory())
assert.ok(skills.length)
for(const {name} of skills){
  const md = read('skills/'+name+'/SKILL.md').replaceAll('\r','')
  assert.ok(md.startsWith('---\nname: '+name+'\ndescription: ') && md.includes('\n---\n'), name)
}
const clips = new Set()
for(const file of fs.readdirSync(__dirname,{recursive:true}).filter(x=>x.endsWith('.md')&&!x.split(path.sep).includes('.git'))){
  const md = read(file)
  for(const [,url] of md.matchAll(/\]\(([^)]+)\)/g)){
    if(url.startsWith('https://')){
      const u = new URL(url)
      if(u.hostname==='www.tiktok.com' && u.pathname.includes('/video/')) clips.add(u.pathname.split('/').pop())
    }else{
      const target = path.resolve(__dirname,path.dirname(file),decodeURIComponent(url.split('#')[0]))
      assert.ok(target.startsWith(__dirname+path.sep) && fs.existsSync(target),file+' -> '+url)
    }
  }
}
console.log('Enlaces locales OK.',skills.length,'skills y',clips.size,'TikToks únicos. No se verificó la disponibilidad en línea.')
