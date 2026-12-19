#!/usr/bin/env node
// Private append-only state for the current journal. No global preferences or network.
const fs=require('node:fs'), crypto=require('node:crypto')
const dir='.portfolio-journal', file=dir+'/.context.jsonl'
const [command,scope='portfolio']=process.argv.slice(2)
function check(ok,msg){if(!ok)throw Error(msg)}
const valid=x=>typeof x==='string'&&/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,89}$/.test(x)
function read(f,optional=false){
 const s=fs.lstatSync(f,{throwIfNoEntry:false})
 if(!s&&optional)return ''
 check(s?.isFile()&&s.nlink===1,'Expected private regular file '+f)
 return fs.readFileSync(f,'utf8')
}
function lines(f){
 const text=read(f,true)
 check(!text||text.endsWith('\n'),'Incomplete last line in '+f)
 return text.split('\n').filter(Boolean).map(line=>JSON.parse(line))
}
function fingerprint(source){
 check(typeof source==='string'&&source.split('/').every(part=>/^[\w][\w .-]*$/.test(part))&&/\.(css|scss|less|jsx?|tsx?|mdx?|html|vue|svelte|json)$/i.test(source),'Use a relative design source')
 let path='.'
 for(const part of source.split('/')){
  path+='/'+part
  check(!fs.lstatSync(path).isSymbolicLink(),'Linked design source')
 }
 return crypto.createHash('sha256').update(read(path)).digest('hex')
}
function validate(e){
 check(valid(e.id)&&valid(e.scope),'Invalid id or scope')
 const states={rule:['observed','confirmed','avoid','retired'],gap:['open','asked','deferred','resolved'],capture:['indexed','skipped']}
 check(Object.hasOwn(states,e.kind)&&states[e.kind].includes(e.state),'Invalid kind or state')
 check([e.note,e.basis].every(s=>typeof s==='string'&&s.trim()&&s.length<=1500),'Supply a short note and basis')
 if(e.kind!=='rule')check(e.scope==='portfolio'&&!e.source,'Gaps and captures belong to this journal')
}
const key=e=>[e.kind,e.scope,e.id].join('/')
function main(){
 check(fs.lstatSync(dir).isDirectory(),'Initialize a private journal first')
 read(dir+'/brief.md')
 check(valid(scope),'Invalid scope')
 const events=lines(file), latest=new Map()
 for(const e of events){validate(e);latest.set(key(e),e)}
 if(command==='record'){
  const input=JSON.parse(fs.readFileSync(0,'utf8'))
  const {kind,id,state,note,basis,source}=input
  const event={kind,scope,id,state,note,basis}
  validate(event)
  if(source!==undefined){event.source=source;event.hash=fingerprint(source)}
  const prev=latest.get(key(event))
  if(prev&&Object.entries(event).every(([k,v])=>prev[k]===v)&&event.source===prev.source)return console.log('Unchanged')
  check(input.previous===(prev?.revision??0),'Refresh status and supply previous revision')
  event.revision=input.previous+1
  event.at=new Date().toISOString()
  fs.appendFileSync(file,JSON.stringify(event)+'\n',{mode:0o600})
  return console.log(key(event)+' revision '+event.revision)
 }
 check(command==='status','Use status [scope] or record [scope] with JSON on stdin')
 const rules=[],gaps=[],reviewed=[],captures=[]
 for(const e of latest.values()){
  if(e.kind==='gap'){gaps.push(e);continue}
  if(e.kind==='capture'){reviewed.push(e);continue}
  if(e.scope!=='portfolio'&&e.scope!==scope)continue
  if(e.source){
   try{e.check=fingerprint(e.source)===e.hash?'unchanged':'changed'}
   catch{e.check='unavailable'}
  }else e.check='verify manually'
  rules.push(e)
 }
 for(const c of lines(dir+'/captures.jsonl')){
  check(valid(c.id),'Invalid capture ID')
  if(!latest.has('capture/portfolio/'+c.id))captures.push(c.id)
 }
 console.log(JSON.stringify({private:true,rules,gaps,reviewed,captures},null,2))
}
try{main()}catch(err){console.error(err.message);process.exitCode=1}
