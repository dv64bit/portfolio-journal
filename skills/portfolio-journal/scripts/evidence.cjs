#!/usr/bin/env node
// Summarize an existing private collect.cjs packet without following any paths.
const fs=require('node:fs')
function inspect(packet){
 if(packet?.private!==true||!Array.isArray(packet.records)||!Array.isArray(packet.warnings))
  throw Error('Expected private collect.cjs output')
 const records=new Map(packet.records.map(r=>[r.ref,r]))
 const duplicates=[],review=[],exclude=[],groups=new Map()
 for(const r of packet.records){
  if(r.sameBytesAs)duplicates.push([r.ref,r.sameBytesAs])
  if(r.manual)review.push(r.ref)
  if(!r.asset)continue
  const root=r.ref.split('/')[0]
  const image=records.get(root+'/'+r.asset.file)
  if(!r.asset.matches||!image?.sha256||image.sha256!==r.asset.expected){
   exclude.push(r.ref)
   continue
  }
  try{
   const m=JSON.parse(r.text??records.get(r.sameBytesAs)?.text)
   const journal=r.ref.replaceAll('\\','/').split('/').slice(0,-2).join('/')
   const setup=[journal,m.flow,m.state,m.platform,m.setup,m.pixels]
   if(!setup.slice(0,5).every(x=>typeof x==='string'&&x.trim())||
      !/^\d+×\d+$/.test(m.pixels)||
      !['baseline','first','before','option','proposal','selected','shipped'].includes(m.stage))
    throw Error('Incomplete setup')
   const key=JSON.stringify(setup)
   if(!groups.has(key))groups.set(key,[])
   groups.get(key).push({ref:r.ref,stage:m.stage,hash:image.sha256})
  }catch{review.push(r.ref)}
 }
 const comparisons=[]
 for(const group of groups.values()){
  const early=group.filter(x=>['baseline','first','before'].includes(x.stage))
  const late=group.filter(x=>['selected','shipped'].includes(x.stage))
  if(!early.length&&!late.length)continue
  const status=!early.length?'no matching earlier state':!late.length?'no matching later state':
   new Set([...early,...late].map(x=>x.hash)).size===1?'identical bytes':'inspect candidates'
  comparisons.push({status,items:group.map(({ref,stage})=>({ref,stage}))})
 }
 return {private:true,exclude,review:[...new Set(review)],duplicates,comparisons,
  repeatedIds:packet.repeatedIds,warnings:packet.warnings}
}
if(require.main===module){
 try{console.log(JSON.stringify(inspect(JSON.parse(fs.readFileSync(0,'utf8'))),null,2))}
 catch{console.error('Supply an intact private collect.cjs packet via stdin');process.exitCode=1}
}
module.exports=inspect
