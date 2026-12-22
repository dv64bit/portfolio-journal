#!/usr/bin/env node
const fs=require('node:fs')
const seeds=require('../references.json')
const day=86400000
function check(ok){if(!ok)throw Error('Check reference fields, public URL, date and status')}
function key(url){
 const u=new URL(url)
 check(u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&u.hostname.includes('.'))
 return u.origin+u.pathname.replace(/\/+$/,'')
}
function validate(r){
 const fields=['author','title','url','observation','lesson','limit','source']
 check(Object.keys(r).every(k=>[...fields,'checked','tags','status'].includes(k)))
 check(Array.isArray(r.tags)&&r.tags.length&&[...fields.map(k=>r[k]),...r.tags].every(t=>typeof t==='string'&&t.trim()))
 check(['verified','unavailable','retired'].includes(r.status))
 check(typeof r.checked==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(r.checked)&&
   new Date(r.checked).toISOString().slice(0,10)===r.checked&&Date.parse(r.checked)<=Date.now())
 return key(r.url)
}
function current(history){
 const rows=new Map(seeds.map(r=>[key(r.url),r]))
 for(const r of history){
  const k=validate(r),last=rows.get(k)
  check(!last?.checked||r.checked>=last.checked)
  rows.set(k,r)
 }
 return [...rows.values()].filter(r=>r.status!=='retired')
}
function select(rows,cmd,q){
 if(cmd==='due'){
  if(!/^\d+$/.test(q))throw Error('Specify a nonnegative age in days')
  return rows.filter(r=>r.status!=='verified'||Date.now()-Date.parse(r.checked)>=Number(q)*day)
 }
 if(cmd!=='find'||typeof q!=='string')throw Error('Use find QUERY, due DAYS or add FILE with JSON on stdin')
 const words=[...new Set(q.toLowerCase().split(/\s+/).filter(Boolean))]
 return rows.filter(r=>r.status!=='unavailable').map(r=>{
  const haystack=[r.author,r.title,...r.tags,r.observation,r.lesson].join(' ').toLowerCase()
  return {r,n:words.filter(w=>haystack.includes(w)).length}
 }).filter(x=>!words.length||x.n).sort((a,b)=>b.n-a.n).map(x=>x.r)
}
function main(){
 const [cmd,q,path]=process.argv.slice(2)
 const file=cmd==='add'?q:path
 const stat=file&&fs.lstatSync(file,{throwIfNoEntry:false})
 if(file&&(!file.endsWith('.jsonl')||(stat&&(!stat.isFile()||stat.nlink!==1))))throw Error('Use a private regular .jsonl file')
 if(cmd!=='add'&&file&&!stat)throw Error('Library file not found')
 const raw=stat?fs.readFileSync(file,'utf8'):''
 const history=raw.split(/\r?\n/).filter(Boolean).map(s=>JSON.parse(s))
 if(cmd==='add'){
  if(!file)throw Error('Supply a private .jsonl file')
  const entry=JSON.parse(fs.readFileSync(0,'utf8'))
  current([...history,entry])
  if(history.length&&JSON.stringify(history.at(-1))===JSON.stringify(entry))return
  fs.appendFileSync(file,(raw&&!raw.endsWith('\n')?'\n':'')+JSON.stringify(entry)+'\n',{mode:0o600})
 }else console.log(JSON.stringify(select(current(history),cmd,q),null,2))
}
if(require.main===module)try{main()}catch{console.error('Check command, file and reference data. No results verified.');process.exitCode=1}
module.exports={current,select,key}
