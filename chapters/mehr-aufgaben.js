/* Mehr Aufgaben Satzlehre Kapitel 1–3 (16.12.2026): 20 pro Stufe und Thema (ohne Fachbegriffe).
   Läuft nach satzlehre-bereinigen.js und vor feinschliff.js. Bei Auswahlen steht die Lösung zuerst. */
(function(){
'use strict';
const GT=window.GT;let C=null;
const lv=s=>s===3?2:1;
function add(t){const c=GT.chapters[C];c.TASKS.push(Object.assign({neu:1,id:c.TASKS.reduce((m,x)=>Math.max(m,Number(x.id)||0),0)+1,lv:lv(t.stufe)},t));}
const end=a=>/[.!?]$/.test(a)?'':'.';
/* Auswahl: [Frage, [Lösung, falsch …], Begründung] */
function W(typ,cat,stufe,list){list.forEach(a=>add({typ,cats:[cat],stufe,prompt:a[0],opts:a[1],answer:a[1][0],why:'<b>'+a[1][0]+end(a[1][0])+'</b> '+a[2]}));}
/* ===== Kapitel 1 ===== */
C='wl-sl';
const WL='Wortlehre',SL='Satzlehre';
const bereich=(q,ziel,why)=>['Wortlehre oder Satzlehre? '+q,[ziel,ziel===WL?SL:WL,'beides','keines'],why];
/* Wort oder Satz – mittel */
W('wissen','sg1',2,[
bereich('«Ist «lief» Präsens oder Präteritum?»',WL,'Die Zeitform ist eine Form des einzelnen Verbs.'),
bereich('«Welche Wörter im Satz kann man nur zusammen verschieben?»',SL,'Das untersucht die Verschiebeprobe am ganzen Satz.'),
bereich('«In welchem Fall steht das Wort «Kindern»?»',WL,'Der Fall ist eine Form des Wortes.'),
bereich('«Wer oder was tut hier etwas?»',SL,'Gefragt wird nach dem Subjekt, einem Satzglied.'),
bereich('«Wie heisst die Mehrzahl von «Blatt»?»',WL,'Gefragt ist nach der Form eines Wortes.'),
bereich('«An welcher Stelle im Satz steht die Personalform?»',SL,'Die Stellung gehört zum Bau des Satzes.'),
bereich('«Ist «schnell» ein Adjektiv oder ein Verb?»',WL,'Gefragt ist nach der Wortart.'),
bereich('«Wie viele Satzglieder stehen vor der Personalform?»',SL,'Satzglieder gehören zum Satzbau.'),
bereich('«Heisst es «der», «die» oder «das» Joghurt?»',WL,'Das Geschlecht gehört zum einzelnen Nomen.'),
['Welche Frage gehört zur <b>Wortlehre</b>?',['Wie steigert man «hoch»?','Welches Satzglied steht am Anfang?','Wo steht das Verb im Fragesatz?','Ist diese Wortgruppe ein Satz?'],'Die Steigerung betrifft ein einzelnes Wort.'],
['Welche Frage gehört zur <b>Satzlehre</b>?',['Gehören «der alte Baum» im Satz zusammen?','Ist «alt» ein Adjektiv?','Wie heisst die Mehrzahl von «Baum»?','Welches Geschlecht hat «Baum»?'],'Hier geht es darum, wie Wörter im Satz zusammengehören.'],
['Welches Wort bezeichnet eine <b>Wortart</b>?',['Pronomen','Subjekt','Prädikat','Objekt'],'Pronomen ist eine Wortart. Die anderen sind Satzglieder.'],
['Welches Wort bezeichnet ein <b>Satzglied</b>?',['Objekt','Partikel','Nomen','Adjektiv'],'Objekt ist ein Satzglied. Die anderen sind Wortarten.'],
['Welche Reihe enthält nur <b>Wortarten</b>?',['Nomen, Verb, Adjektiv','Subjekt, Verb, Nomen','Nomen, Objekt, Adjektiv','Prädikat, Subjekt, Objekt'],'Nur in dieser Reihe kommt kein Satzglied vor.'],
['Welche Reihe enthält nur <b>Satzglieder</b>?',['Subjekt, Prädikat, Objekt','Subjekt, Nomen, Objekt','Verb, Prädikat, Adverbiale','Artikel, Subjekt, Verb'],'Nomen, Verb und Artikel sind keine Satzglieder.'],
['Was schaut die <b>Wortlehre</b> an, wenn es um «den Hunden» geht?',['Fall und Zahl der Wörter','die Stellung im Satz','ob es ein Objekt ist','wer etwas tut'],'Fall und Zahl sind Formen der Wörter.'],
['Was schaut die <b>Satzlehre</b> an, wenn es um «den Hunden» geht?',['welche Aufgabe die Gruppe im Satz hat','ob «Hunden» ein Nomen ist','wie man «Hund» steigert','welches Geschlecht «Hund» hat'],'Die Aufgabe im Satz gehört zur Satzlehre.']
]);
/* Wort oder Satz – schwierig */
W('wissen','sg1',3,[
['«Der Trainer lobt die Mannschaft.» Welche Aussage gehört zur <b>Satzlehre</b>?',['«die Mannschaft» ist ein Objekt.','«Mannschaft» ist ein Nomen.','«lobt» ist ein Verb im Präsens.','«Trainer» ist männlich.'],'Nur das Objekt ist ein Satzglied.'],
['«Der Trainer lobt die Mannschaft.» Welche Aussage gehört zur <b>Wortlehre</b>?',['«lobt» steht im Präsens.','«Der Trainer» ist das Subjekt.','«lobt» ist das Prädikat.','«die Mannschaft» ist ein Objekt.'],'Die Zeitform ist eine Form des Wortes.'],
['«Heute regnet es stark.» Welche Aussage ist <b>falsch</b>?',['«Heute» ist das Subjekt.','«regnet» ist ein Verb.','«regnet» steht an zweiter Stelle.','«stark» sagt, wie es regnet.'],'Das Subjekt ist «es».'],
['Welche Aussage über Wortart und Satzglied stimmt?',['Ein Nomen kann zum Subjekt oder zum Objekt gehören.','Ein Nomen ist immer das Subjekt.','Ein Verb ist immer ein Objekt.','Ein Objekt ist eine Wortart.'],'Die Wortart bleibt, die Aufgabe im Satz kann wechseln.'],
['«Der Hund sieht die Katze.» und «Die Katze sieht den Hund.» Was ändert sich für «Hund»?',['das Satzglied: vom Subjekt zum Objekt','die Wortart: vom Nomen zum Verb','nichts, weder Wortart noch Satzglied','das Geschlecht'],'«Hund» bleibt ein Nomen, hat aber eine andere Aufgabe.'],
['In welcher Zeile stehen <b>zuerst eine Wortart, dann ein Satzglied</b>?',['Adjektiv – Objekt','Subjekt – Nomen','Verb – Pronomen','Prädikat – Subjekt'],'Adjektiv ist eine Wortart, Objekt ein Satzglied.'],
['In welcher Zeile stehen <b>zuerst ein Satzglied, dann eine Wortart</b>?',['Prädikat – Partikel','Nomen – Subjekt','Objekt – Subjekt','Verb – Adjektiv'],'Prädikat ist ein Satzglied, Partikel eine Wortart.'],
['Welche Frage kann man <b>nur mit dem ganzen Satz</b> beantworten?',['Ist «das Kind» Subjekt oder Objekt?','Welches Geschlecht hat «Kind»?','Wie heisst die Mehrzahl von «Kind»?','Ist «Kind» ein Nomen?'],'Die Aufgabe im Satz sieht man erst im Satz.'],
['Welche Frage kann man <b>ohne Satz</b> beantworten?',['Welches Geschlecht hat «Fenster»?','Ist «das Fenster» das Subjekt?','Ist «das Fenster» ein Objekt?','Steht «das Fenster» vor dem Verb?'],'Das Geschlecht gehört zum Wort selbst.'],
['«Am Abend liest Mia.» Welche Aussage gehört zur <b>Satzlehre</b>?',['«Am Abend» lässt sich nur gemeinsam verschieben.','«Abend» ist männlich.','«liest» kommt von «lesen».','«Mia» ist ein Eigenname.'],'Das Verschieben zeigt den Bau des Satzes.'],
['«Am Abend liest Mia.» Welche Aussage gehört zur <b>Wortlehre</b>?',['«Am» setzt sich aus «an» und «dem» zusammen.','«Am Abend» ist ein Satzglied.','«liest» steht an zweiter Stelle.','«Mia» sagt, wer etwas tut.'],'Hier geht es um die Form eines Wortes.'],
['Was ist bei «Die kleine Katze» richtig?',['drei Wörter, die zusammen eine Wortgruppe bilden','drei Satzglieder','eine einzige Wortart','ein vollständiger Satz'],'Die drei Wörter gehören zusammen. Ein Verb fehlt.'],
['Welche Aussage über «laufen» stimmt?',['Die Wortart ist Verb. Im Satz kann es Teil des Prädikats sein.','Die Wortart ist Prädikat.','Es ist immer das Subjekt.','Es ist ein Satzglied, aber kein Wort.'],'Verb heisst die Wortart, Prädikat die Aufgabe im Satz.'],
['Zwei Schüler reden über «ihm». Wer redet über <b>Satzlehre</b>?',['«Es ist das Objekt des Satzes.»','«Es ist ein Pronomen.»','«Es steht im Dativ.»','«Es ist männlich oder sächlich.»'],'Objekt ist ein Satzglied.'],
['Was braucht man, um <b>Satzglieder</b> zu finden?',['einen Satz, den man umstellen kann','eine Liste der Wortarten','ein einzelnes Wort','die Mehrzahl jedes Nomens'],'Satzglieder findet man durch Umstellen.'],
['«Mia und Tim lachen.» Welche Aussage stimmt?',['«Mia und Tim» ist zusammen ein Subjekt.','«und» ist ein Verb.','«lachen» ist das Subjekt.','«Mia» ist die Wortart Subjekt.'],'Die drei Wörter lassen sich nur gemeinsam verschieben.'],
['Welche Frage gehört <b>nicht</b> zur Satzlehre?',['Von welchem Verb kommt «gegangen»?','Welches Satzglied steht vor dem Verb?','Wie viele Satzglieder hat der Satz?','Wo steht die Personalform?'],'Die Grundform gehört zum einzelnen Wort.']
]);
/* Satz erkennen – einfach */
W('wissen','sg3',1,[
['Welche Wortgruppe ist ein <b>vollständiger Satz</b>?',['Der Zug fährt.','Der lange Zug','Am Bahnhof','Nach Zürich'],'«fährt» ist eine Personalform.'],
['Welche Wortgruppe ist ein <b>vollständiger Satz</b>?',['Die Sonne scheint.','Die warme Sonne','Im Sommer','Sehr hell'],'«scheint» ist eine Personalform.'],
['Welche Wortgruppe ist <b>kein</b> Satz?',['Ein rotes Velo','Er fährt Velo.','Das Velo ist rot.','Fährst du Velo?'],'Es fehlt ein Verb.'],
['Welche Wortgruppe ist <b>kein</b> Satz?',['Heute in der Schule','Wir sind in der Schule.','Heute lernen wir.','Gehst du heute?'],'Es fehlt ein Verb.'],
['Welches Wort ist die <b>Personalform</b>? «Der Vogel singt schön.»',['singt','Vogel','schön','Der'],'Du singst, er singt: Das Wort ändert sich mit der Person.'],
['Welches Wort ist die <b>Personalform</b>? «Ich trinke Wasser.»',['trinke','Ich','Wasser'],'Ich trinke, du trinkst.'],
['Was ist der <b>Infinitiv</b> von «er rennt»?',['rennen','gerannt','rennt','rannte'],'So steht das Verb im Wörterbuch.'],
['Was ist der <b>Infinitiv</b> von «ich male»?',['malen','gemalt','malst','malte'],'So steht das Verb im Wörterbuch.']
]);
/* Satz erkennen – mittel */
W('wissen','sg3',2,[
['Welches Wort ist die <b>Personalform</b>? «Gestern spielten die Kinder im Hof.»',['spielten','Gestern','Kinder','Hof'],'ich spielte, sie spielten.'],
['Welches Wort ist die <b>Personalform</b>? «Morgen wirst du staunen.»',['wirst','staunen','Morgen','du'],'«wirst» passt zu «du», «staunen» ist der Infinitiv.'],
['Welches Wort ist die <b>Personalform</b>? «Meine Schwester hat das Buch gelesen.»',['hat','gelesen','Buch','Schwester'],'«hat» ändert sich mit der Person, «gelesen» nicht.'],
['Welches Wort ist die <b>Personalform</b>? «Am Morgen steht er früh auf.»',['steht','auf','früh','Morgen'],'ich stehe, er steht. «auf» ändert sich nicht.'],
['Welches Wort ist die <b>Personalform</b>? «Kannst du mir helfen?»',['Kannst','helfen','du','mir'],'ich kann, du kannst.'],
['Welches Wort ist die <b>Personalform</b>? «Bald fangen die Ferien an.»',['fangen','an','Bald','Ferien'],'die Ferien fangen an, der Film fängt an.'],
['Was ist der <b>Infinitiv</b> von «er nimmt»?',['nehmen','genommen','nahm','nimmt'],'Die Grundform heisst «nehmen».'],
['Was ist der <b>Infinitiv</b> von «wir waren»?',['sein','waren','war','gewesen'],'«waren» ist eine Form von «sein».'],
['Was ist der <b>Infinitiv</b> von «sie ging»?',['gehen','gegangen','ging','geht'],'Die Grundform heisst «gehen».'],
['Welche Wortgruppe ist <b>kein</b> Satz?',['Nach dem Essen noch schnell','Geh jetzt!','Er isst noch schnell.','Bist du fertig?'],'Es fehlt ein Verb in der Personalform.'],
['Welche Wortgruppe ist <b>kein</b> Satz?',['Mit dem Hund spazieren gehen','Ich gehe mit dem Hund spazieren.','Gehst du mit dem Hund?','Der Hund will raus.'],'«gehen» ist hier der Infinitiv. Es fehlt die Personalform.'],
['Welche Wortgruppe ist ein <b>vollständiger Satz</b>?',['Wann kommst du?','Am Freitag um acht','Der Bus nach Bern','Sehr gern mit euch'],'«kommst» ist eine Personalform.'],
['Warum ist «Morgen nach Basel» kein Satz?',['Es fehlt das Verb in der Personalform.','Es ist zu kurz.','Es fehlt ein Adjektiv.','Es beginnt mit «Morgen».'],'Auch sehr kurze Wortgruppen können Sätze sein, wenn eine Personalform da ist.'],
['Wie viele Personalformen hat der Satz? «Er hat lange gewartet.»',['1','2','3','0'],'Nur «hat» ändert sich mit der Person.'],
['Wie viele Personalformen hat der Satz? «Ich koche und du deckst den Tisch.»',['2','1','3','0'],'«koche» und «deckst».']
]);
/* Satz erkennen – schwierig */
W('wissen','sg3',3,[
['Welches Wort ist die <b>Personalform</b>? «Das Lachen der Kinder hört man weit.»',['hört','Lachen','weit','Kinder'],'«Lachen» ist hier ein Nomen. «hört» passt sich an.'],
['Welches Wort ist die <b>Personalform</b>? «Schwimmen macht mir Spass.»',['macht','Schwimmen','Spass','mir'],'«Schwimmen» ist hier ein Nomen.'],
['Welche Wortgruppe ist <b>kein</b> Satz?',['Der gestern reparierte Computer','Der Computer läuft wieder.','Wurde er repariert?','Repariere den Computer!'],'«reparierte» ist hier ein Adjektiv, keine Personalform.'],
['Wie viele Personalformen hat der Satz? «Sie hätte früher kommen sollen.»',['1','2','3','0'],'Nur «hätte» ändert sich mit der Person.'],
['Wie viele Personalformen hat der Satz? «Er las, ass und schlief.»',['3','1','2','4'],'«las», «ass» und «schlief».'],
['In welchem Satz ist «spielen» die <b>Personalform</b>?',['Am Samstag spielen wir in Uster.','Wir wollen am Samstag spielen.','Wir werden am Samstag spielen.','Er hört uns spielen.'],'Nur hier richtet sich «spielen» nach der Person (wir spielen).'],
['In welchem Satz steht die Personalform <b>am Schluss</b> eines Teilsatzes?',['Er lacht, weil er sich freut.','Er freut sich sehr.','Wir haben viel gelacht.','Komm doch bitte mit!'],'Im Teil «weil er sich freut» steht «freut» am Schluss.'],
['Ist «Seid leise!» ein Satz?',['Ja, «Seid» ist eine Personalform.','Nein, es fehlt, wer etwas tut.','Nein, zwei Wörter sind zu wenig.','Nein, «leise» ist kein Verb.'],'Bei der Aufforderung ist «ihr» mitgemeint.']
]);
/* Wortart oder Satzglied */
const O=(stufe,list)=>list.forEach(a=>add({typ:'wort',cats:['sg2'],stufe,prompt:'Wähle '+a[0]+': «'+a[1]+'»',opts:a[2],answer:a[2][0],why:'<b>'+a[2][0]+'.</b> '+a[3]}));
const V='das <b>Verb</b>',N='das <b>Nomen</b>',A='das <b>Adjektiv</b>',P='das <b>Pronomen</b>',PF='die <b>Personalform</b>',PR='die <b>Präposition</b>',K='die <b>Konjunktion</b>',AD='das <b>Adverb</b>',AR='den <b>Artikel</b>';
O(1,[
[V,'Der Vater kocht Suppe.',['kocht','Vater','Suppe','Der'],'«kocht» ist eine Tätigkeit.'],
[V,'Die Blume blüht schön.',['blüht','Blume','schön','Die'],'«blüht» ist ein Vorgang.'],
[V,'Wir lernen heute Englisch.',['lernen','Wir','heute','Englisch'],'«lernen» ist eine Tätigkeit.'],
[N,'Die Katze schläft tief.',['Katze','schläft','tief','Die'],'Nomen schreibt man gross, mit Begleiter: die Katze.'],
[N,'Er öffnet leise die Tür.',['Tür','öffnet','leise','Er'],'die Tür.'],
[N,'Heute scheint die Sonne.',['Sonne','scheint','Heute','die'],'die Sonne. «Heute» steht nur am Satzanfang gross.'],
[A,'Der Junge trägt eine blaue Jacke.',['blaue','Junge','trägt','Jacke'],'«blaue» sagt, wie die Jacke ist.'],
[A,'Der alte Baum fällt um.',['alte','Baum','fällt','um'],'«alte» sagt, wie der Baum ist.'],
[A,'Die Suppe ist heiss.',['heiss','Suppe','ist','Die'],'«heiss» sagt, wie die Suppe ist.'],
[P,'Sie liest ein Buch.',['Sie','liest','Buch'],'«Sie» steht für eine Person.'],
[P,'Morgen besuchen wir Oma.',['wir','Morgen','besuchen','Oma'],'«wir» steht für Personen.'],
[V,'Am Abend singt der Chor.',['singt','Abend','Chor','Am'],'«singt» ist eine Tätigkeit.']
]);
O(2,[
[PF,'Lea hat ihr Heft vergessen.',['hat','vergessen','Heft','Lea'],'«hat» ändert sich mit der Person.'],
[PF,'Wir müssen jetzt gehen.',['müssen','gehen','jetzt','Wir'],'ich muss, wir müssen.'],
[PF,'Der Hund wird bald bellen.',['wird','bellen','bald','Hund'],'«wird» passt sich der Person an.'],
[PR,'Die Jacke hängt an der Wand.',['an','hängt','Jacke','der'],'«an» zeigt, wo etwas ist.'],
[PR,'Wir gehen ohne Schirm los.',['ohne','los','gehen','Schirm'],'«ohne» gehört zu «Schirm».'],
[PR,'Er wartet seit Montag auf Post.',['seit','wartet','Montag','Post'],'«seit» steht vor einer Zeitangabe.'],
[K,'Mia liest und Tim zeichnet.',['und','liest','zeichnet','Tim'],'«und» verbindet.'],
[K,'Er ist müde, aber er lernt.',['aber','müde','lernt','er'],'«aber» verbindet.'],
[K,'Sie bleibt, weil es regnet.',['weil','bleibt','regnet','es'],'«weil» verbindet.'],
[AD,'Wir essen draussen Glace.',['draussen','essen','Glace','Wir'],'«draussen» sagt, wo.'],
[AD,'Er kommt bald zurück.',['bald','kommt','zurück','Er'],'«bald» sagt, wann.'],
[P,'Das ist mein Velo.',['mein','ist','Velo'],'«mein» zeigt, wem das Velo gehört.'],
[P,'Ich helfe dir gern.',['dir','helfe','gern'],'«dir» steht für eine Person.'],
[A,'Er erzählt eine lustige Geschichte.',['lustige','erzählt','Geschichte','Er'],'«lustige» sagt, wie die Geschichte ist.'],
[N,'Die Freude war gross.',['Freude','war','gross','Die'],'die Freude: auch Gefühle sind Nomen.']
]);
O(3,[
[N,'Das Rennen beginnt um neun.',['Rennen','beginnt','neun','um'],'das Rennen: Hier ist es ein Nomen.'],
[N,'Beim Lesen wird er ruhig.',['Lesen','wird','ruhig','er'],'«Beim» enthält einen Artikel: das Lesen.'],
[N,'Sie wünscht dir alles Gute.',['Gute','wünscht','alles','dir'],'Nach «alles» wird das Adjektiv zum Nomen.'],
[V,'Die lachenden Gäste essen Kuchen.',['essen','lachenden','Gäste','Kuchen'],'«lachenden» beschreibt die Gäste und ist ein Adjektiv.'],
[V,'Zum Frühstück nehmen wir Müesli.',['nehmen','Frühstück','Müesli','Zum'],'«Frühstück» ist ein Nomen.'],
[A,'Das Blau des Himmels ist herrlich.',['herrlich','Blau','Himmels','ist'],'«Blau» ist hier ein Nomen.'],
[A,'Die gestrichene Wand glänzt.',['gestrichene','Wand','glänzt','Die'],'«gestrichene» beschreibt die Wand.'],
[A,'Er läuft erstaunlich schnelle Runden.',['schnelle','läuft','Runden','Er'],'«schnelle» beschreibt die Runden.'],
[PR,'Trotz des Regens spielen sie weiter.',['Trotz','weiter','spielen','Regens'],'«Trotz» steht vor einem Nomen im Genitiv.'],
[PR,'Während der Pause bleibt er sitzen.',['Während','bleibt','sitzen','Pause'],'«Während» gehört zu «der Pause».'],
[K,'Er übt, damit er besser wird.',['damit','übt','besser','wird'],'«damit» verbindet zwei Teile.'],
[K,'Sie fragt, ob du kommst.',['ob','fragt','du','kommst'],'«ob» verbindet zwei Teile.'],
[AD,'Er singt oft falsch.',['oft','singt','falsch','Er'],'«oft» sagt, wie häufig. «falsch» ist ein Adjektiv.'],
[P,'Niemand kennt die Antwort.',['Niemand','kennt','Antwort'],'«Niemand» steht für Personen.'],
[PF,'Gewonnen hat leider niemand.',['hat','Gewonnen','leider','niemand'],'«hat» ändert sich mit der Person.'],
[PF,'Das Essen schmeckt allen.',['schmeckt','Essen','allen','Das'],'«Essen» ist hier ein Nomen.'],
[AR,'Gib mir bitte ein Blatt.',['ein','mir','bitte','Blatt'],'«ein» ist der unbestimmte Artikel.']
]);
/* ===== Kapitel 2: Verschiebeprobe ===== */
C='verschiebe';
const TR=(stufe,list)=>list.forEach(s=>{const cuts=[],tokens=s.split(' ').map((w,i)=>{if(w.endsWith('|')){cuts.push(i);return w.slice(0,-1);}return w;});add({typ:'trenn',cats:['sg1'],stufe,tokens,cuts,why:tokens.map((x,i)=>x+(cuts.includes(i)?' |':'')).join(' ')});});
TR(1,['Die Sonne| scheint| warm','Paul| isst| einen Apfel','Heute| kommt| mein Onkel','Die Kinder| bauen| eine Hütte','Am Abend| liest| Oma| Zeitung','Unser Hund| schläft| im Korb']);
TR(2,['Am Samstag| besucht| meine Familie| den Zoo','Der Verkäufer| gibt| dem Kunden| das Wechselgeld','Nach dem Essen| putzt| Lara| ihre Zähne','Im Winter| fahren| wir| oft| Ski','Der Arzt| hat| dem Mann| geholfen']);
TR(3,['Seit einer Woche| übt| die ganze Band| jeden Abend| das neue Lied','Wegen des starken Windes| bleiben| die Boote| heute| im Hafen','Der Bruder meiner Freundin| hat| uns| gestern| seine Sammlung| gezeigt','Vor dem Konzert| stimmen| die Musiker| ihre Instrumente| sorgfältig','Am letzten Schultag| schenkte| die Klasse| ihrer Lehrerin| einen Blumenstrauss','Trotz der Kälte| spielen| die kleinen Kinder| fröhlich| im Garten','Nächsten Sommer| will| meine Tante| mit uns| nach Schweden| reisen','Die Frau mit dem grünen Schal| wartet| seit zehn Minuten| auf das Tram','Im Keller unseres Hauses| haben| wir| eine alte Kiste| entdeckt','Aus Versehen| hat| der neue Kellner| dem Gast| Saft| über die Hose| geschüttet']);
/* Zählen und Umstellen – schwierig */
const PB=list=>list.forEach(a=>add({typ:'probe',cats:['sg2'],stufe:3,prompt:a[0],opts:a[1],answer:a[1][0],why:'<b>'+a[1][0]+end(a[1][0])+'</b> '+a[2]}));
const wie=s=>'Wie viele Satzglieder hat «'+s+'»?';
PB([
[wie('Seit dem Sommer trainiert die Schwester meines Freundes dreimal pro Woche im Verein.'),['5','4','6','7'],'Seit dem Sommer · trainiert · die Schwester meines Freundes · dreimal pro Woche · im Verein.'],
[wie('Vor der Abfahrt hat uns der Fahrer die Regeln erklärt.'),['5','6','4','7'],'Vor der Abfahrt · hat … erklärt · uns · der Fahrer · die Regeln.'],
[wie('Der alte Mann mit dem braunen Mantel füttert jeden Morgen die Enten.'),['4','5','6','3'],'Der alte Mann mit dem braunen Mantel · füttert · jeden Morgen · die Enten.'],
[wie('Wegen einer Baustelle fährt der Bus heute auf einem Umweg zum Bahnhof.'),['6','5','4','8'],'Wegen einer Baustelle · fährt · der Bus · heute · auf einem Umweg · zum Bahnhof.'],
['Welche Wörter bleiben beim Verschieben zusammen? «Das Mädchen aus der Nachbarklasse leiht mir ihr Velo.»',['Das Mädchen aus der Nachbarklasse','Nachbarklasse leiht mir','mir ihr Velo','leiht mir'],'«aus der Nachbarklasse» gehört zu «Das Mädchen».'],
['Welche Umstellung ist <b>falsch</b>? «Meine Eltern haben uns gestern vom Bahnhof abgeholt.»',['Gestern meine Eltern haben uns vom Bahnhof abgeholt.','Gestern haben uns meine Eltern vom Bahnhof abgeholt.','Vom Bahnhof haben uns meine Eltern gestern abgeholt.','Uns haben meine Eltern gestern vom Bahnhof abgeholt.'],'Vor der Personalform darf nur ein Satzglied stehen.']
]);
const UM=list=>list.forEach(a=>add({typ:'umstellen',cats:['sg2'],stufe:3,input:true,noCards:true,prompt:'Stelle den Satz um. Beginne mit «'+a[0]+'».',sent:a[1],answer:a[2],accept:a[3]||[],why:'<b>'+a[2]+'</b> Die Personalform bleibt an zweiter Stelle.'}));
UM([
['Vor dem Essen','Wir waschen vor dem Essen die Hände.','Vor dem Essen waschen wir die Hände.'],
['Diese Aufgabe','Ich habe diese Aufgabe nicht verstanden.','Diese Aufgabe habe ich nicht verstanden.'],
['Wegen der Prüfung','Er ist wegen der Prüfung nervös.','Wegen der Prüfung ist er nervös.'],
['Ihrer Grossmutter','Sie schreibt ihrer Grossmutter oft eine Karte.','Ihrer Grossmutter schreibt sie oft eine Karte.'],
['Am Ende der Ferien','Wir räumen am Ende der Ferien den Keller auf.','Am Ende der Ferien räumen wir den Keller auf.']
]);
/* ===== Kapitel 3: Verbale Wortkette ===== */
C='verbale';
/* Infinitiv: [Form, Lösung, falsch, falsch, falsch] */
const R=(stufe,list)=>list.forEach(a=>add({typ:'rohform',cats:['sg1'],stufe,prompt:'Wie lautet der Infinitiv von «'+a[0]+'»?',opts:a.slice(1),answer:a[1],why:'<b>'+a[1]+'.</b> Der Infinitiv ist die Grundform, wie im Wörterbuch.'}));
R(1,[['du spielst','spielen','spielst','gespielt','spielte'],['er kocht','kochen','kocht','gekocht','kochte'],['wir lernten','lernen','lernten','gelernt','lernte'],['ich male','malen','male','gemalt','malte'],['sie tanzt','tanzen','tanzt','getanzt','tanzte'],['ihr schreibt','schreiben','schreibt','geschrieben','schrieb'],['er kauft','kaufen','kauft','gekauft','kaufte'],['sie singt','singen','singt','gesungen','sang'],['du fragst','fragen','fragst','gefragt','fragte'],['wir rannten','rennen','rannten','gerannt','rannte'],['ich höre','hören','höre','gehört','hörte'],['es regnet','regnen','regnet','geregnet','regnete']]);
R(2,[['er gibt','geben','gibt','gegeben','gab'],['du hilfst','helfen','hilfst','geholfen','half'],['sie schlief','schlafen','schlief','geschlafen','schläft'],['er trug','tragen','trug','getragen','trägt'],['du siehst','sehen','siehst','gesehen','sah'],['wir sind geflogen','fliegen','geflogen','flogen','sein'],['er hat gefunden','finden','gefunden','fand','haben'],['sie macht mit','mitmachen','machen','macht','mitgemacht'],['ich stehe auf','aufstehen','stehen','aufgestanden','stand'],['du isst','essen','isst','gegessen','ass'],['er kann','können','kann','konnte','gekonnt']]);
R(3,[['er wusste','wissen','wusste','gewusst','weisen'],['sie gäbe','geben','gäbe','gaben','gegeben'],['wir hätten','haben','hätten','hatten','gehabt'],['du wirst','werden','wirst','geworden','wurde'],['er schlief ein','einschlafen','schlafen','eingeschlafen','schlief'],['sie lud mich ein','einladen','laden','eingeladen','lud'],['es ist gebaut worden','bauen','gebaut','worden','werden'],['er mag','mögen','mag','mochte','machen'],['du durftest','dürfen','durftest','gedurft','durfte'],['ich bin gewesen','sein','gewesen','war','bin'],['sie zog um','umziehen','ziehen','umgezogen','zog'],['er bat','bitten','bat','gebeten','bieten'],['sie lag','liegen','lag','gelegen','legen'],['er sass','sitzen','sass','gesessen','setzen'],['du befiehlst','befehlen','befiehlst','befahl','befohlen'],['wir bekamen mit','mitbekommen','bekommen','mitbekamen','kommen'],['er hat sich beeilt','sich beeilen','beeilt','sich beeilt','eilt'],['sie ist erschrocken','erschrecken','erschrocken','erschrak','schrecken']]);
/* Verbale Teile – schwierig */
const PT=list=>list.forEach(a=>add({typ:'praedikat',cats:['sg2'],stufe:3,input:true,noCards:true,prompt:'Schreibe alle verbalen Teile.',sent:a[0],answer:a[1],accept:[],why:'<b>'+a[1]+'</b>'}));
PT([['Am Nachmittag wird das neue Regal aufgebaut.','wird aufgebaut'],['Sie hätte den Zug fast verpasst.','hätte verpasst'],['Gelacht haben wir den ganzen Abend.','Gelacht haben']]);
const MK=list=>list.forEach(s=>{const targets=[],tokens=s.split(' ').map((w,i)=>{if(w[0]==='*'){targets.push(i);return w.slice(1);}return w;});add({typ:'markieren',cats:['sg2'],stufe:3,tokens,targets,why:'Verbale Teile: '+targets.map(i=>tokens[i].replace(/[.!?]$/,'')).join(', ')+'.'});});
MK(['Das Fenster *muss heute noch *geputzt *werden.','Die singenden Kinder *ziehen durch das Dorf *weiter.']);
/* Stellung */
const S=(stufe,list)=>list.forEach(a=>add({typ:'wissen',cats:['sg3'],stufe,prompt:a[0],opts:a[1],answer:a[1][0],why:'<b>'+a[1][0]+end(a[1][0])+'</b> '+a[2]}));
const richtig=(o,why)=>['Welcher Satz ist richtig gebaut?',o,why];
const Z2='Die Personalform steht im Aussagesatz an zweiter Stelle.',ZE='Die übrigen verbalen Teile stehen am Schluss.';
S(1,[
richtig(['Lea spielt Gitarre.','Lea Gitarre spielt.','Lea Gitarre spielen.','Gitarre Lea spielt.'],Z2),
richtig(['Heute koche ich.','Heute ich koche.','Ich heute koche.','Heute ich koche heute.'],Z2),
richtig(['Am Montag beginnt die Schule.','Am Montag die Schule beginnt.','Die Schule am Montag beginnt.','Am Montag beginnt Schule die.'],Z2),
richtig(['Wir haben gegessen.','Wir gegessen haben.','Wir gegessen haben heute.','Gegessen wir haben.'],Z2+' '+ZE),
richtig(['Er will schlafen.','Er schlafen will.','Er will schlafe.','Schlafen er will.'],Z2+' '+ZE),
['Welches Wort steht an <b>zweiter Stelle</b>? «Morgen kommt Tim.»',['kommt','Morgen','Tim'],Z2],
['Welches Wort steht an <b>zweiter Stelle</b>? «Die Katze miaut laut.»',['miaut','Die','Katze','laut'],'«Die Katze» ist zusammen die erste Stelle.'],
['Wo steht die Personalform? «Kommst du mit?»',['am Satzanfang','an zweiter Stelle','am Satzende','in der Mitte'],'In der Ja-/Nein-Frage steht sie vorne.'],
['Wo steht die Personalform? «Peter liest ein Heft.»',['an zweiter Stelle','am Satzanfang','am Satzende','an dritter Stelle'],Z2],
['Wo steht «gelesen»? «Sie hat das Buch gelesen.»',['am Satzende','am Satzanfang','an zweiter Stelle','vor der Personalform'],ZE],
['Ergänze: «Er ___ gestern Fussball ___.»',['hat … gespielt','gespielt … hat','hat … spielen','spielt … hat'],Z2+' '+ZE],
['Ergänze: «Ich ___ morgen früh ___.»',['muss … aufstehen','aufstehen … muss','muss … aufgestanden','aufstehe … muss'],Z2+' '+ZE],
['Ergänze: «___ du mir ___?»',['Kannst … helfen','Helfen … kannst','Kannst … geholfen','Du … helfen'],'In der Frage steht die Personalform vorne.'],
['Welcher Satz ist eine <b>Frage</b> mit der Personalform am Anfang?',['Hast du Zeit?','Du hast Zeit.','Wann hast du Zeit?','Jetzt hast du Zeit.'],'«Hast» steht ganz vorne.'],
['Wo steht «an»? «Der Film fängt an.»',['am Satzende','an zweiter Stelle','am Satzanfang','vor der Personalform'],'Der Verbzusatz steht am Schluss.'],
['Welches Wort gehört ans <b>Satzende</b>? «Wir … heute Abend … (fernsehen)»',['fern','sehen','wir','heute'],'Wir sehen heute Abend fern.'],
['Welches Wort steht an <b>zweiter Stelle</b>? «Im Garten wachsen Tomaten.»',['wachsen','Im','Garten','Tomaten'],'«Im Garten» ist zusammen die erste Stelle.']
]);
S(2,[
richtig(['Gestern habe ich lange geschlafen.','Gestern ich habe lange geschlafen.','Gestern habe ich geschlafen lange.','Ich gestern habe lange geschlafen.'],Z2+' '+ZE),
richtig(['Nach der Pause räumen wir das Zimmer auf.','Nach der Pause wir räumen das Zimmer auf.','Nach der Pause räumen wir auf das Zimmer.','Nach der Pause aufräumen wir das Zimmer.'],Z2+' '+ZE),
richtig(['Am Freitag darfst du länger bleiben.','Am Freitag du darfst länger bleiben.','Am Freitag darfst du bleiben länger.','Du am Freitag darfst länger bleiben.'],Z2+' '+ZE),
richtig(['Hat Anna ihre Jacke mitgenommen?','Hat Anna ihre mitgenommen Jacke?','Hat mitgenommen Anna ihre Jacke?','Hat Anna mitgenommen ihre Jacke?'],'In der Ja-/Nein-Frage steht die Personalform vorne, der Rest am Schluss.'),
richtig(['Mein Onkel wird nächstes Jahr ein Haus bauen.','Mein Onkel wird bauen nächstes Jahr ein Haus.','Mein Onkel nächstes Jahr wird ein Haus bauen.','Mein Onkel wird nächstes Jahr bauen ein Haus.'],Z2+' '+ZE),
['Welches Wort steht an <b>zweiter Stelle</b>? «Die neue Lehrerin erklärt die Aufgabe.»',['erklärt','neue','Lehrerin','die'],'«Die neue Lehrerin» ist zusammen die erste Stelle.'],
['Welches Wort steht an <b>zweiter Stelle</b>? «Seit einer Stunde wartet er.»',['wartet','einer','Stunde','er'],'«Seit einer Stunde» ist die erste Stelle.'],
['Welcher verbale Teil steht am Schluss? «Sie ruft ihren Vater an.»',['an','ruft','Vater','ihren'],'Der Verbzusatz steht am Schluss.'],
['Welcher verbale Teil steht am Schluss? «Ich kann heute nicht kommen.»',['kommen','kann','nicht','heute'],'Der Infinitiv steht am Schluss.'],
['Welcher verbale Teil steht am Schluss? «Er hat seinen Schlüssel verloren.»',['verloren','hat','Schlüssel','seinen'],'Das Partizip steht am Schluss.'],
['Ergänze: «Am Sonntag ___ wir unsere Grosseltern ___.»',['laden … ein','einladen … wir','laden … einladen','ein … laden'],Z2+' '+ZE],
['Ergänze: «Der Zug ___ um acht Uhr ___.»',['fährt … ab','abfährt … ist','ab … fährt','fährt … abfahren'],Z2+' '+ZE],
['Wo steht die Personalform? «Bring mir bitte das Salz!»',['am Satzanfang','an zweiter Stelle','am Satzende','vor «Salz»'],'In der Aufforderung steht sie vorne.'],
['Wo steht die Personalform? «Wann beginnt das Konzert?»',['an zweiter Stelle','am Satzanfang','am Satzende','an dritter Stelle'],'Nach dem Fragewort kommt die Personalform.'],
['Welche Verbteile bilden den Rahmen um die Satzmitte? «Wir haben im Wald viele Pilze gefunden.»',['haben und gefunden','Wir und gefunden','haben und Pilze','im und gefunden'],'Personalform an zweiter Stelle, Partizip am Schluss.'],
['Welche Verbteile bilden den Rahmen um die Satzmitte? «Du musst vor dem Essen die Hände waschen.»',['musst und waschen','Du und waschen','musst und Hände','vor und waschen'],'Personalform an zweiter Stelle, Infinitiv am Schluss.']
]);
S(3,[
richtig(['Trotz des schlechten Wetters sind wir wandern gegangen.','Trotz des schlechten Wetters wir sind wandern gegangen.','Trotz des schlechten Wetters sind gegangen wir wandern.','Trotz des Wetters wir wandern sind gegangen.'],'Vor der Personalform steht nur ein Satzglied.'),
richtig(['Den ganzen Nachmittag hat der Hund im Schatten gelegen.','Den ganzen Nachmittag der Hund hat im Schatten gelegen.','Den ganzen Nachmittag hat der Hund gelegen im Schatten.','Der Hund den ganzen Nachmittag hat im Schatten gelegen.'],Z2+' '+ZE),
richtig(['Diese Geschichte hätte ich dir nicht erzählen sollen.','Diese Geschichte ich hätte dir nicht erzählen sollen.','Diese Geschichte hätte ich dir sollen nicht erzählen.','Diese Geschichte hätte erzählen ich dir nicht sollen.'],Z2+' '+ZE),
['Welches Wort steht an <b>zweiter Stelle</b>? «Der Hund unserer Nachbarn bellt oft.»',['bellt','Hund','unserer','Nachbarn'],'«Der Hund unserer Nachbarn» ist zusammen die erste Stelle.'],
['Welches Wort steht an <b>zweiter Stelle</b>? «Kurz vor dem Ende des Spiels fiel ein Tor.»',['fiel','vor','Ende','Tor'],'«Kurz vor dem Ende des Spiels» ist ein Satzglied.'],
['Welches Wort steht an <b>zweiter Stelle</b>? «Das Buch auf dem obersten Regal gehört mir.»',['gehört','Buch','auf','mir'],'«Das Buch auf dem obersten Regal» ist ein Satzglied.'],
['Wo steht die Personalform? «Gelacht hat niemand.»',['an zweiter Stelle','am Satzanfang','am Satzende','Der Satz hat keine.'],'«Gelacht» steht vorne, «hat» an zweiter Stelle.'],
['Welcher verbale Teil steht ganz vorne? «Gewonnen haben die Gäste.»',['das Partizip','die Personalform','der Infinitiv','der Verbzusatz'],'«Gewonnen» ist das Partizip, «haben» folgt an zweiter Stelle.'],
['In welchem Satz steht die Personalform <b>nicht</b> an zweiter Stelle?',['Bleibst du zum Essen?','Du bleibst zum Essen.','Zum Essen bleibst du.','Heute bleibst du zum Essen.'],'In der Ja-/Nein-Frage steht sie am Anfang.'],
['In welchem Satz steht am Schluss ein <b>Verbzusatz</b>?',['Er gibt nie auf.','Er sitzt auf dem Stuhl.','Er zählt auf dich.','Er steigt auf den Turm.'],'«aufgeben»: Der Verbzusatz «auf» steht am Schluss.'],
['In welchem Satz stehen am Schluss <b>zwei</b> verbale Teile?',['Das Haus wird bald renoviert werden.','Er wird bald renovieren.','Sie hat viel gearbeitet.','Ich will jetzt gehen.'],'«renoviert werden» sind zwei Teile.'],
['Welche Reihenfolge stimmt am Satzende? «Ich habe gestern nicht ___.»',['kommen können','können kommen','gekonnt kommen','kommen gekönnt'],'Zuerst der Infinitiv, dann das Modalverb.'],
['Ergänze: «Bis morgen ___ der Aufsatz ___ ___.»',['muss … geschrieben sein','ist … geschrieben müssen','muss … sein geschrieben','geschrieben … muss sein'],'Personalform an zweiter Stelle, dann Partizip und Infinitiv.'],
['Ergänze: «Nach dem Lager ___ alle müde ___.»',['sind … gewesen','gewesen … sind','sind … sein','haben … gewesen'],'«sein» bildet das Perfekt mit «sind».'],
['Welcher Satz ist eine richtige Umstellung mit dem Partizip vorne?',['Vergessen habe ich das nie.','Vergessen ich habe das nie.','Vergessen nie ich habe das.','Vergessen das ich habe nie.'],'Auch hier steht die Personalform an zweiter Stelle.'],
['Wie viele Wörter stehen <b>vor</b> der Personalform? «Die Frau mit dem kleinen Hund grüsst immer.»',['6','1','2','5'],'«Die Frau mit dem kleinen Hund» sind sechs Wörter, aber nur eine Stelle.'],
['Wie viele Satzglieder stehen <b>vor</b> der Personalform? «In den Ferien am Meer haben wir viel erlebt.»',['eines','zwei','drei','keines'],'Vor der Personalform steht im Aussagesatz nur ein Satzglied.'],
['Welche Umstellung ist <b>falsch</b>? «Er ist gestern früh abgereist.»',['Gestern er ist früh abgereist.','Gestern ist er früh abgereist.','Abgereist ist er gestern früh.','Ist er gestern früh abgereist?'],'Vor der Personalform darf nur ein Satzglied stehen.'],
['Wo steht die Personalform im Satz «Hätte ich nur früher angefangen!»?',['am Satzanfang','an zweiter Stelle','am Satzende','Der Satz hat keine.'],'«Hätte» steht hier ganz vorne.']
]);
/* Verbale Wortkette: [Satz, Lösung, weitere richtige Reihenfolgen] */
const WKT=(stufe,list)=>list.forEach(a=>add({typ:'wortkette',cats:['sg4'],stufe,input:true,prompt:'Bilde die verbale Wortkette.',sent:a[0],answer:a[1],accept:a[2]||[],strict:false,why:'<b>'+a[1]+'</b> Das Subjekt fällt weg, das Verb steht als Infinitiv am Schluss.'}));
WKT(1,[
['Ich putze meine Zähne.','meine Zähne putzen'],['Er trinkt ein Glas Milch.','ein Glas Milch trinken'],['Wir spielen im Garten.','im Garten spielen'],['Sie schreibt einen Brief.','einen Brief schreiben'],['Du fütterst die Katze.','die Katze füttern'],
['Lara deckt den Tisch.','den Tisch decken'],['Paul giesst die Blumen.','die Blumen giessen'],['Die Kinder singen ein Lied.','ein Lied singen'],['Wir gehen ins Kino.','ins Kino gehen'],['Er fährt mit dem Bus.','mit dem Bus fahren']]);
WKT(2,[
['Die Mutter holt das Kind ab.','das Kind abholen'],['Wir kaufen am Samstag ein.','am Samstag einkaufen'],['Nina macht das Fenster zu.','das Fenster zumachen'],['Er schliesst die Tür ab.','die Tür abschliessen'],
['Du bringst den Abfall hinaus.','den Abfall hinausbringen'],['Sie zieht ihre Jacke an.','ihre Jacke anziehen'],['Ich lade meine Freunde ein.','meine Freunde einladen'],['Der Koch schneidet das Gemüse klein.','das Gemüse klein schneiden',['das Gemüse kleinschneiden']],
['Wir packen heute die Koffer.','heute die Koffer packen',['die Koffer heute packen']],['Er trägt der Nachbarin die Tasche.','der Nachbarin die Tasche tragen'],['Mia übt jeden Abend Klavier.','jeden Abend Klavier üben'],['Die Gäste warten vor der Tür.','vor der Tür warten'],['Man wäscht vor dem Essen die Hände.','vor dem Essen die Hände waschen',['die Hände vor dem Essen waschen']]]);
WKT(3,[
['Wir sortieren am Nachmittag die alten Fotos ein.','am Nachmittag die alten Fotos einsortieren',['die alten Fotos am Nachmittag einsortieren']],
['Er ruft nach der Arbeit seinen Bruder zurück.','nach der Arbeit seinen Bruder zurückrufen',['seinen Bruder nach der Arbeit zurückrufen']],
['Sie bereitet sich gründlich auf die Prüfung vor.','sich gründlich auf die Prüfung vorbereiten',['sich auf die Prüfung gründlich vorbereiten']],
['Die Lehrerin teilt den Schülern die Blätter aus.','den Schülern die Blätter austeilen'],
['Du stellst vor dem Film dein Handy ab.','vor dem Film dein Handy abstellen',['dein Handy vor dem Film abstellen']],
['Ich gebe meiner Freundin morgen das Buch zurück.','meiner Freundin morgen das Buch zurückgeben',['morgen meiner Freundin das Buch zurückgeben']],
['Wir beeilen uns auf dem Heimweg.','sich auf dem Heimweg beeilen',['uns auf dem Heimweg beeilen']],
['Er ärgert sich nicht über den Fehler.','sich nicht über den Fehler ärgern',['sich über den Fehler nicht ärgern']],
['Er bringt am Montag die ausgeliehenen Bücher zurück.','am Montag die ausgeliehenen Bücher zurückbringen',['die ausgeliehenen Bücher am Montag zurückbringen']],
['Sie füllt das Formular vollständig aus.','das Formular vollständig ausfüllen'],
['Der Gärtner schneidet im Frühling die Hecke zurück.','im Frühling die Hecke zurückschneiden',['die Hecke im Frühling zurückschneiden']],
['Ihr hängt die nasse Wäsche draussen auf.','die nasse Wäsche draussen aufhängen',['draussen die nasse Wäsche aufhängen']],
['Die Feuerwehr sperrt wegen des Brandes die Strasse ab.','wegen des Brandes die Strasse absperren',['die Strasse wegen des Brandes absperren']],
['Mein Vater liest meiner Schwester eine Geschichte vor.','meiner Schwester eine Geschichte vorlesen'],
['Du schaust dir das Ergebnis genau an.','sich das Ergebnis genau anschauen',['dir das Ergebnis genau anschauen']],
['Er geht mit seinem Hund im Wald spazieren.','mit seinem Hund im Wald spazieren gehen',['im Wald mit seinem Hund spazieren gehen']],
['Sie lernt seit einem Monat Gitarre spielen.','seit einem Monat Gitarre spielen lernen'],
['Wir nehmen den Regenschirm sicherheitshalber mit.','den Regenschirm sicherheitshalber mitnehmen',['sicherheitshalber den Regenschirm mitnehmen']],
['Die Band tritt am Freitag in der Aula auf.','am Freitag in der Aula auftreten',['in der Aula am Freitag auftreten']],
['Ich stehe in den Ferien spät auf.','in den Ferien spät aufstehen']]);
{ /* Verbale Teile benennen */
const PF='Personalform',IN='Infinitiv',PA='Partizip',VZ='Verbzusatz';
/* [Wort, Satz, Lösung] */
const B=(stufe,list)=>list.forEach(a=>{const g={[PF]:'Sie ist angepasst an Person, Zeit und Modus.',[IN]:'Das ist die Grundform des Verbs.',[PA]:'So wird das Perfekt oder Passiv gebildet.',[VZ]:'Er gehört zum Verb und steht hier getrennt.'};
add({typ:'wissen',cats:['sg5'],stufe,prompt:'Was ist «'+a[0]+'» in diesem Satz? «'+a[1]+'»',opts:[a[2]].concat([PF,IN,PA,VZ].filter(x=>x!==a[2])),answer:a[2],why:'<b>'+a[2]+'.</b> '+g[a[2]]});});
B(1,[
['spielt','Der Junge spielt Flöte.',PF],['liest','Meine Tante liest viel.',PF],['schlafen','Ich will schlafen.',IN],['schwimmen','Wir können gut schwimmen.',IN],
['gemalt','Er hat ein Bild gemalt.',PA],['gekocht','Sie hat Reis gekocht.',PA],['auf','Er räumt das Zimmer auf.',VZ],['an','Der Film fängt an.',VZ],
['hat','Lea hat viel gelernt.',PF],['muss','Tim muss gehen.',PF],['mit','Kommst du mit?',VZ],['helfen','Du sollst mir helfen.',IN]]);
B(2,[
['ist','Der Bus ist pünktlich gekommen.',PF],['gekommen','Der Bus ist pünktlich gekommen.',PA],['wird','Es wird bald regnen.',PF],['regnen','Es wird bald regnen.',IN],
['ab','Der Zug fährt um sieben ab.',VZ],['fährt','Der Zug fährt um sieben ab.',PF],['gegessen','Habt ihr schon gegessen?',PA],['Habt','Habt ihr schon gegessen?',PF],
['gesehen','Gestern haben wir einen Fuchs gesehen.',PA],['ein','Sie lädt alle ein.',VZ],['Räum','Räum bitte dein Zimmer auf!',PF],['auf','Räum bitte dein Zimmer auf!',VZ],
['warten','Du musst noch ein wenig warten.',IN],['verloren','Wo hast du den Schlüssel verloren?',PA],['zu','Er macht leise die Türe zu.',VZ],['fliegen','Nächstes Jahr wollen wir nach London fliegen.',IN],['wollen','Nächstes Jahr wollen wir nach London fliegen.',PF]]);
B(3,[
['gebaut','Die Brücke wird neu gebaut.',PA],['wird','Die Brücke wird neu gebaut.',PF],['worden','Das Fenster ist repariert worden.',PA],['werden','Das Zelt muss aufgestellt werden.',IN],['aufgestellt','Das Zelt muss aufgestellt werden.',PA],
['sein','Er wird schon angekommen sein.',IN],['angekommen','Er wird schon angekommen sein.',PA],['kommen','Sie hat nicht kommen können.',IN],['können','Sie hat nicht kommen können.',IN],
['Vergessen','Vergessen habe ich nichts.',PA],['Aufstehen','Aufstehen will er nicht.',IN],['fern','Am Abend sehen wir selten fern.',VZ],['statt','Das Konzert findet im Freien statt.',VZ],
['lernen','Die Kinder lernen schnell.',PF],['besucht','Sie besucht ihre Grossmutter.',PF],['besucht','Sie hat ihre Grossmutter besucht.',PA],['erzählt','Er hat uns alles erzählt.',PA],['erzählt','Er erzählt uns alles.',PF],
['gehen','Morgen gehen wir früh los.',PF],['los','Morgen gehen wir früh los.',VZ]]);
}
})();
