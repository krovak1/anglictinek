const grammar=`
I ___ ten years old.|am|is|are|Po I použij am.
My sister ___ two cats.|has|have|having|Ve třetí osobě jednotného čísla se have změní na has.
Can Ben ___ a bike?|ride|rides|riding|Po can patří základní tvar.
There ___ three books on the table.|are|is|am|Three books je množné číslo.
I eat ___ apple every day.|an|a|two|Apple začíná samohláskovým zvukem.
We meet ___ Monday.|on|in|at|Před dnem v týdnu stojí on.
School starts ___ eight o'clock.|at|on|to|U přesného času použij at.
How ___ oranges do you need?|many|much|long|Pomeranče můžeme počítat po kusech.
___ she play tennis every week?|Does|Do|Is|V otázce u she stojí does a základní tvar slovesa.
Listen! The birds ___ singing.|are|is|do|Právě probíhající děj potřebuje tvar slovesa být.
These are ___ shoes. They belong to me.|my|me|mine|Před podstatným jménem potřebuješ my.
The children ___ not hungry.|are|is|am|Children označuje více dětí.
We ___ to the zoo last Saturday.|went|go|gone|Last Saturday označuje ukončenou minulost.
Did you ___ the film?|enjoy|enjoyed|enjoying|Minulost už označuje did.
I was reading when the phone ___.|rang|rung|ring|Krátká událost přerušila čtení.
They ___ playing chess at five yesterday.|were|was|are|K they patří v minulosti were.
Our bus is ___ than yours.|slower|slowest|slow|Than signalizuje druhý stupeň.
It was the ___ day of the year.|hottest|hotter|hotly|Vybíráme jeden den ze všech, proto třetí stupeň.
There is not ___ milk left.|much|many|a few|Milk je nepočitatelné.
I would like ___ a table for two.|to book|booking|book|Po would like následuje infinitiv s to.
You ___ touch the exhibits. It is forbidden.|must not|do not have to|may|Zákaz vyjádříš pomocí must not.
Look at the clouds! It is going ___ rain.|to|for|at|Pro předpověď podle toho, co vidíš, zkus be going to.
Have you ever ___ a horse?|ridden|rode|ride|Po have potřebuješ třetí tvar ride.
How about ___ a picnic?|having|have|to have|Po předložce about použij ing.
I have lived here ___ 2020.|since|for|during|Rok udává začátek období.
They have known each other ___ ten years.|for|since|from|Ten years je délka trvání.
If it ___ tomorrow, we will cancel the match.|rains|will rain|rained|V podmínce o skutečné budoucnosti použij přítomný čas.
If I ___ you, I would ask for help.|were|am|will be|Při hypotetické radě je běžné If I were you.
The woman ___ lives upstairs is a pilot.|who|where|whose|Doplňujeme podmět vedlejší věty o osobě.
This is the village ___ my mother grew up.|where|who|whose|Odkazujeme na místo děje.
The windows were ___ last week.|replaced|replace|replacing|V trpném rodě použij třetí tvar slovesa.
She asked me where I ___.|lived|did live I|do I live|Nepřímá otázka má oznamovací pořadí slov.
I look forward to ___ you.|meeting|meet|met|To je zde předložka, patří za ni tvar s ing.
By the time I got there, the train had already ___.|left|leave|leaving|Po had použij třetí tvar.
___ the rain, they continued walking.|Despite|Although|Because|Za despite může následovat přímo podstatné jméno.
We stayed inside ___ it was raining.|because|because of|despite|Because uvádí větu s podmětem a slovesem.
I wish I ___ more time to read.|had|have|will have|Přání o jiné přítomnosti má po wish minulý tvar.
He suggested ___ by train.|travelling|to travel|travel|Suggest se pojí s tvarem na ing.
You won't pass ___ you practise.|unless|despite|during|Unless znamená pokud ne.
My brother is interested ___ science.|in|on|to|Pamatuj si spojení interested in.
The box was ___ heavy for me to lift.|too|enough|many|Příliš těžký vyjádříme pomocí too heavy.
She isn't old ___ to drive.|enough|too|such|Enough stojí za přídavným jménem.
Could you tell me what time ___?|the train leaves|does the train leave|leaves the train|Po zdvořilém úvodu použij oznamovací slovosled.
The exam was easier ___ I had expected.|than|as|that|Po druhém stupni při porovnání použij than.
Neither of the answers ___ correct yesterday.|was|be|is|Neither zde bereme jako jednotné číslo, yesterday označuje minulost.
We used ___ near the sea when I was little.|to live|living|live|Used to popisuje minulý zvyk nebo stav.
I would rather ___ at home tonight.|stay|to stay|staying|Po would rather je infinitiv bez to.
She has been ___ for two hours and still hasn't finished.|studying|study|studied|Děj pokračuje. Použij předpřítomný průběhový čas.
`.trim().split('\n').map(l=>l.split('|'))
function grammarHome(){
 render(head('Gramatika','school()')+'<p>Vyber správný výraz do věty. Pip ti po každém kroku vysvětlí proč.</p><div class="path">'+['A1 • První věty','A2 • Časy a porovnání','B1 • Souvislosti','B1 • Před maturitou'].map((t,i)=>tile(i+1,t,'12 otázek','grammarQuiz('+i+')',p.done['g'+i])).join('')+'</div>',school)
}
function grammarQuiz(i){
 let list=shuffle(grammar.slice(i*12,i*12+12)),at=0,score=0,locked=false
 const show=()=>{
 locked=false
 let [q,a,b,c]=list[at]
 render(head('Gramatika','grammarHome()')+bar(at,12)+'<small>'+(at+1)+' / 12</small><div class="card word">'+esc(q)+'</div>'+shuffle([a,b,c]).map(v=>btn(esc(v),'quizPick('+(v===a)+')','choice')).join('')+'<div id="feedback"></div>',grammarHome)
 }
 window.quizPick=ok=>{
 if(locked)return;locked=true
 let [q,a,b,c,why]=list[at],d=record()
 d.total++
 if(ok){d.right++;d.xp+=5;score++}
 at++
 if(at===12&&score>=9){d.lessons++;p.done['g'+i]=true}
 save()
 let el=document.querySelector('#feedback')
 el.innerHTML='<div class="'+(ok?'good':'bad')+'"><h2>'+(ok?'Výborně! +5 ⭐':'Správná odpověď • '+a)+'</h2><p>'+esc(q.replace('___',a))+'</p>'+why+'</div>'+(at===12?'<h2>'+score+' / 12 · '+(score>=9?'Splněno':'Cíl je 9 správně')+'</h2>':'')+btn('Pokračovat',at===12?'grammarHome()':'quizNext()','primary full')
 el.scrollIntoView()
 }
 window.quizNext=show;show()
}
