#!/usr/bin/env node
// Private screenshot catalog. No network calls or external dependencies.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto')
const dir = '.portfolio-journal', folder = dir + '/assets'
const [command, source, json] = process.argv.slice(2)
const stages = ['baseline','first','before','option','proposal','selected','shipped']
const origins = ['supplied','capture','rerender','reconstruction','figma']
const fields = ['id','stage','flow','state','platform','setup','origin','version','caption']
const idPattern = /^[a-zA-Z0-9][a-zA-Z0-9_-]{1,79}$/
function check(test,msg){ if(!test) throw Error(msg) }
function regular(p){ check(fs.lstatSync(p).isFile(),'Expected regular file '+p) }
function validate(m){
  for(const k of fields) check(typeof m[k]==='string' && m[k].trim() && m[k].length<=600,'Check field '+k)
  for(const k of ['decision','date','source']) check(m[k]===undefined || typeof m[k]==='string','Check '+k)
  check(idPattern.test(m.id),'Invalid asset ID')
  check(stages.includes(m.stage) && origins.includes(m.origin),'Unknown stage or origin')
  check(['web','android','ios','desktop','other'].includes(m.platform),'Unknown platform')
  check(!(['baseline','shipped'].includes(m.stage) && ['figma','reconstruction'].includes(m.origin)),'Proposals and reconstructions cannot serve as product baselines or shipped screens')
}
function inspect(file){
  regular(file)
  check(fs.statSync(file).size<=40*1024*1024,'Image exceeds 40 MiB')
  const b=fs.readFileSync(file)
  let width,height,ext
  if(b.subarray(0,8).toString('hex')==='89504e470d0a1a0a' && b.toString('ascii',12,16)==='IHDR'){
    ext='png';width=b.readUInt32BE(16);height=b.readUInt32BE(20)
  }else if(b[0]===255 && b[1]===216){
    ext='jpg'
    for(let i=2; i+9<b.length && b[i]===255;){
      const marker=b[i+1],n=b.readUInt16BE(i+2)
      if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker)){
        height=b.readUInt16BE(i+5);width=b.readUInt16BE(i+7);break
      }
      if(n<2 || marker===218)break
      i+=2+n
    }
  }else if(b.toString('ascii',0,4)==='RIFF' && b.toString('ascii',8,12)==='WEBP'){
    ext='webp'
    switch(b.toString('ascii',12,16)){
      case 'VP8X': width=b.readUIntLE(24,3)+1;height=b.readUIntLE(27,3)+1;break
      case 'VP8 ': width=b.readUInt16LE(26)&16383;height=b.readUInt16LE(28)&16383;break
      case 'VP8L': width=(b.readUInt32LE(21)&16383)+1;height=((b.readUInt32LE(21)>>>14)&16383)+1
    }
  }
  check(width && height,'Expected a PNG, JPEG or WebP screenshot')
  return {ext,pixels:width+'×'+height,hash:crypto.createHash('sha256').update(b).digest('hex'),b}
}
function load(){
  return fs.readdirSync(folder).filter(f=>f.endsWith('.json')).sort().map(f=>{
    const file=folder+'/'+f
    regular(file)
    const m=JSON.parse(fs.readFileSync(file,'utf8'))
    validate(m)
    check(m.id+'.json'===f && ['png','jpg','webp'].includes(m.ext),'Invalid catalog record '+f)
    const image=folder+'/'+m.id+'.'+m.ext
    try{
      const details=inspect(image)
      check(details.hash===m.hash && details.pixels===m.pixels,'Changed image')
      return {...m,image}
    }catch(e){return {...m,problem:'Missing or changed image. Verify original.'}}
  })
}
const escapeHTML=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function gallery(){
  const entries=load(),groups=new Map()
  for(const m of entries){
    const key=JSON.stringify([m.flow,m.state,m.platform,m.setup,m.pixels])
    if(!groups.has(key))groups.set(key,[])
    groups.get(key).push(m)
  }
  let html=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Project screenshot index</title>
<style>body{max-width:1150px;margin:auto;padding:4%;background:#f8f8f3;color:#173d34;font:16px/1.5 system-ui}h1,h2{font:normal 2.6em/1.08 Georgia;margin:14px 0}h2{font-size:1.8em}section{border-top:1px solid #c4cebf;margin-top:2em;padding-top:1em}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,265px),1fr));gap:16px}article{padding:16px;background:white;border-radius:14px;overflow-wrap:anywhere}img{display:block;max-width:100%;max-height:440px;margin:14px auto;border:1px solid #ddd}b{color:#805322}small{display:block;margin:.6em 0}a{color:#145c4e}p{max-width:70ch}strong{color:#a03528}</style>
<body><b>PRIVATE &nbsp; / &nbsp; PORTFOLIO JOURNAL</b><h1>Project screenshot index</h1>
<p>Use Find to locate a flow, state, or decision ID. Open an image for its full resolution. Groups match by recorded setup and pixel size. Verify dates, context and sharing rights before using any pair.</p>`
  const h=escapeHTML
  if(!entries.length)html+='<p>No indexed images yet.</p>'
  for(const group of groups.values()){
    const x=group[0], valid=group.filter(m=>m.image && m.origin!=='reconstruction')
    const has=s=>valid.some(m=>m.stage===s)
    const distinct=valid.some(m=>m.stage==='baseline' && valid.some(n=>['selected','shipped'].includes(n.stage)&&n.hash!==m.hash))
    const status=!has('baseline')?'No verified product baseline in this group':distinct?'Baseline and later design available for review': 'No distinct selected or shipped image in this group'
    html+='<section><h2>'+h(x.flow)+' · '+h(x.state)+'</h2><p>'+[x.platform,x.setup,x.pixels].map(h).join(' · ')+'<br><b>'+status+'</b></p><main>'
    for(const m of group.sort((a,b)=>stages.indexOf(a.stage)-stages.indexOf(b.stage))){
      html+='<article><b>'+h(m.stage.toUpperCase())+'</b><small>'+[m.id,m.decision].filter(Boolean).map(h).join(' · ')+'</small>'
      html+=m.image?'<a href="assets/'+m.id+'.'+m.ext+'"><img alt="'+h(m.caption)+'" src="assets/'+m.id+'.'+m.ext+'"></a>':'<strong>'+m.problem+'</strong>'
      html+='<p>'+h(m.caption)+'</p><small>'+[m.origin,m.version,m.date||'Date unknown',m.source].filter(Boolean).map(h).join(' · ')+'</small></article>'
    }
    html+='</main></section>'
  }
  const output=dir+'/gallery.html', tmp=output+'.'+crypto.randomUUID()
  fs.writeFileSync(tmp,html+'</body></html>',{flag:'wx',mode:0o600})
  fs.renameSync(tmp,output)
  console.log(output+' · '+entries.length+' screenshots · '+groups.size+' groups')
  for(const m of entries)if(m.problem)console.warn(m.id+' '+m.problem)
  const known=new Set(entries.filter(m=>m.image).map(m=>m.hash))
  if(fs.existsSync(dir+'/images') && fs.lstatSync(dir+'/images').isDirectory()){
    for(const file of fs.readdirSync(dir+'/images').filter(f=>/\.(png|jpe?g|webp)$/i.test(f))){
      try{if(!known.has(inspect(dir+'/images/'+file).hash))console.warn('Unindexed capture: '+file)}
      catch{console.warn('Review manually: '+file)}
    }
  }
}
function main(){
  check(fs.lstatSync(dir).isDirectory(),'Initialize in the project root first')
  fs.mkdirSync(folder,{recursive:true,mode:0o700})
  check(fs.lstatSync(folder).isDirectory(),'Invalid catalog folder')
  if(command==='add'){
    const m=JSON.parse(json.trimStart().startsWith("{") ? json : fs.readFileSync(json,"utf8"))
    validate(m)
    const meta=folder+'/'+m.id+'.json'
    check(!fs.existsSync(meta),'ID already used. Preserve the original.')
    const {b,...details}=inspect(source)
    const picked=Object.fromEntries([...fields,'decision','date','source'].filter(k=>m[k]).map(k=>[k,m[k]]))
    fs.writeFileSync(folder+'/'+m.id+'.'+details.ext,b,{flag:'wx',mode:0o600})
    fs.writeFileSync(meta,JSON.stringify({...picked,...details,indexed:new Date().toISOString()},null,2)+'\n',{flag:'wx',mode:0o600})
    console.log('Indexed '+m.id+' privately')
  }else check(command==='gallery','Use add FILE JSON or gallery')
  gallery()
}
try{main()}catch(e){console.error(e.message);process.exitCode=1}
