from playwright.sync_api import sync_playwright
from pathlib import Path
import os,json
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--disable-gpu'])
 page=b.new_page(viewport={'width':390,'height':844})
 errors=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.goto(Path('assets/index.html').resolve().as_uri())
 page.evaluate('document.fonts.ready')
 page.screenshot(path='/tmp/preview1.png')
 page.evaluate('p.sound=false;p.fx=false;topic(2);lesson(2,0);advance()')
 page.screenshot(path='/tmp/preview2.png')
 page.evaluate('go(0);p.dark=true;home()')
 page.screenshot(path='/tmp/preview3.png')
 page.evaluate('p.dark=false;go(0)')
 print(page.evaluate('''()=>{
 const must=(v,t)=>{if(!v)throw Error(t)}
 for(let j=0;j<800;j++){
 let a=phrases.slice(j*5,j*5+5)
 must(a.length===5&&a.every(x=>x.en&&x.cz&&x.id>0),'phrases')
 must(index.get(j+50000).en.includes(a[j%5].en),'context')
 }
 must(drills.flat().length===2000&&drills.flat().every(a=>a.length===5&&new Set(a.slice(1,4)).size===3),'drills')
 for(let i=0;i<48;i++){
 challenge(i,1)
 for(let j=0;j<6;j++){
 must(!main.innerText.includes('undefined'),'missing item '+i)
 quizAnswer(true);quizStep()
 }
 must(p.done['z'+i+'-1'],'challenge')
 }
 for(let i=0;i<15;i++){must(pairs(dialogueData[i][5]).length===10,'dialogue');talk(i,0);reply(true);talk(i,0,1);reply(true)}
 longExam();for(let j=0;j<64;j++){quizAnswer(true);quizStep()}
 for(let t of ['place','final','exit']){
 exam(t,0)
 let n=t==='place'?16:t==='final'?24:12
 for(let k=0;k<n;k++){quizAnswer(true);quizStep()}
 }
 must(p.placement===3&&p.done.exit0,'placement')
 drill(8);for(let n=0;n<10;n++){quizAnswer(true);quizStep()}
 must(p.rounds[8]===1,'grammar')
 for(let i=0;i<7;i++)playGame(i)
 for(let i=0;i<200;i++)must(stories[i].en&&new Set([stories[i].a,stories[i].b,stories[i].c]).size===3,'story '+i)
 readStory(199);storyAnswer(199,true,false);returnStory()
 must(main.textContent.includes('Čítárna'),'library')
 groups();group(19);phraseRun(799)
 must(session.queue.length===11,'lesson queue')
 must(evaluateWord('colour','color','type')===1&&evaluateWord('apple','aple','type')===2&&evaluateWord('dog','dig','type')===0,'spelling')
 go(4);familyGate();p.goal=80;wear(1);go(4);familyGate();restore(JSON.stringify(db))
 must(p.goal===80&&p.suit===1&&p.done.exit0,'progress')
 go(0);return xp()
 }'''))
 for width in [320,390,800]:
  page.set_viewport_size({'width':width,'height':750})
  for f in ['go(0)','games()','playGame(0)','playGame(2)','playGame(4)','playGame(6)','family()','groups()','talk(10,4)','practiceMenu()','finals()','shop()','manual()','readStory(199)','group(5)','libraryRoom(5)']:
   page.evaluate(f)
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(f,width)
 page.evaluate("family();document.querySelector('#pin').value='2468';newPin()")
 page.wait_for_timeout(200)
 page.evaluate("familyGate();document.querySelector('#pin').value='2468';checkPin()")
 page.wait_for_timeout(200)
 assert page.locator('#backup').count()==1
 assert not errors,errors
 print('World OK')
