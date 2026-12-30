from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--disable-gpu'])
 page=b.new_page(viewport={'width':360,'height':790})
 page.set_default_timeout(3000)
 page.on('pageerror',lambda e: print('ERROR',e))
 page.add_init_script('''window.calls=[];window.Pip={voices:()=>JSON.stringify([["London","en-GB"],["Prague","cs-CZ"]]),say:(...a)=>calls.push(a),stop:()=>{}}''')
 page.goto(Path('assets/index.html').resolve().as_uri())
 page.evaluate('topic(0);lesson(0,0)')
 assert page.evaluate('calls[0].slice(0,2)')==['Hello','en-GB']
 page.evaluate('speechDone(calls[0][4],true)')
 page.wait_for_timeout(650)
 assert page.evaluate('calls[1].slice(0,2)')==['Ahoj','cs-CZ']
 page.evaluate('advance();speechDone(calls.at(-1)[4],true);advance()')
 page.wait_for_timeout(650)
 assert page.evaluate('calls.length')==4
 page.evaluate('lesson(0,1);speechDone(calls.at(-1)[4],true)')
 page.wait_for_timeout(650)
 assert page.evaluate('calls.length')==5
 page.evaluate('gradeAnswer(scene.x.id);speechDone(calls.at(-1)[4],true)')
 page.wait_for_timeout(650)
 assert page.evaluate('calls.at(-1)[1]')=='cs-CZ'
 page.evaluate('go(4)')
 page.get_by_text('Po angličtině číst překlad').click()
 assert page.evaluate('p.translate')==False
 page.get_by_label('Preferovaný přízvuk').select_option('en-US')
 page.get_by_label('Tempo angličtiny').select_option('1')
 page.get_by_text('Vyzkoušet • Angličtina').click()
 assert page.evaluate('calls.at(-1).slice(1,4)')==['en-US','',1]
 page.get_by_text('Vyzkoušet • Čeština').click()
 assert page.evaluate('calls.at(-1)[1]')=='cs-CZ'
 page.evaluate('speak(0,true)')
 assert page.evaluate('calls.at(-1)[3]')==.65
 page.evaluate('speechDone(calls.at(-1)[4],false)')
 assert page.locator('#voiceError').count()==1
 print('Speech bridge tests passed')
