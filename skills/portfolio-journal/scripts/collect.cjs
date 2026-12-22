#!/usr/bin/env node
// Read-only discovery. Collection emits a private JSON packet to stdout.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const [mode,...args]=process.argv.slice(2)
const deny=new Set(['.git','.svn','.hg','node_modules','.venv','venv','vendor','.cache','.next','dist','build','coverage','target','.nuxt','.turbo','__pycache__','.idea','.codex','.claude','.agents','Pods'])
const journal=/^(?:[.]?(?:portfolio[-_ ]journal|journal[-_ ]portfolio|design[-_ ]journal|case[-_ ]journal|journals?))$/i
const hash=b=>crypto.createHash('sha256').update(b).digest('hex')
const warnings=[],found=new Set()
function clean(x){
 const p=path.resolve(x)
 if(p===path.parse(p).root || p===require('node:os').homedir())throw Error('Choose a project or journal, not a whole drive or home directory')
 if(fs.lstatSync(p).isSymbolicLink())throw Error('Use the authorized directory directly, not a symlink')
 return fs.realpathSync(p)
}
function list(p){try{return fs.readdirSync(p,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))}catch(e){warnings.push('Unreadable directory '+p);return []}}
function scan(p){
 const items=list(p)
 if(journal.test(path.basename(p))||items.some(e=>e.name==='log.md')&&items.some(e=>['brief.md','decision.md','captures.jsonl','baseline.md'].includes(e.name)))found.add(p)
 for(const item of items){
  if(item.isSymbolicLink()||deny.has(item.name)||(item.name.startsWith('.')&&!journal.test(item.name)))continue
  if(item.isDirectory())scan(path.join(p,item.name))
  else if(item.isFile() && /^(?:.*[-_ ])?(?:portfolio[-_ ]journal|journal[-_ ]portfolio|design[-_ ]journal|journal|decision[-_ ]log)(?:[-_ ].*)?\.(md|mdx|txt|jsonl)$/i.test(item.name))found.add(path.join(p,item.name))
 }
}
const ignore=/^(?:(?:workflow|editor|review|writing|research|cases|collection)-v\d+|workflow|catalog|decision|start|writing|review|editor)\.md$|^gallery\.html$/i
const sensitive=/(^\.|credentials|secrets?|password|^id_rsa|^tokens?\.)/i
function files(p,out){
 for(const item of list(p)){
  const file=path.join(p,item.name)
  if(deny.has(item.name)||item.name==='.context.jsonl')continue
  if(item.isSymbolicLink()||sensitive.test(item.name)){warnings.push('Skipped hidden, sensitive or linked entry '+file);continue}
  if(item.isDirectory())files(file,out)
  else if(item.isFile())out.push(file)
 }
}
function collect(paths){
 const records=[],seen=new Set(),blobs=new Map(),ids=new Map(),order=new Map()
 for(const [i,p] of paths.entries()){
  const fileset=[],tag='J'+String(i+1).padStart(2,'0')
  const dir=fs.statSync(p).isDirectory()
  if(dir)files(p,fileset);else fileset.push(p)
  for(const f of fileset){
   if(seen.has(f))continue
   seen.add(f)
   const name=path.basename(f),ref=tag+'/'+(dir?path.relative(p,f):name)
   if(sensitive.test(name))throw Error('Refusing sensitive file '+name)
   if(ignore.test(name) && dir){warnings.push('Check if customized template '+ref);continue}
   const rec={ref},text=/\.(md|mdx|txt|csv|json|jsonl|ya?ml)$/i.test(f)
   records.push(rec)
   try{
    if(!fs.lstatSync(f).isFile())throw Error('Expected regular file')
    const size=fs.statSync(f).size
    if(!text&&!/\.(jpe?g|png|webp|gif|avif|heic|svg|mp4|mov|webm|pdf|fig)$/i.test(f)||size>(text?2097152:41943040)){
     rec.manual=true;warnings.push('Review separately '+ref);continue
    }
    const b=fs.readFileSync(f)
    rec.sha256=hash(b)
    if(blobs.has(rec.sha256))rec.sameBytesAs=blobs.get(rec.sha256)
    else blobs.set(rec.sha256,ref)
    if(!text)continue
    const s=b.toString('utf8')
    if(s.includes('\u0000'))throw Error('Not plain text')
    if(!rec.sameBytesAs)rec.text=s
    if(/\.json$/i.test(name)&&path.basename(path.dirname(f))==='assets'){
     const m=JSON.parse(s)
     if(!/^[a-zA-Z0-9_-]+$/.test(m.id)||!['png','jpg','webp'].includes(m.ext))throw Error('Check metadata')
     const img=path.join(path.dirname(f),m.id+'.'+m.ext)
     rec.asset={id:tag+'/'+m.id,stage:m.stage,expected:m.hash,file:path.relative(p,img)}
    }
    for(const match of s.matchAll(/^#{1,6}\s+([DR]\d+)\b/gm)){
     const id=match[1]
     if(!ids.has(id))ids.set(id,[])
     ids.get(id).push(ref)
    }
   }catch(e){rec.manual=true;warnings.push('Check '+ref+' ('+e.message+')')}
  }
  order.set(tag,p)
 }
 const byRef=new Map(records.map(r=>[r.ref,r]))
 for(const r of records)if(r.asset){
  const asset=r.asset
  const img=byRef.get(r.ref.split('/')[0]+'/'+asset.file)
  asset.matches=!!img?.sha256&&asset.expected===img.sha256
  if(!asset.matches)warnings.push('Exclude missing or changed image '+r.ref)
 }
 return {private:true,roots:Object.fromEntries(order),records,repeatedIds:Object.fromEntries([...ids].filter(([_,a])=>a.length>1)),warnings}
}
try{
 if(!args.length||!['discover','collect'].includes(mode))throw Error('discover PROJECT... or collect JOURNAL... (JSON to stdout)')
 const paths=[...new Set(args.map(clean))]
 if(mode==='discover'){
  for(const p of paths)if(fs.statSync(p).isDirectory())scan(p);else found.add(p)
  console.log(JSON.stringify({candidates:[...found],warnings},null,2))
 }else console.log(JSON.stringify(collect(paths),null,2))
}catch(e){console.error(e.message);process.exitCode=1}
