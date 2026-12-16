/* Kapitel Satzlehre 1: Wortlehre und Satzlehre. */
(function(){
'use strict';
const GT=window.GT,mk=GT.mk,tryW=GT.tryW,T=GT.table;
const C={sg1:'Wort oder Satz',sg2:'Wortart oder Satzglied',sg3:'Satz erkennen',sg4:'Fachbegriffe'};
const task=[];

const A=[
['Was untersucht die <b>Wortlehre</b>?',['einzelne Wörter und ihre Wortart','ganze Sätze und ihre Glieder','Satzzeichen','Aufsätze'],'einzelne Wörter und ihre Wortart','Wortlehre: Nomen, Verb, Adjektiv, Pronomen, Partikel.','sg1',1],
['Was untersucht die <b>Satzlehre</b>?',['wie Wörter zu Sätzen werden','wie man Wörter schreibt','wie man Gedichte liest','wie man Geschichten erzählt'],'wie Wörter zu Sätzen werden','Satzlehre: Satzglieder, Satzarten, Haupt- und Nebensatz.','sg1',1],
['Wo gehört «Nomen» hin?',['Wortlehre','Satzlehre','beides','keines'],'Wortlehre','Nomen ist eine Wortart.','sg1',1],
['Wo gehört «Subjekt» hin?',['Satzlehre','Wortlehre','beides','keines'],'Satzlehre','Subjekt ist ein Satzglied.','sg1',1],
['Wo gehört «Verb» hin?',['Wortlehre','Satzlehre','beides','keines'],'Wortlehre','Verb ist eine Wortart.','sg1',1],
['Wo gehört «Prädikat» hin?',['Satzlehre','Wortlehre','beides','keines'],'Satzlehre','Prädikat ist ein Satzglied.','sg1',1],
['Wo gehört «Adjektiv» hin?',['Wortlehre','Satzlehre','beides','keines'],'Wortlehre','Adjektiv ist eine Wortart.','sg1',1],
['Wo gehört «Objekt» hin?',['Satzlehre','Wortlehre','beides','keines'],'Satzlehre','Objekt ist ein Satzglied.','sg1',1],
['Wo gehört «Nebensatz» hin?',['Satzlehre','Wortlehre','beides','keines'],'Satzlehre','Nebensatz ist ein Teilsatz. Er gehört zur Satzlehre.','sg1',1],
['Wo gehört «Pronomen» hin?',['Wortlehre','Satzlehre','beides','keines'],'Wortlehre','Pronomen ist eine Wortart.','sg1',1],
['Ein Satzglied kann aus <b>einem oder mehreren</b> Wörtern bestehen.<br>Wie viele Satzglieder hat: «Der kleine Hund bellt laut.»?',['3','4','2','5'],'3','Der kleine Hund · bellt · laut.','sg2',1],
['Wie viele Satzglieder hat: «Anna liest ein Buch.»?',['3','4','2','1'],'3','Anna · liest · ein Buch.','sg2',1],
['Wie viele Satzglieder hat: «Gestern spielte Tim im Garten Fussball.»?',['5','4','3','6'],'5','Gestern · spielte · Tim · im Garten · Fussball.','sg2',2],
['Wie viele Satzglieder hat: «Mein Bruder schenkt mir heute ein Buch.»?',['5','4','6','3'],'5','Mein Bruder · schenkt · mir · heute · ein Buch.','sg2',2],
['Wie viele Satzglieder hat: «Es regnet.»?',['2','1','3','4'],'2','Es · regnet.','sg2',1],
['Wie viele <b>Wörter</b> hat: «Der kleine Hund bellt laut.»?',['5','3','4','6'],'5','Der · kleine · Hund · bellt · laut.','sg2',1],
['Was ist ein <b>Satzglied</b>?',['ein Wort oder eine Wortgruppe, die man im Satz zusammen verschiebt','ein einzelnes Wort','ein Satzzeichen','ein Buchstabe'],'ein Wort oder eine Wortgruppe, die man im Satz zusammen verschiebt','Mit der Verschiebeprobe findest du die Satzglieder.','sg2',2],
['Welche Wortgruppe ist ein <b>vollständiger Satz</b>?',['Anna lacht.','Der grosse Hund','Auf dem Tisch','Gestern Abend'],'Anna lacht.','Subjekt «Anna» und Prädikat «lacht».','sg3',1],
['Welche Wortgruppe ist ein <b>vollständiger Satz</b>?',['Wir spielen Fussball.','Der alte Mann','Im Park','Mit dem Bus'],'Wir spielen Fussball.','Hier gibt es Subjekt und Prädikat.','sg3',1],
['Welche Wortgruppe ist <b>kein</b> Satz?',['Im grossen Garten','Es regnet.','Komm her!','Hilfe!'],'Im grossen Garten','Es fehlt das Verb in der Personalform.','sg3',2],
['Welches Satzzeichen steht am Ende eines Aussagesatzes?',['Punkt','Fragezeichen','Ausrufezeichen','Komma'],'Punkt','Aussagesätze enden mit einem Punkt.','sg3',1],
['Welches Wort ist die <b>Wortart</b>, welches das <b>Satzglied</b>? «Hund» ist …',['Wortart: Nomen · Satzglied: z. B. Subjekt','Wortart: Subjekt','Wortart: Prädikat','Wortart: Objekt'],'Wortart: Nomen · Satzglied: z. B. Subjekt','Eine Wortart sagt, was ein Wort ist. Ein Satzglied sagt, welche Aufgabe es im Satz hat.','sg2',2],
['Bei «Der Hund bellt.» ist «bellt» …',['Wortart: Verb · Satzglied: Prädikat','Wortart: Nomen · Satzglied: Subjekt','Wortart: Adjektiv · Satzglied: Objekt','Wortart: Partikel · Satzglied: Subjekt'],'Wortart: Verb · Satzglied: Prädikat','Das Verb bildet das Prädikat.','sg2',2],
['Der Satz «Anna liest ein Buch.» hat welche Teile?',['Subjekt · Prädikat · Objekt','Subjekt · Subjekt · Prädikat','Prädikat · Prädikat · Objekt','Objekt · Objekt · Subjekt'],'Subjekt · Prädikat · Objekt','Anna (Subjekt) · liest (Prädikat) · ein Buch (Objekt).','sg2',2]
];
A.forEach(a=>task.push({typ:'wissen',stufe:a[5],lv:1,cats:[a[4]],prompt:a[0],opts:a[1],answer:a[2],why:a[3]}));

const Z=[
['Wähle das <b>Verb</b>: «Anna liest ein Buch.»',['Anna','liest','ein','Buch'],'liest','«liest» ist das Verb (Prädikat).',1],
['Wähle das <b>Nomen</b>: «Der Hund bellt laut.»',['Der','Hund','bellt','laut'],'Hund','«Hund» ist ein Nomen.',1],
['Wähle das <b>Adjektiv</b>: «Das rote Auto fährt schnell.»',['Das','rote','Auto','fährt'],'rote','«rote» beschreibt das Auto.',2],
['Wähle das <b>Partikel</b>: «Wir spielen draussen.»',['Wir','spielen','draussen','–'],'draussen','«draussen» ist ein Adverb (Partikel).',2],
['Wähle das <b>Pronomen</b>: «Er kauft Brot.»',['Er','kauft','Brot'],'Er','«Er» ersetzt ein Nomen.',1]
];
Z.forEach(z=>task.push({typ:'wort',stufe:z[4],lv:1,cats:['sg2'],prompt:z[0],opts:z[1].filter(x=>x!=='–'),answer:z[2],why:z[3]}));


/* ---- NEU: Morphologie und Syntax ---- */
const A2=[
['Wie heisst die <b>Wortlehre</b> mit dem Fachwort?',['Morphologie','Syntax','Phonetik','Etymologie'],'Morphologie','Morphologie = Lehre von den Wörtern und ihren Formen.','sg4',1],
['Wie heisst die <b>Satzlehre</b> mit dem Fachwort?',['Syntax','Morphologie','Phonetik','Semantik'],'Syntax','Syntax = Lehre vom Bau der Sätze.','sg4',1],
['Zu welchem Bereich gehört die Frage: «Welche <b>Wortart</b> ist «schnell»?»',['Wortlehre (Morphologie)','Satzlehre (Syntax)','beiden','keinem'],'Wortlehre (Morphologie)','Die Wortart bestimmt man beim einzelnen Wort.','sg1',1],
['Zu welchem Bereich gehört die Frage: «Welches <b>Satzglied</b> ist «dem Lehrer»?»',['Satzlehre (Syntax)','Wortlehre (Morphologie)','beiden','keinem'],'Satzlehre (Syntax)','Satzglieder bestimmt man im ganzen Satz.','sg1',1],
['Zu welchem Bereich gehört die Frage: «Welches <b>Geschlecht</b> hat das Nomen «Handy»?»',['Wortlehre (Morphologie)','Satzlehre (Syntax)','beiden','keinem'],'Wortlehre (Morphologie)','Geschlecht, Fall und Zahl gehören zur Form des Wortes.','sg1',2],
['Zu welchem Bereich gehört die Frage: «Wie viele <b>Satzglieder</b> hat der Satz?»',['Satzlehre (Syntax)','Wortlehre (Morphologie)','beiden','keinem'],'Satzlehre (Syntax)','Satzglieder zählt man im Satz.','sg1',1],
['Zu welchem Bereich gehört die Frage: «In welcher <b>Zeitform</b> steht das Verb?»',['Wortlehre (Morphologie)','Satzlehre (Syntax)','beiden','keinem'],'Wortlehre (Morphologie)','Die Zeitform ist eine Form des Wortes.','sg1',2],
['Zu welchem Bereich gehört die Frage: «Ist der Satz ein <b>Hauptsatz</b> oder ein <b>Nebensatz</b>?»',['Satzlehre (Syntax)','Wortlehre (Morphologie)','beiden','keinem'],'Satzlehre (Syntax)','Haupt- und Nebensatz sind Teile des Satzbaus.','sg1',2],
['Zu welchem Bereich gehört die Frage: «Welche <b>Steigerungsform</b> hat «gross»?»',['Wortlehre (Morphologie)','Satzlehre (Syntax)','beiden','keinem'],'Wortlehre (Morphologie)','Steigerung ist eine Formveränderung des Adjektivs.','sg1',2],
['Zu welchem Bereich gehört die Frage: «Steht das Prädikat an der <b>zweiten Stelle</b>?»',['Satzlehre (Syntax)','Wortlehre (Morphologie)','beiden','keinem'],'Satzlehre (Syntax)','Die Stellung im Satz gehört zum Satzbau.','sg1',2],
['Was untersucht die <b>Morphologie</b>?',['die Form und Wortart einzelner Wörter','den Bau von Sätzen','die Aussprache','die Rechtschreibung'],'die Form und Wortart einzelner Wörter','Morphologie = Wortlehre.','sg4',2],
['Was untersucht die <b>Syntax</b>?',['wie Wörter zu Sätzen zusammengebaut sind','wie Wörter klingen','woher Wörter kommen','wie Wörter geschrieben werden'],'wie Wörter zu Sätzen zusammengebaut sind','Syntax = Satzlehre.','sg4',2]
];
A2.forEach(a=>task.push({typ:'wissen',stufe:a[5],lv:a[5]===3?2:1,cats:[a[4]],prompt:a[0],opts:a[1],answer:a[2],why:a[3]}));
const FB2=[
["fach",1,"sg4","Wie heisst die Wortlehre mit dem Fachwort?","Die Wortlehre heisst auch …","Morphologie",[],true,"Morphologie = Lehre von den Wörtern und ihren Formen."],
["fach",1,"sg4","Wie heisst die Satzlehre mit dem Fachwort?","Die Satzlehre heisst auch …","Syntax",[],true,"Syntax = Lehre vom Satzbau."],
["fach",2,"sg4","Wie heisst die Einheit, die man beim Umstellen eines Satzes zusammen verschiebt?","Man nennt sie …","Satzglied",["Das Satzglied"],true,"Satzglieder bleiben beim Umstellen zusammen."]
];
FB2.forEach(r=>task.push({typ:r[0],stufe:r[1],lv:r[1]===3?2:1,cats:[r[2]],input:true,prompt:r[3],sent:r[4],answer:r[5],accept:r[6]||[],strict:!!r[7],why:'<b>'+r[5]+'</b> '+r[8]}));

/* INPUT-AUFGABEN (selber schreiben) */
const INP=[["zaehlen", 1, "sg2", "Wie viele Satzglieder hat der Satz? Schreibe die Zahl.", "Der Hund bellt.", "2", [], false, "Der Hund | bellt."], ["zaehlen", 1, "sg2", "Wie viele Satzglieder hat der Satz? Schreibe die Zahl.", "Lena lacht.", "2", [], false, "Lena | lacht."], ["zaehlen", 1, "sg2", "Wie viele Satzglieder hat der Satz? Schreibe die Zahl.", "Tim liest ein Buch.", "3", [], false, "Tim | liest | ein Buch."], ["zaehlen", 1, "sg2", "Wie viele Satzglieder hat der Satz? Schreibe die Zahl.", "Die Katze schläft auf dem Sofa.", "3", [], false, "Die Katze | schläft | auf dem Sofa."], ["zaehlen", 2, "sg2", "Wie viele Satzglieder hat der Satz? Schreibe die Zahl.", "Am Morgen isst Lena ein Brot.", "4", [], false, "Am Morgen | isst | Lena | ein Brot."], ["zaehlen", 2, "sg2", "Wie viele Satzglieder hat der Satz? Schreibe die Zahl.", "Gestern habe ich meinen Freund besucht.", "4", [], false, "Gestern | habe besucht | ich | meinen Freund. «habe besucht» ist ein Satzglied."], ["zaehlen", 3, "sg2", "Wie viele Satzglieder hat der Satz? Schreibe die Zahl.", "Im Sommer fahren wir mit dem Zug nach Italien.", "5", [], false, "Im Sommer | fahren | wir | mit dem Zug | nach Italien."], ["zaehlen", 3, "sg2", "Wie viele Satzglieder hat der Satz? Schreibe die Zahl.", "Nach der Schule spielt Tim mit seinen Freunden Fussball.", "5", [], false, "Nach der Schule | spielt | Tim | mit seinen Freunden | Fussball."]];
INP.forEach(r=>task.push({typ:r[0],stufe:r[1],lv:r[1]===3?2:1,cats:[r[2]],input:true,prompt:r[3],sent:r[4],answer:r[5],accept:r[6]||[],strict:!!r[7],why:'<b>'+r[5]+'</b> '+r[8]}));

/* ---- NEU: Satz und Verb ---- */
const A3=[
['Welches Wort ist die <b>Personalform</b>? «Die Kinder spielen draussen.»',['spielen','Kinder','draussen','Die'],'spielen','«spielen» richtet sich nach «die Kinder» (Mehrzahl).','sg3',1],
['Welches Wort ist die <b>Personalform</b>? «Anna lacht laut.»',['lacht','Anna','laut'],'lacht','Zu «Anna» passt «lacht» (er/sie/es).','sg3',1],
['Welches Wort ist die <b>Personalform</b>? «Wir gehen heute ins Kino.»',['gehen','Wir','heute','Kino'],'gehen','Zu «wir» passt «gehen».','sg3',1],
['Welches Wort ist die <b>Personalform</b>? «Du hast gestern gewonnen.»',['hast','gewonnen','Du','gestern'],'hast','«hast» ändert sich mit der Person (ich habe, du hast). «gewonnen» ändert sich nicht.','sg3',2],
['Was ist der <b>Infinitiv</b> von «sie lacht»?',['lachen','gelacht','lacht','lachte'],'lachen','Der Infinitiv ist die Grundform, wie im Wörterbuch.','sg3',1],
['Was ist der <b>Infinitiv</b> von «wir spielten»?',['spielen','gespielt','spielte','spielst'],'spielen','Der Infinitiv endet meist auf -en.','sg3',1],
['Was ist der <b>Infinitiv</b> von «du liest»?',['lesen','gelesen','liest','las'],'lesen','Grundform: lesen.','sg3',2],
['Woran erkennst du die <b>Personalform</b>?',['Sie ändert sich mit der Person: ich lache, du lachst.','Sie endet immer auf -en.','Sie steht immer am Schluss.','Sie wird grossgeschrieben.'],'Sie ändert sich mit der Person: ich lache, du lachst.','Die Personalform passt sich der Person an. Der Infinitiv bleibt gleich.','sg3',1],
['Welcher Satz hat <b>keine Personalform</b>?',['Im grossen Garten','Es regnet.','Komm her!','Wir lachen.'],'Im grossen Garten','Ohne Personalform ist es kein vollständiger Satz.','sg3',1],
['Welche Wortgruppe ist <b>kein Satz</b>, weil das Verb fehlt?',['Der alte Mann im Park','Der alte Mann sitzt im Park.','Sitzt der alte Mann im Park?','Setz dich in den Park!'],'Der alte Mann im Park','Es fehlt die Personalform des Verbs.','sg3',1],
['Wie viele Personalformen hat der Satz? «Anna lacht und Tim weint.»',['2','1','3','4'],'2','lacht · weint. Jede Personalform gehört zu einem eigenen Satzteil.','sg3',3],
['«Anna <b>hat</b> gestern <b>gelacht</b>.» Welches Wort ist die Personalform?',['hat','gelacht','gestern','Anna'],'hat','«hat» ändert sich mit der Person (ich habe, du hast). «gelacht» bleibt gleich.','sg3',2],
['Was ist <b>kein</b> Merkmal eines Satzes?',['Er besteht aus nur einem Wort.','Er enthält eine Personalform.','Er beginnt mit einem Grossbuchstaben.','Er endet mit einem Satzzeichen.'],'Er besteht aus nur einem Wort.','Ein vollständiger Satz braucht mindestens eine Personalform und meist ein Subjekt.','sg3',2]
];
A3.forEach(a=>task.push({typ:'wissen',stufe:a[5],lv:a[5]===3?2:1,cats:[a[4]],prompt:a[0],opts:a[1],answer:a[2],why:a[3]}));
[
["fach",1,"sg4","Wie heisst das Verb, das an Person, Zeit und Modus angepasst ist?","Es heisst …","Personalform",["Die Personalform"],true,"Personalform = Verb, angepasst an Person, Zeit und Modus."],
["fach",1,"sg4","Wie heisst die Grundform des Verbs?","Sie heisst …","Infinitiv",["Der Infinitiv"],true,"Infinitiv = Grundform (lachen, spielen)."]
].forEach(r=>task.push({typ:r[0],stufe:r[1],lv:1,cats:[r[2]],input:true,prompt:r[3],sent:r[4],answer:r[5],accept:r[6]||[],strict:!!r[7],why:'<b>'+r[5]+'</b> '+r[8]}));

const SECS=[
{id:'unterschied',title:'Wortlehre und Satzlehre',short:'Unterschied',min:8,note:'Zwei Blickwinkel auf denselben Satz: Die Wortlehre schaut das einzelne Wort an, die Satzlehre den Bau des Satzes.',
 html:()=>'<div class="grid2"><div class="card"><h3>Wortlehre</h3><p>Wir untersuchen <b>einzelne Wörter</b>: Was für ein Wort ist das? In welcher Form steht es?</p><p class="muted">Wortart, Geschlecht, Fall, Zahl, Zeitform</p></div>'+
 '<div class="card"><h3>Satzlehre</h3><p>Wir untersuchen den <b>Bau des Satzes</b>: Welche Wörter gehören zusammen? Welche Aufgabe haben sie?</p><p class="muted">Satzglieder, Satzarten, Haupt- und Nebensatz</p></div></div>'+
 '<h3 style="margin:1rem 0 .4rem">Derselbe Satz, zwei Blicke</h3>'+
 T(['Blick','Der kleine Hund jagt die Katze.'],[['Wortlehre','Artikel · Adjektiv · Nomen · Verb · Artikel · Nomen'],['Satzlehre','<b>Subjekt:</b> der kleine Hund · <b>Prädikat:</b> jagt · <b>Objekt:</b> die Katze']]),
 uebung:{types:'wissen',cats:'ue1',title:'Wortlehre oder Satzlehre?'}},
{id:'satz',title:'Was ist ein Satz?',short:'Satz',min:10,note:'Gemeinsam Beispiele sammeln: Satz oder kein Satz? Immer zuerst nach der Personalform suchen.',
 html:()=>'<div class="callout">💬 <b>Ein Satz teilt etwas Vollständiges mit.</b></div>'+
 '<h3 style="margin:1rem 0 .4rem">Daran erkennst du ihn</h3><ul><li>Er hat eine <b>Personalform</b> (ein Verb, das sich nach der Person richtet).</li><li>Meistens steht im Satz, <b>wer oder was</b> etwas tut.</li></ul>'+
 T(['Wortgruppe','Satz?','Warum?'],[
  ['Anna <b>lacht</b>.','✅ ja','Personalform «lacht»'],
  ['<b>Spielst</b> du heute?','✅ ja','Auch eine Frage ist ein Satz.'],
  ['<b>Komm</b> her!','✅ ja','Aufforderung: «du» ist mitgemeint.'],
  ['Im grossen Garten','❌ nein','Es fehlt die Personalform.'],
  ['Gestern Abend gelacht','❌ nein','«gelacht» ist keine Personalform.']]),
 uebung:{types:'wissen',cats:'ue2',title:'Satz oder kein Satz?'}},
{id:'verb',title:'Die Personalform',short:'Personalform',min:10,note:'Personenprobe vormachen: eine andere Person einsetzen. Das Wort, das sich ändert, ist die Personalform.',
 html:()=>'<div class="grid2"><div class="card"><h3>📖 Infinitiv</h3><p>Die Grundform, so steht das Verb im Wörterbuch.</p><p><span class="tag f-part">lachen</span> <span class="tag f-part">spielen</span></p></div>'+
 '<div class="card"><h3>🎯 Personalform</h3><p>Die Personalform ist angepasst an <b>Person, Zeit und Modus</b>.</p><p><span class="tag f-verb">du lachst</span> <span class="tag f-verb">wir lachen</span> <span class="tag f-verb">sie lachte</span> <span class="tag f-verb">lach!</span></p></div></div>'+
 '<h3 style="margin:1rem 0 .4rem">So findest du sie</h3><ol class="steps"><li><b>Personenprobe:</b> «Die Kinder <b>lachen</b>.» → «Ich <b>lache</b>.»</li><li><b>Zeitprobe:</b> «Anna <b>lacht</b>.» → «Anna <b>lachte</b>.»</li></ol><p>Das Wort, das sich ändert, ist die Personalform.</p>'+
 '<div class="callout">🔎 In «Anna <b>hat</b> gelacht» ist nur <b>hat</b> die Personalform.</div>',
 uebung:{types:'wissen',cats:'ue3',title:'Personalform finden'}}
];
const EX=[
 ['Gehört die Frage «Welche Wortart ist das Wort?» zur Wortlehre oder zur Satzlehre?','Zur Wortlehre (Morphologie).',1],
 ['Gehört die Frage «Wie ist der Satz gebaut?» zur Wortlehre oder zur Satzlehre?','Zur Satzlehre (Syntax).',1],
 ['Ist «Im Garten» ein Satz? Begründe.','Nein, es fehlt die Personalform des Verbs.',1],
 ['Unterstreiche die Personalform: «Die Kinder spielen draussen.»','spielen',1],
 ['Schreibe den Infinitiv: «sie lacht», «wir spielten», «du liest».','lachen · spielen · lesen',1],
 ['Setze ein: ich … , du … , wir … (lachen)','ich lache · du lachst · wir lachen',1],
 ['Warum ist «Der alte Mann im Park» kein Satz? Ergänze ihn zu einem Satz.','Es fehlt das Verb. Beispiel: Der alte Mann sitzt im Park.',2],
 ['Finde die Personalform und den weiteren Verbteil: «Anna hat gestern gelacht.»','Personalform: hat · weiterer Teil: gelacht',2],
 ['Schreibe selber drei Sätze: eine Aussage, eine Frage, eine Aufforderung. Markiere die Personalform.','Beispiel: Tim spielt Fussball. · Spielt Tim Fussball? · Spiel Fussball!',2]
];
const merk=()=>'<h3>🔤 Wortlehre und Satzlehre</h3>'+T(['Bereich','Frage'],[['Wortlehre','Was für ein Wort ist das? In welcher Form steht es?'],['Satzlehre','Wie ist der Satz gebaut?']])+
 '<h3>💬 Der Satz</h3><ul><li>Ein Satz hat eine <b>Personalform</b>.</li><li>Meistens steht darin, <b>wer oder was</b> etwas tut.</li></ul>'+
 '<h3>🎯 Die Personalform</h3><ul><li><b>Infinitiv:</b> Grundform (lachen)</li><li><b>Personalform:</b> angepasst an Person, Zeit und Modus (du lachst, wir lachen, sie lachte, lach!)</li><li><b>Proben:</b> Person oder Zeit ändern. Was sich ändert, ist die Personalform.</li></ul>';
/* ---- Erweiterung 23.11.2026 ---- */
(function(){
const _p0=task.push.bind(task),_have=new Set(task.map(t=>(t.prompt||'')+'|'+(t.sent||'')+'|'+t.answer));
task.push=function(t){const k=(t.prompt||'')+'|'+(t.sent||'')+'|'+t.answer;if(_have.has(k))return task.length;_have.add(k);return _p0(t);};
const WS=['Wortlehre','Satzlehre','beides','keines'];
[['Adverb','Wortlehre','Das Adverb ist eine Wortart (Partikel).'],['Artikel','Wortlehre','Der Artikel ist eine Wortart.'],['Präposition','Wortlehre','Die Präposition ist eine Wortart (Partikel).'],['Konjunktion','Wortlehre','Die Konjunktion ist eine Wortart (Partikel).'],
['Satzglied','Satzlehre','Satzglieder sind Teile eines Satzes.'],['Adverbiale','Satzlehre','Das Adverbiale ist ein Satzglied.'],['Hauptsatz','Satzlehre','Der Hauptsatz ist ein Teilsatz.'],['Akkusativobjekt','Satzlehre','Das Akkusativobjekt ist ein Satzglied.'],['Dativobjekt','Satzlehre','Das Dativobjekt ist ein Satzglied.'],['Satzart','Satzlehre','Aussage, Frage und Aufforderung sind Satzarten.']
].forEach(a=>task.push({typ:'wissen',stufe:1,lv:1,cats:['sg1'],prompt:'Wo gehört «'+a[0]+'» hin?',opts:WS,answer:a[1],why:'<b>'+a[1]+'.</b> '+a[2]}));
const A4=[
['Wie viele Satzglieder hat: «Die Katze schläft auf dem Sofa.»?',['3','4','5','2'],'3','Die Katze · schläft · auf dem Sofa.','sg2',1],
['Wie viele Satzglieder hat: «Heute regnet es.»?',['3','2','4','1'],'3','Heute · regnet · es.','sg2',1],
['Wie viele Satzglieder hat: «Wir gehen.»?',['2','1','3','4'],'2','Wir · gehen.','sg2',1],
['Wie viele Satzglieder hat: «Mein Vater repariert am Samstag das Fahrrad.»?',['4','3','5','6'],'4','Mein Vater · repariert · am Samstag · das Fahrrad.','sg2',2],
['Wie viele Satzglieder hat: «Lea gibt ihrer Freundin ein Geschenk.»?',['4','3','5','6'],'4','Lea · gibt · ihrer Freundin · ein Geschenk.','sg2',2],
['Wie viele Satzglieder hat: «Die Schüler schreiben morgen einen Test.»?',['4','3','5','6'],'4','Die Schüler · schreiben · morgen · einen Test.','sg2',2],
['Wie viele Satzglieder hat: «Der Lehrer erklärt den Schülern im Klassenzimmer die Aufgabe.»?',['5','4','6','8'],'5','Der Lehrer · erklärt · den Schülern · im Klassenzimmer · die Aufgabe.','sg2',3],
['Wie viele Satzglieder hat: «Gestern hat es den ganzen Tag geregnet.»?',['4','5','6','3'],'4','Gestern · hat … geregnet · es · den ganzen Tag. «hat» und «geregnet» bilden zusammen das Prädikat.','sg2',3],
['Wie viele <b>Wörter</b> hat: «Wir gehen heute ins Kino.»?',['5','4','3','6'],'5','Wir · gehen · heute · ins · Kino.','sg2',1],
['Wie viele <b>Satzglieder</b> hat: «Wir gehen heute ins Kino.»?',['4','5','3','2'],'4','Wir · gehen · heute · ins Kino.','sg2',2],
['Bei «Anna liest ein Buch.» ist «Anna» …',['Wortart: Nomen · Satzglied: Subjekt','Wortart: Verb · Satzglied: Prädikat','Wortart: Nomen · Satzglied: Objekt','Wortart: Adjektiv · Satzglied: Subjekt'],'Wortart: Nomen · Satzglied: Subjekt','«Anna» ist ein Nomen (Eigenname) und im Satz das Subjekt.','sg2',2],
['Bei «Anna liest ein Buch.» ist «ein Buch» …',['ein Satzglied (Objekt), aus Artikel und Nomen','nur eine Wortart','ein Prädikat','ein Pronomen'],'ein Satzglied (Objekt), aus Artikel und Nomen','Zwei Wörter bilden zusammen ein Satzglied.','sg2',2],
['Ein Satzglied kann aus …',['einem Wort oder mehreren Wörtern bestehen','nur einem Wort bestehen','nur zwei Wörtern bestehen','nur einem Nomen bestehen'],'einem Wort oder mehreren Wörtern bestehen','«Anna» ist ein Satzglied mit einem Wort, «die kleine Katze» eines mit drei.','sg2',1],
['Welche Wortgruppe ist ein <b>vollständiger Satz</b>?',['Der Bus kommt.','Der schnelle Bus','Mit dem Bus','Am Morgen'],'Der Bus kommt.','Es gibt Subjekt «Der Bus» und Prädikat «kommt».','sg3',1],
['Welche Wortgruppe ist ein <b>vollständiger Satz</b>?',['Es schneit.','Der Schnee','Im Winter','Kalt und weiss'],'Es schneit.','Subjekt «Es» und Prädikat «schneit».','sg3',1],
['Welche Wortgruppe ist <b>kein</b> Satz?',['Auf dem Pausenplatz','Wir spielen.','Hör zu!','Es regnet.'],'Auf dem Pausenplatz','Es fehlt die Personalform des Verbs.','sg3',2],
['Welches Satzzeichen steht am Ende einer Frage?',['Fragezeichen','Punkt','Komma','Doppelpunkt'],'Fragezeichen','Fragesätze enden mit einem Fragezeichen.','sg3',1],
['Welches Wort ist ein <b>Satzglied</b>, aber keine Wortart?',['Subjekt','Verb','Nomen','Adjektiv'],'Subjekt','Subjekt ist ein Satzglied. Verb, Nomen und Adjektiv sind Wortarten.','sg2',2],
['Welches Wort ist eine <b>Wortart</b>, aber kein Satzglied?',['Adjektiv','Subjekt','Prädikat','Objekt'],'Adjektiv','Adjektiv ist eine Wortart. Subjekt, Prädikat und Objekt sind Satzglieder.','sg2',2]
];
A4.forEach(a=>task.push({typ:'wissen',stufe:a[5],lv:a[5]===3?2:1,cats:[a[4]],prompt:a[0],opts:a[1],answer:a[2],why:a[3]}));
[
['Wähle das <b>Verb</b>: «Mia singt ein Lied.»',['Mia','singt','ein','Lied'],'singt','«singt» ist das Verb.',1],
['Wähle das <b>Nomen</b>: «Der Lehrer öffnet das Fenster.»',['Der','Lehrer','öffnet','das'],'Lehrer','«Lehrer» ist ein Nomen.',1],
['Wähle das <b>Adjektiv</b>: «Das kleine Kind spielt.»',['Das','kleine','Kind','spielt'],'kleine','«kleine» beschreibt das Kind.',1],
['Wähle das <b>Pronomen</b>: «Wir lesen ein Buch.»',['Wir','lesen','ein','Buch'],'Wir','«Wir» steht für Personen.',1],
['Wähle den <b>Artikel</b>: «Der Hund schläft.»',['Der','Hund','schläft'],'Der','«Der» ist der Artikel.',1],
['Wähle die <b>Personalform</b>: «Tim hat gestern Pizza gegessen.»',['Tim','hat','gestern','Pizza'],'hat','«hat» ist die Personalform, «gegessen» das Partizip.',2],
['Wähle die <b>Präposition</b>: «Das Buch liegt auf dem Tisch.»',['Das','Buch','liegt','auf'],'auf','«auf» ist eine Präposition (Partikel).',2],
['Wähle die <b>Konjunktion</b>: «Ich bleibe zu Hause, weil ich krank bin.»',['Ich','bleibe','weil','krank'],'weil','«weil» verbindet zwei Teilsätze.',2]
].forEach(z=>task.push({typ:'wort',stufe:z[4],lv:1,cats:['sg2'],prompt:z[0],opts:z[1],answer:z[2],why:z[3]}));
[
['fach',1,'sg4','Welches Satzglied sagt, wer oder was etwas tut?','Das ist das …','Subjekt',['Das Subjekt'],true,'Subjekt (Wer oder was?).'],
['fach',1,'sg4','Welches Satzglied ist das Verb in der Personalform?','Das ist das …','Prädikat',['Das Prädikat'],true,'Das Verb in der Personalform bildet das Prädikat.'],
['fach',1,'sg4','Wie heisst die Wortart von «rot» in «das rote Auto»?','Es ist ein …','Adjektiv',['Das Adjektiv'],true,'«rot» beschreibt das Auto.'],
['fach',1,'sg4','Wie heisst die Wortart von «Haus»?','Es ist ein …','Nomen',['Das Nomen','Substantiv'],true,'Nomen = Namenwort.']
].forEach(r=>task.push({typ:r[0],stufe:r[1],lv:1,cats:[r[2]],input:true,prompt:r[3],sent:r[4],answer:r[5],accept:r[6],strict:!!r[7],why:'<b>'+r[5]+'.</b> '+r[8]}));
task.push=_p0;
task.forEach(t=>{const q=t.prompt||'';
 if(t.typ!=='wissen')return;
 if(q.startsWith('Zu welchem Bereich'))t.cats.push('ue1');
 if(/vollständiger Satz|<b>kein<\/b> Satz|keine Personalform|kein Satz<\/b>/.test(q))t.cats.push('ue2');
 if(q.includes('die <b>Personalform</b>?')||q.includes('ist die Personalform')||q.includes('erkennst du die <b>Personalform</b>'))t.cats.push('ue3');});
})();

/* ---- Schwierig (16.12.2026) ---- */
[
['Welches Wort ist die <b>Personalform</b>? «Nach dem Training will Lena noch etwas essen.»',['will','essen','Training','noch'],'will','«will» ändert sich mit der Person (ich will, du willst). «essen» steht im Infinitiv.','sg3'],
['Welches Wort ist die <b>Personalform</b>? «Morgen werden wir unsere Grosseltern besuchen.»',['werden','besuchen','Morgen','Grosseltern'],'werden','«werden» passt zu «wir». «besuchen» ist hier der Infinitiv: ich werde besuchen.','sg3'],
['Welches Wort ist die <b>Personalform</b>? «Gerufen hat er mich nicht.»',['hat','Gerufen','er','nicht'],'hat','Die Personalform steht nicht immer beim Subjekt am Anfang: ich habe, er hat.','sg3'],
['Welches Wort ist die <b>Personalform</b>? «Der Koffer muss bis heute Abend gepackt sein.»',['muss','sein','gepackt','Koffer'],'muss','«muss» ändert sich (die Koffer müssen). «gepackt sein» bleibt gleich.','sg3'],
['Welches Wort ist die <b>Personalform</b>? «Die lachenden Kinder rennen über den Platz.»',['rennen','lachenden','Kinder','Platz'],'rennen','«lachenden» kommt von «lachen», ist hier aber ein Adjektiv. «rennen» passt sich der Person an.','sg3'],
['Welche Wortgruppe ist <b>kein</b> Satz?',['Das laut bellende Tier im Garten','Das Tier bellt laut.','Bellt das Tier?','Bell nicht so laut!'],'Das laut bellende Tier im Garten','«bellende» ist keine Personalform. Es fehlt ein Verb, das sich nach der Person richtet.','sg3'],
['Welcher Satz hat <b>zwei</b> Personalformen?',['Er singt, während sie tanzt.','Er will heute lange singen.','Sie hat gestern viel getanzt.','Wir werden bald gehen.'],'Er singt, während sie tanzt.','«singt» und «tanzt» sind beide Personalformen. In den anderen Sätzen gibt es nur eine.','sg3'],
['Wie viele Personalformen hat der Satz? «Wir haben gegessen und wollen nun schlafen.»',['2','1','3','4'],'2','«haben» und «wollen». «gegessen» und «schlafen» ändern sich nicht mit der Person.','sg3'],
['In welchem Satz steht die Personalform <b>ganz am Anfang</b>?',['Kommst du morgen mit?','Du kommst morgen mit.','Morgen kommst du mit.','Wann kommst du mit?'],'Kommst du morgen mit?','Bei dieser Frage steht «Kommst» an erster Stelle.','sg3'],
['Ist «Schliess bitte das Fenster!» ein Satz?',['Ja, «Schliess» ist eine Personalform.','Nein, es steht nicht da, wer etwas tut.','Nein, «Schliess» ist der Infinitiv.','Nein, eine Aufforderung ist nie ein Satz.'],'Ja, «Schliess» ist eine Personalform.','Bei der Aufforderung ist «du» mitgemeint.','sg3'],
['Was ist der <b>Infinitiv</b> von «du wärst»?',['sein','waren','wäre','gewesen'],'sein','«wärst» ist eine Form von «sein».','sg3'],
['Welche Frage gehört zur <b>Satzlehre</b>?',['Welche Wörter im Satz gehören zusammen?','Welche Wortart ist «dem»?','In welchem Fall steht das Nomen «Baum»?','Wie heisst die Mehrzahl von «Baum»?'],'Welche Wörter im Satz gehören zusammen?','Die Satzlehre untersucht den Bau des Satzes. Die anderen Fragen betreffen ein einzelnes Wort.','sg1'],
['Welche Frage gehört <b>nicht</b> zur Wortlehre?',['Welches Satzglied ist «am Abend»?','Welche Zeitform hat «ging»?','Welches Geschlecht hat «Auto»?','Wie steigert man «gut»?'],'Welches Satzglied ist «am Abend»?','Satzglieder gehören zur Satzlehre.','sg1'],
['«Der Hund bellt.» Welche Aussage stimmt?',['«Hund» ist ein Nomen, «der Hund» ist das Subjekt.','«Hund» ist ein Subjekt, «der Hund» ist ein Nomen.','«Hund» ist die Personalform.','«bellt» ist ein Nomen und das Subjekt.'],'«Hund» ist ein Nomen, «der Hund» ist das Subjekt.','Nomen ist die Wortart (Wortlehre), Subjekt das Satzglied (Satzlehre).','sg1']
].forEach(a=>task.push({typ:'wissen',stufe:3,lv:2,cats:[a[4]],prompt:a[0],opts:a[1],answer:a[2],why:'<b>'+a[2]+(/[.?]$/.test(a[2])?'':'.')+'</b> '+a[3]}));
[
['Wähle die <b>Personalform</b>: «Am Sonntag durfte ich lange schlafen.»',['durfte','schlafen','Sonntag','lange'],'durfte','«durfte» passt sich an (du durftest). «schlafen» ist der Infinitiv.'],
['Wähle das <b>Adjektiv</b>: «Das Lachen der netten Nachbarin hört man oft.»',['netten','Lachen','oft','hört'],'netten','«netten» beschreibt die Nachbarin. «Lachen» ist hier ein Nomen.'],
['Wähle das <b>Pronomen</b>: «Gestern hat uns der Trainer gelobt.»',['uns','Gestern','Trainer','gelobt'],'uns','«uns» ist ein Personalpronomen.']
].forEach(z=>task.push({typ:'wort',stufe:3,lv:2,cats:['sg2'],prompt:z[0],opts:z[1],answer:z[2],why:'<b>'+z[2]+'.</b> '+z[3]}));

GT.chapter({id:'wl-sl',teil:'satz',nr:1,title:'Wortlehre und Satzlehre',big:'Wörter und Sätze untersuchen',desc:'Wortart oder Satzglied: was ist der Unterschied?',
 ex:'«[Der kleine Hund] ['+mk('verb','bellt')+'] [laut].»',
 goals:['Ich kann erklären, was Wortlehre und Satzlehre untersuchen.','Ich kann entscheiden, ob etwas ein Satz ist, und es begründen.','Ich kann die Personalform finden.'],
 noExSlide:true,checkCats:'ue1,ue2,ue3',
 liveCats:['sg1','sg3','sg4'],
 cats:C,catTitle:'Welche Themen?',catWord:'Thema',
 types:{
  zaehlen:{icon:'🔢',label:'Satzglieder zählen',short:'Wie viele Satzglieder hat der Satz?',instr:'Schreibe die Zahl.',hint:'Mache die Verschiebeprobe: Was lässt sich zusammen verschieben?',ref:'unterschied'},
wissen:{label:'Wissen',short:'Wortlehre oder Satzlehre',instr:'Wähle die richtige Antwort.',hint:'Wortart = Was ist das Wort? Satzglied = Welche Aufgabe hat es?',ref:'unterschied'},
  fach:{icon:'⌨️',label:'Fachbegriffe schreiben',short:'Den Fachbegriff selber schreiben',instr:'Schreibe den Fachbegriff. Ein kleiner Tippfehler ist nicht schlimm.',hint:'Wortlehre = Morphologie, Satzlehre = Syntax.',ref:'unterschied'},
  wort:{label:'Wortart bestimmen',short:'Einzelne Wörter bestimmen',instr:'Wähle das richtige Wort.',hint:'Wortarten: Nomen, Verb, Adjektiv, Pronomen, Partikel.',ref:'unterschied'}},
 sections:SECS,tasks:task,exercises:EX,merk});
GT.chapters['wl-sl'].glossar=true; /* kein Glossar in diesem Kapitel */
})();
