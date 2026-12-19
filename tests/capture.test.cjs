const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {promisify}=require('node:util')
const exec=promisify(require('node:child_process').execFile)
const core=path.resolve(__dirname,'../skills/portfolio-journal')
function setup(t){
 const cwd=fs.mkdtempSync(path.join(os.tmpdir(),'pj-demo-'))
 t.after(()=>fs.rmSync(cwd,{recursive:true,force:true}))
 const env={...process.env,JOURNAL_SAFE_DEMO:'yes',PATH:cwd+path.delimiter+process.env.PATH}
 const run=(...args)=>exec(process.execPath,[path.join(core,'scripts/journal.cjs'),...args],{cwd,env,timeout:90000})
 const files=()=>fs.readdirSync(path.join(cwd,'.portfolio-journal/images')).sort()
 return {cwd,env,run,files}
}
test('sampling needs explicit verification and bounded inputs',async t=>{
 const {run,env}=setup(t)
 await run('init','AGENTS.md')
 const spec=['watch','session','https://example.com','390x844','main','3']
 await assert.rejects(run(...spec,'61'),/SAMPLES/)
 await assert.rejects(run(...spec,'2'),/loopback/)
 delete env.JOURNAL_SAFE_DEMO
 await assert.rejects(run(...spec,'2'),/Verify local/)
})
test('native CLI contracts with fake devices only',{skip:process.platform==='win32'},async t=>{
 const {run,env,cwd,files}=setup(t)
 const uuid='11111111-2222-3333-4444-555555555555'
 env.TEST_PNG=path.join(core,'references/example/D002-before.png')
 env.TEST_UUID=uuid
 for(const bin of ['adb','xcrun'])fs.writeFileSync(path.join(cwd,bin),`#!/usr/bin/env node
const fs=require('node:fs'), args=process.argv.slice(2).join(' '),e=process.env
if(args==='-s emulator-5554 shell dumpsys window windows'){
 const away=e.SWITCH && fs.existsSync('called')
 fs.writeFileSync('called','1')
 console.log('mCurrentFocus=Window{abc u0 '+(away?'other':'demo.app')+'/Main}')
}else if(args==='simctl list devices booted -j'){
 console.log(JSON.stringify({devices:{sim:[{udid:e.TEST_UUID,state:'Booted'}]}}))
}else if(args==='-s emulator-5554 exec-out screencap -p'||args==='simctl io '+e.TEST_UUID+' screenshot --type=png -'){
 process.stdout.write(e.BAD?'invalid':fs.readFileSync(e.TEST_PNG))
}else process.exit(1)
`,{mode:0o700})
 await run('init','CLAUDE.md')
 const android=id=>run('capture',id,'android','emulator-5554','demo.app')
 env.SWITCH='yes'
 await assert.rejects(android('unsafe'),/foreground/)
 delete env.SWITCH
 await android('android-ok')
 await assert.rejects(run('capture','phone','android','device123','demo.app'),/emulator/)
 await assert.rejects(run('capture','wrong','ios',uuid.replace('1','2')),/booted/)
 env.BAD='yes'
 await assert.rejects(run('capture','bad','ios',uuid),/Invalid image/)
 delete env.BAD
 await run('capture','ios-ok','ios',uuid)
 assert.deepEqual(files(),['android-ok.png','ios-ok.png'])
})
test('local web sampling skips repeats and refuses redirects or unmarked pages',{skip:!process.env.JOURNAL_BROWSER_TEST},async t=>{
 const {run,files}=setup(t)
 let n=0,redirected=false
 const server=require('node:http').createServer((req,res)=>{
  if(req.url==='/redirect')return res.writeHead(302,{Location:'/escape'}).end()
  if(req.url==='/escape')redirected=true
  if(req.url==='/demo')n++
  res.setHeader('Content-Type','text/html')
  res.end('<main '+(req.url==='/demo'?'data-journal-demo="synthetic"':'')+'>'+(n<3?'A':'B')+'</main>')
 })
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 t.after(()=>server.close())
 await run('init','AGENTS.md')
 const sample=p=>run('watch','trial','http://127.0.0.1:'+server.address().port+p,'390x844','main','3','3')
 await assert.rejects(sample('/redirect'),/ERR_FAILED|NS_ERROR|redirect/i)
 assert.equal(redirected,false)
 await assert.rejects(sample('/plain'),/marker/)
 await sample('/demo')
 assert.deepEqual(files(),['trial-001.png','trial-003.png'])
})
test('offline checks exercise the prototype and fail on a misleading result',{skip:!process.env.JOURNAL_BROWSER_TEST},async t=>{
 const {cwd,env}=setup(t)
 const plan={widths:[320],ready:'#open',fallback:'p',steps:[
  {selector:'#open',action:'press',value:'Enter'},
  {selector:'output',action:'text',value:'Saved'}
 ]}
 fs.writeFileSync(path.join(cwd,'demo.html'),'<p>Save the change</p><button hidden id="open" onclick="document.querySelector(\'output\').textContent=\'Saved\'">Save</button><output></output><script>document.querySelector("button").hidden=false</script>')
 async function check(){
  fs.writeFileSync(path.join(cwd,'plan.json'),JSON.stringify(plan))
  await exec(process.execPath,[path.join(core,'scripts/check-demo.cjs'),'demo.html','plan.json'],{cwd,env,timeout:60000})
 }
 await check()
 plan.steps[1].value='Deleted'
 await assert.rejects(check(),/failed at 2/)
})
