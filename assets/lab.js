'use strict'
// Stable ids above the community sentence range. Czech complements already carry their case.
const pairs=s=>s.split(',').map(p=>p.split('='))
const units=[
['Svačina','an apple=jablko,a pear=hrušku,a banana=banán,an orange=pomeranč,a peach=broskev,a sandwich=sendvič,a biscuit=sušenku,a muffin=muffin,a carrot=mrkev,a plum=švestku,a tomato=rajče,a pancake=palačinku,a slice of bread=krajíc chleba,a strawberry=jahodu,a piece of cake=kousek dortu,a cherry=třešeň,a bread roll=rohlík,a grape=kuličku hroznového vína,a rice cake=rýžový chlebíček,a lemon=citron','buy=koupit,bring=přinést,cut up=nakrájet,taste=ochutnat,draw=nakreslit,pack=zabalit,find=najít,choose=vybrat,share=rozdělit si,photograph=vyfotit'],
['Školní taška','the ruler=pravítko,the pencil=tužku,the pen=pero,the notebook=sešit,the book=knihu,the map=mapu,the eraser=gumu,the pencil case=penál,the dictionary=slovník,the sharpener=ořezávátko,the key=klíč,the folder=složku,the marker=fix,the glue stick=lepicí tyčinku,the envelope=obálku,the paintbrush=štětec,the calculator=kalkulačku,the compass=kružítko,the timetable=rozvrh,the workbook=pracovní sešit','borrow=půjčit si,return=vrátit,find=najít,bring=přinést,carry=nést,pack=zabalit,put away=uklidit,use=použít,replace=vyměnit,look for=hledat'],
['Zvířata','a rabbit=králíka,a dog=psa,a cat=kočku,a horse=koně,a pig=prase,a goat=kozu,a sheep=ovci,a cow=krávu,a duck=kachnu,a hen=slepici,a mouse=myš,a pony=poníka,a parrot=papouška,a hamster=křečka,a turtle=želvu,a frog=žábu,a fish=rybu,a donkey=osla,a goose=husu,a guinea pig=morče','see=vidět,draw=nakreslit,paint=namalovat,photograph=vyfotit,watch=pozorovat,feed=nakrmit,look after=starat se o,find=najít,recognise=poznat,describe=popsat'],
['Šatník','a hat=klobouk,a cap=kšiltovku,a scarf=šálu,a jacket=bundu,a coat=kabát,a skirt=sukni,a shirt=košili,a dress=šaty,a jumper=svetr,a belt=pásek,a tie=kravatu,a T-shirt=tričko,a raincoat=pláštěnku,a uniform=uniformu,a hoodie=mikinu s kapucí,a costume=kostým,a cardigan=zapínací svetr,a vest=tílko,a swimsuit=plavky,a winter coat=zimní kabát','wear=nosit,buy=koupit,choose=vybrat,try on=vyzkoušet si,take off=svléknout,put on=obléct si,pack=zabalit,design=navrhnout,borrow=půjčit si,order=objednat'],
['Ve městě','the museum=muzeum,the station=nádraží,the bank=banku,the school=školu,the library=knihovnu,the theatre=divadlo,the park=park,the cinema=kino,the town hall=radnici,the hotel=hotel,the hospital=nemocnici,the supermarket=supermarket,the post office=poštu,the church=kostel,the bakery=pekárnu,the bridge=most,the castle=hrad,the zoo=zoo,the stadium=stadion,the gallery=galerii','visit=navštívit,find=najít,see=vidět,pass=minout,photograph=vyfotit,draw=nakreslit,describe=popsat,look for=hledat,walk past=pěšky minout,point out=ukázat na'],
['Volný čas','read books=číst knihy,play chess=hrát šachy,listen to music=poslouchat hudbu,watch films=sledovat filmy,draw pictures=kreslit obrázky,dance=tancovat,sing songs=zpívat písničky,write stories=psát příběhy,play cards=hrát karty,make videos=natáčet videa,paint landscapes=malovat krajiny,practise English=procvičovat angličtinu,study maps=studovat mapy,read comics=číst komiksy,tell jokes=vyprávět vtipy,solve puzzles=řešit hádanky,learn Spanish=učit se španělsky,play the guitar=hrát na kytaru,take photos=fotit,listen to stories=poslouchat příběhy','after school=po škole,at home=doma,at the weekend=o víkendu,on holiday=na dovolené,in the evening=večer,every day=každý den,with friends=s kamarády,on Sundays=v neděli,twice a week=dvakrát týdně,after lunch=po obědě',1],
['Pohyb','run=běhat,walk=chodit pěšky,swim=plavat,ride a bike=jezdit na kole,play tennis=hrát tenis,exercise=cvičit,play football=hrát fotbal,train=trénovat,go skating=jít bruslit,play basketball=hrát basketbal,go hiking=jít na túru,go dancing=jít tančit,play volleyball=hrát volejbal,do yoga=cvičit jógu,go jogging=jít si zaběhat,practise karate=cvičit karate,go climbing=jít lézt,play badminton=hrát badminton,go fishing=jít na ryby,ride a horse=jezdit na koni','in the morning=ráno,after breakfast=po snídani,on Saturday=v sobotu,with a friend=s kamarádem,before dinner=před večeří,in the afternoon=odpoledne,at six=v šest,after class=po vyučování,on Friday=v pátek,together=společně',1],
['Prázdniny','Prague=Prahy,London=Londýna,Paris=Paříže,Vienna=Vídně,Berlin=Berlína,Brno=Brna,Oxford=Oxfordu,Rome=Říma,Madrid=Madridu,Scotland=Skotska,England=Anglie,France=Francie,Italy=Itálie,Germany=Německa,Spain=Španělska,Poland=Polska,Austria=Rakouska,Slovakia=Slovenska,Switzerland=Švýcarska,Portugal=Portugalska','travel to=cestovat do,go to=jet do,return to=vrátit se do,drive to=jet autem do,move to=přestěhovat se do,send a postcard to=poslat pohlednici do,take a trip to=podniknout výlet do,book a ticket to=rezervovat si jízdenku do,plan a trip to=naplánovat cestu do,cycle to=jet na kole do'],
['V kuchyni','tomatoes=rajčata,carrots=mrkev,potatoes=brambory,onions=cibuli,cucumbers=okurky,peppers=papriky,apples=jablka,pears=hrušky,peaches=broskve,plums=švestky,lemons=citrony,oranges=pomeranče,strawberries=jahody,grapes=hrozny,radishes=ředkvičky,mushrooms=houby,beans=fazole,peas=hrášek,apricots=meruňky,cherries=třešně','wash=umýt,buy=koupit,prepare=připravit,weigh=zvážit,serve=podávat,taste=ochutnat,choose=vybrat,order=objednat,store=skladovat,sell=prodávat'],
['Domácí práce','the table=stůl,the cupboard=skříňku,the door=dveře,the window=okno,the desk=psací stůl,the chair=židli,the shelf=polici,the floor=podlahu,the mirror=zrcadlo,the fridge=lednici,the oven=troubu,the sink=dřez,the lamp=lampu,the bench=lavičku,the shower=sprchu,the bath=vanu,the wall=stěnu,the sofa=pohovku,the carpet=koberec,the armchair=křeslo','clean=vyčistit,replace=vyměnit,repair=opravit,measure=změřit,check=zkontrolovat,inspect=prohlédnout,photograph=vyfotit,describe=popsat,draw=nakreslit,design=navrhnout'],
['Návštěva města','in the park=v parku,at the station=na nádraží,in the square=na náměstí,outside the cinema=před kinem,near the river=poblíž řeky,by the lake=u jezera,at the bus stop=na autobusové zastávce,near the school=poblíž školy,in the garden=na zahradě,outside the hotel=před hotelem,at the airport=na letišti,by the bridge=u mostu,at the market=na trhu,in the city centre=v centru města,near the castle=poblíž hradu,on the beach=na pláži,by the fountain=u kašny,in the village=na vesnici,outside the library=před knihovnou,at the entrance=u vchodu','meet friends=potkat kamarády,wait=počkat,take a photo=pořídit fotku,stop=zastavit se,stand=stát,meet Tom=potkat Toma,look around=rozhlédnout se,spend an hour=strávit hodinu,make a phone call=zatelefonovat si,find a seat=najít místo k sezení'],
['Předměty','English=angličtinu,French=francouzštinu,Spanish=španělštinu,Italian=italštinu,German=němčinu,history=dějepis,geography=zeměpis,biology=biologii,science=přírodní vědy,chemistry=chemii,physics=fyziku,maths=matematiku,art history=dějiny umění,literature=literaturu,music theory=hudební teorii,law=právo,psychology=psychologii,philosophy=filozofii,economics=ekonomii,medicine=medicínu','study=studovat,teach=vyučovat,choose=vybrat si,understand=chápat,prefer=upřednostňovat,start studying=začít studovat,start learning=začít se učit,decide to study=rozhodnout se studovat,plan to study=plánovat studovat,master=ovládnout'],
['Korespondence','a message=zprávu,an email=e-mail,a letter=dopis,a postcard=pohlednici,an invitation=pozvánku,a reply=odpověď,a note=poznámku,a request=žádost,a complaint=stížnost,a reminder=připomínku,a report=hlášení,a question=otázku,a description=popis,an explanation=vysvětlení,a thank-you note=poděkování,an apology=omluvu,a suggestion=návrh,an announcement=oznámení,a greeting=pozdrav,a comment=komentář','write=napsat,send=poslat,read=přečíst,receive=obdržet,translate=přeložit,copy=zkopírovat,check=zkontrolovat,prepare=připravit,finish writing=dopsat,show someone=ukázat někomu'],
['Technologie','a file=soubor,a document=dokument,a photo=fotku,a video=video,a presentation=prezentaci,a recording=nahrávku,a picture=obrázek,a spreadsheet=tabulku,a map=mapu,a text file=textový soubor,a list=seznam,a song=písničku,a programme=program,a drawing=kresbu,a chart=graf,a diagram=schéma,a sound clip=zvukovou ukázku,a digital book=elektronickou knihu,a design=návrh,a project=projekt','save=uložit,copy=zkopírovat,delete=smazat,share=sdílet,download=stáhnout,upload=nahrát na server,send=odeslat,create=vytvořit,find=najít,edit=upravit'],
['Kultura','a play=divadelní hru,a concert=koncert,a performance=představení,a comedy=komedii,a musical=muzikál,a dance show=taneční vystoupení,a film=film,a documentary=dokumentární film,a short film=krátký film,a cartoon=kreslený film,a television series=televizní seriál,an interview=rozhovor,a news programme=zpravodajský pořad,a sports match=sportovní zápas,a talent show=talentovou soutěž,a drama=drama,a ballet=balet,an opera=operu,a magic show=kouzelnické vystoupení,a puppet show=loutkové představení','watch=sledovat,see=vidět,enjoy=užít si,review=zhodnotit,recommend=doporučit,choose=vybrat,describe=popsat,film=natočit,discuss=probrat,remember=pamatovat si'],
['Příroda','the forest=les,the river=řeku,the lake=jezero,the coast=pobřeží,the valley=údolí,the island=ostrov,the beach=pláž,the mountain=horu,the waterfall=vodopád,the cave=jeskyni,the meadow=louku,the hill=kopec,the stream=potok,the pond=rybník,the garden=zahradu,the national park=národní park,the desert=poušť,the rainforest=deštný prales,the glacier=ledovec,the wetland=mokřad','explore=prozkoumat,visit=navštívit,protect=chránit,study=zkoumat,photograph=vyfotit,paint=namalovat,describe=popsat,see=vidět,discover=objevit,observe=pozorovat'],
['Plánování','a school trip=školní výlet,a meeting=schůzku,a festival=festival,a concert=koncert,a party=oslavu,a race=závod,a tournament=turnaj,a conference=konferenci,a competition=soutěž,a workshop=workshop,a training session=trénink,a picnic=piknik,a lesson=vyučovací hodinu,a holiday=dovolenou,a visit=návštěvu,a course=kurz,a tour=prohlídku,a charity event=dobročinnou akci,a debate=debatu,a presentation=prezentaci','plan=naplánovat,organise=uspořádat,cancel=zrušit,postpone=odložit,arrange=domluvit,advertise=propagovat,prepare for=připravit se na,look forward to=těšit se na,discuss=probrat,suggest=navrhnout'],
['Na pracovišti','a project=projekt,a task=úkol,a report=zprávu,a presentation=prezentaci,a design=návrh,a plan=plán,a drawing=výkres,a document=dokument,a test=test,a survey=průzkum,a questionnaire=dotazník,a model=model,a schedule=harmonogram,a budget=rozpočet,a summary=shrnutí,a translation=překlad,a calculation=výpočet,a draft=koncept,an assignment=zadání,a list=seznam','complete=dokončit,check=zkontrolovat,review=posoudit,prepare=připravit,discuss=probrat,describe=popsat,change=změnit,improve=vylepšit,present=představit,explain=vysvětlit'],
['Vyjadřování názoru','the environment=životním prostředí,health=zdraví,education=vzdělávání,sport=sportu,art=umění,music=hudbě,travel=cestování,science=vědě,technology=technologiích,the future=budoucnosti,food=jídle,transport=dopravě,history=historii,fashion=módě,school life=životě ve škole,friendship=přátelství,social media=sociálních sítích,climate change=změně klimatu,nature=přírodě,volunteering=dobrovolnictví','talk about=mluvit o,write about=psát o,read about=číst o,learn about=dozvědět se o,think about=přemýšlet o,ask a question about=položit otázku o,write an essay about=napsat esej o,give a talk about=přednést projev o,have a discussion about=vést diskusi o,make a video about=natočit video o'],
['Dovednosti','speak English=mluvit anglicky,solve problems=řešit problémy,manage time=hospodařit s časem,work in a team=pracovat v týmu,write reports=psát zprávy,give presentations=přednášet,make decisions=rozhodovat se,listen carefully=pozorně naslouchat,think critically=kriticky myslet,ask questions=klást otázky,plan ahead=plánovat dopředu,stay calm=zachovat klid,explain ideas=vysvětlovat nápady,lead a group=vést skupinu,use a computer=používat počítač,organise events=organizovat akce,save money=šetřit peníze,help others=pomáhat ostatním,communicate clearly=jasně komunikovat,work independently=pracovat samostatně','learn to=naučit se,try to=pokusit se,need to=potřebovat,want to=chtít,manage to=dokázat,remember to=nezapomenout,be able to=umět,be ready to=být připraven,be willing to=být ochoten,have to=muset']
]
const phrases=[]
for(let [i,u] of units.entries()){
 let [t,os,vs,flip]=u,O=pairs(os),V=pairs(vs)
 for(let j=0;j<20;j++)for(let k=0;k<10;k++){
 let a=O[(j+3*k)%20],b=V[k]
 let [en,cz]=[0,1].map(n=>(flip?[a[n],b[n]]:[b[n],a[n]]).join(' '))
 let x={id:40000+phrases.length,en,cz}
 phrases.push(x)
 }
}
const verbs=`read/read/read/reading/books/číst knihy
write/wrote/written/writing/letters/psát dopisy
take/took/taken/taking/photos/fotit
make/made/made/making/cakes/péct dorty
buy/bought/bought/buying/fruit/kupovat ovoce
draw/drew/drawn/drawing/animals/kreslit zvířata
eat/ate/eaten/eating/apples/jíst jablka
drink/drank/drunk/drinking/tea/pít čaj
see/saw/seen/seeing/friends/vídat kamarády
teach/taught/taught/teaching/English/učit angličtinu
bring/brought/brought/bringing/snacks/nosit svačinu
send/sent/sent/sending/messages/posílat zprávy
tell/told/told/telling/stories/vyprávět příběhy
sing/sang/sung/singing/songs/zpívat písničky
ride/rode/ridden/riding/horses/jezdit na koni
build/built/built/building/models/stavět modely
wear/wore/worn/wearing/hats/nosit klobouky
choose/chose/chosen/choosing/presents/vybírat dárky
grow/grew/grown/growing/flowers/pěstovat květiny
meet/met/met/meeting/visitors/setkávat se s návštěvníky
speak/spoke/spoken/speaking/French/mluvit francouzsky
sell/sold/sold/selling/biscuits/prodávat sušenky
feed/fed/fed/feeding/rabbits/krmit králíky
catch/caught/caught/catching/fish/chytat ryby
do/did/done/doing/puzzles/skládat puzzle
play/played/played/playing/tennis/hrát tenis
study/studied/studied/studying/history/studovat historii
watch/watched/watched/watching/films/sledovat filmy
paint/painted/painted/painting/pictures/malovat obrazy
visit/visited/visited/visiting/museums/navštěvovat muzea
prepare/prepared/prepared/preparing/lunch/připravovat oběd
collect/collected/collected/collecting/stamps/sbírat známky
listen/listened/listened/listening/to music/poslouchat hudbu
cook/cooked/cooked/cooking/dinner/vařit večeři
wash/washed/washed/washing/cars/mýt auta
practise/practised/practised/practising/spelling/procvičovat pravopis
learn/learnt/learnt/learning/new words/učit se nová slova
repair/repaired/repaired/repairing/bikes/opravovat kola
design/designed/designed/designing/posters/navrhovat plakáty
help/helped/helped/helping/neighbours/pomáhat sousedům`.split('\n').map(l=>l.split('/'))
const rules=['Přítomný čas','Právě teď','Co umíme','Co bylo včera','Otázka v minulosti','Probíhající minulost','Záměry','Zkušenosti','Předminulý čas','Podmínka']
const drills=rules.map((name,r)=>Array.from({length:200},(_,i)=>{
 const [v,past,part,ing,obj]=verbs[i%40],who=['Mia','Tom and Kim','My friends','Our teacher','The twins'][(i+Math.floor(i/40))%5],one=['Mia','Our teacher'].includes(who)
 const third=({study:'studies',do:'does',watch:'watches',wash:'washes',catch:'catches',teach:'teaches'})[v]||v+'s'
 return [
 [who+' ___ '+obj+' every week.',one?third:v,one?v:third,ing,'Pravidelný děj. '+(one?'Jedna osoba ve 3. osobě vyžaduje koncovku s nebo es.':'U více osob nech základní tvar.')],
 ['Look! '+who+' ___ '+ing+' '+obj+'.',one?'is':'are',one?'are':'is','am','Právě probíhající děj potřebuje is pro jednu osobu a are pro více osob.'],
 [who+' can ___ '+obj+'.',v,third,ing,'Po can následuje základní tvar bez to.'],
 [who+' ___ '+obj+' yesterday.',past,ing,past===v?third:'will '+v,'Yesterday znamená včera. Minulý tvar slovesa '+v+' je '+past+'.'],
 ['Did '+who.replace(/^Our/,'our').replace(/^My/,'my').replace(/^The/,'the')+' ___ '+obj+' yesterday?',v,ing,third,'Minulost už vyjadřuje did, další sloveso nech v základním tvaru.'],
 [who+' ___ '+ing+' '+obj+' when I arrived.',one?'was':'were',one?'were':'was','will','Při mém příchodu děj probíhal. Použij was nebo were podle počtu osob.'],
 [who+(one?' is':' are')+' going to ___ '+obj+' tomorrow.',v,third,ing,'Pro záměr použij be going to a základní tvar slovesa.'],
 [who+(one?' has':' have')+' already ___ '+obj+'.',part,ing,third,'Po have nebo has patří třetí tvar. '+v+' – '+past+' – '+part+'.'],
 [who+' had already ___ '+obj+' before I called.',part,third,'to '+v,'Dřívější ze dvou minulých událostí vyjadřuje had a třetí tvar.'],
 ['If there is time tomorrow, '+who.replace(/^Our/,'our').replace(/^My/,'my').replace(/^The/,'the')+' will ___ '+obj+'.',v,third,ing,'Po will je základní tvar. V části s if použij přítomný čas.']
 ][r]
}))
const dialogueData=`
Kavárna|What would you like to drink?|Co si dáš k pití?|Could I have @, please?|Poprosím @.|tea=čaj,water=vodu,apple juice=jablečný džus,orange juice=pomerančový džus,hot chocolate=horkou čokoládu,milk=mléko,lemonade=limonádu,iced tea=ledový čaj,a smoothie=smoothie,mineral water=minerálku|Small or large?|Small, please.
Obchod|Can I help you?|Co hledáš?|I'm looking for @.|Hledám @.|a hat=klobouk,a coat=kabát,shoes=boty,a scarf=šálu,a bag=tašku,a belt=pásek,a dress=šaty,a shirt=košili,a jacket=bundu,a jumper=svetr|What colour would you like?|Blue, please.
Škola|What is your favourite subject?|Jaký předmět máš nejraději?|I like @ best.|Nejraději mám @.|maths=matematiku,art=výtvarnou výchovu,science=přírodní vědy,English=angličtinu,music=hudební výchovu,history=dějepis,geography=zeměpis,biology=biologii,chemistry=chemii,physics=fyziku|Why do you like it?|Our teacher makes it fun.
Restaurace|Are you ready to order?|Co si objednáš?|I'd like @, please.|Dám si @.|some soup=polévku,a salad=salát,a sandwich=sendvič,a pizza=pizzu,some rice=rýži,some pasta=těstoviny,a pancake=palačinku,some fish=rybu,some chicken=kuře,a burger=hamburger|Anything else?|No, thank you.
Hřiště|What shall we play?|Co navrhneš?|Let's play @.|Pojďme hrát @.|football=fotbal,tennis=tenis,basketball=basketbal,volleyball=volejbal,hide and seek=na schovávanou,tag=na honěnou,chess=šachy,badminton=badminton,table tennis=stolní tenis,cards=karty|Can my friend join us?|Of course!
Na nádraží|Where are you going?|Kam potřebuješ jízdenku?|A ticket to @, please.|Jízdenku do @, prosím.|York=Yorku,London=Londýna,Oxford=Oxfordu,Bristol=Bristolu,Leeds=Leedsu,Manchester=Manchesteru,Bath=Bathu,Dover=Doveru,Cardiff=Cardiffu,Brighton=Brightonu|Single or return?|A return ticket, please.
Na letišti|What are you looking for?|Na co se zeptáš?|Where is @?|Kde je @?|gate ten=brána deset,the exit=východ,the bus stop=autobusová zastávka,the information desk=informační přepážka,the taxi rank=stanoviště taxi,the lift=výtah,the cafe=kavárna,security=bezpečnostní kontrola,the train station=nádraží,the baggage claim area=výdej zavazadel|Go straight ahead and turn left.|Thank you for your help.
U lékaře|What seems to be the problem?|Co tě trápí?|I have @.|Mám @.|a headache=bolest hlavy,a cold=rýmu,a sore throat=bolest v krku,a cough=kašel,a fever=horečku,a stomach ache=bolest břicha,a toothache=bolest zubu,earache=bolest ucha,back pain=bolest zad,a sore knee=bolavé koleno|When did it start?|Yesterday morning.
V hotelu|What do you need for your room?|O co požádáš?|Could you bring me @?|Můžete mi přinést @?|a towel=ručník,a pillow=polštář,a blanket=deku,some soap=mýdlo,a hairdryer=fén,a glass=sklenici,a cup=šálek,a kettle=konvici,some shampoo=šampon,a map=mapu|What is your room number?|Room twelve.
Telefon|When can we meet?|Kdy se ti to hodí?|Can we meet @?|Můžeme se sejít @?|on Monday=v pondělí,on Tuesday=v úterý,on Wednesday=ve středu,on Thursday=ve čtvrtek,on Friday=v pátek,on Saturday=v sobotu,on Sunday=v neděli,tomorrow=zítra,at noon=v poledne,tonight=dnes večer|Where shall we meet?|Outside the library.
Ztráty a nálezy|What have you lost?|Co se ti ztratilo?|I've lost my @.|Ztratil jsem @.|wallet=peněženku,keys=klíče,phone=telefon,backpack=batoh,watch=hodinky,umbrella=deštník,glasses=brýle,passport=pas,ticket=jízdenku,camera=fotoaparát|When did you last have that with you?|This morning on the bus.
Pozvání|What would you like to do?|Kam kamaráda pozveš?|Would you like to go @?|Chceš jít @?|swimming=plavat,skating=bruslit,hiking=na túru,shopping=nakupovat,to the park=do parku,to the zoo=do zoo,to the cinema=do kina,to the beach=na pláž,to a concert=na koncert,cycling=na kolo|That sounds great. What time?|How about three?
Na pohovoru|What are you good at?|Jakou dovednost zmíníš?|I'm good at @.|Jde mi @.|writing=psaní,drawing=kreslení,planning=plánování,public speaking=veřejné vystupování,solving problems=řešení problémů,working in a team=týmová práce,organising events=organizování akcí,teaching=učení druhých,design=design,cooking=vaření|Where did you learn that?|I learnt it at school.
Reklamace|What did you order?|O jaké zboží jde?|I ordered @.|Objednal jsem @.|a laptop=notebook,a phone=telefon,a printer=tiskárnu,a camera=fotoaparát,a charger=nabíječku,a keyboard=klávesnici,a mouse=myš,a speaker=reproduktor,a monitor=monitor,a tablet=tablet|Would you prefer a replacement or a refund?|I'd prefer a refund, please.
Debata|What should we discuss today?|Jaké téma navrhneš?|I suggest talking about @.|Navrhuji probrat @.|recycling=recyklaci,public transport=veřejnou dopravu,social media=sociální sítě,school meals=školní stravování,healthy habits=zdravé návyky,climate change=změnu klimatu,online learning=online výuku,tourism=cestovní ruch,volunteering=dobrovolnictví,school uniforms=školní uniformy|Why did you choose that topic?|It affects our daily lives.
`.trim().split('\n').map(l=>l.split('|'))
const tales=`
Deštník|It starts to rain. # runs back to the house. The red umbrella is still there, right behind the door.|Where is the umbrella?|Behind the door|Under the bed|In the garden
Ráno|# gets up at seven. School starts at nine. There is time for breakfast and a short walk with the dog.|What happens first?|Getting up|Walking the dog|Starting school
Snídaně|# wants an apple, but the bowl is empty. There is a banana on the table and some milk in the fridge. # takes the banana to school.|What is in the school bag now?|A banana|Milk|An apple
Výlet|# has a blue bike. Today the bike is broken. The bus is late, so # walks to school.|How does # get to school today?|On foot|By bus|By bike
Nová knížka|# likes stories about the sea. At the library, a new book about a little whale looks interesting. # takes it home.|What is the book about?|A whale|A train|A dragon
Narozeniny|# makes a cake for a friend. The candles are yellow. There are eight small candles and one big candle.|How many candles are there in total?|Nine|Eight|Ten
Zápas|# usually plays football on Fridays. This week the pitch is too wet. The team is playing in the school gym instead.|Where is the match this week?|In the gym|On the pitch|At the pool
Klíče|# looked under the table and inside the school bag. There was no sign of the keys. Then a little sound came from a coat pocket.|Where should # look next?|In the coat|In the bag|Under the table
Piknik|# made sandwiches and packed juice for a picnic. The family arrived at the park and realised the juice was still in the car. Dad went back for it.|Why did Dad leave the park?|To get the drinks|To make sandwiches|To go home
Sešit|# forgot a notebook at school on Friday. The building was closed at the weekend. Luckily, a classmate sent photos of the pages that evening.|How could # do the homework?|Using photographs|Returning to school|Buying another book
Vlak|# reached the station at ten past five. The train normally leaves at five, but a twenty-minute delay meant there was still time to buy a ticket.|When did the train leave?|At five twenty|At five ten|At five
Kolo|# saved money for a new bike. A neighbour offered to repair the old one for free. In the end, the money went towards a helmet instead.|What did # buy?|A helmet|A new bicycle|A repair service
Výstava|# was planning to visit the gallery on Tuesday. When a friend called to say that entry would be free the following day, they decided to wait.|When will they visit?|Wednesday|Monday|Tuesday
Zahrada|# planted beans in two pots. Both got the same amount of water, but only one stood near a window. Those plants were much stronger after a month.|What was different?|The amount of light|The water|The type of seed
Dopis|# wanted to thank a host family abroad. A text message would have been faster, but a handwritten letter seemed more personal. It took a week to arrive.|Why did # choose a letter?|It felt more personal.|It was faster.|It cost nothing.
Představení|# had been learning lines for weeks. Just before the school play, the lights stopped working. The audience moved into the garden, where the afternoon sun was still bright enough.|Why did the audience move?|There was a lighting problem.|The show was over.|It was too cold.
Plavání|# joined a swimming club to make friends. At first everyone seemed faster. After a few months, the weekly sessions became the best part of the week, even though winning was still a long way off.|What mattered most at the start?|Meeting people|Winning races|Saving time
Časopis|# wrote an article about school lunches. The editor liked the interviews but wanted evidence for a claim about waste. Before publication, # spent a week measuring how much food was left each day.|What did the editor need?|Facts to support an idea|Longer interviews|A different subject
Stěhování|Before moving to the countryside, # worried about missing the cinema. In fact, a local film club shows a different film each Friday. The only real problem is that the last bus leaves before the film ends.|What is the main difficulty?|Getting home|Finding films|Meeting the club members
Dobrovolníci|# planned a beach clean-up with ten classmates. Twice as many people arrived as expected. There were enough bags, but only ten pairs of gloves, so the volunteers worked in two groups at different times.|Why did they take turns?|They lacked gloves.|They ran out of bags.|They arrived late.
Výměna|# wanted to improve spoken English during a school exchange. Although the lessons were useful, sharing meals with the host family helped even more. Nobody corrected every little mistake, so speaking became less stressful.|What helped most?|Informal conversations|Written tests|Constant correction
Sousedé|# suggested closing a street to cars every Sunday. Shop owners were worried about deliveries. After a discussion, everyone agreed to keep the street open until noon and allow children to play there in the afternoon.|What was the compromise?|Morning deliveries were possible.|Cars were banned all week.|The shops closed on Sundays.
Rozpočet|The school could afford either new instruments or a trip to a music festival. # argued that instruments would benefit future pupils as well. The council agreed and arranged a concert at school instead of travelling.|Why did the council choose instruments?|More pupils could use them over time.|The festival had been cancelled.|The trip was free.
`.trim().split('\n')
const places=['York','Oxford','Bristol','Bath','Leeds','Brighton','Cambridge','London']
const names=['Ben','Mia','Noah','Zoe','Sam','Lucy','Finn','Ava']
const endings=['A postcard','A diary entry','A voice message','A school report','A letter','A travel note','A short email','A message']
const extras=[]
tales.forEach((s,t)=>names.forEach((n,j)=>{
 let [title,en,q,a,b,c]=s.replace(/#/g,n).split('|'),place=places[(t+j)%8]
 let intro=n+' lives in '+place+'. ', follow=' At the end of the day, '+n+' writes about it in a diary.'
 if(j%4===1){q='Where does '+n+' live?';a=place;b=places[(t+j+2)%8];c=places[(t+j+5)%8]}
 if(j%4===2){q='Who is this story about?';a=n;b=names[(j+1)%8];c=names[(j+3)%8]}
 if(j%4===3){follow=' Later, '+n+' tells a cousin about it on the phone.';q='Who hears about it later?';a='A cousin';b='A teacher';c='A neighbour'}
 extras.push({id:32000+extras.length,title:title+' · '+n,en:intro+en+follow,q,a,b,c,why:'Správně je „'+a+'“. '+(j%4===1?intro:j%4===3?follow:en)})
}))
