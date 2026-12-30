from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--disable-gpu'])
 page=b.new_page(viewport={'width':320,'height':750})
 errors=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.goto(Path('assets/index.html').resolve().as_uri())
 print(page.evaluate('''async()=>{
 p.sound=false;p.fx=false
 const orig=Math.random;Math.random=()=>.99999
 const sleep=ms=>new Promise(r=>setTimeout(r,ms))
 for(let i=0;i<7;i++){
 Math.random=i===2?orig:()=>.99999;playGame(i)
 const board=document.querySelector('#board')
 if(i===0||i===1){for(let j=0;j<12;j+=2){
 board.children[j].click();board.children[j+1].click();await sleep(370)
 }}
 if(i===2){for(let w=0;w<4;w++){
 let text=document.querySelector('#w'+w).innerText.split(' ')[0].toUpperCase(),grid=Array.from(board.querySelectorAll('button')).map(b=>b.innerText)
 outer:for(let j=0;j<81;j++)for(let d of [1,-1,9,-9,10,-10,8,-8]){
 if([...text].every((v,k)=>grid[j+k*d]===v)){
 markLetter(j);markLetter(j+(text.length-1)*d)
 if(!board.isConnected||document.querySelector('#w'+w).style.textDecoration)break outer
 }
 }
 }}
 if(i===3){for(let j=0;j<5;j++){let size=board.querySelectorAll('.chip').length;for(let a=0;a<size;a++)letter(a)}}
 if(i===4){for(let k=0;k<3;k++)board.querySelectorAll('.cards button')[k].click()}
 if(i===5||i===6)for(let k=0;k<5;k++)jump(true)
 if(i===5){let now=Date.now;Date.now=()=>now()+62000;await sleep(280);Date.now=now}
 if(!p.done['m'+i])throw Error('game '+i)
 }
 Math.random=orig
 return record()
 }'''))
 assert not errors,errors
