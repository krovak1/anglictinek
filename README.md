# Angličtínek 1.0.0

[Stáhnout APK pro Android](https://github.com/krovak1/anglictinek/releases/download/v1.0.0/Anglictinek-1.0.0.apk) · [Instalační ZIP](https://github.com/krovak1/anglictinek/releases/download/v1.0.0/Anglictinek-1.0.0-instalace.zip) · [Vydání 1.0.0](https://github.com/krovak1/anglictinek/releases/tag/v1.0.0)

Při přechodu z bety nejprve zálohuj dětské profily v nabídce pro rodiče. Instaluj přes stávající aplikaci. K poslechu jsou potřeba české a anglické hlasy v nastavení syntézy řeči telefonu.

Český otevřený trenažér angličtiny s pandou Pip. Android 7+ s aktuálním Android System WebView. Bez účtu, síťových oprávnění, plateb a reklam. Výuková pomůcka pro české školáky. Rozdělení učiva je orientační, úplné pokrytí školních osnov a dosažení B1 nebylo ověřeno.

## Výuka

- Cesta obsahuje 48 témat, každé má výklad, tři postupové lekce po šesti položkách a dva nepovinné tréninky (diktát a doplňování slov). Každé třetí téma uzavírá příběh. Doporučené pořadí vede od pozdravů k úlohám B1. Lze zvolit i jinou úroveň.
- Učebna obsahuje 9 sad na každý z 13 ročníků, 2 190 položek (2 119 různých anglických zápisů) ve 460 blocích a 117 diktátů. Vyhledávání pracuje s českým i anglickým textem. Učebna navíc nabízí čtyři gramatické kvízy s výkladem a čtyři otevřené úlohy pro sebehodnocení.
- Profil umožní dospělému zapnout dalších 2 000 sad po 10 větách. Nabídku pro rodiče lze zamknout místním PINem, který je společný všem profilům a nepřenáší se zálohou. PIN není šifrování dat. Věty pocházejí od komunity, prošly automatickým výběrem podle slovní zásoby a filtrací části potenciálně nevhodného obsahu. Neprošly jednotlivou redakční kontrolou. Doporučujeme dohled dospělého. Obtížnost je seřazena odhadem podle délky a četnosti slov, bez certifikace CEFR. Pro poslech této části potřebuje telefon nainstalovaný anglický offline hlas.
- Za správnou odpověď bez nápovědy je 5 hvězdiček, za příběh 10. U běžných lekcí je cílem 70 % a u gramatiky 9 správných odpovědí z 12. Chybná položka se v běžné lekci vrátí jednou a poté zůstává k procvičení. Zopakování má rozestupy 1, 3, 7, 14, 30 a 60 dní. Denní hranice se řídí místním časem, týden začíná pondělím.
- V profilu lze zálohovat všechny děti do JSON. Import přidává profily a neodstraňuje ty stávající. Záloha obsahuje i rozepsané odpovědi v čitelné podobě. Uchovávejte ji soukromě. Před odinstalováním zálohujte postup.

## Nové možnosti

- Na cestě jsou čtyři světy. Otevři první lekci nebo zvol rozřazovací test. Z učebnice můžeš téma otevřít i mimo pořadí. Diplom po závěrečné zkoušce je herní odměna.
- Fráze používají 20 tabulek se slovesy a doplněními. Vzniká 4 000 kombinací (3 996 různých anglických zápisů) v 800 krátkých lekcích. Některé kombinace mohou znít nezvykle. Nejde o 4 000 nových jednotlivých slov.
- Čítárna má 16 původních textů a 184 variant 23 krátkých zápletek. Mluvení nabízí 15 situací po deseti variantách. Gramatický trénink tvoří deset pravidel po 200 kombinacích s různými slovesy a podměty. K tomu jsou původní kvízy se 48 úlohami.
- Maturitní trénink nabízí kratší test a delší s 20 otázkami k poslechu, 20 ke čtení a 24 ke gramatice. Jde o vlastní trénink s okamžitou zpětnou vazbou bez časového limitu. Nepředpovídá výsledek maturity.
- Sedm her využívá slovíčka zvoleného ročníku. Hvězdy se počítají i do týdenních úkolů. Za deset hvězd získáš minci, po příběhu na mapě lze jednou otevřít truhlu. V šatníku jsou čtyři varianty barev šály a brýlí.
- Pro rodiče jsou k dispozici statistiky, nastavení cíle, přehled upevněných slov a pracovní list k vytištění. V systémovém dialogu tisku zvol uložení do PDF.

## Mikrofon a ochrana soukromí

V rozhovoru otevři Výslovnost a vlastní nahrávka. Povolení Androidu je dobrovolné. Po prvním udělení klepni na funkci ještě jednou. Rozpoznávání vyžaduje Android 12 nebo vyšší s dostupnou místní rozpoznávací službou a anglickým jazykovým modelem. Neodesíláme zvuk na vlastní server. Zvýraznění porovnává přepis se vzorem podle pořadí slov a nehodnotí fonetiku. Nahrávka pro vlastní poslech se drží v soukromé mezipaměti, po 15 sekundách se ukončí záznam. Soubor se maže při přechodu mezi obrazovkami, pozastavení aplikace a při startu. V prohlížeči tato nativní funkce není dostupná.

## Vývoj

Pro rychlou zkoušku otevři assets/index.html v moderním prohlížeči. Pro vývoj je vhodný lokální server spuštěný příkazem `python3 -m http.server 8000 --bind 127.0.0.1 -d assets`. Webová syntéza u doplňkových vět závisí na prohlížeči.

Pro sestavení na Linuxu nastav JAVA_HOME na JDK 17 nebo 21 a ANDROID_HOME na SDK s platformou 36 a Build Tools 36.0.0. Nainstaluj zip a spusť `./build.sh`. Lze nastavit BT na adresář Build Tools a JAR na android.jar. Výsledkem je testovací Anglictinek.apk. Výchozí klíč se vytváří místně, pro vydání použij vlastní klíč přes KEY a heslo přes PASS=env:KEY_PASS. Oficiální APK je podepsané stejným klíčem jako beta. Klíč není součástí tohoto repozitáře. Pro přechod na jiný podpis zálohuj data, odinstaluj a po instalaci importuj zálohu.

Test rozhraní vyžaduje Python, playwright a Chromium. Spusť `python -m playwright install chromium` a `python test.py`. Proměnná CHROME umožňuje zvolit existující spustitelný soubor. Test zahrnuje vzorky jednotlivých typů úloh, profily, obnovu a tři šířky. Test telefonu a didaktická kontrola zůstávají samostatnými kroky.

## Obsah a zvuk

Obsah upravuj v assets/course.js, words.js, grammar.js, stories.js a examples.js. Kvůli vazbě na postup zachovej pořadí a identifikátory. Modul assets/speech.js přehrává systémovou syntézu řeči. V Androidu používá nainstalované offline hlasy aktivního systému TTS přes rozhraní Pip. V profilu lze vybrat konkrétní hlas a přehrát ukázku, upravit tempo angličtiny nebo vypnout automatický překlad. Výchozí přednost má britská angličtina. Pokud není dostupná, použije se jiná dostupná angličtina. Automatický překlad následuje po ukončení anglické věty a krátké pauze. Nový pokyn nebo změna obrazovky ruší přehrávání. Prohlížeč využívá Web Speech API podle místního nastavení. Testy jsou test.py, test_speech.py, test_world.py a test_games.py. Rozhraní pro řeč je v testu nahrazené. Integrace s fyzickým telefonem, rozpoznávání, záznam mikrofonu a nativní tisk vyžadují kontrolu na zařízení. Další obsah je v lab.js, exam.js, world.js, play.js a family.js.

Na telefonu nejdřív zkus Profil → Hlasy a výslovnost → Vyzkoušet. Pokud některý jazyk chybí, otevři Nastavení řeči v telefonu a stáhni do používaného modulu hlasy angličtiny a češtiny. Znovu otevři aplikaci. Kvalita a dostupnost hlasů se liší podle telefonu. Verze 0.1.1 už neobsahuje původní nahrávky.

## Licence

Vlastní kód, ilustrace a vlastní výuka jsou pod MIT. Písmo Nunito je pod SIL OFL v assets/OFL.txt. Výběr vět v assets/examples.js pochází z Tatoeba přes https://www.manythings.org/anki/ces-eng.zip (vydání 13. 2. 2026), www.manythings.org/anki a https://tatoeba.org/. Licence vět je CC BY 2.0 FR https://creativecommons.org/licenses/by/2.0/fr/. Každá dvojice uvádí původní ID a autory ve třetím poli. Odkaz na větu má tvar https://tatoeba.org/en/sentences/show/ID. Data byla vybrána, seřazena a převedena do JS. Licence MIT se na tato data ani písmo nevztahuje.
