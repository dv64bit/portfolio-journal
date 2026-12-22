const test=require('node:test'),assert=require('node:assert/strict')
const {current,select,key}=require('../skills/portfolio-references/scripts/library.cjs')
const seeds=require('../skills/portfolio-references/references.json')
const entry={...seeds[0],checked:'2024-01-10',status:'verified',source:'synthetic test'}
test('starter references remain prior research until rechecked',()=>{
 const rows=current([])
 assert.equal(rows.length,6)
 assert.equal(select(rows,'due','90').length,6)
 assert.equal(select(rows,'find','tab focus')[0].title,'TV Compose')
 assert.equal(select(rows,'find','cart')[0].title,'Therabody mini cart')
 assert.equal(select(rows,'find','unmatchedXYZ').length,0)
})
test('local updates shadow matching sources without changing the starter library',()=>{
 const copy={...entry,url:entry.url+'/#part'}
 assert.equal(key(entry.url),key(copy.url))
 assert.equal(current([copy]).length,6)
 assert.equal(current([copy])[0].status,'verified')
 assert.equal(current([])[0].status,'prior')
 const unavailable={...entry,status:'unavailable'}
 assert.equal(select(current([entry,unavailable]),'find','Universe').length,0)
 assert.ok(select(current([unavailable]),'due','90').includes(unavailable))
 assert.equal(current([entry,{...entry,status:'retired'}]).length,5)
})
test('reject invalid dates, private extra fields, URL credentials and stale revisions',()=>{
 for(const patch of [{checked:'2024-02-30'},{status:'prior'},{client:'private'},{url:'https://user@example.org/page'},{url:'https://example.org/page?secret=1'}])
  assert.throws(()=>current([{...entry,...patch}]))
 assert.throws(()=>current([entry,{...entry,checked:'2023-01-01'}]))
})
