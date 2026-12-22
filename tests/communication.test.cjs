const test=require('node:test'),assert=require('node:assert/strict')
const build=require('../skills/case-presentation/scripts/deck.cjs')
const example=require('../skills/case-presentation/example.json')
test('deck isolates private notes and escapes audience copy',()=>{
 const input=structuredClone(example)
 input.slides[0].title='<script>bad()</script>'
 const result=build(input)
 assert.match(result.html,/&lt;script&gt;/)
 assert.doesNotMatch(result.html,/<script>/)
 assert.match(result.notes,/45\/45 seconds/)
 for(const value of [input.shortRoute,input.questions[0].answer,input.questions[0].question,input.slides[0].notes]){
  assert.ok(result.notes.includes(value))
  assert.ok(!result.html.includes(value))
 }
 assert.match(result.html,/href="#s1"/)
 assert.match(result.html,/id="s1"/)
})
test('deck rejects overruns, missing answers and external image sources',()=>{
 assert.throws(()=>build({...example,budget:44}),/budget exceeded/)
 assert.throws(()=>build({...example,questions:[]}),/questions/)
 for(const image of ['https://example.org/private.png','data:image/svg+xml;base64,QQ==']){
  assert.throws(()=>build({...example,slides:[{...example.slides[0],image,alt:'sample'}]}),/inline PNG/)
 }
})
