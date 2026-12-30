'use strict'
const main=document.querySelector('main'),nav=document.querySelector('nav')
const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const day=()=>{let d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
const monday=()=>day()-(day()+3)%7
const fresh=name=>({name,grade:0,done:{},days:{},due:{},draft:{},sound:true})
let db=JSON.parse(localStorage.getItem('pip1')||'null')||{active:0,kids:[fresh('Průzkumník')]}
let p=db.kids[db.active],tab=0,level=0,origin,session,scene,back
const save=()=>localStorage.setItem('pip1',JSON.stringify(db))
const record=()=>p.days[day()]||(p.days[day()]={xp:0,lessons:0,listen:0,review:0,right:0,total:0})
const xp=()=>Object.values(p.days).reduce((a,d)=>a+d.xp,0)
function streak(){let i=day(),n=0;if(!p.days[i]?.xp)i--;while(p.days[i--]?.xp)n++;return n}
stories.push(...extras)
const items=[...phrases,...all,...words.flatMap(x=>x.items),...examples.map(([en,cz,by],i)=>({id:i+10000,en,cz,by}))]
const index=new Map(items.map(x=>[x.id,x]))
for(let n=0;n<800;n++){
 let i=Math.floor(n/40),x=phrases[5*n+n%5],want=[11,19].includes(i)
 let base=want?['It is useful to ','Je užitečné ']:['We can ','Můžeme ']
 
 if(i===19||i===11)base=['Try to ','Zkus ']
 if(i===19)base=['Is it possible to ','Je možné ']
 index.set(50000+n,{id:50000+n,en:base[0]+x.en+(i===19?'?':'.'),cz:base[1]+x.cz+(i===19?'?':'.')})
}
extras.forEach(x=>index.set(x.id,x));passages.forEach(({x})=>index.set(x.id,x))
const due=()=>Object.keys(p.due).filter(k=>p.due[k].next<=day()).sort((a,b)=>p.due[a].n-p.due[b].n).map(k=>index.get(+k)).filter(x=>x&&(!x.by||p.extra))
const icons=['M3 4l6 2 6-2 6 2v15l-6-2-6 2-6-2z M9 6v15m6-17v15','M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15','M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2','M7 3h10v7a5 5 0 0 1-10 0zM7 5H3q0 7 4 7m10-7h4q0 7-4 7m-5 3v5m-4 1h8','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0z']
function btn(label,func,cls='',attrs=''){return '<button class="'+cls+'" onclick="'+func+'" '+attrs+'>'+label+'</button>'}
const bar=(n,max)=>'<div class="bar"><i style="width:'+Math.min(100,n*100/max)+'%"></i></div>'
const head=(title,f)=>'<div class="line top">'+btn('‹ Zpět',f)+'<h2 style="margin:0">'+title+'</h2></div>'
function render(s,backFn=null){
 clearInterval(playClock);window.Pip?.microphone?.('close','en-GB')
 document.body.classList.toggle('dark',!!p.dark)
 stop();back=backFn;main.innerHTML=s;scrollTo(0,0)
 nav.style.display=backFn?'none':'flex'
 nav.innerHTML=['Cesta','Učebna','Opakuj','Výzvy','Profil'].map((x,i)=>btn('<svg viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg>'+x,'go('+i+')',tab===i?'on':'')).join('')
}
function go(i){unlocked=false;reading=false;tab=i;[home,school,review,quests,profile][i]()}
function nativeBack(){if(back)back();else if(tab)go(0);else return false;return true}
function tile(num,title,sub,fn,done=false,active=false){
 return btn('<span class="num">'+(done?'✓':num)+'</span><span class="grow"><b>'+title+'</b><small>'+sub+'</small></span><span>›</span>',fn,'tile '+(done?'done':active?'active':''))
}
function nextLesson(){return course.findIndex((_,i)=>![0,1,2].every(j=>p.done['c'+i+'-'+j])||i%3===2&&!p.done['s'+Math.floor(i/3)])}
function resume(){level=p.world??Math.floor(Math.max(0,nextLesson())/12)}
function topic(i){
 reading=false;
 level=p.world=Math.floor(i/12);let c=course[i];origin=()=>topic(i)
 render(head(bands[level]+' · '+(i+1),'home()')+'<h1>'+c.title+'</h1><div class="card"><p>💡 '+c.tip+'</p></div><div class="path">'+['Objevuj','Poslouchej','Zkus to sám'].map((x,j)=>tile(j+1,x,['Kartičky a význam','Poslech a překlad','Skládání nebo psaní'][j],'lesson('+i+','+j+')',p.done['c'+i+'-'+j])).join('')+tile('✎','Diktát','Poslech a přesný zápis','challenge('+i+',0)',p.done['z'+i+'-0'])+tile('…','Chybějící slovo','Doplň větu podle překladu','challenge('+i+',1)',p.done['z'+i+'-1'])+'</div>'+vocab(c.items)+(i%3===2?btn('📖 Příběh','story('+Math.floor(i/3)+')','full primary'):''),home)
}
function vocab(list){return '<details class="card"><summary>Slovníček • '+list.length+'</summary>'+list.map(x=>'<div class="line" style="margin:12px 0">'+'<div>'+btn('EN','speak('+x.id+')','listen')+' '+btn('CZ','czech('+x.id+')','listen cz')+'</div>'+'<div>'+esc(x.en)+'<br><small>'+esc(x.cz)+'</small></div></div>').join('')+'</details>'}
function lesson(i,j){
 let c=course[i];start('c'+i+'-'+j,c.items,j===0?'show':j===1?'listen':'build',c.items,c.title)
}
function school(){
 let g=p.grade
 render('<h1>Učebna</h1>'+Academy()+'<p>Vyber ročník a procvičuj po pěti slovech.</p><select class="full" aria-label="Ročník" onchange="p.grade=+this.value;save();school()">'+Array.from({length:13},(_,i)=>'<option value="'+i+'" '+(i===g?'selected':'')+'>'+(i<9?i+1+'. třída ZŠ':i-8+'. ročník SŠ')+'</option>').join('')+'</select><div class="path">'+words.slice(g*8,g*8+8).concat(words[104+g]).map((w,j)=>{
 let a=j===8?104+g:g*8+j,n=Math.ceil(w.items.length/5),k=Array.from({length:n},(_,i)=>p.done['w'+a+'-'+i]).filter(Boolean).length
 return tile(j+1,w.title,k+' / '+n+' sad · '+w.items.length+' slov','pack('+a+')',k===n)
 }).join('')+'</div><h2>Další trénink</h2><div class="path">'+tile('🧩','Gramatika','48 úloh s vysvětlením','grammarHome()')+tile('✍️','Maturitní dílna','Vlastní text a mluvení','writing()')+ (p.extra?tile('📚','Banka vět','20 000 překladů • pro starší','bank(0)'):'')+'</div><input placeholder="Hledej česky nebo anglicky" oninput="lookup(this.value)"><div id="results"></div>')
}
function lookup(q){let a=items.filter(x=>(!x.by||p.extra)&&q.trim()&&(x.en+' '+x.cz).toLowerCase().includes(q.trim().toLowerCase())).slice(0,30);document.querySelector('#results').innerHTML=a.length?vocab(a).replace('<details','<details open'):'Žádná shoda'}
function pack(a){
 let w=words[a];origin=()=>pack(a)
 render(head('Slovíčka','school()')+'<h1>'+w.title+'</h1><div class="path">'+Array.from({length:Math.ceil(w.items.length/5)},(_,j)=>tile(j+1,w.items.slice(j*5,j*5+5).map(x=>esc(x.en)).join(' · '),'Naučit a vyzkoušet','wordRun('+a+','+j+')',p.done['w'+a+'-'+j])).join('')+'</div>'+vocab(w.items)+btn('Diktát • celá sada','dictate('+a+')','primary full'),school)
}
function wordRun(a,j){let w=words[a];start('w'+a+'-'+j,w.items.slice(j*5,j*5+5),'show',w.items,w.title)}
function dictate(a){let w=words[a];start('d'+a,w.items,'dict',w.items,w.title)}
function bank(page){
 origin=()=>bank(page)
 render(head('Banka vět','school()')+'<p>Pro starší studenty. Komunitní překlady Tatoeba prošly automatickým filtrem. Mohou obsahovat chyby a nevhodná témata. Pořadí je orientační.</p><div class="row">'+btn('‹','bank('+Math.max(page-1,0)+')')+'<select aria-label="Strana" onchange="bank(+this.value)">'+Array.from({length:200},(_,i)=>'<option value="'+i+'" '+(i===page?'selected':'')+'>'+(i*100+1)+' – '+(i*100+100)+'</option>').join('')+'</select>'+btn('›','bank('+Math.min(page+1,199)+')')+'</div><div class="path">'+Array.from({length:10},(_,i)=>{let j=page*10+i;return tile(i+1,esc(examples[j*10][0]),'10 vět • sestav překlad','sentenceRun('+j+')',p.done['e'+j])}).join('')+'</div>',school)
}
function sentenceRun(j){let list=Array.from({length:10},(_,i)=>index.get(10000+j*10+i));start('e'+j,list,'build',list,'Banka vět')}
function writing(){
 render(head('Maturitní dílna','school()')+workshop.map(([t,q,a],i)=>'<div class="card"><h2>'+t+'</h2><p>'+q+'</p><textarea placeholder="Odpověď nebo poznámky…" oninput="draft('+i+',this)">'+esc(p.draft[i]||'')+'</textarea><small>Slov • '+count(p.draft[i]||'')+'</small><details><summary>Vzor a vlastní kontrola</summary><p lang="en">'+a+'</p><p>Splnil jsi všechny části? Zkontroluj čas sloves a spojky. Zkus odpověď říct nahlas bez čtení.</p></details></div>').join(''),school)
}
function count(s){return s.trim()?s.trim().split(/\s+/).length:0}
function draft(i,el){p.draft[i]=el.value;save();el.nextElementSibling.textContent='Slov • '+count(el.value)}
function start(key,list,mode,pool,title){
 let queue=shuffle(list).map((x,i)=>({x,mode:mode==='show'?(i%2?'reverse':'pick'):mode==='mixed'?(x.by?'build':adapt(x)):mode}))
 if(mode==='show')queue=list.map(x=>({x,mode:'card'})).concat(queue)
 session={key,queue,pool,title,at:0,correct:0,total:0,bonus:0}
 ask()
}
const attr=x=>x.by?'<details><summary>Autoři překladu</summary><small>'+esc(x.by)+' · www.manythings.org/anki · CC BY 2.0 FR</small></details>':''
function ask(){
 let s=session
 if(s.at>=s.queue.length)return finish()
 let {x,mode}=s.queue[s.at],en=esc(x.en),cz=esc(x.cz)
 scene={x,mode,locked:false,chosen:[],tokens:[],hint:false}
 let html=head(s.title,'origin()')+bar(s.at,s.queue.length)+'<div class="row"><small>Krok '+(s.at+1)+' z '+s.queue.length+'</small><small>⭐ '+s.bonus+'</small></div><div class="center">'
 if(mode==='card'){
 html+='<div class="card"><div class="big">'+art(x)+'</div><div class="word" lang="en">'+en+'</div><h2>'+cz+'</h2>'+sound(x.id,true)+'</div>'+btn('Už vím ›','advance()','primary full')
 }else{
 if(mode==='build'&&x.en.split(' ').length===1)mode=scene.mode='type'
 let title={pick:'Co to znamená?',reverse:'Jak se řekne…',listen:'Co slyšíš?',type:'Napiš anglicky',dict:'Napiš, co slyšíš',build:'Sestav anglickou větu'}[mode]
 html+='<h2 style="margin-top:24px">'+title+'</h2><div class="card">'+(mode==='pick'?'<div class="word">'+en+'</div>'+sound(x.id):mode==='listen'||mode==='dict'?sound(x.id)+'<details ontoggle="if(this.open)scene.hint=true"><summary>Přepis</summary>'+en+'</details>':'<div class="word">'+cz+'</div>'+czBtn(x.id))+'</div>'
 if(mode==='build'){
 scene.tokens=shuffle(x.en.split(' '))
 html+='<div id="slot" class="slot"></div><div id="bank"></div>'+btn('Zkontrolovat','gradeAnswer()','primary full')+btn('Nápověda','hint()','link')
 }else if(mode==='type'||mode==='dict'){
 html+='<input id="entry" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Odpověď…" onkeydown="if(event.key===\'Enter\')gradeAnswer()">'+btn('Zkontrolovat','gradeAnswer()','primary full')+btn('Nápověda','hint()','link')
 }else{
 let opts=[x]
 for(let y of shuffle(s.pool)){if(opts.length===3)break;if(!opts.some(z=>z.en===y.en||z.cz===y.cz))opts.push(y)}
 html+=shuffle(opts).map(y=>btn(esc(mode==='reverse'?y.en:y.cz),'gradeAnswer('+y.id+')','choice')).join('')
 }
 html+='<div id="hint"></div><div id="feedback" aria-live="polite"></div>'
 }
 render(html+'</div>',origin)
 if(mode==='build')tokens()
 if(p.sound){if(['pick','card','listen','dict'].includes(mode))speak(x.id,false,mode==='card');else if(p.translate!==false)czech(x.id)}
}
function hint(){scene.hint=true;document.querySelector('#hint').textContent=scene.x.en}
function tokens(){
 let {chosen,tokens}=scene
 document.querySelector('#slot').innerHTML=chosen.map((j,i)=>btn(esc(tokens[j]),'take('+i+',true)','chip')).join('')||'<small>Klepej na slova ve správném pořadí</small>'
 document.querySelector('#bank').innerHTML=tokens.map((t,i)=>chosen.includes(i)?'':btn(esc(t),'take('+i+')','chip')).join('')
}
function take(i,remove){if(scene.locked)return;if(remove)scene.chosen.splice(i,1);else scene.chosen.push(i);tokens()}
const norm=t=>t.toLowerCase().replace(/’/g,"'").replace(/[.,!?]/g,'').trim().replace(/\s+/g,' ')
function gradeAnswer(id){
 if(scene.locked)return
 let {x,mode,chosen,tokens,hint}=scene
 let val=mode==='build'?chosen.map(j=>tokens[j]).join(' '):document.querySelector('#entry')?.value
 if(id==null&&!val?.trim())return
 let match=id!=null?Number(id===x.id):evaluateWord(x.en,val,mode)
 let ok=!!match
 chime(ok)
 scene.locked=true
 let s=session,d=record(),prev=p.due[x.id]?.n||0
 d.total++;s.total++
 if(ok){d.right++;s.correct++;if(!hint){d.xp+=5;s.bonus+=5;if(['listen','dict'].includes(mode))d.listen++;if(s.key==='review')d.review++}}
 let n=ok&&!hint?Math.min(6,prev+1):0
 p.due[x.id]={n,next:day()+[0,1,3,7,14,30,60][n]}
 
 if(!n&&!s.queue[s.at].retry)s.queue.push({x,mode,retry:true})
 save()
 document.querySelectorAll('.choice,.chip,main .primary,#entry').forEach(b=>b.disabled=true)
 let out=document.querySelector('#feedback')
 out.innerHTML='<div class="'+(ok?'good':'bad')+'"><h2>'+pip(ok?'win':'oops')+(match===2?'Malý překlep. Vzor najdeš níže.':ok?(hint?'S nápovědou ✓':'Výborně! +5 ⭐'):'Zkusíme to znovu')+'</h2><p>'+esc(x.en)+'<br>'+esc(x.cz)+'</p>'+sound(x.id,true)+(!ok&&x.id<288?'<p>'+esc(course[Math.floor(x.id/6)].tip)+'</p>':'')+attr(x)+'</div>'+btn('Pokračovat ›','advance()','primary full')
 out.scrollIntoView({block:'end'})
 stop();if(p.sound)speak(x.id,false,true)
}
function advance(){session.at++;ask()}
function finish(){
 let s=session,pass=s.correct>=s.total*.7
 if(pass){record().lessons++;if(s.key!=='review')p.done[s.key]=true}
 save()
 let next=''
 if(pass&&s.key.startsWith('z'))next='challenge('+s.key.slice(1).split('-')[0]+',1)'
 if(pass&&s.key.startsWith('f')){
 let n=+s.key.slice(1)
 if(n%40!==39)next='phraseRun('+(n+1)+')'
 }
 if(pass&&s.key.startsWith('c')){
 let [a,j]=s.key.slice(1).split('-').map(Number)
 next=j<2?'lesson('+a+','+(j+1)+')':a%3===2?'story('+Math.floor(a/3)+')':'topic('+(a+1)+')'
 }
 render('<div class="center card"><img width="148" src="pip.svg"><h1>'+(pass?'Skvělá práce!':'Ještě kousek!')+'</h1><p>Správně '+s.correct+' z '+s.total+' • +'+s.bonus+' ⭐</p><p>'+(pass?'Pokrok je uložený.':'Pro splnění potřebuješ 70 %.')+'</p>'+(next?btn('Další krok ›',next,'primary full'):'')+btn('Zpět na přehled','origin()','full choice')+'</div>',origin)
}
function story(i,listen=false){
 let x=stories[i];if(!reading&&i<16)level=p.world=Math.floor(i/4);scene={locked:false}
 window.returnStory=()=>{if(reading)return libraryRoom(Math.floor(i/20));home()}
 render(head('Příběh '+(i+1),'returnStory()')+'<h1>'+x.title+'</h1>'+btn(listen?'Ukázat text':'Skrýt text a poslouchat','story('+i+','+!listen+')','link')+'<div class="card">'+(listen?'':'<p lang="en">'+esc(x.en)+'</p>')+sound(x.id)+'</div><h2>'+x.q+'</h2>'+shuffle([x.a,x.b,x.c]).map(a=>btn(esc(a),'storyAnswer('+i+','+(a===x.a)+','+listen+')','choice')).join('')+'<div id="feedback"></div>',returnStory)
 if(listen)speak(x.id)
}
function storyAnswer(i,ok,listen){
 if(scene.locked)return;scene.locked=true;let d=record();d.total++
 if(ok){p.done['s'+i]=true;d.xp+=10;d.lessons++;d.right++;if(listen)d.listen++}
 save();let el=document.querySelector('#feedback')
 el.innerHTML='<div class="'+(ok?'good':'bad')+'">'+(ok?'Správně! +10 ⭐ ':'Podívej se ještě jednou. ')+stories[i].why+'</div>'+btn(ok?'Zpět':'Zopakovat',ok?'returnStory()':'story('+i+')','primary full');el.scrollIntoView()
}
function review(){
 let a=due(),n=Object.keys(p.due).filter(k=>!index.get(+k)?.by||p.extra).length
 origin=review
 render('<h1>Opakování</h1><div class="card center"><img width="118" src="pip.svg"><h2>'+a.length+' k procvičení</h2><p>Po správné odpovědi si dáme pauzu na 1, 3, 7, 14, 30 a nakonec 60 dní. Chyby mají přednost.</p>'+btn('Procvičit až 10','mix(true)','primary full',a.length?'':'disabled')+'</div>'+btn('Náhodný mix • '+n+' známých','mix(false)','full choice',n?'':'disabled')+vocab(a.slice(0,30))+assistantReview())
}
function mix(d){let a=(d?due():shuffle(Object.keys(p.due).map(k=>index.get(+k)).filter(x=>!x.by||p.extra))).slice(0,10);start('review',a,'mixed',a.concat(all.slice(0,20)),'Opakování')}
function quests(){
 let d=record(),week=Object.entries(p.days).filter(([k,v])=>+k>=monday()&&+k<=day()&&v.xp),sum=k=>week.reduce((a,[_,v])=>a+v[k],0)
 const goal=(t,n,m)=>'<div class="row"><b>'+t+'</b><span>'+(n>=m?'✅ ': '')+Math.min(n,m)+' / '+m+'</span></div>'+bar(n,m)
 let medals=[['🚀',xp()>=5],['🎧',d.listen>=3],['🌟',xp()>=100],['🧭',Object.keys(p.done).length>=10],['🏕️',streak()>=3],['🏅',xp()>=500],['🦊',Object.keys(p.due).length>=100],['🏆',nextLesson()<0]]
 render('<h1>Výzvy</h1>'+btn('Pipův šatník • '+coins()+' mincí','shop()','choice')+medals.map((m,i)=>p.done['exit'+i]?btn('🏅 '+m+' • Diplom','diploma('+i+')','choice'):'').join('')+'<h2>Dnes</h2><div class="card">'+goal('⭐ Hvězdy',d.xp,p.goal||30)+goal('🎧 Poslech',d.listen,3)+goal('📕 Hotové lekce',d.lessons,2)+'</div><h2>Tento týden</h2><div class="card">'+goal('☀️ Dny s učením',week.length,5)+goal('📚 Lekce',sum('lessons'),10)+goal('🧠 Opakované položky',sum('review'),15)+'</div><h2>Samolepky</h2><div class="card">'+medals.map(([m,b])=>'<span class="stamp" style="opacity:'+(b?1:.18)+'">'+m+'</span>').join('')+'<small>První hvězdy · 3 poslechy dnes · 100 ⭐ · 10 různých lekcí · série 3 dní · 500 ⭐ · 100 položek · celá cesta</small></div>')
}
function profile(){
 let days=Object.values(p.days),sum=k=>days.reduce((a,v)=>a+v[k],0)
 render('<h1>Moje posádka</h1>'+db.kids.map((k,i)=>btn((i===db.active?'✅ ':'')+esc(k.name),'switchKid('+i+')','choice')).join('')+'<input id="name" maxlength="24" placeholder="Přezdívka"><div class="row">'+btn('Přidat dítě','kid(true)','primary')+btn('Přejmenovat','kid(false)')+'</div>'+btn('Pro rodiče • přehled a zálohy','familyGate()','choice')+btn(p.dark?'Světlý režim':'Tmavý režim','p.dark=!p.dark;save();profile()','choice')+btn(p.fx===false?'Zapnout zvuky':'Vypnout zvuky','p.fx=p.fx===false;save();profile()','choice')+speechPanel()+'<details class="card"><summary>O aplikaci a zdroje</summary><p>Angličtínek 1.0.0 · MIT<br>Hlasy ze systémové syntézy řeči. Písmo Nunito (OFL). Banka vět z Tatoeba přes www.manythings.org/anki. CC BY 2.0 FR, creativecommons.org/licenses/by/2.0/fr/. Autoři jsou uvedeni u odpovědí. Jde o výukovou pomůcku bez certifikace.</p></details>')
}
function switchKid(i){unlocked=false;db.active=i;p=db.kids[i];save();resume();go(0)}
function kid(add){let n=document.querySelector('#name').value.trim();if(!n)return;if(add){db.kids.push(fresh(n));switchKid(db.kids.length-1)}else{p.name=n;save();profile()}}
resume();home()
function backupPanel(){
 return '<div class="card"><h2>Banka vět pro starší</h2><p>20 000 komunitních překladů. Výběr je automatický a může obsahovat chyby nebo nevhodné výrazy. Po zapnutí bude dostupný v Učebně tohoto profilu.</p>'+btn(p.extra?'Skrýt banku':'Zapnout banku','p.extra=!p.extra;save();family()','choice')+'</div><div class="card"><h2>Přenos postupu</h2><p>Uloží všechny profily i rozepsané odpovědi. Při načtení se přidají jako nové profily.</p>'+btn('Uložit JSON','backupFile()','full primary')+btn('Načíst zálohu','loadBackup()','full choice')+'<input type="file" id="backup" hidden accept=".json" onchange="readBackup(this)"><p id="backupMsg"></p></div>'
}
function backupFile(){
 let text=JSON.stringify(db)
 if(window.Pip)return Pip.exportData(text)
 let a=document.createElement('a');a.download='Anglictinek.json';a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function loadBackup(){if(window.Pip)Pip.importData();else document.querySelector('#backup').click()}
function readBackup(el){let file=el.files[0];if(!file)return;let r=new FileReader();r.onload=()=>restore(r.result);r.readAsText(file)}
function restore(text){
 try{
 let b=JSON.parse(text)
 if(!Array.isArray(b.kids)||!b.kids.length||text.length>5000000)throw Error()
 const valid=v=>Number.isSafeInteger(v)&&v>=0&&v<1e8
 const kids=b.kids.map(k=>{
 if(typeof k.name!=='string'||k.name.length>24||!valid(k.grade)||k.grade>12)throw Error()
 let a=fresh(k.name);a.grade=k.grade;a.sound=!!k.sound;a.translate=k.translate!==false
 a.extra=!!k.extra;a.dark=!!k.dark;a.fx=k.fx!==false;a.goal=[15,30,50,80,100].includes(k.goal)?k.goal:30
 a.gear=[1,2,3,4].filter(i=>Array.isArray(k.gear)&&k.gear.includes(i));a.suit=a.gear.includes(k.suit)?k.suit:0
 if(valid(k.world)&&k.world<4)a.world=k.world
 a.weak={};a.rounds={}
 for(let i=0;i<10;i++){if(valid(k.weak?.[i]))a.weak[i]=k.weak[i];if(valid(k.rounds?.[i]))a.rounds[i]=k.rounds[i]%20}
 a.accent=k.accent==='en-US'?'en-US':'en-GB'
 if([.78,.91,1,1.1].includes(k.rate))a.rate=k.rate
 for(let f of ['enVoice','csVoice'])if(typeof k[f]==='string')a[f]=k[f].slice(0,200)
 for(let [key,v] of Object.entries(k.done))if(/^(?:[cwdsegfrmtz]|box|exit)\d+(-\d+)?$/.test(key)&&v===true)a.done[key]=true
 for(let [key,v] of Object.entries(k.days)){
 if(!/^\d+$/.test(key))throw Error()
 let o=a.days[key]={}
 for(let f of ['lessons','listen','xp','total','review','right']){if(!valid(v[f]))throw Error();o[f]=v[f]}
 }
 for(let [key,v] of Object.entries(k.due)){
 if(!index.get(+key)?.cz||!valid(v.n)||v.n>6||!valid(v.next))throw Error()
 a.due[+key]={n:v.n,next:v.next}
 }
 for(let i=0;i<workshop.length;i++)if(typeof k.draft[i]==='string')a.draft[i]=k.draft[i]
 return a
 })
 let next={active:db.kids.length,kids:db.kids.concat(kids)}
 localStorage.setItem('pip1',JSON.stringify(next));db=next;p=kids[0];resume();family()
 document.querySelector('#backupMsg').textContent='Přidáno profilů: '+kids.length
 }catch(e){document.querySelector('#backupMsg').textContent='Záloha je neplatná nebo příliš velká.'}
}
