#!/usr/bin/env node
const fs=require('node:fs'), path=require('node:path'), {execFileSync:run}=require('node:child_process')
const [cmd,...args]=process.argv.slice(2), dir='.portfolio-journal'
const read=f=>fs.readFileSync(f,'utf8')
function check(ok,msg){if(!ok)throw Error(msg)}
function safe(f){check(!fs.lstatSync(f,{throwIfNoEntry:false})?.isSymbolicLink(),'Refusing symlink '+f)}
function create(f,t){safe(f);if(!fs.existsSync(f))fs.writeFileSync(f,t,{flag:'wx',mode:0o600})}
function init(){
 check(args.length && args.every(a=>['CLAUDE.md','AGENTS.md'].includes(a)),'init CLAUDE.md and/or AGENTS.md')
 safe('.gitignore'); create('.gitignore','')
 if(!read('.gitignore').split(/\r?\n/).includes('/'+dir+'/'))fs.appendFileSync('.gitignore','\n/'+dir+'/\n')
 fs.mkdirSync(dir,{recursive:true,mode:0o700})
 create(dir+'/brief.md',read(path.join(__dirname,'../references/brief.md')))
 create(dir+'/log.md','# Design history\n\nPrivate working notes. Append dated entries using the decision template.\n')
 create(dir+'/decision.md',read(path.join(__dirname,'../references/decision.md')))
 for(const name of ['baseline','start','catalog','writing','editor','review','research','cases','collection']){
  const snapshot=['editor','review','writing','research','cases','collection'].includes(name) ? name+'-v4' : name
  create(dir+'/'+snapshot+'.md',read(path.join(__dirname,'../references/'+name+'.md')))
 }
 create(dir+'/workflow-v4.md',read(path.join(__dirname,'../SKILL.md')))
 for(const f of new Set(args)){
  safe(f);create(f,'')
  if(!read(f).includes('<!-- portfolio-journal:v4 -->'))fs.appendFileSync(f,`
<!-- portfolio-journal:v4 -->
## Portfolio Journal · current workflow
Use the installed portfolio-journal skill, including its continuity guidance for memory and unprocessed evidence, and .portfolio-journal/workflow-v4.md, superseding earlier journal instructions. At kickoff or first design task read start.md and brief.md in that folder. Check for an existing UI, why it is changing and any approved screenshots before editing. Ask only relevant gaps. Preserve the original separately in baseline.md and index images per catalog.md. For meaningful UI changes automatically capture outgoing and updated states on a verified local synthetic demo. Log decisions, alternatives, feedback, tradeoffs and gaps in log.md. Save relevant research with its actual source and timing. Competitor comparisons are optional. Rebuild the private gallery at milestones and before drafting. Skip unsafe images. For existing or new case studies follow cases-v4.md and collection-v4.md as needed. For writing or critique, apply editor-v4.md and review-v4.md. Separate the public narrative from the private evidence audit. Never invent intent, research or results. Keep the journal private and out of deployments and commits. If missing, use the installed skill to initialize it.
<!-- /portfolio-journal -->
`)
 }
 console.log('Initialized '+dir+' and checked '+args.join(', '))
}
function exec(bin,...argv){return run(bin,argv,{timeout:20000,maxBuffer:32*1024*1024})}
async function web(url,size,selector,watch=false){
 const u=new URL(url)
 check(['127.0.0.1','localhost','[::1]'].includes(u.hostname)&&['http:','https:'].includes(u.protocol)&&!u.username&&!u.password&&!u.search&&!u.hash,'Use a clean loopback URL')
 const [width,height]=size.split('x').map(Number)
 check(/^\d+x\d+$/.test(size)&&[width,height].every(n=>n>=200&&n<=4000),'Expected WIDTHxHEIGHT')
 const {chromium}=require(require.resolve('playwright',{paths:[process.cwd(),__dirname]}))
 const b=await chromium.launch(process.env.JOURNAL_CHROMIUM?{executablePath:process.env.JOURNAL_CHROMIUM}:{})
 try{
  const p=await b.newPage({viewport:{width,height},serviceWorkers:'block'})
  const blocked=new Set()
  const context=p.context()
  check(context.routeWebSocket,'Update Playwright to 1.48+ to block sockets')
  await context.routeWebSocket('**/*',ws=>ws.close())
  await context.route('**/*',async r=>{
   const req=r.request()
   if(new URL(req.url()).origin!==u.origin||!['GET','HEAD'].includes(req.method())){
    blocked.add(req.method())
    return r.abort()
   }
   // Browser redirects can escape normal Playwright route interception.
   try{
    const res=await r.fetch({maxRedirects:0,timeout:12000})
    if(res.status()>=300&&res.status()<400){
     blocked.add('redirect')
     return await r.abort()
    }
    await r.fulfill({response:res})
   }catch{
    blocked.add('network')
    await r.abort().catch(()=>{})
   }
  })
  const response=await p.goto(url,{waitUntil:'load',timeout:15000})
  check(response?.ok()&&p.url()===u.href,'Failed navigation or unexpected redirect')
  await p.locator(selector).first().waitFor({state:'visible',timeout:8000})
  await p.evaluate(()=>document.fonts.ready)
  if(watch){
   check(await p.locator('[data-journal-demo="synthetic"]').count()>0,'Missing synthetic demo marker')
   check(!blocked.size,'Blocked requests during sampling')
  }
  if(blocked.size)console.warn('Requests blocked. Verify the render before use.')
  const png=await p.screenshot({animations:'disabled',type:'png'})
  check(!watch||(!blocked.size&&p.url()===u.href),'Preview changed during sampling')
  return png
 }finally{await b.close()}
}
async function capture(params,session){
 const [id,platform,target,size,selector]=params
 check(process.env.JOURNAL_SAFE_DEMO==='yes','Verify local synthetic data and a clean screen first. Set JOURNAL_SAFE_DEMO=yes for this command only.')
 check(/^[A-Za-z0-9][A-Za-z0-9_-]{1,79}$/.test(id||''),'Use a unique alphanumeric label with dashes')
 check(fs.existsSync(dir+'/brief.md'),'Initialize first')
 const storage=dir+'/images',file=storage+'/'+id+'.png'
 safe(storage);fs.mkdirSync(storage,{recursive:true,mode:0o700})
 check(!fs.existsSync(file),'Label already used')
 let png
 if(platform==='web'){
  check(params.length===5,'web URL WIDTHxHEIGHT READY_SELECTOR')
  png=await web(target,size,selector,!!session)
 }else if(platform==='android'){
  check(/^emulator-\d+$/.test(target)&&/^[\w.]+$/.test(size||''),'Specify emulator serial and package')
  const adb=(...a)=>exec('adb','-s',target,...a)
  const foreground=()=>{
   const focus=adb('shell','dumpsys','window','windows').toString().split('\n').find(l=>l.includes('mCurrentFocus='))
   check(focus?.includes(' '+size+'/'),'Could not verify foreground package')
  }
  foreground()
  png=adb('exec-out','screencap','-p')
  foreground()
 }else if(platform==='ios'){
  check(/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(target),'Specify a simulator UDID')
  const devices=JSON.parse(exec('xcrun','simctl','list','devices','booted','-j')).devices
  check(Object.values(devices).flat().some(d=>d.udid===target&&d.state==='Booted'),'Simulator not booted')
  png=exec('xcrun','simctl','io',target,'screenshot','--type=png','-')
 }else throw Error('Expected web, android or ios')
 check(png.length>32&&png.subarray(0,8).toString('hex')==='89504e470d0a1a0a','Invalid image')
 const digest=require('node:crypto').createHash('sha256').update(png).digest('hex')
 if(session?.previous===digest)return
 if(session){
  check(session.bytes+png.length<=80*1024*1024,'Session storage limit reached')
  session.bytes+=png.length
  session.previous=digest
 }
 safe(dir+'/captures.jsonl')
 fs.writeFileSync(file,png,{flag:'wx',mode:0o600})
 fs.appendFileSync(dir+'/captures.jsonl',JSON.stringify({id,platform,digest,...(session?{sample:session.label,viewport:size}:{}),at:new Date().toISOString(),width:png.readUInt32BE(16),height:png.readUInt32BE(20)})+'\n',{mode:0o600})
 console.log(file+' saved. Inspect and link in log.md.')
}
async function watch(){
 const [label,url,size,selector,interval,count]=args
 const bounded=(value,min,max)=>/^\d+$/.test(value)&&+value>=min&&+value<=max
 check(args.length===6&&/^[A-Za-z0-9][A-Za-z0-9_-]{0,55}$/.test(label)&&bounded(interval,3,300)&&bounded(count,2,60),
  'watch LABEL URL WIDTHxHEIGHT READY_SELECTOR SECONDS(3-300) SAMPLES(2-60)')
 const session={label,bytes:0}
 for(let i=1;i<=Number(count);i++){
  if(i>1)await new Promise(resolve=>setTimeout(resolve,Number(interval)*1000))
  await capture([label+'-'+String(i).padStart(3,'0'),'web',url,size,selector],session)
 }
 console.log('Sampling complete. Review candidates privately before indexing.')
}
async function main(){
 safe(dir)
 if(cmd==='init')return init()
 if(cmd==='capture')return capture(args)
 if(cmd==='watch')return watch()
 throw Error('Use init, watch or capture. See SKILL.md.')
}
main().catch(e=>{console.error(e.message);process.exitCode=1})
