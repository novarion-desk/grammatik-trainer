/* Wortwahl (16.12.2026): Aufträge gelten am iPad und auf Papier, darum «Wähle» statt «Tippe an».
   Läuft nach allen Kapitel-Dateien. */
(function(){
'use strict';
const fix=s=>typeof s!=='string'?s:s
 .replace(/ ?Ein kleiner Tippfehler ist nicht schlimm\./g,'')
 .replace(/Tippe zwischen (?:zwei|die) Wörter, wo ein Satzglied endet\./g,'Setze nach jedem Satzglied einen Strich.')
 .replace(/Tippe zwischen (?:zwei|die) Wörter, wo ein Komma (stehen muss|steht)\./g,'Setze die fehlenden Kommas.')
 .replace(/Tippe zwischen zwei Wörter, wo eine Satzgliedgrenze liegt\./g,'Setze dort einen Strich, wo ein Satzglied endet.')
 .replace(/Tippe zwischen die Wörter und trenne/g,'Trenne')
 .replace(/^Tippe an\.$/,'Wähle aus.')
 .replace(/\b[Tt]ippe auf /g,"Wähle ")
 .replace(/\bTippe (.+?) an\b/g,'Wähle $1').replace(/\btippe (.+?) an\b/g,'wähle $1')
 .replace(/\bTippe (?:auf )?/g,'Wähle ').replace(/\btippe (?:auf )?/g,'wähle ')
 .replace(/[Aa]ntippen/g,'wählen').replace(/angetippt/g,'gewählt');
/* auch für alles, was Marty neu schreibt */
window.GT.wahl=fix;
Object.values(window.GT.chapters).forEach(c=>{
 c.TASKS.forEach(t=>['prompt','instr','why'].forEach(k=>{if(k in t)t[k]=fix(t[k]);}));
  c.TASKS.forEach(t=>{if(t.opts)t.opts=t.opts.map(o=>o==='die Adverbiale'?'das Adverbiale':o);});
 Object.values(c.TYPES).forEach(T=>['label','short','instr','winstr','hint'].forEach(k=>{if(k in T)T[k]=fix(T[k]);}));
});
})();
