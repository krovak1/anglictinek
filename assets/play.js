let convo,target,playClock,gameId=0
function talks(){
 render(head('Mluv s Pipem','go(0)')+'<p>Vyber situaci a trénuj dvě repliky. Mikrofon je dobrovolný.</p><div class="path">'+dialogueData.map(([t],i)=>tile(i+1,t,'10 variant','talkList('+i+')')).join('')+'</div>',()=>go(0))
}
function talkList(i){
 render(head(dialogueData[i][0],'talks()')+pairs(dialogueData[i][5]).map(([a,b],j)=>btn((p.done['t'+i+'-'+j]?'✓ ':'')+esc(b),'talk('+i+','+j+')','choice')).join(''),talks)
}
function talk(i,j,part=0){
 let [t,q,cz,a,b,list,q2,a2]=dialogueData[i],options=pairs(list),[en,cs]=options[j]
 target=part?a2:a.replace('@',en)
 convo=part?q2:q
 let replies=part?[a2,...shuffle(dialogueData.filter(x=>x[0]!==t)).slice(0,2).map(x=>x[7])]:[target,...shuffle(options.filter(x=>x[0]!==en)).slice(0,2).map(x=>a.replace('@',x[0]))]
 let locked=false
 window.reply=ok=>{
 if(locked)return
 if(!ok){document.querySelector('#answer').textContent='Zkus odpověď, která lépe vystihuje zadání.';return}
 locked=true;stop();window.Pip?.microphone?.('close','en-GB')
 if(part){record().lessons++;record().xp+=10;p.done['t'+i+'-'+j]=true;save()}
 document.querySelector('#answer').innerHTML=btn(part?'Hotovo • +10 ⭐':'Další replika',part?'talkList('+i+')':'talk('+i+','+j+',1)','primary full')
 if(p.sound)utter(target,'en')
 }
 render(head(t,'talkList('+i+')')+'<div class="card"><h2>'+esc(convo)+'</h2>'+btn('Pip 🔊','stop();utter(convo,\'en\')','listen')+'</div><p>'+(part?'Odpověz podle vzoru.':cz+' '+esc(b.replace('@',cs)))+'</p>'+micPanel()+shuffle(replies).map(v=>btn(esc(v),'reply('+(v===target)+')','choice')).join('')+'<div id="answer"></div>',()=>talkList(i))
 if(p.sound)utter(convo,'en')
}
function micPanel(){
 return '<details class="card"><summary>Výslovnost a vlastní nahrávka</summary><h3>'+esc(target)+'</h3>'+btn('Vzor 🔊',"micro('close');stop();utter(target,'en')",'listen full')+'<p>Porovnej slova s přepisem. Nehodnotíme přízvuk. Rozpoznávání vyžaduje místní anglický model v Androidu 12 nebo novějším.</p><p>Nahrávka zůstane v telefonu nejvýše do odchodu z úlohy. Po 15 sekundách se záznam zastaví.</p>'+btn('🎙 Rozpoznat',"micro('listen')",'primary full')+btn('Nahrát',"micro('record')",'choice')+btn('Zastavit',"micro('finish')",'listen')+' '+btn('Přehrát',"micro('play')",'listen')+'<div id="heard" aria-live="polite"></div></details>'
}
function micro(mode){
 stop()
 let el=document.querySelector('#heard')
 if(!window.Pip?.microphone){el.textContent='Mikrofon je dostupný v aplikaci pro Android.';return}
 el.textContent=mode==='listen'?'Připravuji mikrofon…':''
 Pip.microphone(mode,p.accent||'en-GB')
}
function micResult(msg){
 let el=document.querySelector('#heard');if(!el)return
 if(!msg.startsWith('text:')){
 el.textContent=({unsupported:'Místní anglické rozpoznávání není dostupné. Zkus nahrávání.',recording:'Nahrávám…',ready:'Teď mluv.',granted:'Povoleno. Klepni znovu na vybranou funkci.',denied:'Mikrofon je zakázaný. Můžeš pokračovat bez něj.',empty:'Nejdřív nahraj svůj hlas.',saved:'Nahrávka je připravená.',again:'Zkus to znovu nebo použij vlastní nahrávku.'})[msg]||'';return
 }
 let words=norm(msg.slice(5)).split(' '),at=0
 el.innerHTML='<p>Slyším „'+esc(msg.slice(5))+'“</p>'+target.split(' ').map(w=>{let k=words.indexOf(norm(w),at);if(k>=0)at=k+1;return '<span style="color:'+(k>=0?'#078655':'#d45221')+'">'+esc(w)+'</span>'}).join(' ')+'<p>Oranžová slova přepis nezachytil ve správném pořadí.</p>'
}
const gameNames=['Pexeso','Spoj dvojice','Osmisměrka','Přesmyčky','Poslechové bingo','Minutovka','Zachraň Pipa']
function games(){
 let w=words[p.grade*8]
 render(head('Herní ostrov','go(0)')+'<p>Slovíčka z vybraného ročníku. V osmisměrce hledáš také krátká slova z prvních tříd.</p><select class="full" onchange="p.grade=+this.value;save();games()">'+Array.from({length:13},(_,i)=>'<option value="'+i+'" '+(i===p.grade?'selected':'')+'>'+(i<9?i+1+'. ZŠ':i-8+'. SŠ')+'</option>').join('')+'</select><div class="path">'+gameNames.map((x,i)=>tile(['✦','∞','▦','Aa','♫','◷','⚑'][i],x,['Otoč českou a anglickou kartu','Najdi překlady','Najdi čtyři slova','Sestav slovo z písmen','Označ tři v řadě','Kolik stihneš za 60 sekund?','Pět kroků na břeh'][i],'playGame('+i+')')).join('')+'</div>',()=>go(0))
}
function playGame(i){
 let arr=shuffle(words[p.grade*8+Math.floor(Math.random()*8)].items),score=0,ended=false,turn=0
 if(i===3)arr=shuffle(words.slice(p.grade*8,p.grade*8+8).flatMap(w=>w.items).filter(x=>/^[a-z]{3,10}$/i.test(x.en)))
 if(i===2)arr=shuffle(words.slice(0,16).flatMap(w=>w.items).filter(x=>/^[a-z]{3,7}$/i.test(x.en)))
 render(head(gameNames[i],'games()')+'<div class="row"><b id="score"></b><b id="timer"></b></div><div id="board"></div><div id="gameNote"></div>',games)
 const board=document.querySelector('#board'),note=document.querySelector('#gameNote')
 const progress=()=>document.querySelector('#score').textContent='Body • '+score
 function end(){
 if(ended||!board.isConnected)return
 ended=true;record().xp+=score*2;if(score){p.done['m'+i]=true;record().lessons++}save()
 render('<div class="center card">'+pip('win')+'<h1>'+score+' bodů</h1><p>+'+score*2+' ⭐</p>'+btn('Hrát znovu','playGame('+i+')','primary full')+btn('Další hry','games()','choice')+'</div>',games)
 }
 progress()
 if(i<=1){
 let deck=shuffle(arr.slice(0,6).flatMap(x=>[x.en,x.cz].map(t=>({x,t})))),a=null,busy=false
 board.className='cards'
 board.innerHTML=deck.map(({t},n)=>btn(i?esc(t):'✦','flip('+n+',this)','choice')).join('')
 window.flip=(n,el)=>{
 if(busy||el.disabled||a===n)return
 el.textContent=deck[n].t
 if(a==null){a=n;return}
 let first=board.children[a],match=deck[n].x.id===deck[a].x.id;busy=true
 if(match){first.disabled=el.disabled=true;score++;progress();if(p.sound)speak(deck[n].x.id)}
 setTimeout(()=>{if(!match&&!i)first.textContent=el.textContent='✦';a=null;busy=false;if(score===6)end()},match?320:820)
 };return
 }
 if(i===2){
 let grid=Array(81).fill(''),chosen=arr.slice(0,4),paths=[],first=-1
 for(let x of chosen){
 let path
 for(let attempt=0;attempt<500;attempt++){
 let [dx,dy]=shuffle([[1,0],[0,1],[1,1],[-1,1],[1,-1],[-1,0],[0,-1],[-1,-1]])[0],a=Math.floor(Math.random()*9),b=Math.floor(Math.random()*9)
 path=Array.from(x.en,(_,j)=>{let r=a+j*dx,c=b+j*dy;return Math.min(r,c)<0||Math.max(r,c)>8?-1:r+c*9})
 if(path.every((k,j)=>k>=0&&(!grid[k]||grid[k]===x.en[j])))break
 path=null
 }
 if(!path)return playGame(i)
 path.forEach((k,j)=>grid[k]=x.en[j]);paths.push(path)
 }
 board.innerHTML='<p>Zvol první a poslední písmeno slova v přímé řadě.</p><div class="letters">'+grid.map((v,k)=>btn((v||String.fromCharCode(97+Math.floor(26*Math.random()))).toUpperCase(),'markLetter('+k+')')).join('')+'</div>'+chosen.map((x,k)=>'<p id="w'+k+'">'+esc(x.en)+' · '+esc(x.cz)+'</p>').join('')
 window.markLetter=k=>{
 let cells=board.querySelectorAll('button')
 if(first===-1){first=k;cells[k].classList.add('mark');return}
 cells[first].classList.remove('mark')
 paths.forEach((path,j)=>{
 if(!path||!([first,k].includes(path[0])&&[first,k].includes(path[path.length-1])))return
 path.forEach(n=>cells[n].classList.add('found'));paths[j]=null
 document.querySelector('#w'+j).style.textDecoration='line-through';score++;progress()
 })
 first=-1;if(score===4)end()
 };return
 }
 if(i===4){
 let deck=arr.slice(0,9),order=shuffle(deck),hits=[]
 board.innerHTML=btn('🔊 Přehrát','bingoSpeak()','listen full')+'<div class="cards">'+deck.map((x,k)=>btn(esc(x.cz),'bingo('+k+',this)','choice')).join('')+'</div>'
 window.bingoSpeak=()=>speak(order[turn].id)
 window.bingo=(k,el)=>{
 if(deck[k]!==order[turn]){note.textContent='Poslechni si slovo ještě jednou.';return}
 note.textContent='';hits.push(k);score++;turn++;el.disabled=true;el.classList.add('found');progress()
 if([[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(line=>line.every(v=>hits.includes(v))))end()
 else bingoSpeak()
 };bingoSpeak();return
 }
 if(i===5){
 let until=Date.now()+60000
 playClock=setInterval(()=>{let left=Math.ceil((until-Date.now())/1000);if(left<=0)end();else document.querySelector('#timer').textContent=left+' s'},200)
 }
 const show=()=>{
 if(!board.isConnected)return
 let x=arr[turn%arr.length]
 if(i===3){
 let letters=shuffle([...x.en.toLowerCase()]),answer=[]
 function paint(){
 board.innerHTML='<h2>'+esc(x.cz)+'</h2><div class="slot word">'+esc(answer.map(j=>letters[j]).join(''))+'</div>'+letters.map((l,j)=>btn(l,'letter('+j+')','chip',answer.includes(j)?'disabled':'')).join('')+btn('Smazat písmeno','letter(-1)','choice')+btn('🔊 Poslech','speak('+x.id+')','listen')
 }
 window.letter=j=>{
 if(j<0)answer.pop();else answer.push(j)
 if(answer.length===letters.length){
 if(answer.map(n=>letters[n]).join('')===x.en.toLowerCase()){score++;progress();turn++;note.textContent='';return score===5?end():show()}
 note.textContent='Zkus jiné pořadí.';answer=[]
 }
 paint()
 };paint();return
 }
 board.innerHTML=(i===6?'<div class="river"><span style="left:'+score*16+'%">'+pip()+'</span>🏝️</div>':'')+'<div class="card word">'+esc(x.en)+'</div>'+shuffle([x,...shuffle(arr.filter(t=>t!==x)).slice(0,2)]).map(y=>btn(esc(y.cz),'jump('+ (x===y)+')','choice')).join('')
 window.jump=ok=>{
 if(!board.isConnected)return
 note.textContent=ok?'Výborně!':x.en+' = '+x.cz
 if(ok)score++;turn++;progress()
 if(i===6&&score===5)end();else show()
 }
 };show()
}
