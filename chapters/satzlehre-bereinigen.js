/* Satzlehre 2027: Aufgaben an die neuen Folien anpassen (läuft nach allen Kapitel-Dateien). */
(function(){
'use strict';
const c=window.GT.chapters.verbale; if(!c)return;
const T=c.TASKS;
const txt=t=>[t.prompt,t.sent,t.answer,(t.opts||[]).join(' '),(t.accept||[]).join(' '),t.why].join(' ');
const WEG=t=>t.typ==='rohsatz'
 || /Satzklammer/i.test([t.prompt,t.sent,t.answer,(t.opts||[]).join(' ')].join(' '))
 || /Rohform (des|eines) Satzes|Rohform noch|Rohform eines Verbs noch|derselben Rohform|der Rohform «/i.test([t.prompt,t.sent,t.typ==='fach'?t.answer:''].join(' '))
 || ((t.typ==='wortkette'||/Wortkette/.test(t.prompt||'')) && /(haben|sein|werden|müssen|sollen|können|wollen|dürfen|mögen)\.?$/.test(String(t.answer).trim()))
 || /wird kontrolliert|wird in Zürich/.test(txt(t));
for(let i=T.length-1;i>=0;i--)if(WEG(T[i]))T.splice(i,1);
const R=[[' (Rohform des Satzes)',''],['Die Rohform (Infinitiv)','Der Infinitiv'],['die Rohform (Infinitiv)','der Infinitiv'],['Rohform (Infinitiv)','Infinitiv'],
 ['die Rohform von','der Infinitiv von'],['Die Rohform von','Der Infinitiv von'],['Schreibe die Rohform','Schreibe den Infinitiv'],['die richtige Rohform','den richtigen Infinitiv'],
 ['Die Rohform','Der Infinitiv'],['in der Rohform','im Infinitiv'],['In der Rohform','Im Infinitiv'],['Modalverb + Rohform','Modalverb + Infinitiv'],['Rohform','Infinitiv'],['die Adverbiale','das Adverbiale'],['im Hauptsatz an zweiter','im Aussagesatz an zweiter']];
const fix=s=>typeof s==='string'?R.reduce((a,r)=>a.split(r[0]).join(r[1]),s):s;
T.forEach(t=>{['prompt','instr','why','answer','sent'].forEach(k=>{if(k in t)t[k]=fix(t[k]);});if(t.opts)t.opts=t.opts.map(fix);});
/* Neue Wortketten: ohne Subjekt, Infinitiv am Ende */
let n=Math.max(0,...T.map(t=>+t.id||0));
[
['Tim räumt sein Zimmer auf.','sein Zimmer aufräumen','«Tim» ist das Subjekt und fällt weg.'],
['Die Grossmutter schenkt dem Kind ein Buch.','dem Kind ein Buch schenken','«Die Grossmutter» fällt weg.'],
['Am Morgen füttert Mia den Hund.','am Morgen den Hund füttern','«Mia» fällt weg.'],
['Wir räumen den Klassenraum auf.','den Klassenraum aufräumen','«Wir» fällt weg.'],
['Der Vater kocht am Abend eine Suppe.','am Abend eine Suppe kochen','«Der Vater» fällt weg.'],
['Lena liest jeden Tag die Zeitung.','jeden Tag die Zeitung lesen','«Lena» fällt weg.'],
['Die Klasse wartet auf den Bus.','auf den Bus warten','«Die Klasse» fällt weg.'],
['Er steht früh auf.','früh aufstehen','«Er» fällt weg.'],
['Anna ruft ihre Freundin an.','ihre Freundin anrufen','«Anna» fällt weg.'],
['Der Trainer erklärt den Spielern die Taktik.','den Spielern die Taktik erklären','«Der Trainer» fällt weg.'],
['Die Schüler schalten die Handys aus.','die Handys ausschalten','«Die Schüler» fällt weg.'],
['Mein Bruder repariert am Samstag das Velo.','am Samstag das Velo reparieren','«Mein Bruder» fällt weg.']
].forEach((r,i)=>{T.push({id:++n,typ:'wortkette',stufe:i<6?1:2,lv:1,cats:['sg4'],input:true,prompt:'Bilde die verbale Wortkette.',sent:r[0],answer:r[1],accept:[],strict:false,why:'<b>'+r[1]+'</b> '+r[2]});});
})();

/* Kapitel 1: nur, was auf den Folien vorkommt (Satzglieder zählen folgt in Kapitel 2) */
(function(){
'use strict';
const c=window.GT.chapters['wl-sl']; if(!c)return;
for(let i=c.TASKS.length-1;i>=0;i--){const t=c.TASKS[i],q=String(t.prompt||'');
  if(t.typ==='zaehlen'||((t.cats||[]).includes('sg2')&&t.typ!=='wort')||/Hauptsatz oder ein Nebensatz|an der zweiten Stelle|Satzzeichen steht am Ende/.test(q)||(t.typ==='fach'&&/^(Satzglied|Subjekt|Prädikat)$/.test(t.answer)))c.TASKS.splice(i,1);}
delete c.TYPES.zaehlen;
})();

/* Kapitel 3: «verbale Teile» statt «Prädikat» (das Prädikat kommt erst in Kapitel 4) */
(function(){
'use strict';
const c=window.GT.chapters.verbale; if(!c)return;
const T=c.TASKS;
for(let i=T.length-1;i>=0;i--){const t=T[i],q=String(t.prompt||''),w=(t.tokens||[]).join(' ');
  if(/Was ist das Prädikat|das Prädikat zu finden|im Nebensatz|Wie nennt man «hat|verbale Wortkette noch|Wozu braucht man verbale|Rohform des Satzes/.test(q)||(t.typ==='markieren'&&w.includes(',')))T.splice(i,1);}
const R=[['Wie viele Teile hat das Prädikat?','Wie viele verbale Teile hat der Satz?'],['Welches Wort gehört zum Prädikat?','Welche Wörter sind verbale Teile?'],
 ['Schreibe das ganze Prädikat (alle Verbteile).','Schreibe alle verbalen Teile.'],['Welcher Teil des Prädikats','Welcher verbale Teil'],['Wo steht der zweite Teil des Prädikats im Aussagesatz?','Wo stehen die übrigen verbalen Teile im Aussagesatz?'],
 ['enthält das Prädikat ein Modalverb','steht ein Modalverb'],['Tippe alle Teile des Prädikats an.','Tippe alle verbalen Teile an.'],['Das Prädikat besteht aus zwei Teilen','Zwei verbale Teile'],['Das Prädikat besteht aus','Verbale Teile:'],
 ['Zum Prädikat gehören alle Verbteile','Alle verbalen Teile'],['gehören zum Prädikat','sind verbale Teile'],['gehört zum Prädikat','ist ein verbaler Teil'],['Das Prädikat:','Verbale Teile:'],['bilden zusammen das Prädikat','sind verbale Teile'],
 ['Woran erkennt man die Infinitiv','Woran erkennt man den Infinitiv'],['sie endet meist auf -en','er endet meist auf -en']];
const fix=s=>typeof s==='string'?R.reduce((a,r)=>a.split(r[0]).join(r[1]),s):s;
const low=s=>typeof s==='string'?s.replace(/^(Den|Ihre|Heute|Die)\b/,m=>m.toLowerCase()).replace(/\.$/,''):s;
T.forEach(t=>{['prompt','instr','why','answer'].forEach(k=>{if(k in t)t[k]=fix(t[k]);});if(t.opts)t.opts=t.opts.map(fix);
  if(/verbale Wortkette gehört/.test(t.prompt||'')){const f=s=>low(s).replace(/^die Handys ausschalten$/,'ihre Handys ausschalten');t.answer=f(t.answer);t.opts=t.opts.map(f);t.why=String(t.why).replace('Die Handys ausschalten','ihre Handys ausschalten');}});
const ty=c.TYPES;
Object.assign(ty.markieren,{label:'Verbale Teile markieren',short:'Alle verbalen Teile finden',instr:'Tippe alle verbalen Teile an.',hint:'Suche alle Verbformen im Satz.'});
Object.assign(ty.praedikat,{label:'Verbale Teile schreiben',short:'Alle verbalen Teile notieren',instr:'Schreibe alle verbalen Teile in der Reihenfolge des Satzes.'});
ty.zaehlen.short='Wie viele verbale Teile hat der Satz?';
const T2=[['Die richtige Rohform','Den richtigen Infinitiv'],['die richtige Rohform','den richtigen Infinitiv'],['Die Rohform','Der Infinitiv'],['die Rohform','den Infinitiv'],['in der Rohform','im Infinitiv'],['Rohform','Infinitiv']];
Object.values(ty).forEach(o=>['label','short','instr','winstr','hint'].forEach(k=>{if(typeof o[k]==='string')o[k]=T2.reduce((a,r)=>a.split(r[0]).join(r[1]),o[k]);}));
})();

/* Gesamtkontrolle 16.12.: Aufgaben und Lösungen korrigiert */
(function(){
'use strict';
const txt=s=>String(s==null?'':s).replace(/<[^>]+>/g,'');
const each=(k,fn)=>{const c=window.GT.chapters[k];if(!c)return;for(let i=c.TASKS.length-1;i>=0;i--){if(fn(c.TASKS[i])===false)c.TASKS.splice(i,1);}};
const set=(t,old,neu)=>{if(t.opts)t.opts=t.opts.map(o=>o===old?neu:o);if(t.answer===old)t.answer=neu;};

each('wl-sl',t=>{const q=txt(t.prompt);
 if(/Hauptsatz oder ein Nebensatz|zweiten Stelle|«(Nebensatz|Hauptsatz)» hin|kein Merkmal eines Satzes|Als er ankam/.test(q))return false;
 if(/kein Satz\?/.test(q)&&(t.opts||[]).includes('Hilfe!'))set(t,'Hilfe!','Wir lachen.');
 ['prompt','why'].forEach(k=>{if(typeof t[k]==='string')t[k]=t[k].replace('das <b>Partikel</b>','die <b>Partikel</b>').replace('nach Person und Zahl richtet','nach Person, Zeit und Modus richtet');});
});

each('verbale',t=>{const q=txt(t.prompt),s=txt(t.sent);
 if(/Was ist das Prädikat|das Prädikat zu finden|Nebensatz/.test(q)||/worden sein/.test(q))return false;
 if(/Woran erkennt man den Infinitiv/.test(q)){set(t,'sie hat die Endung -st','er hat die Endung -st');set(t,'sie steht immer am Satzanfang','er steht immer am Satzanfang');set(t,'sie ist grossgeschrieben','er ist grossgeschrieben');t.why='Der Infinitiv endet auf -en oder -n (sein, tun, wandern).';}
 if(/Welches Satzglied lässt man weg/.test(q))t.why='Man lässt das <b>Subjekt</b> weg (wer etwas tut) und setzt das Verb in den Infinitiv.';
 if(/Grundform des Verbs/.test(q)&&t.typ==='fach')t.why='Infinitiv = Grundform.';
 if(/Was gehört zu den verbalen Teilen/.test(q))t.why='Zu den verbalen Teilen gehören alle Verbformen im Satz.';
 if(/Partizip II im Aussagesatz/.test(q))t.why='Beispiel: «Mia <b>hat</b> gestern ein Buch <b>gelesen</b>.»';
 if(/Welche Wortart ist «hat»/.test(q)){t.prompt='Was für ein Verb ist «hat» in «Mia hat gelacht.»?';t.opts=['Hilfsverb','Vollverb','Modalverb'];t.answer='Hilfsverb';}
 if(t.typ==='wortkette'){const alt={'am Morgen den Hund füttern':'den Hund am Morgen füttern','am Abend eine Suppe kochen':'eine Suppe am Abend kochen','jeden Tag die Zeitung lesen':'die Zeitung jeden Tag lesen','am Samstag das Velo reparieren':'das Velo am Samstag reparieren'}[t.answer];if(alt)t.accept=[alt];}
});

/* Attribut-Aufgaben: alle Attribute gehören zur Lösung */
const ADJ=/^([Ll]etzt|[Nn]ächst|klein|gross|neu|nett|alt|lang|rot|schwarz|frech|freundlich|laut|lecker|spannend|bunt|schwer|fleissig|best|stark|frisch|grau)(e|en|em|er|es)$/;
function attribute(w){const n=w.map(x=>x.replace(/[.,!?]$/,'')),z=new Set();
 n.forEach((x,i)=>{if(ADJ.test(x))z.add(i);
  const paar=x+' '+(n[i+1]||''),vor=n[i-1]||'';
  if(/^(meines Bruders|des Nachbarn|des Jungen)$/.test(paar)&&/^[A-ZÄÖÜ]/.test(vor)){z.add(i);z.add(i+1);}
  if(/^der (Lehrerin|Freundin)$/.test(paar)&&/^(Bruder|Eltern|Buch|Schwester)$/.test(vor)){z.add(i);z.add(i+1);}
  if(paar==='am See'&&vor==='Haus'){z.add(i);z.add(i+1);}});
 return [...z].sort((a,b)=>a-b);}
const doppelt=s=>{const m=s.match(/Lehrer|Nachbar/g)||[];return new Set(m).size<m.length;};
const gleich=/^(Der Lehrer|Die Lehrerin|Die Trainerin|Der Trainer|Der Nachbar|Die Nachbarin)( \S+)? (ist|bleibt|wird) .*(Lehrer|Trainer|Arzt|Ärztin|Koch|Köchin|Pilot|Nachbar)/;
each('satzglieder',t=>{
 if(t.typ!=='markieren'||!t.tokens)return;
 const s=t.tokens.join(' ');
 if(gleich.test(s)||/(Eltern|Kinder) (werden|sind) (bald |später )?(Schüler|Lehrer)/.test(s)||(doppelt(s)&&/(gehört|dankt|gedankt|beschuldigt|hilft|geholfen)/.test(s)&&/(netten Lehrerin|dem Nachbarn|den Nachbarn)/.test(s)))return false;
 if(t.gl==='Attribut'){const z=attribute(t.tokens);if(z.length)t.targets=z;}
});
})();
