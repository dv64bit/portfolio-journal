const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs'), path=require('node:path'), os=require('node:os')
const {execFileSync}=require('node:child_process')
const skills=path.resolve(__dirname,'../skills')
const core=path.join(skills,'portfolio-journal')
const read=f=>fs.readFileSync(f,'utf8')
test('skills have matching names, descriptions and locally resolvable shared references',()=>{
 for(const dir of fs.readdirSync(skills,{withFileTypes:true}).filter(d=>d.isDirectory())){
  const s=read(path.join(skills,dir.name,'SKILL.md'))
  for(const [_,name] of s.matchAll(/\.\.\/([\w-]+)\/SKILL\.md/g))assert.ok(fs.existsSync(path.join(skills,name,'SKILL.md')),name)
  assert.equal(s.match(/^---\r?\nname: ([\w-]+)\r?\ndescription: .+\r?\n---/)?.[1],dir.name)
  for(const [_,file] of s.matchAll(/(?:^|[^\w-])references\/([\w-]+\.md)/g))assert.ok(fs.existsSync(path.join(core,'references',file)),file)
 }
})
test('v4 initialization preserves user content, discovery works and examples do not enter the packet',t=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'pj-check-'))
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}))
 const run=(tool,...args)=>execFileSync(process.execPath,[path.join(core,'scripts',tool+'.cjs'),...args],{cwd:root,encoding:'utf8'})
 const rules=path.join(root,'AGENTS.md')
 fs.writeFileSync(rules,'Existing rules\n')
 run('journal','init','AGENTS.md')
 const before=read(rules)
 assert.ok(before.startsWith('Existing rules'))
 const dir=path.join(root,'.portfolio-journal')
 fs.writeFileSync(path.join(dir,'log.md'),'## D001 · Decision')
 run('journal','init','AGENTS.md')
 assert.equal(read(rules),before)
 assert.equal(JSON.parse(run('collect','discover','.')).candidates.length,1)
 const packet=JSON.parse(run('collect','collect',dir))
 assert.ok(packet.records.some(r=>r.text==='## D001 · Decision'))
 assert.ok(!packet.records.some(r=>r.ref.includes('workflow-v4.md')))
})
test('paired gallery preserves both originals and flags a changed image',t=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'pj-gallery-'))
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}))
 const run=(name,...args)=>execFileSync(process.execPath,[path.join(core,'scripts',name+'.cjs'),...args],{cwd:root,encoding:'utf8',stdio:'pipe'})
 run('journal','init','CLAUDE.md')
 const journal=path.join(root,'.portfolio-journal')
 for(const [id,stage] of [['before','baseline'],['after','selected']]){
  const file=path.join(core,'references/example/D002-'+id+'.png')
  const meta={id,stage,flow:'Trial',state:'Price',platform:'web',setup:'phone',origin:'capture',version:id,caption:'Payment terms'}
  run('assets','add',file,JSON.stringify(meta))
  assert.deepEqual(fs.readFileSync(file),fs.readFileSync(path.join(journal,'assets',id+'.png')))
  assert.throws(()=>run('assets','add',file,JSON.stringify(meta)),/ID already used/)
 }
 const audit=()=>require(path.join(core,'scripts/evidence.cjs'))(JSON.parse(run('collect','collect',journal)))
 assert.equal(audit().comparisons[0].status,'inspect candidates')
 const gallery=()=>read(path.join(journal,'gallery.html'))
 assert.match(gallery(),/Baseline and later design/)
 fs.writeFileSync(path.join(journal,'assets/after.png'),'changed')
 assert.equal(audit().exclude.length,1)
 assert.equal(audit().comparisons[0].status,'no matching later state')
 run('assets','gallery')
 assert.match(gallery(),/Missing or changed/)
 assert.doesNotMatch(gallery(),/Baseline and later design/)
})
test('all companion commands appear in the installation guides and prompt sheet',()=>{
 const names=fs.readdirSync(skills).filter(n=>n!=='portfolio-journal' && fs.statSync(path.join(skills,n)).isDirectory())
 const version=require('../.claude-plugin/plugin.json').version.split('.').slice(0,2).join('.')
 for(const guide of ['README.md','How To Use .md','skills/portfolio-journal/README.md']){
  const text=read(path.join(skills,'..',guide))
  assert.ok(text.startsWith('# Portfolio Journal v'+version),guide)
  for(const name of names)assert.ok(text.includes('/'+name),guide+' missing '+name)
 }
})
test('plugin and journal route every specialist workflow',()=>{
 const plugin=require('../.claude-plugin/plugin.json')
 const marketplace=require('../.claude-plugin/marketplace.json')
 assert.ok(marketplace.plugins.some(p=>p.name===plugin.name && p.source==='./'))
 const router=read(path.join(core,'SKILL.md'))
 for(const name of ['case-art-direction','case-assets','case-visual-qa','case-interview','case-audit','design-critique','case-storyboard','case-benchmark','portfolio-strategy','case-differentiation','case-evidence-audit','portfolio-consistency','case-interaction','design-voice','case-compress','case-presentation','portfolio-review','portfolio-tailor','portfolio-references']){
  assert.ok(router.includes(name),name)
  assert.ok(fs.existsSync(path.join(skills,name,'SKILL.md')),name)
 }
})
test('evidence review separates journals, detects identical assets and withholds incomplete setups',()=>{
 const inspect=require(path.join(core,'scripts/evidence.cjs'))
 const records=[]
 function add(root,id,stage,pixels='390×620'){
  const file='assets/'+id+'.png'
  records.push({ref:root+'/assets/'+id+'.json',text:JSON.stringify({stage,pixels,flow:'test',state:'same',platform:'web',setup:'mobile'}),asset:{matches:true,file,expected:'hash'}})
  records.push({ref:root+'/'+file,sha256:'hash'})
 }
 add('J01','a','baseline')
 add('J02','b','selected')
 const check=()=>inspect({private:true,records,warnings:[]})
 assert.equal(check().comparisons.length,2)
 add('J01','c','selected')
 assert.equal(check().comparisons[0].status,'identical bytes')
 add('J01','d','baseline','unknown')
 assert.deepEqual(check().review,['J01/assets/d.json'])
 assert.throws(()=>inspect({private:false,records,warnings:[]}))
})
