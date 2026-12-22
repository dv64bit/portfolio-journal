const test=require('node:test'),assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {execFileSync}=require('node:child_process')
const skills=path.resolve(__dirname,'../skills')
function project(t){
 const cwd=fs.mkdtempSync(path.join(os.tmpdir(),'pj-release-'))
 t.after(()=>fs.rmSync(cwd,{recursive:true,force:true}))
 function run(script,args,input){
  return execFileSync(process.execPath,[path.join(skills,script+'.cjs'),...args],
   {cwd,input,encoding:'utf8',stdio:'pipe'})
 }
 return {cwd,run}
}
test('upgrading a prior journal preserves notes, rules, snapshots and unrelated hidden workspaces',t=>{
 const {cwd,run}=project(t)
 const j=path.join(cwd,'.portfolio-journal')
 fs.mkdirSync(j)
 fs.mkdirSync(path.join(cwd,'.hidden','journal'),{recursive:true})
 const prior={'log.md':'## D007 · Originals','workflow-v4.md':'Older workflow','brief.md':'Existing private brief'}
 for(const [file,content] of Object.entries(prior))fs.writeFileSync(path.join(j,file),content)
 fs.writeFileSync(path.join(cwd,'AGENTS.md'),'Project privacy rules\n')
 for(let i=0;i<2;i++)run('portfolio-journal/scripts/journal',['init','CLAUDE.md','AGENTS.md'])
 for(const [file,content] of Object.entries(prior))assert.equal(fs.readFileSync(path.join(j,file),'utf8'),content)
 const instructions=fs.readFileSync(path.join(cwd,'AGENTS.md'),'utf8')
 assert.ok(instructions.startsWith('Project privacy rules'))
 assert.equal(instructions.split('<!-- portfolio-journal:v4 -->').length,2)
 const found=JSON.parse(run('portfolio-journal/scripts/collect',['discover','.']))
 assert.deepEqual(found.candidates,[fs.realpathSync(j)])
})
test('reference CLI and deck CLI preserve originals and isolate presenter notes',t=>{
 const {cwd,run}=project(t)
 const lib='portfolio-references/scripts/library'
 const sample=JSON.parse(run(lib,['find','cart']))[0]
 const row=JSON.stringify({...sample,status:'verified',checked:'2024-02-01',source:'synthetic test'})
 run(lib,['add','local.jsonl'],row)
 run(lib,['add','local.jsonl'],row)
 assert.equal(fs.readFileSync(path.join(cwd,'local.jsonl'),'utf8').trim(),row)
 assert.equal(JSON.parse(run(lib,['find','cart','local.jsonl']))[0].status,'verified')
 const args=[path.join(skills,'case-presentation/example.json'),'slides']
 run('case-presentation/scripts/deck',args)
 assert.throws(()=>run('case-presentation/scripts/deck',args))
 const read=f=>fs.readFileSync(path.join(cwd,'slides',f),'utf8')
 assert.ok(read('private-notes.txt').includes('Source D01'))
 assert.ok(!read('deck.html').includes('Source D01'))
})
