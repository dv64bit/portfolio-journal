const test=require('node:test'),assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {execFileSync}=require('node:child_process')
function fixture(t){
 const cwd=fs.mkdtempSync(path.join(os.tmpdir(),'pj-context-'))
 t.after(()=>fs.rmSync(cwd,{recursive:true,force:true}))
 const run=(name,args,input)=>execFileSync(process.execPath,[path.resolve(__dirname,'../skills/portfolio-journal/scripts/'+name+'.cjs'),...args],{cwd,input,encoding:'utf8',stdio:'pipe'})
 run('journal',['init','AGENTS.md'])
 return {file:name=>path.join(cwd,name),status:(...scope)=>JSON.parse(run('context',['status',...scope])),
 record:(event,...scope)=>run('context',['record',...scope],JSON.stringify(event)),
 packet:()=>run('collect',['collect','.portfolio-journal'])}
}
const rule={kind:'rule',id:'grid',state:'confirmed',basis:'Designer instruction',note:'Keep wide captions',previous:0}
test('fresh sessions isolate portfolios and local rules and detect stale sources',t=>{
 const a=fixture(t),b=fixture(t)
 const css=a.file('site.css')
 fs.writeFileSync(css,'main{width:90%}')
 a.record({...rule,source:'site.css'})
 a.record({...rule,note:'Stack labels'},'billing')
 assert.equal(a.status('billing').rules.length,2)
 assert.equal(a.status('other').rules.length,1)
 assert.equal(a.status().rules[0].check,'unchanged')
 fs.writeFileSync(css,'main{width:80%}')
 assert.equal(a.status().rules[0].check,'changed')
 fs.unlinkSync(css)
 assert.equal(a.status().rules[0].check,'unavailable')
 assert.deepEqual(b.status().rules,[])
 assert.doesNotMatch(a.packet(),/Keep wide captions|Stack labels/)
})
test('capture review and decision gaps survive restarts without losing history',t=>{
 const a=fixture(t)
 fs.writeFileSync(a.file('.portfolio-journal/captures.jsonl'),'{"id":"A001"}\n{"id":"A002"}\n')
 assert.deepEqual(a.status().captures,['A001','A002'])
 a.record({...rule,kind:'capture',id:'A001',state:'skipped',note:'Duplicate'})
 assert.deepEqual(a.status().captures,['A002'])
 const gap={...rule,kind:'gap',id:'D003-why',state:'open',note:'Reason unknown'}
 a.record(gap)
 assert.match(a.record(gap),/Unchanged/)
 a.record({...gap,state:'asked',previous:1})
 assert.equal(a.status().gaps[0].state,'asked')
 assert.throws(()=>a.record({...gap,state:'resolved',previous:1}),/Refresh/)
 a.record({...gap,state:'resolved',previous:2,note:'Keyboard access',basis:'Designer recall'})
 assert.equal(a.status().gaps[0].state,'resolved')
 assert.equal(fs.readFileSync(a.file('.portfolio-journal/.context.jsonl'),'utf8').trim().split('\n').length,4)
})
test('read-only status and rejected paths leave memory untouched',t=>{
 const a=fixture(t)
 a.status()
 assert.throws(()=>a.record({...rule,source:'../other.css'}),/relative/)
 assert.throws(()=>a.record({...rule,state:'bogus'}),/Invalid/)
 assert.equal(fs.existsSync(a.file('.portfolio-journal/.context.jsonl')),false)
 if(process.platform!=='win32'){
  fs.symlinkSync(a.file('AGENTS.md'),a.file('.portfolio-journal/.context.jsonl'))
  assert.throws(()=>a.record(rule),/regular file/)
 }
})
