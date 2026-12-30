const worlds=['Sluneční louka','Ostrov přátel','Horské průsmyky','Město snů']
const medals=['Letec','Námořník','Polárník','Kapitán']
const earn=()=>Math.floor(xp()/10)+Object.keys(p.done).filter(k=>k.startsWith('box')).length*10
const coins=()=>earn()-(p.gear||[]).length*15
function pip(mood=''){
 return '<span class="panda '+mood+' suit'+(p.suit||0)+'"><img src="'+(p.suit?'suit'+p.suit:'pip')+'.svg" alt="Pip"></span>'
}
function destination(l){
 for(let a=l*12;a<l*12+12;a++){
  for(let j=0;j<3;j++)if(!p.done['c'+a+'-'+j])return [a,j]
  if(a%3===2&&!p.done['s'+Math.floor(a/3)])return [a,3]
 }
 return [l*12+11,4]
}
function launch(){
 let [i,j]=destination(level)
 if(j===4)return exam('exit',level)
 if(j===3)return story(Math.floor(i/3))
 topic(i);if(j)lesson(i,j)
}
function home(){
 let [i,j]=destination(level),s=Math.floor(i/3),done=j===4
 let name=done?'Závěrečný test':j===3?stories[s].title:course[i].title
 let map=''
 for(let a=level*12;a<level*12+12;a++){
 let n=[0,1,2].filter(j=>p.done['c'+a+'-'+j]).length
 let unlock=a<=i||n||p.placement>=level&&a===level*12
 map+='<div class="step pos'+a%4+'">'+btn(n===3?'✓':unlock?a+1:'<span aria-label="Zamčeno"><svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><rect x="4" y="10" width="16" height="12" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 14v4"/></svg></span>','topic('+a+')','orb '+(n===3?'won':a===i?'now':''),unlock?'':'disabled')+'<div><b>'+course[a].title+'</b><br><small>'+n+' / 3 lekcí</small></div></div>'
 if(a%3===2){
 let k=Math.floor(a/3)
 map+='<div class="milestone">'+btn((p.done['s'+k]?'✓ ':'📖 ')+stories[k].title,'story('+k+')','',n===3||p.done['s'+k]?'':'disabled')+btn(p.done['box'+k]?'💎':'🎁','chest('+k+')','',p.done['s'+k]?'':'disabled')+'</div>'
 }
 }
 let goal=p.goal||30
 render('<div class="row top">'+btn('✦ '+esc(p.name),'go(4)')+'<span>🔥 '+streak()+' '+btn('🪙 '+coins(),'shop()')+'</span></div><div class="hero sky'+level+'">'+pip()+'<section><span class="tag">Angličtínek</span><h1>'+(!xp()&&!level?'Ahoj, já jsem Pip!':name)+'</h1>'+btn(!xp()&&!level?'Začít cestu ›':'Pokračovat ›','launch()','primary')+'</section></div>'+
 '<div class="row"><b>Dnešní cíl</b>'+btn(record().xp+' / '+goal+' ⭐ ›','go(3)','link')+'</div>'+bar(record().xp,goal)+
 '<div class="shortcuts">'+btn('Hry','games()')+btn('Mluvení','talks()')+btn('Test úrovně',"exam(\'place\')")+'</div><div class="row"><h2 style="margin:0">'+worlds[level]+'</h2><select aria-label="Úroveň" onchange="level=p.world=+this.value;save();home()">'+bands.map((x,j)=>'<option value="'+j+'" '+(j===level?'selected':'')+'>'+x+'</option>').join('')+'</select></div><div class="terrain t'+level+'">'+map+'</div>'+btn('Závěrečná zkouška · '+bands[level],"exam(\'exit\',level)",'primary full',done?'':'disabled')+btn('Učebnice • otevřít libovolné téma','manual()','choice full'))
}
function manual(){render(head('Učebnice','go(0)')+bands.map((b,i)=>'<details class="card" '+(level===i?'open':'')+'><summary>'+b+' · '+levels[i]+'</summary>'+course.slice(i*12,i*12+12).map((u,j)=>'<h3>'+u.title+'</h3><p>'+u.tip+'</p><p>'+u.items[0].en+' · '+u.items[0].cz+'</p>'+btn('Procvičit','topic('+(i*12+j)+')','listen full')).join('')+'</details>').join(''),()=>go(0))}
function chest(i){
 if(!p.done['s'+i])return
 let taken=p.done['box'+i];p.done['box'+i]=true;save()
 render(head('Poklad','home()')+'<div class="card center">'+pip('win')+'<h1>'+(taken?'Poklad už máš!':'+10 mincí')+'</h1>'+btn('Pipův šatník','shop()','primary')+'</div>',home)
}
function shop(){
 render(head('Pipův šatník','go(0)')+'<h2>🪙 '+coins()+' mincí</h2><p>Za každých 10 hvězd získáš minci. Po příběhu otevři truhlu na mapě.</p><div class="closet">'+['Tyrkysová','Zlatá','Jahodová','Borůvková','Noční'].map((name,i)=>{
 let have=!i||p.gear?.includes(i)
 return '<div class="card center"><span class="panda suit'+i+'"><img src="'+(i?'suit'+i:'pip')+'.svg" alt="Pip"></span><h3>'+name+'</h3>'+btn((p.suit||0)===i?'Nosím':have?'Obléct':'15 🪙','wear('+i+')','listen',!have&&coins()<15?'disabled':'')+'</div>'
 }).join('')+'</div>',()=>go(0))
}
function wear(i){
 if(!p.gear)p.gear=[]
 if(i&&!p.gear.includes(i)){if(coins()<15)return;p.gear.push(i)}
 p.suit=i;save();shop()
}
function adapt(x){return (p.due[x.id]?.n||0)>=3?'build':p.due[x.id]?.n?'listen':'pick'}
const variants=[['mum','mom','mother'],['dad','father'],['colour','color'],['favourite','favorite'],['grey','gray'],['autumn','fall'],['cinema','movie theater'],['bike','bicycle'],['shop','store'],['holiday','vacation'],['flat','apartment'],['trousers','pants'],['football','soccer'],['hello','hi'],['thank you','thanks'],['goodbye','bye'],['biscuit','cookie'],['jumper','sweater'],['a bike','a bicycle']]
function evaluateWord(en,val,mode){
 let a=norm(en),b=norm(val)
 if(a===b||mode!=='dict'&&variants.some(v=>v.includes(a)&&v.includes(b)))return 1
 if(mode==='dict'||mode==='build'||a.length<5||Math.abs(a.length-b.length)>1)return 0
 for(let i=0;i<a.length;i++){
 if(a[i]===b[i])continue
 if(a.slice(i+1)===b.slice(i+1)||a.slice(i+1)===b.slice(i)||a.slice(i)===b.slice(i+1)||a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))return 2
 return 0
 }
 return 2
}
function Academy(){
 return '<div class="shortcuts">'+btn('Četba','libraryRoom(0)')+btn('Maturita','finals()')+btn('Fráze','groups()')+'</div><div class="shortcuts">'+btn('Gramatika','practiceMenu()')+btn('Učebnice','manual()')+btn('Rozhovory','talks()')+'</div>'
}
function groups(){
 render(head('Spojení v praxi','go(1)')+'<p>V každém tématu zkombinuješ 20 výrazů s deseti různými doplněními. V jedné lekci si vyzkoušíš pět spojení a jedno použití ve větě.</p><div class="path">'+units.map(([name],i)=>tile(i+1,name,'40 krátkých lekcí','group('+i+')')).join('')+'</div>',()=>go(1))
}
function group(i){
 render(head(units[i][0],'groups()')+'<div class="path">'+Array.from({length:40},(_,j)=>{let n=i*40+j;return tile(j+1,phrases[5*n].en,'5 spojení • slovosled','phraseRun('+n+')',p.done['f'+n])}).join('')+'</div>',groups)
}
function phraseRun(n){
 let i=Math.floor(n/40),set=phrases.slice(5*n,5*n+5)
 origin=()=>group(i)
 start('f'+n,set,'show',set,units[i][0])
 let example=index.get(50000+n)
 session.queue.push({x:example,mode:'build'})
}
function libraryRoom(page){
 render(head('Čítárna','go(1)')+'<p>16 příběhů z cesty a 23 dalších zápletek, každá v osmi obměnách.</p><div class="row">'+btn('‹','libraryRoom('+Math.max(page-1,0)+')')+'Strana '+(page+1)+' z 10'+btn('›','libraryRoom('+Math.min(page+1,9)+')')+'</div><div class="path">'+stories.slice(page*20,page*20+20).map((x,j)=>tile(page*20+j+1,x.title,'Přečti nebo poslouchej','readStory('+(page*20+j)+')',p.done['s'+(page*20+j)])).join('')+'</div>',()=>go(1))
}
function readStory(i){reading=true;story(i)}
let reading=false
function practiceMenu(){
 render(head('Trénink gramatiky','go(1)')+btn('Základní kvízy','grammarHome()','choice')+btn('Nepravidelná slovesa','irregular()','choice')+'<div class="path">'+rules.map((name,i)=>tile(i+1,name,'200 variant • chyby '+(p.weak?.[i]||0),'drill('+i+')')).join('')+'</div>',()=>go(1))
}
function irregular(){
 render(head('Nepravidelná slovesa','practiceMenu()')+verbs.slice(0,25).map(([v,a,b,c,o,cz],i)=>'<div class="card"><h3>'+[v,a,b].join(' · ')+'</h3><p>'+v+' '+o+' — '+cz+'</p>'+btn('Poslech','hearVerb('+i+')','listen')+'</div>').join(''),practiceMenu)
}
function hearVerb(i){stop();utter(verbs[i].slice(0,3).join('. ')+'.','en')}
function drill(i){
 let current=p.rounds?.[i]||0
 quiz(rules[i],drills[i].slice(current*10,current*10+10).map(a=>({a,i})),practiceMenu,(score)=>{
 if(score>=7){p.rounds=p.rounds||{};p.rounds[i]=(current+1)%20;p.done['r'+i+'-'+current]=true}
 return score>=7?'Další sada je připravená.':'Zopakuj si stejnou sadu. Cílem je 7 z 10.'
 })
}
function finals(){
 render(head('Maturitní trénink','go(1)')+'<p>Vlastní cvičný test B1 s poslechem, četbou a gramatikou. Výsledek je orientační.</p>'+btn('Celý trénink • 64 otázek','longExam()','primary full')+btn('Krátký trénink • 24 otázek',"exam(\'final\')",'primary full')+btn('Psaní a ústní úlohy','writing()','choice')+btn('Nepravidelná slovesa','irregular()','choice')+btn('Konverzace','talks()','choice'),()=>go(1))
}
function exam(type,l=0){
 let out=type==='final'?finals:()=>go(0),tasks=[]
 if(type==='place'){
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
 if(i===0){let a=shuffle(course[j+2].items);tasks.push({a:[a[0].en,a[0].cz,a[1].cz,a[2].cz,a[0].en+' = '+a[0].cz]})}
 else tasks.push({a:grammar[(i-1)*12+j*3]})
 }
 }else{
 let lo=type==='final'?3:l
 for(let j=0;j<4;j++){
 let a=shuffle(course[lo*12+j].items)
 tasks.push({audio:a[0],a:['Co slyšíš?',a[0].cz,a[1].cz,a[2].cz,a[0].en]})
 let t=stories[lo*4+j]
 tasks.push({read:j%2?t.en:null,audio:j%2?null:t,a:[t.q,t.a,t.b,t.c,t.why]})
 }
 if(lo===0)for(let j=5;j<9;j++){let a=shuffle(course[j].items);tasks.push({a:[a[0].en,a[0].cz,a[1].cz,a[2].cz,a[0].en+' = '+a[0].cz]})}
 else tasks.push(...shuffle(grammar.slice((lo-1)*12,lo===3?48:lo*12)).slice(0,type==='final'?16:4).map(a=>({a})))
 }
 quiz(type==='place'?'Rozřazovací test':type==='final'?'Trénink B1':'Zkouška '+bands[l],tasks,out,(score,results)=>{
 if(type==='place'){
 let grade=0;while(grade<3&&results.slice(4*grade,4*grade+4).filter(Boolean).length>=3)grade++
 p.world=level=p.placement=grade
 return 'Doporučený začátek • '+bands[grade]+'. Na mapě můžeš úroveň změnit.'
 }
 if(type==='exit'&&score>=9){p.done['exit'+l]=true;level=p.world=Math.min(l+1,3);return 'Získáváš medaili '+medals[l]+' a diplom ve Výzvách.'}
 return type==='exit'?'Pro diplom potřebuješ 9 správných odpovědí.':'Poslech a čtení '+results.slice(0,8).filter(Boolean).length+' / 8 · Gramatika '+results.slice(8).filter(Boolean).length+' / 16'
 })
}
function quiz(title,list,out,end){
 let results=[],locked=false
 const show=()=>{
 let n=results.length,{a:[q,a,b,c,why],read,audio,i}=list[n]
 locked=false
 window.quizOut=out
 window.quizAnswer=ok=>{
 if(locked)return;locked=true;stop();results.push(ok)
 let d=record();d.total++
 if(ok){d.xp+=5;d.right++;if(audio)d.listen++}
 if(i!=null){p.weak=p.weak||{};p.weak[i]=Math.max(0,(p.weak[i]||0)+(ok?-1:1))}
 save()
 document.querySelector('#response').innerHTML='<div class="'+(ok?'good':'bad')+'"><h3>'+(ok?'Výborně!':'Správně • '+esc(a))+'</h3>'+esc(why)+'</div>'+btn('Dál','quizStep()','primary full')
 document.querySelector('#response').scrollIntoView()
 }
 window.quizStep=()=>{
 if(!locked)return
 if(results.length<list.length)return show()
 let score=results.filter(Boolean).length,msg=end(score,results)
 if(score>=.7*list.length)record().lessons++
 save();render('<div class="card center">'+pip('win')+'<h1>'+score+' / '+list.length+'</h1><p>'+msg+'</p>'+btn('Hotovo','quizOut()','primary')+'</div>',out)
 }
 render(head(title,'quizOut()')+bar(n,list.length)+'<p>'+(n+1)+' / '+list.length+'</p>'+(audio?sound(audio.id):'')+(read?'<div class="card"><p>'+esc(read)+'</p></div>':'')+'<h2>'+esc(q)+'</h2>'+shuffle([a,b,c]).map(v=>btn(esc(v),'quizAnswer('+(v===a)+')','choice')).join('')+'<div id="response"></div>',out)
 if(audio&&!list[n].manual)speak(audio.id)
 }
 show()
}
function art(x){
 let key=x.en.toLowerCase().replace(/^an? /,'')
 const cl=['red','blue','green','yellow','white','black','brown','orange','purple','pink','grey'].indexOf(key)
 const colours=['#ff5656','#198bed','#25be85','#ffce21','#fff','#23354b','#ae6a45','#ff9820','#9e66eb','#ff8bb3','#8496ac']
 let inner=''
 if(cl>=0&&x.cz!=='pomeranč')inner='<path fill="'+colours[cl]+'" d="M56 14Q67 11 68 27Q96 17 87 46Q109 65 84 70Q83 98 57 84Q39 104 29 82Q5 85 17 60Q1 39 29 38Q25 12 47 28Z"/>'
 if(['apple','orange','peach','lemon','cherry','tomato'].includes(key)&&cl<0||x.cz==='pomeranč'){
 inner='<path stroke="#794026" stroke-width="5" d="M54 43L59 14"/><path fill="#45b868" d="M56 30Q32 37 31 11Q54 9 56 30Z"/><path fill="'+({orange:'#ff9820',peach:'#ff9966',lemon:'#ffe943'}[key]||'#ff5362')+'" d="M55 38C15 16 6 69 37 88Q46 94 55 88Q70 98 84 75C104 35 74 28 55 38Z"/><path d="M33 53l6-5" stroke="white" stroke-width="5"/>'
 }
 let animal=['dog','cat','rabbit','bear','pig','mouse','frog','lion','tiger','panda'].indexOf(key)
 if(animal>=0){
 let f=['#ca814d','#ffae52','#fff','#ae7549','#ffb3c2','#acaec4','#7ad563','#ffce45','#ffa341','#fff'][animal],ears=animal===2?'<ellipse cx="37" cy="27" rx="10" ry="24"/><ellipse cx="71" cy="27" rx="10" ry="24"/>':animal===1?'<path d="M20 50L19 13 48 34M61 35L89 13 90 55Z"/>':'<circle cx="25" cy="36" r="15"/><circle cx="83" cy="36" r="15"/>'
 inner='<g fill="'+f+'">'+(animal===7?'<circle cx="54" cy="54" r="46" fill="#ed7527"/>':'')+ears+'<ellipse cx="54" cy="59" rx="38" ry="32"/></g>'+(animal===0?'<g fill="#855038"><ellipse cx="19" cy="51" rx="10" ry="22"/><ellipse cx="89" cy="51" rx="10" ry="22"/></g>':'')+(animal===8?'<path fill="#433141" d="M39 31l6 9 1-10 8 10 5-11 5 10 4-9Z"/>':'')+(animal===4?'<ellipse cx="54" cy="69" rx="14" ry="9" fill="#ff798d"/><path d="M49 68v2m10-2v2"/>':'<path d="M51 64h6l-3 3Z" fill="#19384e"/><path fill="none" d="M46 71Q54 80 62 71"/>')
 }
 let num='zero one two three four five six seven eight nine ten'.split(' ').indexOf(key)
 if(num>=0)inner=Array.from({length:num},(_,i)=>'<circle cx="'+(22+i%5*16)+'" cy="'+(16+Math.floor(i/5)*17)+'" r="6" fill="#ffc740"/>').join('')+'<text x="54" y="87" text-anchor="middle" fill="#087ada" font-size="52">'+num+'</text>'
 if(!inner)return x.art||pip()
 if(animal>=0||cl>=0||['apple','peach','tomato','lemon','cherry'].includes(key))inner+='<g fill="#17344f"><circle cx="40" cy="55" r="3"/><circle cx="68" cy="55" r="3"/></g>'+(animal<0?'<path d="M49 64q5 6 10 0" fill="none"/>':'')
 return '<svg class="art" viewBox="0 0 108 104" width="136" stroke="#17344f" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.6">'+inner+'</svg>'
}
function challenge(i,kind){
 let c=course[i],list=shuffle(c.items)
 origin=()=>topic(i)
 if(!kind)return start('z'+i+'-0',list,'dict',list,'Diktát • '+c.title)
 let tasks=list.map((x,k)=>{
 let bits=x.en.split(' '),at=bits.reduce((a,t,j)=>t.length>bits[a].length?j:a,0)
 let word=bits[at].replace(/[.?!,]$/,'')
 bits[at]='___'
 let alternatives=[...new Set(shuffle(list.filter(v=>v!==x).flatMap(v=>v.en.split(' ')).map(w=>w.replace(/[.?!,]$/,''))).filter(w=>w&&w.toLowerCase()!==word.toLowerCase()))]
 return {a:[bits.join(' '),word,alternatives[0],alternatives[1],x.en+' • '+c.tip],read:x.cz}
 })
 quiz('Chybějící slovo',tasks,origin,score=>{
 if(score>=5)p.done['z'+i+'-1']=true
 return score>=5?'Hotovo!':'Zkus získat alespoň pět správných odpovědí.'
 })
}
