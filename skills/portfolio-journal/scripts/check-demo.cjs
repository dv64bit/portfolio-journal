#!/usr/bin/env node
// Local smoke test for self-contained, trusted portfolio prototypes.
const fs=require('node:fs')
const assert=require('node:assert/strict')
async function main(){
 const [, ,html,spec]=process.argv
 assert.equal(process.env.JOURNAL_SAFE_DEMO,'yes','Verify the synthetic offline demo first')
 const source=fs.readFileSync(html,'utf8'), plan=JSON.parse(fs.readFileSync(spec,'utf8'))
 assert.ok(plan.fallback && plan.ready && plan.steps?.length && plan.widths?.length,'Incomplete demo check')
 const {chromium}=require(require.resolve('playwright',{paths:[process.cwd(),__dirname]}))
 const browser=await chromium.launch(process.env.JOURNAL_CHROMIUM?{executablePath:process.env.JOURNAL_CHROMIUM}:{})
 let failures=0
 try{
  for(const width of plan.widths){
   for(const mode of ['static','reduce','no-preference']){
    const p=await browser.newPage({viewport:{width,height:844},javaScriptEnabled:mode!=='static',
     reducedMotion:mode==='reduce'?'reduce':'no-preference',serviceWorkers:'block',offline:true})
    let step='load'
    const errors=[]
    p.on('pageerror',()=>errors.push('script error'))
    p.setDefaultTimeout(3500)
    try{
     await p.context().route('**/*',r=>{errors.push('network request');return r.abort()})
     await p.context().routeWebSocket('**/*',s=>s.close())
     await p.setContent(source)
     await p.evaluate(()=>document.fonts.ready)
     const check=async()=>{
      const issues=await p.evaluate(()=>({
       overflow:document.documentElement.scrollWidth>innerWidth+1,
       missing:[...document.images].some(i=>i.complete&&!i.naturalWidth),
       motion:matchMedia('(prefers-reduced-motion: reduce)').matches&&document.getAnimations().some(a=>a.playState==='running')
      }))
      for(const [key,value] of Object.entries(issues))assert.ok(!value,key)
      assert.equal(errors.length,0,errors[0])
     }
     await p.locator(mode==='static'?plan.fallback:plan.ready).waitFor({state:'visible'})
     await check()
     if(mode!=='static')for(const [i,s] of plan.steps.entries()){
      step=i+1
      const el=p.locator(s.selector)
      switch(s.action){
       case 'click':await el.click();break
       case 'press':await el.press(s.value);break
       case 'key':await p.keyboard.press(s.value);break
       case 'focus':assert.ok(await el.evaluate(e=>e===document.activeElement));break
       case 'text':assert.equal((await el.innerText()).trim(),s.value);break
       case 'attribute':assert.equal(await el.getAttribute(s.name),s.value);break
       case 'visible':await el.waitFor({state:'visible'});break
       case 'hidden':await el.waitFor({state:'hidden'});break
       default:throw Error('Unknown action')
      }
      await check()
     }
     console.log(width,mode,'passed')
    }catch(e){
     failures++
     console.error(width,mode,'failed at',step,e.message.split('\n')[0])
    }finally{await p.close()}
   }
  }
 }finally{await browser.close()}
 if(failures)process.exitCode=1
}
main().catch(e=>{console.error(e.message);process.exitCode=1})
