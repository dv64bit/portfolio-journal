#!/usr/bin/env node
const fs=require('node:fs'),path=require('node:path')
function build(input){
 const {title,slides,budget,questions,shortRoute,lang='en'}=input
 const ok=x=>typeof x==='string'&&x.trim().length>0
 const positive=x=>Number.isSafeInteger(x)&&x>0
 const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 if(!ok(title)||!positive(budget)||!Array.isArray(slides)||!slides.length||
    !ok(shortRoute)||!Array.isArray(questions)||!questions.length||
    !questions.every(q=>ok(q.question)&&ok(q.answer))||!ok(lang)||!/^[a-zA-Z0-9-]+$/.test(lang))
   throw Error('Check title, language, speaking budget, slides, short route and questions')
 let total=0
 const notes=[]
 const pages=slides.map((s,i)=>{
  if(![s.title,s.body,s.notes].every(ok)||!positive(s.seconds))throw Error('Incomplete slide '+(i+1))
  total+=s.seconds
  if(total>budget)throw Error('Speaking budget exceeded at slide '+(i+1))
  notes.push((i+1)+'. '+s.title+' · '+s.seconds+'s · '+total+'s elapsed\n'+s.notes)
  let image=''
  if(s.image!==undefined){
   if(!ok(s.alt)||!ok(s.image)||!/^data:image\/(png|jpeg);base64,[a-zA-Z0-9+/]+={0,2}$/.test(s.image))throw Error('Use an inline PNG or JPEG and alt text')
   image='<img src="'+s.image+'" alt="'+escape(s.alt)+'">'
  }
  const link=(index,label)=>'<a href="#s'+index+'">'+label+'</a>'
  return '<section tabindex="-1" id="s'+i+'"><header>'+escape(title)+' · '+(i+1)+' / '+slides.length+'</header>'+
    '<article><div><h1>'+escape(s.title)+'</h1><p>'+escape(s.body)+'</p></div>'+image+'</article>'+
    '<nav>'+(i?link(i-1,'← '+i):'')+(i+1<slides.length?link(i+1,(i+2)+' →'):'')+'</nav></section>'
 })
 const html='<!doctype html><html lang="'+escape(lang)+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
 '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:"><title>'+escape(title)+'</title><style>'+
 '*{box-sizing:border-box}body{margin:0;background:#faf8ef;color:#15382f;font:1rem/1.45 system-ui;overflow-wrap:anywhere}section{min-height:100vh;min-height:100svh;padding:5vmin 7vw;display:flex;flex-direction:column;justify-content:space-between;gap:2rem}section:nth-child(even){background:#e3ede7}header{letter-spacing:.055em;font-weight:600}article{display:flex;align-items:center;gap:4vw}article>*{min-width:0}h1{font:normal clamp(2.2rem,5vw,5rem)/1.06 Georgia;margin:0 0 .45em;max-width:23ch;letter-spacing:-.035em}p{font-size:clamp(1.15rem,2vw,2rem);max-width:53ch;white-space:pre-line;margin:0}img{max-width:46%;max-height:62vh;object-fit:contain}nav{display:flex;gap:1rem}a{color:inherit;border:1px solid;padding:.7rem 1rem;border-radius:2rem}a:focus-visible{outline:4px solid #a63a13;outline-offset:4px}@media(max-width:760px){article{flex-direction:column;align-items:start}img{max-width:100%}}@media print{nav{display:none}section{min-height:0;break-before:page}section:first-child{break-before:auto}}</style><body>'+
 pages.join('')+'</body></html>'
 return {html,notes:['Private guide · '+total+'/'+budget+' seconds',...notes,'Short route\n'+shortRoute,...questions.map(q=>q.question+'\n'+q.answer)].join('\n\n')}
}
if(require.main===module){
 try{
  const [file,dir]=process.argv.slice(2)
  const output=build(JSON.parse(fs.readFileSync(file,'utf8')))
  fs.mkdirSync(dir,{mode:0o700})
  for(const [name,data] of [['private-notes.txt',output.notes],['deck.html',output.html]])
   fs.writeFileSync(path.join(dir,name),data,{flag:'wx',mode:0o600})
 }catch(e){console.error(e.message);process.exitCode=1}
}
module.exports=build
