from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--disable-gpu'])
 p=b.new_page(viewport={'width':390,'height':844})
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto(Path('assets/index.html').resolve().as_uri())
 p.evaluate('document.fonts.ready')
 p.screenshot(path='/tmp/home.png')
 p.get_by_text('Začít cestu ›').click()
 p.get_by_text('Objevuj').click()
 p.screenshot(path='/tmp/task.png')
 p.get_by_text('Už vím ›').click()
 print(p.evaluate('''()=>{
 const check=(v,t)=>{if(!v)throw Error(t)}
 check(course.length===48&&all.length===288&&stories.length===200&&words.length===117&&examples.length===20000,'content')
 check(index.size===items.length+extras.length+passages.length+800,'IDs')
 for(let x of items)check(x.en&&x.cz,'empty '+x.id)
 for(let w of words)check(w.items.length===new Set(w.items.map(x=>x.cz)).size,w.title)
 for(let a of grammar)check(a.length===5&&a[0].includes('___'),a)
 p.sound=false
 function complete(){
 while(session.at<session.queue.length){
 let {x,mode}=scene
 if(mode!=='card'){
 if(mode==='type'||mode==='dict')document.querySelector('#entry').value=x.en
 if(mode==='build')for(let t of x.en.split(' '))scene.chosen.push(scene.tokens.findIndex((v,i)=>v===t&&!scene.chosen.includes(i)))
 gradeAnswer(['pick','reverse','listen'].includes(mode)?x.id:null)
 check(session.correct===session.total,'grading '+x.en)
 }
 advance()
 }
 }
 complete();check(p.done['c0-0'],'first')
 for(let i of [0,11,12,24,36,47])for(let j of [0,1,2]){topic(i);lesson(i,j);complete()}
 for(let i=0;i<16;i++){story(i);storyAnswer(i,true,false)}
 for(let i=0;i<4;i++){grammarQuiz(i);for(let j=0;j<12;j++){quizPick(true);if(j<11)quizNext()}check(p.done['g'+i],'grammar')}
 for(let i of [0,32,103,116]){pack(i);wordRun(i,0);complete();dictate(i);complete()}
 school();lookup('go');writing();bank(64);sentenceRun(649);complete()
 review();mix(false);complete();quests();profile()
 let n=xp();restore(JSON.stringify(db));check(db.kids.length===2&&xp()===n,'backup')
 go(4);document.querySelector('#name').value='Filip';kid(true);check(!xp(),'isolation')
 topic(0);lesson(0,1);gradeAnswer(-1);check(due().length===1,'retry')
 go(2);mix(true);complete();check(!due().length,'spaced')
 return [items.length,n,db.kids.length]
 }'''))
 p.reload()
 assert p.evaluate('p.name')=='Filip'
 p.evaluate('topic(37);lesson(37,2)')
 p.screenshot(path='/tmp/advanced.png')
 for width in [320,390,800]:
  p.set_viewport_size({'width':width,'height':740})
  for f in ['go(0)','go(1)','go(2)','go(3)','go(4)','topic(47)','grammarHome()','pack(100)','writing()','bank(64)']:
   p.evaluate(f)
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,f)
 assert not errors,errors
 print('OK')
