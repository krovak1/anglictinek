let period=7,unlocked=false
function familyGate(){
 let has=!!localStorage.getItem('parentPin')
 if(unlocked||!has)return family()
 render(head('Pro rodiče','go(4)')+'<input type="password" maxlength="8" inputmode="numeric" id="pin" placeholder="Rodičovský PIN">'+btn('Odemknout','checkPin()','primary full')+'<p id="msg"></p>',()=>go(4))
}
async function pinHash(value){
 const data=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('Anglictinek/'+value))
 return Array.from(new Uint8Array(data)).join('.')
}
async function checkPin(){
 let el=document.querySelector('#pin')
 if(await pinHash(el.value)===localStorage.getItem('parentPin')){unlocked=true;family()}
 else document.querySelector('#msg').textContent='Nesprávný PIN.'
}
async function newPin(){
 let n=document.querySelector('#pin').value
 if(!/^\d{4,8}$/.test(n)){document.querySelector('#msg').textContent='Použij 4 až 8 číslic.';return}
 if(!window.crypto?.subtle){document.querySelector('#msg').textContent='PIN vyžaduje novější WebView.';return}
 localStorage.setItem('parentPin',await pinHash(n));unlocked=false;go(4)
}
function family(){
 let active=Object.entries(p.days).filter(([k])=>day()-k>=0&&day()-k<period)
 const sum=k=>active.reduce((a,[,d])=>a+d[k],0)
 let n=period===365?12:period===30?10:period,values=Array(n).fill(0)
 active.forEach(([k,d])=>values[n-1-Math.floor((day()-k)*n/period)]+=d.xp)
 let max=Math.max(1,...values)
 render(head('Pro rodiče','go(4)')+'<h2>'+esc(p.name)+'</h2><div class="shortcuts">'+[1,7,30,365].map((x,i)=>btn(['Dnes','7 dní','30 dní','Rok'][i],'period='+x+';family()',period===x?'selected':'')).join('')+'</div><div class="card"><h3>'+sum('xp')+' ⭐ · '+sum('lessons')+' lekcí</h3><div class="chart">'+values.map(x=>'<div style="height:'+Math.max(3,x*100/max)+'%"><small>'+x+'</small></div>').join('')+'</div><small>Hvězdy od nejstarších po dnešek. Sloupec představuje '+(period===365?'30 až 31 dní':period===30?'3 dny':'1 den')+'.</small><p>Správně '+sum('right')+' z '+sum('total')+' pokusů · poslech '+sum('listen')+'</p></div><div class="card"><label>Denní cíl ve hvězdách<select class="full" onchange="p.goal=+this.value;save()">'+[15,30,50,80,100].map(x=>'<option '+((p.goal||30)===x?'selected':'')+'>'+x+'</option>').join('')+'</select></label>'+btn('Pracovní list • uložit jako PDF','worksheet()','choice')+'</div>'+inventory()+backupPanel()+'<div class="card"><h2>Rodičovský PIN</h2><p>Jednoduchý zámek nabídky na tomto zařízení. PIN se nezálohuje.</p><input type="password" id="pin" maxlength="8" inputmode="numeric" placeholder="Nový PIN"><p id="msg"></p>'+btn('Uložit a zamknout','newPin()','choice')+(localStorage.getItem('parentPin')?btn('Zrušit PIN',"localStorage.removeItem(\'parentPin\');go(4)",'choice'):'')+'</div>',()=>go(4))
}
function inventory(){
 let list=Object.keys(p.due).filter(k=>+k>=500&&+k<10000&&p.due[k].n>=3).map(k=>index.get(+k))
 return '<div class="card"><h3>Upevněná slovíčka • '+list.length+'</h3><p>Alespoň tři správné odpovědi za sebou bez nápovědy.</p>'+vocab(list)+'</div>'
}
function worksheet(){
 let g=p.grade,ar=shuffle(words.slice(g*8,g*8+8).flatMap(w=>w.items)).slice(0,12)
 render('<div class="noPrint">'+head('Pracovní list','familyGate()')+btn('Tisk / uložit PDF','printPage()','primary full')+'</div><div class="sheet"><h1>Angličtínek • '+esc(p.name)+'</h1><h3>Přelož do angličtiny</h3>'+ar.map((x,j)=>'<p>'+(j+1)+'. '+esc(x.cz)+' ................................................</p>').join('')+'<h3>Slovní banka</h3><p>'+shuffle(ar).map(x=>esc(x.en)).join(' • ')+'</p></div>',familyGate)
}
function diploma(i){
 render('<div class="noPrint">'+head('Diplom','go(3)')+btn('Tisk / uložit PDF','printPage()','primary full')+'</div><div class="sheet center"><img width="150" src="pip.svg"><h1>Diplom • '+bands[i]+'</h1><h2>'+esc(p.name)+'</h2><p>Za úspěšné dokončení zkoušky v aplikaci Angličtínek.</p><h1>🏅 '+medals[i]+'</h1></div>',()=>go(3))
}
function printPage(){if(window.Pip)Pip.printSheet();else window.print()}
function assistantReview(){
 let list=Object.keys(p.due).filter(k=>p.due[k].n<2&&(!index.get(+k)?.by||p.extra)).map(k=>index.get(+k)).filter(Boolean)
 let weak=rules.map((name,i)=>({name,i,n:p.weak?.[i]||0})).filter(x=>x.n).sort((a,b)=>b.n-a.n)
 return '<div class="card"><h3>Ještě procvičit • '+list.length+'</h3>'+vocab(list.slice(0,30))+weak.slice(0,3).map(x=>btn(x.name+' · '+x.n+' chyb','drill('+x.i+')','choice')).join('')+'</div>'
}
function chime(ok){
 if(p.fx===false||!window.AudioContext)return
 try{
 const ac=window.bell||(window.bell=new AudioContext()),t=ac.currentTime
 ac.resume()
 let osc=ac.createOscillator(),gain=ac.createGain()
 osc.type='sine';osc.frequency.setValueAtTime(ok?610:300,t);osc.frequency.exponentialRampToValueAtTime(ok?1050:240,t+.11)
 gain.gain.setValueAtTime(.043,t);gain.gain.exponentialRampToValueAtTime(.0001,t+.2)
 osc.connect(gain);gain.connect(ac.destination);osc.start();osc.stop(t+.21)
 }catch(e){}
}
