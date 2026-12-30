// Every utterance has a unique ID so interrupted speech cannot start a stale translation.
let speechSerial=0,activeSpeech=null,speechTimer
function stop(){
 activeSpeech=null
 clearTimeout(speechTimer)
 if(window.Pip)Pip.stop()
 else window.speechSynthesis?.cancel()
}
function voices(){
 if(window.Pip)return JSON.parse(Pip.voices())
 return window.speechSynthesis?.getVoices().map(v=>[v.name,v.lang])||[]
}
function speechDone(id,ok){
 if(!activeSpeech||id!==activeSpeech.id)return
 let {next,lang}=activeSpeech
 activeSpeech=null
 if(!ok){
  let note=document.getElementById('voiceError')
  if(!note){note=document.createElement('div');note.id='voiceError';note.className='bad';note.role='status';main.prepend(note)}
  note.innerHTML='Nedaří se přehrát '+(lang==='cs'?'český':'anglický')+' hlas. '+(window.Pip?'Stáhni hlas v nastavení syntézy řeči. '+btn('Nastavení řeči','Pip.settings()','link'):'Zkontroluj hlasy v prohlížeči.')
  note.scrollIntoView({block:'nearest'})
  return
 }
 if(next)speechTimer=setTimeout(next,520)
}
function utter(text,lang,slow=false,next=null){
 let id=String(++speechSerial)
 let locale=lang==='cs'?'cs-CZ':p.accent||'en-GB'
 let rate=slow?0.65:lang==='cs'?0.96:p.rate||0.91
 let name=p[lang+'Voice']||''
 activeSpeech={id,next,lang}
 if(window.Pip){Pip.say(text,locale,name,rate,id);return}
 if(!window.speechSynthesis)return speechDone(id,false)
 let u=new SpeechSynthesisUtterance(text)
 let list=speechSynthesis.getVoices().filter(v=>v.lang.split(/[-_]/)[0]===lang)
 let voice=list.find(v=>v.name===name)||list.find(v=>v.lang===locale)||list[0]
 if(voice)u.voice=voice
 u.lang=voice?.lang||locale;u.rate=rate
 u.onend=()=>speechDone(id,true);u.onerror=()=>speechDone(id,false)
 speechSynthesis.speak(u)
}
const spokenCz=x=>x.cz.replace(/\s*\([^)]*\)/g,'').trim()
function speak(id,slow=false,pair=false){
 stop()
 let x=index.get(id)||stories[id-288]
 utter(x.en,'en',slow,pair&&x.cz&&p.translate!==false?()=>utter(spokenCz(x),'cs'):null)
}
function czech(id){stop();utter(spokenCz(index.get(id)),'cs')}
function sample(lang){stop();utter(lang==='en'?'Hello! My name is Pip. Let’s learn English together.':'Ahoj! Jmenuji se Pip. Pojďme se společně učit anglicky.',lang)}
function sound(id,pair=false){
 return '<div class="line wrap sounds">'+btn('🔊 EN','speak('+id+')','listen')+btn('🐢 Pomalu','speak('+id+',true)','listen')+(pair?czBtn(id):'')+'</div>'
}
function czBtn(id){return btn('🔊 CZ','czech('+id+')','listen cz')}
function voiceOptions(){
 let available=voices()
 return ['en','cs'].map(lang=>{
 let list=(available||[]).filter(v=>v[1].split(/[-_]/)[0]===lang)
 let label=lang==='cs'?'Čeština':'Angličtina'
 return '<label>'+label+'<select class="full" onchange="setVoice(\''+lang+'Voice\',this.value)"><option value="">Automatický výběr</option>'+list.map(([name,tag])=>'<option value="'+esc(name)+'" '+(p[lang+'Voice']===name?'selected':'')+'>'+esc(tag+' · '+name)+'</option>').join('')+'</select></label>'+(available===null?'<small>Hledám hlasy…</small>':window.Pip&&!list.length?'<p>Chybí offline hlas. Přidej ho v nastavení řeči.</p>':'')+btn('🔊 Vyzkoušet • '+label,"sample('"+lang+"')",'listen full')
 }).join('')
}
function refreshVoices(){let el=document.getElementById('voices');if(el)el.innerHTML=voiceOptions()}
window.speechSynthesis?.addEventListener('voiceschanged',refreshVoices)
function setVoice(key,value){stop();p[key]=value;save()}
function speechPanel(){
 return '<div class="card"><h2>Hlasy a výslovnost</h2>'+btn((p.sound?'✓ ':'○ ')+'Automatické čtení','setVoice(\'sound\',!p.sound);this.textContent=(p.sound?\'✓ \':\'○ \')+\'Automatické čtení\'','listen full')+btn((p.translate!==false?'✓ ':'○ ')+'Po angličtině číst překlad','setVoice(\'translate\',p.translate===false);this.textContent=(p.translate?\'✓ \':\'○ \')+\'Po angličtině číst překlad\'','listen full')+
 '<p>Na kartičkách a po odpovědi uslyšíš nejdřív angličtinu, potom češtinu.</p><label>Preferovaný přízvuk<select class="full" onchange="setVoice(\'accent\',this.value);setVoice(\'enVoice\',\'\');refreshVoices()"><option value="en-GB">Britský</option><option value="en-US" '+(p.accent==='en-US'?'selected':'')+'>Americký</option></select></label><label>Tempo angličtiny<select class="full" onchange="setVoice(\'rate\',+this.value)">'+[[.78,'Pomalejší'],[.91,'Výukové'],[1,'Běžné'],[1.1,'Svižné']].map(([n,t])=>'<option value="'+n+'" '+((p.rate||.91)===n?'selected':'')+'>'+t+'</option>').join('')+'</select></label><div id="voices">'+voiceOptions()+'</div>'+btn('Zastavit přehrávání','stop()','link')+(window.Pip?btn('Nastavení řeči v telefonu','Pip.settings()','choice'):'')+'</div>'
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
