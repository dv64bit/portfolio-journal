#!/usr/bin/env node
// Read-only measurements for trusted, self-contained synthetic HTML.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
function differences(rows,properties){
 const output=[]
 for(const prop of properties){
  const values=rows.map(r=>r.values[prop])
  if(new Set(values).size>1)output.push({property:prop,values})
 }
 return output
}
async function main(){
 assert.equal(process.env.JOURNAL_SAFE_DEMO,'yes','Verify trusted offline demos first')
 const file=process.argv[2],plan=JSON.parse(fs.readFileSync(file,'utf8'))
 assert(plan.widths?.length&&plan.pages?.length>=2&&plan.roles?.length,'Supply widths, pages and roles')
 const sources=plan.pages.map(f=>fs.readFileSync(path.resolve(path.dirname(file),f),'utf8'))
 const {chromium}=require(require.resolve('playwright',{paths:[process.cwd(),__dirname]}))
 const browser=await chromium.launch(process.env.JOURNAL_CHROMIUM?{executablePath:process.env.JOURNAL_CHROMIUM}:{})
 const results=[],errors=[]
 try{
  for(const width of plan.widths){
   const groups=plan.roles.map(()=>[])
   for(const [i,source] of sources.entries()){
    const p=await browser.newPage({viewport:{width,height:900},offline:true,serviceWorkers:'block',reducedMotion:'reduce'})
    try{
     const issue=reason=>errors.push({width,page:i,reason})
     p.on('pageerror',()=>issue('script error'))
     await p.context().route('**/*',r=>{issue('network request');return r.abort()})
     await p.context().routeWebSocket('**/*',s=>s.close())
     await p.setContent(source,{timeout:12000})
     await p.evaluate(()=>document.fonts.ready)
     if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))issue('page overflow')
     for(const [j,role] of plan.roles.entries()){
      assert(role.properties?.length&&role.selectors?.length===sources.length,'Check role selectors and properties')
      const el=p.locator(role.selectors[i])
      if(await el.count()!==1||!await el.isVisible()){issue('missing, hidden or ambiguous role '+role.name);continue}
      const row=await el.evaluate((node,keys)=>{
       const style=getComputedStyle(node),rect=node.getBoundingClientRect()
       return {values:Object.fromEntries(keys.map(k=>[k,style.getPropertyValue(k)])),
        box:[rect.x,rect.y,rect.width,rect.height].map(Math.round),overflow:node.scrollWidth>node.clientWidth+1}
      },role.properties)
      if(Object.values(row.values).includes(''))issue('empty CSS value for '+role.name)
      groups[j].push({page:i,...row})
     }
    }finally{await p.close()}
   }
   plan.roles.forEach((role,j)=>results.push({width,role:role.name,rows:groups[j],
    differences:groups[j].length===sources.length?differences(groups[j],role.properties):null}))
  }
 }finally{await browser.close()}
 console.log(JSON.stringify({private:true,results,errors},null,2))
 if(errors.length)process.exitCode=1
}
if(require.main===module)main().catch(e=>{console.error(e.message);process.exitCode=1})
module.exports=differences
