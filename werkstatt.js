/* ================= Test-Werkstatt (nur mit Lehrer-Login) =================
   Aufgaben aus mehreren Kapiteln zu einem Ablauf zusammenstellen, beamen (mit Farbe markieren,
   Lösung zeigen), drucken und in der Bibliothek speichern.
   Speicher: localStorage «gt-flows», mit Login zusätzlich Firestore users/{uid}/grammatikFlows/{id}
   = {u: Änderungszeit, del: gelöscht, json: Ablauf}. Die neuere Fassung gewinnt. */
(function(){
'use strict';
const GT=window.GT,A=GT.api,S=GT.S,esc=A.esc,shuffle=GT.shuffle;
const LVN={C:1,B:2,A:3};
/* «Worum geht’s?» je Kapitel (Titelfolie), von der Lehrperson geprüft am 10.12.2026 */
window.WS_INTRO={
 "wortarten": "Jedes Wort gehört zu einer Wortart: Nomen, Verb, Adjektiv, Pronomen oder Partikel. Mit Proben (Artikel, Konjugation, Steigerung) findest du heraus, wozu es gehört.",
 "nomen": "Nomen bezeichnen Lebewesen, Dinge und Gedachtes. Sie haben ein Geschlecht, meist Einzahl und Mehrzahl, und werden grossgeschrieben.",
 "verb": "Verben sagen, was jemand tut oder was geschieht. Sie passen sich der Person an und zeigen die Zeit.",
 "adjektiv": "Adjektive beschreiben, wie jemand oder etwas ist. Viele kann man steigern, und vor einem Nomen bekommen sie eine Endung.",
 "pronomen": "Pronomen stehen für ein Nomen oder begleiten es. Auch die Artikel gehören dazu.",
 "partikel": "Partikel verändern ihre Form nicht. Dazu gehören Präpositionen, Konjunktionen, Adverbien und Interjektionen.",
 "wl-sl": "Die Wortlehre fragt: Was für ein Wort ist das? Die Satzlehre fragt: Welche Aufgabe hat es im Satz?",
 "verbale": "Alle Teile des Verbs im Satz gehören zusammen. In der verbalen Wortkette stehen sie am Schluss, zum Beispiel «am Morgen früh aufstehen».",
 "verschiebe": "Was beim Umstellen zusammenbleibt, ist ein Satzglied.",
 "satzglieder": "Ein Satz besteht aus Bausteinen: Prädikat, Subjekt, Objekte und weitere Angaben. Mit Fragen findest du heraus, welcher Baustein welcher ist.",
 "satzarten": "Wir unterscheiden Aussage-, Frage-, Aufforderungs- und Ausrufesätze. Sätze können einfach oder zusammengesetzt sein.",
 "feld": "Die verbalen Teile bilden die Satzklammer. Davor liegt das Vorfeld, dazwischen das Mittelfeld, danach das Nachfeld.",
 "hs-ns": "Der Hauptsatz kann allein stehen. Der Nebensatz hängt von einem anderen Satz ab, und seine Personalform steht meist am Schluss.",
 "zgs": "Haben zwei Sätze einen gleichen Teil, nennt man ihn nur einmal: «Anna kocht und deckt den Tisch.»",
 "nsarten": "Nebensätze unterscheidet man nach ihrer Form (z. B. Relativsatz) und nach ihrer Bedeutung (z. B. Grund oder Zeit).",
 "komma": "Das Komma gliedert den Satz: bei Aufzählungen, zwischen Haupt- und Nebensatz, bei Einschüben und Anreden.",
 "faelle": "Nominativ (Wer oder was?), Genitiv (Wessen?), Dativ (Wem?), Akkusativ (Wen oder was?).",
 "rede": "Die direkte Rede gibt Gesagtes wörtlich in Anführungszeichen wieder. Die indirekte Rede berichtet es, meist im Konjunktiv I."
};
const ZEITEN=['Präsens','Präteritum','Perfekt','Plusquamperfekt','Futur I','Futur II','Passiv'];
const ZTYPES=['umformen','einsetzen'];
const KEY='gt-flows',DEL='gt-flows-del',OWN='gt-flows-owner';
const W={flows:null,cur:null,view:'edit',open:new Set(),adding:false,confirmDel:null,slOpen:new Set(),ki:{open:false,text:'',busy:false,err:'',note:'',mode:''}};

const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d;}catch(e){return d;}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const flNew=()=>({id:uid(),title:'',niv:S.niv,per:1,start:true,blocks:[],u:0});

/* ---------- Aufgaben ---------- */
const chapters=()=>[].concat(GT.WORT,GT.SATZ).filter(c=>c[0]!=='#'&&GT.chapters[c[1]]);
const chInfo=id=>chapters().find(c=>c[1]===id)||[id,id,''];
const chTitle=id=>chInfo(id)[0];
const icon=id=>((GT.EM||{})[id]||['📘'])[0];
const keyOf=t=>JSON.stringify([t.typ,t.prompt||'',t.sent||'',t.tokens||0,t.parts?t.parts.map(p=>p.t):0,t.instr||'',t.gl||'']);
const KC={};
function index(ch){
  if(!KC[ch]){const m=KC[ch]=new Map();GT.chapters[ch].TASKS.forEach(t=>m.set(keyOf(t),t));}
  return KC[ch];
}
const snap=t=>{const o=Object.assign({},t);delete o._alt;delete o._m;delete o._ch;return o;};
/* aktuelle Fassung der Aufgabe (mit Korrekturen), sonst die gespeicherte Kopie */
const task=(b,it)=>index(b.ch).get(it.k)||it.t;
const item=t=>({k:keyOf(t),t:snap(t)});
function zeitOf(t){
  const p=String(t.prompt||'');
  if(/Passiv/.test(p))return 'Passiv';
  const m=p.match(/Plusquamperfekt|Futur II|Futur I|Perfekt|Präteritum|Präsens/);
  return m?m[0]:'';
}
const zOk=(b,t)=>!b.zf||!b.zf.length||ZTYPES.indexOf(t.typ)<0||b.zf.indexOf(zeitOf(t))>=0;
function pool(f,b,typ){
  const used=new Set(b.items.map(x=>x.k));
  return GT.chapters[b.ch].TASKS.filter(t=>t.typ===typ&&t.lv<=LVN[f.niv]&&zOk(b,t)&&!used.has(keyOf(t)));
}
const typesOf=(f,b)=>Object.keys(GT.chapters[b.ch].TYPES).filter(k=>GT.chapters[b.ch].TASKS.some(t=>t.typ===k&&t.lv<=LVN[f.niv]));
function addTask(f,b,typ){
  const p=pool(f,b,typ);if(!p.length)return false;
  const it=item(p[Math.floor(Math.random()*p.length)]);
  let at=-1;b.items.forEach((x,i)=>{if(x.t.typ===typ)at=i;});
  if(at<0)b.items.push(it);else b.items.splice(at+1,0,it);
  return true;
}
function mixed(f,b,n){
  const types=shuffle(typesOf(f,b).filter(k=>!/lang/.test(k)&&k!=='text'&&k!=='fach'));
  const list=types.length?types:typesOf(f,b);
  let i=0,added=0,miss=0;
  while(added<n&&miss<list.length){if(addTask(f,b,list[i++%list.length])){added++;miss=0;}else miss++;}
}
/* Theorie-Folien eines Kapitels, die man dazunehmen kann (ohne Titel, Übungen, Abschluss-Check) */
const theory=(ch,niv)=>GT.chapters[ch].SLIDES.filter(s=>!(s.lv&&s.lv>LVN[niv])&&!/^(titel|check|uebungen)$|-ue$/.test(s.id));
const slidesSel=(f,b)=>theory(b.ch,f.niv).filter(s=>(b.sl||[]).indexOf(s.id)>=0);
const content=f=>f.blocks.some(b=>b.items.length||b.intro||(b.sl||[]).length);
const total=f=>f.blocks.reduce((a,b)=>a+b.items.length,0);
const autoTitle=f=>f.title||(f.blocks.length?[...new Set(f.blocks.map(b=>chTitle(b.ch)))].slice(0,3).join(', '):'Neuer Ablauf')+' · '+new Date(f.u||Date.now()).toLocaleDateString('de-CH');

const sheetOf=(b,t)=>A.withCh(b.ch,()=>A.sheetItem(t));
const plain=x=>String(x==null?'':x).replace(/<br\s*\/?>/g,' ').replace(/<[^>]+>/g,'').trim();
function qShort(t){
  if(t.parts)return esc(t.parts.map(p=>p.t).join(' '));
  if(t.tokens)return (t.prompt?plain(t.prompt)+' — ':'')+esc(t.tokens.join(' '));
  return [t.prompt,t.sent].filter(Boolean).map(plain).join(' — ');
}

/* ---------- Speichern ---------- */
const SY={uid:null,ref:null,unsub:null,state:'local',err:'',sig:{}};
const sig=f=>JSON.stringify([f.title,f.niv,f.per,f.start,f.blocks]);
function load(){
  if(W.flows)return;
  W.flows=get(KEY,[]).filter(f=>f&&f.blocks);W.flows.forEach(f=>{SY.sig[f.id]=sig(f);});
  W.flows.sort((a,b)=>(b.u||0)-(a.u||0));
  W.cur=W.flows[0]||flNew();if(!W.flows.length)W.flows=[W.cur];
}
const real=f=>!!(f.u||f.blocks.length||f.title);
function save(){
  const changed=[];
  W.flows.filter(real).forEach(f=>{const s=sig(f);if(SY.sig[f.id]!==s){SY.sig[f.id]=s;f.u=Date.now();changed.push(f);}});
  put(KEY,W.flows.filter(real));changed.forEach(push);
}
const push=f=>write(f.id,{u:f.u,del:false,json:JSON.stringify(f)});
function write(id,data){
  if(!SY.ref)return;
  SY.ref.doc(id).set(data).then(()=>state('ok')).catch(e=>state('err',e.code||e.message));
}
function state(s,err){SY.state=s;SY.err=err||'';const el=document.getElementById('wsSync');if(el)el.textContent=syncText();}
function syncText(){
  if(SY.state==='ok')return '☁️ In deinem Lehrer-Konto gespeichert.';
  if(SY.state==='err')return '⚠️ Speichern im Konto klappt nicht'+(SY.err?' ('+SY.err+')':'')+'. Auf diesem Gerät ist alles gespeichert.';
  if(SY.state==='wait')return '… Verbinde mit deinem Konto';
  return '💾 Auf diesem Gerät gespeichert.';
}
function stop(){if(SY.unsub)SY.unsub();SY.unsub=SY.ref=SY.uid=null;SY.state='local';}
function sync(){
  if(!A.teacherAccess()){stop();return;}
  const id=S.user.uid;if(SY.uid===id&&SY.unsub)return;
  stop();
  if(!window.firebase||!firebase.firestore){state('local');return;}
  /* anderes Konto auf demselben Gerät: dessen Abläufe nicht übernehmen */
  const owner=get(OWN,'');
  if(owner&&owner!==id){put(KEY+'-'+owner,get(KEY,[]));put(KEY,get(KEY+'-'+id,[]));put(DEL,{});SY.sig={};W.flows=null;load();}
  put(OWN,id);
  try{
    SY.uid=id;state('wait');
    SY.ref=firebase.firestore().collection('users').doc(id).collection('grammatikFlows');
    SY.unsub=SY.ref.onSnapshot({includeMetadataChanges:true},merge,e=>{state('err',e.code||e.message);SY.unsub=null;});
  }catch(e){state('err',e.message);SY.unsub=SY.uid=null;}
}
function merge(sn){
  if(sn.metadata.fromCache||sn.metadata.hasPendingWrites)return;
  const del=get(DEL,{}),remote={};sn.forEach(d=>{remote[d.id]=d.data();});
  let changed=false;
  Object.keys(remote).forEach(id=>{
    const r=remote[id],i=W.flows.findIndex(f=>f.id===id),loc=W.flows[i];
    if(r.del){if(loc&&(loc.u||0)<=r.u){W.flows.splice(i,1);delete SY.sig[id];changed=true;}return;}
    if((del[id]||0)>=r.u){write(id,{u:del[id],del:true,json:''});return;}
    if(loc&&(loc.u||0)>=r.u)return;
    let f;try{f=JSON.parse(r.json);}catch(e){return;}
    if(!f.blocks||!f.blocks.every(b=>GT.chapters[b.ch]))return;
    f.u=r.u;SY.sig[id]=sig(f);if(loc)W.flows[i]=f;else W.flows.push(f);changed=true;
  });
  W.flows.filter(f=>f.u&&(!remote[f.id]||remote[f.id].u<f.u)).forEach(push);
  state('ok');
  if(!changed)return;
  const curId=W.cur&&W.cur.id;
  W.flows=W.flows.filter(real);
  W.cur=W.flows.find(f=>f.id===curId)||W.flows[0]||flNew();
  if(W.flows.indexOf(W.cur)<0)W.flows.push(W.cur);
  put(KEY,W.flows.filter(real));
  if(S.screen==='werk'&&!document.getElementById('wsShow'))A.render();
}
function remove(f){
  const u=Date.now();
  if(real(f)){const del=get(DEL,{});del[f.id]=u;put(DEL,del);delete SY.sig[f.id];write(f.id,{u,del:true,json:''});}
  W.flows=W.flows.filter(x=>x!==f);
  if(W.cur===f){W.cur=W.flows.slice().sort((a,b)=>(b.u||0)-(a.u||0))[0]||flNew();if(!W.flows.length)W.flows=[W.cur];}
  put(KEY,W.flows.filter(real));
}

/* ---------- Bildschirm: Zusammenstellen und Bibliothek ---------- */
const btn=(a,label,extra,cls)=>'<button class="btn '+(cls===undefined?'sm':cls)+'" data-a="'+a+'" '+(extra||'')+'>'+label+'</button>';
function addPanel(){
  const grp=(t,L)=>'<div class="tlab">'+t+'</div><div class="tchips">'+L.filter(c=>c[0]!=='#'&&GT.chapters[c[1]]).map(c=>'<button data-a="ws-add" data-v="'+c[1]+'">'+icon(c[1])+' '+c[0]+'</button>').join('')+'</div>';
  return '<div class="card"><b>Welches Thema soll dazu?</b>'+grp('🔤 Wortlehre',GT.WORT)+grp('🧩 Satzlehre',GT.SATZ)+(W.cur.blocks.length?'<div class="btnrow">'+btn('ws-addclose','Abbrechen')+'</div>':'')+'</div>';
}
function blockHTML(b,i){
  const f=W.cur,TY=GT.chapters[b.ch].TYPES,types=typesOf(f,b),hasZ=types.some(k=>ZTYPES.indexOf(k)>=0)&&b.ch==='verb';
  const rows=types.map(k=>{
    const n=b.items.filter(x=>x.t.typ===k).length,left=pool(f,b,k).length;
    return '<div class="wsrow'+(n?' on':'')+'"><span>'+(TY[k].icon||'')+' '+TY[k].label+' <small class="muted">('+(n+left)+')</small></span><span class="wsstep">'+
      '<button data-a="ws-minus" data-b="'+i+'" data-v="'+k+'" aria-label="Weniger '+esc(TY[k].label)+'" '+(n?'':'disabled')+'>−</button><b>'+n+'</b>'+
      '<button data-a="ws-plus" data-b="'+i+'" data-v="'+k+'" aria-label="Mehr '+esc(TY[k].label)+'" '+(left?'':'disabled')+'>＋</button></span></div>';
  }).join('');
  let zf='';
  if(hasZ){
    const av=ZEITEN.filter(z=>GT.chapters[b.ch].TASKS.some(t=>ZTYPES.indexOf(t.typ)>=0&&t.lv<=LVN[f.niv]&&zeitOf(t)===z));
    zf='<div class="tlab">Zielzeit bei «Umformen» und «Einsetzen» <small class="muted">(nichts gewählt = alle)</small></div><div class="tchips">'+av.map(z=>'<button data-a="ws-zf" data-b="'+i+'" data-v="'+z+'" class="'+((b.zf||[]).indexOf(z)>=0?'on':'')+'">'+z+'</button>').join('')+'</div>';
  }
  const th=theory(b.ch,f.niv),nsl=slidesSel(f,b).length,slo=W.slOpen.has(b.bid);
  const sl='<div class="btnrow">'+btn('ws-slides',(slo?'▾':'▸')+' 📖 Theorie-Folien'+(nsl?' ('+nsl+' gewählt)':''),'data-v="'+b.bid+'"')+'</div>'+
    (slo?'<div class="tchips">'+th.map(s=>'<button data-a="ws-sl" data-b="'+i+'" data-v="'+s.id+'" class="'+((b.sl||[]).indexOf(s.id)>=0?'on':'')+'">'+s.title+'</button>').join('')+'</div>':'');
  const open=W.open.has(b.bid);
  const list=open?'<div class="wslist">'+b.items.map((it,j)=>{const t=task(b,it),s=sheetOf(b,t);return '<div class="wsit"><div class="wsq">'+(j+1)+'. '+(t.ki?'✨ ':'')+qShort(t)+'</div><div class="wsa">'+s.a+'</div><div class="wsacts">'+(t.ki?'':'<button data-a="ws-swap" data-b="'+i+'" data-v="'+j+'" aria-label="Andere Aufgabe" title="Andere Aufgabe">🔄</button>')+'<button data-a="ws-del" data-b="'+i+'" data-v="'+j+'" aria-label="Entfernen" title="Entfernen">✕</button></div></div>';}).join('')+'</div>':'';
  return '<div class="card wsblock"><div class="wshead"><h3>'+icon(b.ch)+' '+chTitle(b.ch)+' <span class="pill gray">'+b.items.length+' Aufgaben</span></h3><span>'+
    (i>0?'<button class="btn sm" data-a="ws-up" data-v="'+i+'" aria-label="Nach oben">↑</button> ':'')+(i<f.blocks.length-1?'<button class="btn sm" data-a="ws-down" data-v="'+i+'" aria-label="Nach unten">↓</button> ':'')+
    '<button class="btn sm" data-a="ws-rmblock" data-v="'+i+'" aria-label="Thema entfernen">✕</button></span></div>'+
    '<label class="wschk"><input type="checkbox" data-wsf="intro" data-b="'+i+'" '+(b.intro?'checked':'')+'> Titelfolie mit «Worum geht’s?»</label>'+sl+zf+
    '<div class="wsrows">'+rows+'</div><div class="btnrow">'+btn('ws-mix','＋ 5 gemischt','data-v="'+i+'"')+btn('ws-list',(open?'▾ Aufgaben ausblenden':'▸ Aufgaben mit Lösungen ansehen'),'data-v="'+b.bid+'"')+'</div>'+list+'</div>';
}
const KIMODES=[['pruef','Nur geprüfte','Marty wählt nur aus den vorhandenen Aufgaben und Folien aus.'],
  ['beides','Beides','Zuerst geprüfte Aufgaben. Was fehlt, schreibt Marty selbst (✨). ✨-Aufgaben bitte vor dem Unterricht kontrollieren.'],
  ['ki','Nur KI','Alle Aufgaben schreibt Marty selbst (✨), höchstens 20. Bitte alle kontrollieren. Theorie-Folien bleiben die geprüften.']];
const kiMode=()=>{if(!W.ki.mode){const m=get('gt-ki-modus','beides');W.ki.mode=KIMODES.some(x=>x[0]===m)?m:'beides';}return W.ki.mode;};
/* selbst geschriebene Aufgabe der KI prüfen und ins Format der App bringen (null = unbrauchbar) */
const KILABEL={'ki-schreiben':'Schreiben','ki-auswahl':'Auswählen','ki-antippen':'Wählen',ktap:'Kommas setzen'};
const clean=(x,n)=>String(x==null?'':x).replace(/<\/?[a-z][^>]*>/gi,'').replace(/[<>&]/g,'').trim().slice(0,n||300);
function kiTask(a){
  if(!a)return null;
  const art=a.art,prompt=window.GT.wahl(clean(a.auftrag)),satz=clean(a.satz,500),sol=clean(a.loesung),why=window.GT.wahl(clean(a.erklaerung,400));
  const t={ki:true,lv:1,stufe:1,cats:[],why:why};
  if(art==='schreiben'){
    if(!prompt||!sol)return null;
    Object.assign(t,{typ:'ki-schreiben',input:true,prompt,sent:satz,answer:sol,accept:(Array.isArray(a.auch)?a.auch:[]).map(x=>clean(x)).filter(Boolean)});
  }else if(art==='auswahl'){
    const opts=[...new Set((Array.isArray(a.optionen)?a.optionen:[]).map(x=>clean(x)).filter(Boolean))];
    if(!prompt||opts.length<2||opts.length>6||opts.indexOf(sol)<0)return null;
    Object.assign(t,{typ:'ki-auswahl',prompt,sent:satz,opts,answer:sol});
  }else if(art==='antippen'){
    const targets=[],tokens=satz.split(/\s+/).filter(Boolean).map((w,i)=>{if(w.indexOf('*')>=0){targets.push(i);return w.replace(/\*/g,'');}return w;});
    if(!prompt||!targets.length||targets.length>=tokens.length)return null;
    Object.assign(t,{typ:'ki-antippen',instr:prompt,tokens,targets});
  }else if(art==='komma'){
    const cuts=[],tokens=satz.replace(/\s*,\s*/g,', ').split(/\s+/).filter(Boolean).map((w,i)=>{if(w.endsWith(',')){cuts.push(i);return w.slice(0,-1);}return w;});
    if(!cuts.length)return null;
    Object.assign(t,{typ:'ktap',tokens,cuts});
  }else return null;
  return t;
}
function kiHTML(){
  const k=W.ki;
  if(!k.open)return '<div class="btnrow">'+btn('ws-kiopen','✨ Mit Marty zusammenstellen','','')+'</div>'+(k.note?'<div class="callout info">'+k.note+'</div>':'');
  return '<div class="card"><b>✨ Mit Marty zusammenstellen</b><p class="muted" style="margin:.2rem 0 .5rem">Beschreibe dein Ziel und was du möchtest. Bitte keine Namen von Schülerinnen und Schülern eingeben.</p>'+
    '<div class="wsopts" style="margin:0 0 .3rem"><span>Aufgaben <span class="seg">'+KIMODES.map(m=>'<button data-a="ws-kimode" data-v="'+m[0]+'" class="'+(kiMode()===m[0]?'on':'')+'" '+(k.busy?'disabled':'')+'>'+m[1]+'</button>').join('')+'</span></span></div>'+
    '<p class="muted" style="margin:0 0 .5rem;font-size:.85rem">'+KIMODES.find(m=>m[0]===kiMode())[2]+'</p>'+
    '<textarea class="wfield" data-wsf="ki" rows="4" placeholder="z. B. Einstieg: Wortlehre und Satzlehre unterscheiden. Zuerst ein paar Folien, dann 5 Sätze Umformen ins Perfekt und 3 Satzglieder-Aufgaben.">'+esc(k.text)+'</textarea>'+
    (k.err?'<div class="avail none">'+k.err+'</div>':'')+
    '<div class="btnrow">'+btn('ws-kigo',k.busy?'Wird zusammengestellt …':'Ablauf erstellen →',k.busy?'disabled':'','primary')+btn('ws-kiclose','Schliessen')+'</div></div>';
}
function editHTML(){
  const f=W.cur,n=total(f);
  return kiHTML()+'<div class="card"><label class="tlab" for="wsTitle">Titel (steht auf der ersten Folie)</label><input id="wsTitle" class="wfield" data-wsf="title" value="'+esc(f.title).replace(/"/g,'&quot;')+'" placeholder="z. B. Einstieg Satzlehre">'+
    '<div class="wsopts"><span>Niveau <span class="seg">'+['A','B','C'].map(x=>'<button data-a="ws-niv" data-v="'+x+'" class="'+(f.niv===x?'on':'')+'">'+x+'</button>').join('')+'</span></span>'+
    '<span>Aufgaben pro Folie <span class="seg">'+[1,5].map(x=>'<button data-a="ws-per" data-v="'+x+'" class="'+(f.per===x?'on':'')+'">'+x+'</button>').join('')+'</span></span>'+
    '<label class="wschk"><input type="checkbox" data-wsf="start" '+(f.start?'checked':'')+'> Titelfolie am Anfang</label></div></div>'+
    f.blocks.map(blockHTML).join('')+
    (W.adding||!f.blocks.length?addPanel():'<div class="btnrow">'+btn('ws-addopen','＋ Thema hinzufügen','',''  )+'</div>')+
    '<div class="wsbar">'+btn('ws-show','▶ Beamen',content(f)?'':'disabled','primary')+btn('ws-print','🖨️ Drucken / Word',n?'':'disabled','')+'<span class="muted">'+n+' Aufgaben</span></div>';
}
function libHTML(){
  const L=W.flows.filter(real).sort((a,b)=>(b.u||0)-(a.u||0));
  if(!L.length)return '<div class="card">Noch keine gespeicherten Abläufe.</div>';
  return L.map(f=>'<div class="card"><b>'+esc(autoTitle(f))+'</b><div class="muted">'+f.blocks.map(b=>chTitle(b.ch)).join(' · ')+(f.blocks.length?' · ':'')+total(f)+' Aufgaben · Niveau '+f.niv+'</div><div class="btnrow">'+
    (W.confirmDel===f.id?'<span>Wirklich löschen?</span> '+btn('ws-lyes','Ja, löschen','data-v="'+f.id+'"')+btn('ws-lno','Abbrechen'):
    btn('ws-lopen','Öffnen','data-v="'+f.id+'"','primary')+btn('ws-lshow','▶ Beamen','data-v="'+f.id+'" '+(content(f)?'':'disabled'),'')+btn('ws-lcopy','Kopieren','data-v="'+f.id+'"')+btn('ws-ldel','Löschen','data-v="'+f.id+'"'))+'</div></div>').join('');
}
function screen(){
  if(!A.teacherAccess())return '<div class="card">Die Test-Werkstatt ist nur mit Lehrer-Anmeldung verfügbar.</div>';
  load();sync();
  return '<div class="topbar"><h2 class="page" style="margin:0">🛠 Test-Werkstatt</h2><div class="btnrow" style="margin:0">'+
    btn('ws-view',W.view==='lib'?'‹ Zum Ablauf':'📚 Bibliothek ('+W.flows.filter(real).length+')')+btn('ws-new','＋ Neuer Ablauf')+'</div></div>'+
    (W.view==='lib'?libHTML():editHTML())+'<p class="muted" id="wsSync" style="font-size:.85rem">'+syncText()+'</p>';
}

/* ---------- KI: stellt aus vorhandenen Aufgaben und Folien einen Ablauf zusammen ---------- */
function catalog(niv){
  return chapters().map(c=>{
    const ch=GT.chapters[c[1]],ts=ch.TASKS.filter(t=>t.lv<=LVN[niv]);
    const types=Object.keys(ch.TYPES).map(k=>{const n=ts.filter(t=>t.typ===k).length;return n?k+'='+ch.TYPES[k].label+' ('+n+')':'';}).filter(Boolean).join('; ');
    const z=c[1]==='verb'?'\n Zielzeiten für umformen/einsetzen: '+ZEITEN.filter(x=>ts.some(t=>ZTYPES.indexOf(t.typ)>=0&&zeitOf(t)===x)).join(', '):'';
    return '## '+c[1]+' | '+c[0]+' ('+(ch.teil==='wort'?'Wortlehre':'Satzlehre')+'): '+c[2]+'\n Aufgaben: '+types+z+'\n Folien: '+theory(c[1],niv).map(s=>s.id+'='+plain(s.title)).join('; ');
  }).join('\n');
}
const KINEU=' Eigene Aufgaben stehen je Block im Feld "neu": [{"art":"schreiben","auftrag":"…","satz":"…","loesung":"…","auch":["…"],"erklaerung":"…"},{"art":"auswahl","auftrag":"…","satz":"…","optionen":["…","…"],"loesung":"…","erklaerung":"…"},{"art":"antippen","auftrag":"Wähle …","satz":"Der *Hund bellt.","erklaerung":"…"},{"art":"komma","satz":"Ich bleibe, weil es regnet.","erklaerung":"…"}]. '+
  'Bei "antippen" steht ein * vor jedem gesuchten Wort. Bei "komma" ist "satz" der richtig geschriebene Satz mit allen Kommas. Bei "auswahl" ist genau eine Option richtig und "loesung" steht wörtlich in "optionen". '+
  'Höchstens 20 eigene Aufgaben. Schweizer Rechtschreibung (ss statt ß), Anführungszeichen «…», passend zum Niveau, grammatisch einwandfrei und eindeutig lösbar. In Aufträgen immer «Wähle», nie «Tippe» oder «antippen». Begriffe wie im Katalog.';
const kiSys=mode=>mode==='pruef'?KISYS:KISYS.replace(' und schreibst selbst keine Aufgaben','')
  .replace('Du darfst NUR Kapitel, Aufgabentypen und Folien aus dem Katalog verwenden',mode==='ki'?'Verwende nur Kapitel und Folien aus dem Katalog. Lass "aufgaben" leer und schreibe alle Aufgaben selbst':'Verwende nur Kapitel und Folien aus dem Katalog. Nimm für "aufgaben" zuerst die Aufgabentypen aus dem Katalog; nur was dort fehlt (Art, Thema oder Anzahl), schreibst du selbst')+KINEU;
const KISYS='Du stellst für eine Lehrperson (Sekundarschule, Deutsch-Grammatik) einen Unterrichtsablauf zusammen. Du darfst NUR Kapitel, Aufgabentypen und Folien aus dem Katalog verwenden und schreibst selbst keine Aufgaben. Antworte NUR mit JSON, ohne Text davor oder danach: '+
  '{"titel":"…","bloecke":[{"kapitel":"id","titelfolie":true,"folien":["folien-id"],"aufgaben":[{"typ":"typ-schlüssel","anzahl":3,"zeiten":["Perfekt"]}]}],"hinweis":"…"}. '+
  'Die Blöcke stehen in der Reihenfolge der Lektion. "zeiten" nur beim Kapitel verb. Wenn die Lehrperson Folien oder eine Einführung wünscht, wähle wenige passende Folien. Nennt sie Anzahlen, halte sie genau ein. In "hinweis" schreibst du kurz auf Hochdeutsch (ss statt ß), was sich mit dem Katalog nicht erfüllen liess, sonst leer.';
function fromPlan(p,niv,mode){
  const f=flNew();f.niv=niv;f.title=String(p.titel||'').slice(0,90);
  const miss=[];let own=0,bad=0;
  (p.bloecke||[]).slice(0,12).forEach(x=>{
    const ch=GT.chapters[x.kapitel];if(!ch||!chapters().some(c=>c[1]===x.kapitel))return;
    const b={bid:uid(),ch:x.kapitel,intro:x.titelfolie!==false,zf:[],sl:[],items:[]};
    const th=theory(b.ch,niv).map(s=>s.id);
    b.sl=(x.folien||[]).filter(id=>th.indexOf(id)>=0);
    const zall=new Set();
    (mode==='ki'?[]:x.aufgaben||[]).forEach(a=>{
      const want=Math.max(0,Math.min(40,parseInt(a.anzahl,10)||0));if(!ch.TYPES[a.typ]||!want)return;
      b.zf=ZTYPES.indexOf(a.typ)>=0?(a.zeiten||[]).filter(z=>ZEITEN.indexOf(z)>=0):[];b.zf.forEach(z=>zall.add(z));
      let n=0;while(n<want&&addTask(f,b,a.typ))n++;
      if(n<want)miss.push(chTitle(b.ch)+' · '+ch.TYPES[a.typ].label+': '+n+' statt '+want);
    });
    b.zf=[...zall];
    if(mode!=='pruef')(Array.isArray(x.neu)?x.neu:[]).forEach(a=>{
      if(own>=20)return;const t=kiTask(a);
      if(!t){bad++;return;}
      const it=item(t);if(b.items.some(y=>y.k===it.k))return;b.items.push(it);own++;
    });
    if(b.items.length||b.sl.length||b.intro)f.blocks.push(b);
  });
  return {f,miss,own,bad};
}
async function kiRun(){
  const k=W.ki;if(k.busy)return;
  const wish=k.text.trim();if(!wish){k.err='Schreibe zuerst, was du möchtest.';A.render();return;}
  const niv=W.cur.niv,mode=kiMode();k.busy=true;k.err='';k.note='';A.render();
  try{
    const out=await A.askAI(kiSys(mode),'Niveau '+niv+' (A ist das höchste).\n\nKATALOG:\n'+catalog(niv)+'\n\nAUFTRAG DER LEHRPERSON:\n'+wish.slice(0,1200));
    let p;try{p=JSON.parse(String(out).slice(String(out).indexOf('{'),String(out).lastIndexOf('}')+1));}catch(e){throw new Error('Die Antwort von Marty war nicht lesbar. Bitte nochmals versuchen.');}
    const r=fromPlan(p,niv,mode);if(!r.f.blocks.length)throw new Error('Daraus liess sich kein Ablauf bilden. Beschreibe Thema und Aufgaben genauer.');
    if(real(W.cur))W.flows.unshift(r.f);else W.flows[W.flows.indexOf(W.cur)]=r.f;
    W.cur=r.f;W.view='edit';W.adding=false;k.open=false;
    const hin=String(p.hinweis||'').trim();
    k.note='✨ Neuer Ablauf erstellt. Bitte kurz kontrollieren.'+(r.own?'<br><b>'+r.own+' Aufgaben hat Marty selbst geschrieben (✨). Bitte Lösungen prüfen.</b>':'')+(r.bad?'<br>'+r.bad+' unbrauchbare Marty-Aufgaben weggelassen.':'')+(r.miss.length?'<br>Nicht genug passende Aufgaben: '+r.miss.map(esc).join(', '):'')+(hin?'<br>Marty: '+esc(hin):'');
    save();
  }catch(e){k.err=esc(e.message||e);}
  k.busy=false;if(S.screen==='werk')A.render();
}

/* ---------- Drucken ---------- */
function printFlow(){
  const f=W.cur;let n=0,ws='',so='';
  f.blocks.filter(b=>b.items.length).forEach(b=>A.withCh(b.ch,()=>{
    const c=GT.chapters[b.ch],hd='<h3>'+esc(chTitle(b.ch))+'</h3>';ws+=hd;so+=hd;
    const tasks=b.items.map(it=>task(b,it));
    if(b.ch==='faelle'||b.ch==='wortarten')ws+='<p class="leg">Bezeichnungen: '+c.cats.map(k=>esc(c.catName[k])).join(' · ')+'</p>';
    else{const bt=tasks.find(t=>t.brushNames);if(bt)ws+='<p class="leg">Bezeichnungen: '+bt.brushKeys.map(k=>esc(bt.brushNames[k])).join(' · ')+'</p>';}
    const groups=[];tasks.forEach(t=>{const s=A.sheetItem(t);s.ki=t.ki;let g=groups.find(y=>y.typ===s.typ&&y.instr===s.instr);if(!g)groups.push(g={typ:s.typ,instr:s.instr,list:[]});g.list.push(s);});
    groups.forEach(g=>{
      ws+='<p class="wi"><b>'+esc((c.TYPES[g.typ]||{label:KILABEL[g.typ]||g.typ}).label)+':</b> '+g.instr+'</p><ol start="'+(n+1)+'">';so+='<ol class="sol" start="'+(n+1)+'">';
      g.list.forEach(s=>{ws+='<li>'+s.q+(s.opts?'<div class="wo">'+s.opts.map(o=>'<span>'+esc(o)+'</span>').join('')+'</div>':'<div class="wl"></div>')+'</li>';so+='<li>'+(s.ki?'✨ ':'')+'<b>'+s.a+'</b></li>';n++;});
      ws+='</ol>';so+='</ol>';
    });
  }));
  const head='<div class="nm"><span>Name:</span><span>Klasse:</span><span>Datum:</span></div>';
  S.sheetOut={title:autoTitle(f),ws:'<div class="wsh">'+head+ws+'</div>',sol:'<div class="wsh"><p class="wi">Lösungen für die Lehrperson</p>'+so+'</div>',src:'pool'};
  S.sheetFrom='werk';S.screen='sheet';A.render();window.scrollTo(0,0);
}

/* ---------- Beamen ---------- */
const COLORS=[['c1','Gelb'],['c2','Blau'],['c3','Rot'],['c4','Grün'],['c5','Lila']];
/* Wo es um Satzglieder geht (Verschiebeprobe, Satzglieder benennen): beschriftete Stifte in den Farben der Satzglied-Folien [Farbe, Name, ab Niveau (LVN)] */
const SGPENS=[['verb','Prädikat',1],['nom','Subjekt',1],['akk','Akkusativobjekt',1],['dat','Dativobjekt',1],['gen','Genitivobjekt',2],['art','Präpositionalgefüge',1],['adv','Adverbiale',1],['att','Attribut',1],['pn','Gleichsetzungsnominativ',3]];
const SH={brush:'c1',i:0,size:1};
const longTask=t=>!!(t.lang||t.parts&&t.parts.length>14||t.tokens&&t.tokens.length>24||plain((t.prompt||'')+(t.sent||'')).length>220);
function taskHTML(b,t,no,idx){
  const c=GT.chapters[b.ch],T=c.TYPES[t.typ]||{};
  let instr=t.instr||T.instr||'',body='';
  if(t.typ==='anmalen'||t.typ==='anmalenlang'){
    const BK=t.brushKeys||c.cats,BN=t.brushNames||c.catName;
    body='<div class="wsbr">'+BK.map(k=>'<button class="wsb f-'+k+'" data-ws="brush" data-c="f-'+k+'">'+BN[k]+'</button>').join('')+'</div>'+
      '<div class="wssent">'+t.parts.map(p=>p.f||t.allChips?'<span class="wsw wsc" data-sol="'+(p.f?'f-'+p.f:'')+'">'+p.t+'</span>':'<span class="wsw">'+p.t+'</span>').join(' ')+'</div>';
  }else if(t.typ==='trennbest'){
    body='<div class="wssent wstb">'+t.tokens.map((x,i)=>'<span class="wsw wsc" data-sol="f-'+t.roles[i]+'">'+x+'</span>'+(i<t.tokens.length-1?'<button class="wsgap" data-ws="gap" data-m="|" data-sol="'+(t.bounds.indexOf(i)>=0?1:0)+'" aria-label="Trennstrich setzen"></button>':'')).join('')+'</div>';
  }else if(t.cuts){
    const mark=t.typ==='ktap'?',':'|';
    body=(t.prompt?'<div class="wsp">'+t.prompt+'</div>':'')+'<div class="wssent">'+t.tokens.map((x,i)=>'<span class="wsw">'+x+'</span>'+(i<t.tokens.length-1?'<button class="wsgap" data-ws="gap" data-m="'+mark+'" data-sol="'+(t.cuts.indexOf(i)>=0?1:0)+'" aria-label="Zeichen setzen"></button>':'')).join('')+'</div>';
  }else if(t.tokens){
    body=(t.prompt?'<div class="wsp">'+t.prompt+'</div>':'')+'<div class="wssent">'+t.tokens.map((x,i)=>'<span class="wsw wsc" data-sol="'+(t.targets.indexOf(i)>=0?'t':'')+'">'+x+'</span>').join(' ')+'</div>';
  }else{
    const same=t.prompt&&!t.sent&&plain(t.prompt)===plain(instr);
    if(t.input&&!t.opts){instr=(t.sent&&t.prompt)?t.prompt:(T.winstr||instr);body='<div class="wssent paint">'+(GT.starter(t)?t.prompt:(t.sent||t.prompt))+'</div>';if(GT.starter(t))instr=T.instr||instr;}
    else body=(t.prompt&&!same?'<div class="wssent paint">'+t.prompt+'</div>':'')+(t.sent&&plain(t.prompt).indexOf(plain(t.sent).slice(0,15))<0?'<div class="wssent paint">'+t.sent+'</div>':(t.sent&&!t.prompt?'<div class="wssent paint">'+t.sent+'</div>':''));
    if(t.opts)body+='<div class="wsopt">'+shuffle(t.opts).map(o=>'<button class="wso" data-ws="opt" data-sol="'+(String(o)===String(t.answer)?1:0)+'">'+o+'</button>').join('')+'</div>';
    else body+='<input class="wsin" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Antwort der Klasse" placeholder="Antwort der Klasse …">';
  }
  const s=sheetOf(b,t),more=(!t.opts&&t.accept&&t.accept.length)?' <span class="muted">(auch richtig: '+t.accept.map(esc).join(' / ')+')</span>':'';
  /* Antwort nicht doppelt zeigen, wenn die Erklärung schon damit beginnt */
  const norm=x=>plain(x).toLowerCase().replace(/[^a-zäöü0-9]/g,'');
  const dup=t.why&&norm(t.why).indexOf(norm(s.a.replace(/&[a-z]+;/g,'')))===0;
  return '<div class="wstask" data-t="'+idx+'"><div class="wsno">'+(no?no+'.':'')+'</div><div class="wsmain"><div class="wsinstr">'+(t.ki?'✨ ':'')+instr+'</div>'+body+
    '<button class="btn sm wsrev" data-ws="rev">💡 Lösung zeigen</button><div class="wssol" hidden>'+(dup?'':'<b>'+s.a+'</b>')+more+(t.why?'<div>'+t.why+'</div>':'')+'</div></div></div>';
}
function slides(f){
  const L=[];
  const blocks=f.blocks.filter(b=>b.items.length||b.intro||slidesSel(f,b).length);
  if(f.start)L.push('<div class="wstitle"><div class="wsbig">'+esc(autoTitle(f))+'</div><div class="wssub">'+blocks.map(b=>icon(b.ch)+' '+chTitle(b.ch)).join('<br>')+'</div></div>');
  let no=0;
  blocks.forEach(b=>{
    if(b.intro){
      const txt=(window.WS_INTRO||{})[b.ch]||chInfo(b.ch)[2];
      L.push('<div class="wstitle"><div class="wsico">'+icon(b.ch)+'</div><div class="wsbig">'+chTitle(b.ch)+'</div><div class="wsq2">Worum geht’s?</div><div class="wssub">'+txt+'</div></div>');
    }
    slidesSel(f,b).forEach(s=>L.push({ch:b.ch,id:s.id}));
    if(!b.items.length)return;
    const tasks=b.items.map(it=>task(b,it)),pages=[];let page=[];
    tasks.forEach(t=>{
      if(longTask(t)){if(page.length)pages.push(page);pages.push([t]);page=[];return;}
      page.push(t);if(page.length>=f.per){pages.push(page);page=[];}
    });
    if(page.length)pages.push(page);
    const first=no+1;
    pages.forEach(p=>{L.push((b.ch==='verschiebe'||b.ch==='satzglieder'?'<i class="wssg" hidden></i>':'')+'<div class="wskick">'+icon(b.ch)+' '+chTitle(b.ch)+'</div>'+p.map(t=>{no++;return taskHTML(b,t,no,no);}).join(''));});
    L.push('<div class="wskick">'+icon(b.ch)+' '+chTitle(b.ch)+' · Lösungen</div><ol class="wssols" start="'+first+'">'+tasks.map(t=>'<li>'+sheetOf(b,t).a+'</li>').join('')+'</ol>');
  });
  return L;
}
/* Wörter in normalen Sätzen einzeln antippbar machen */
function wrapWords(root){
  const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
  while(walk.nextNode())nodes.push(walk.currentNode);
  nodes.forEach(n=>{
    if(!n.nodeValue.trim())return;
    const fr=document.createDocumentFragment();
    n.nodeValue.split(/(\s+)/).forEach(part=>{
      if(!part.trim()){fr.appendChild(document.createTextNode(part));return;}
      const s=document.createElement('span');s.className='wsw wsfree';s.textContent=part;fr.appendChild(s);
    });
    n.parentNode.replaceChild(fr,n);
  });
}
const clearCol=el=>{[...el.classList].forEach(c=>{if(/^(c[1-5]|f-.+)$/.test(c))el.classList.remove(c);});};
function paint(el){
  const had=el.classList.contains(SH.brush);
  clearCol(el);
  if(SH.brush!=='x'&&!had)el.classList.add(SH.brush);
}
function setBrush(d,c){
  SH.brush=c;
  d.querySelectorAll('[data-ws="brush"]').forEach(x=>x.classList.toggle('on',x.dataset.c===c));
}
function reveal(box,on){
  box.classList.toggle('solved',on);
  box.querySelector('.wssol').hidden=!on;
  box.querySelector('.wsrev').textContent=on?'Lösung ausblenden':'💡 Lösung zeigen';
  box.querySelectorAll('.wsc').forEach(el=>{
    const sol=el.dataset.sol;
    if(on){
      el.dataset.mine=[...el.classList].filter(c=>/^(c[1-5]|f-.+)$/.test(c)).join(' ');
      clearCol(el);
      if(sol==='t')el.classList.add('wshit');else if(sol)el.classList.add(sol);
    }else{
      clearCol(el);el.classList.remove('wshit');
      (el.dataset.mine||'').split(' ').filter(Boolean).forEach(c=>el.classList.add(c));
    }
  });
  box.querySelectorAll('.wsgap').forEach(g=>{
    const set=g.classList.contains('set');
    g.classList.toggle('sol',on&&g.dataset.sol==='1');g.classList.toggle('bad',on&&set&&g.dataset.sol==='0');
    g.textContent=set||(on&&g.dataset.sol==='1')?g.dataset.m:'';
  });
  box.querySelectorAll('.wso').forEach(o=>o.classList.toggle('sol',on&&o.dataset.sol==='1'));
}
function show(){
  const f=W.cur;if(!content(f))return;
  const old=document.getElementById('wsShow');if(old)old.remove();
  const L=slides(f);
  const d=document.createElement('dialog');d.id='wsShow';
  d.innerHTML='<div class="wstop"><button class="btn sm" data-ws="close">✕ Beenden</button><div class="wspal">'+COLORS.map(c=>'<button class="wsb free '+c[0]+'" data-ws="brush" data-c="'+c[0]+'" aria-label="Farbe '+c[1]+'" title="'+c[1]+'"></button>').join('')+SGPENS.filter(p=>p[2]<=LVN[f.niv]).map(p=>'<button class="wsb nm f-'+p[0]+'" data-ws="brush" data-c="f-'+p[0]+'" hidden>'+p[1]+'</button>').join('')+'<button class="wsb x" data-ws="brush" data-c="x" aria-label="Radierer" title="Radierer">⌫</button></div>'+
    '<span><button class="btn sm" data-ws="smaller" aria-label="Schrift kleiner">A−</button> <button class="btn sm" data-ws="bigger" aria-label="Schrift grösser">A＋</button></span></div>'+
    '<div class="wsstage">'+L.map((h,i)=>'<section class="wsslide"'+(i?' hidden':'')+(typeof h==='object'?' data-th="'+h.ch+'|'+h.id+'"':'')+'>'+(typeof h==='object'?'':h)+'</section>').join('')+'</div>'+
    '<div class="wsnav"><button class="btn" data-ws="prev">‹ Zurück</button><span id="wsCount"></span><button class="btn primary" data-ws="next">Weiter ›</button></div>';
  document.body.appendChild(d);
  d.querySelectorAll('.wssent.paint').forEach(wrapWords);
  d.querySelectorAll('.wssent .hl').forEach(h=>h.classList.add('wshl'));
  SH.i=0;setBrush(d,'c1');
  /* Theorie-Folien brauchen das passende Kapitel (Mitmach-Elemente): beim Anzeigen setzen, am Schluss zurück */
  const keep={ch:S.ch,niv:S.niv};S.niv=f.niv;
  const theoryShow=sec=>{
    const [ch,id]=sec.dataset.th.split('|');S.ch=ch;
    if(sec.dataset.done)return;sec.dataset.done=1;
    const s=GT.chapters[ch].SLIDES.find(x=>x.id===id);
    sec.innerHTML='<div class="stage"><div class="wskick">'+icon(ch)+' '+chTitle(ch)+'</div><div class="card tslide"><h2>'+s.title+'</h2>'+A.stripH(s.html())+'</div></div>';
    A.mount(sec);
  };
  const go=i=>{
    const sl=d.querySelectorAll('.wsslide');SH.i=Math.max(0,Math.min(sl.length-1,i));
    sl.forEach((s,k)=>{s.hidden=k!==SH.i;});
    d.querySelector('#wsCount').textContent=(SH.i+1)+' / '+sl.length;
    d.querySelector('[data-ws="prev"]').disabled=!SH.i;d.querySelector('[data-ws="next"]').disabled=SH.i===sl.length-1;
    d.querySelector('.wsstage').scrollTop=0;
    const sec=sl[SH.i],th=!!sec.dataset.th;d.querySelector('.wspal').style.visibility=th?'hidden':'';
    /* Stifte passend zur Folie: benannt (Satzglieder) oder frei; bei Anmal-Aufgaben stehen die Namen schon auf der Folie */
    const own=!!sec.querySelector('.wsbr'),sg=!!sec.querySelector('.wssg');
    d.querySelectorAll('.wspal .wsb.free').forEach(x=>{x.hidden=sg||own;});
    d.querySelectorAll('.wspal .wsb.nm').forEach(x=>{x.hidden=!sg||own;});
    if(own){const b=sec.querySelector('.wsbr .wsb');setBrush(d,b.dataset.c);}
    else if(SH.brush!=='x'&&![...d.querySelectorAll('.wspal .wsb:not([hidden])')].some(x=>x.dataset.c===SH.brush))setBrush(d,sg?'f-verb':'c1');
    if(th)theoryShow(sec);
  };
  const size=n=>{SH.size=Math.max(.7,Math.min(1.8,n));d.style.setProperty('--wsz',SH.size);};
  d.addEventListener('click',e=>{
    const w=e.target.closest('.wsw'),el=e.target.closest('[data-ws]');
    if(w&&!(w.classList.contains('wsc')&&w.closest('.solved'))){
      if(w.closest('.wstb')){/* ganzes Satzglied zwischen zwei Trennstrichen färben */
        const had=w.classList.contains(SH.brush),grp=[w];
        for(const dir of ['previousElementSibling','nextElementSibling'])for(let n=w[dir];n&&!(n.classList.contains('wsgap')&&n.classList.contains('set'));n=n[dir])if(n.classList.contains('wsw'))grp.push(n);
        grp.forEach(x=>{clearCol(x);if(SH.brush!=='x'&&!had)x.classList.add(SH.brush);});
      }else paint(w);
      return;}
    if(!el)return;
    const a=el.dataset.ws;
    if(a==='close'){d.close();}
    else if(a==='brush')setBrush(d,el.dataset.c);
    else if(a==='gap'){const on=!el.classList.contains('set');el.classList.toggle('set',on);el.textContent=on||el.classList.contains('sol')?el.dataset.m:'';el.classList.toggle('bad',!!el.closest('.solved')&&on&&el.dataset.sol==='0');}
    else if(a==='opt'){const had=el.classList.contains('pick');el.parentNode.querySelectorAll('.wso').forEach(x=>x.classList.remove('pick'));el.classList.toggle('pick',!had);}
    else if(a==='rev'){const box=el.closest('.wstask');reveal(box,!box.classList.contains('solved'));}
    else if(a==='prev')go(SH.i-1);
    else if(a==='next')go(SH.i+1);
    else if(a==='smaller')size(SH.size-.15);
    else if(a==='bigger')size(SH.size+.15);
  });
  d.addEventListener('keydown',e=>{
    if(e.target.tagName==='INPUT')return;
    if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();go(SH.i+1);}
    else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(SH.i-1);}
  });
  d.addEventListener('close',()=>{S.ch=keep.ch;S.niv=keep.niv;d.remove();try{if(document.fullscreenElement)document.exitFullscreen();}catch(e){}});
  try{d.showModal();}catch(e){d.setAttribute('open','');}
  size(SH.size);go(0);
  try{const p=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();if(p&&p.catch)p.catch(()=>{});}catch(e){}
}

/* ---------- Ereignisse ---------- */
function click(a,el,v){
  if(!A.teacherAccess())return;
  load();
  const f=W.cur,b=el.dataset.b!==undefined?f.blocks[Number(el.dataset.b)]:null,i=Number(v);
  const byId=()=>W.flows.find(x=>x.id===v);
  let top=false;
  switch(a){
    case 'ws-open':S.screen='werk';W.view='edit';top=true;break;
    case 'ws-view':W.view=W.view==='lib'?'edit':'lib';W.confirmDel=null;top=true;break;
    case 'ws-new':{if(!real(f)){W.view='edit';break;}const n=flNew();W.flows.unshift(n);W.cur=n;W.view='edit';W.adding=false;top=true;break;}
    case 'ws-addopen':W.adding=true;break;
    case 'ws-addclose':W.adding=false;break;
    case 'ws-add':{const nb={bid:uid(),ch:v,intro:true,zf:[],sl:[],items:[]};mixed(f,nb,5);f.blocks.push(nb);W.adding=false;break;}
    case 'ws-slides':if(W.slOpen.has(v))W.slOpen.delete(v);else W.slOpen.add(v);break;
    case 'ws-sl':{b.sl=b.sl||[];const k=b.sl.indexOf(v);if(k>=0)b.sl.splice(k,1);else b.sl.push(v);break;}
    case 'ws-kiopen':W.ki.open=true;W.ki.err='';W.ki.note='';break;
    case 'ws-kiclose':W.ki.open=false;break;
    case 'ws-kimode':W.ki.mode=v;put('gt-ki-modus',v);break;
    case 'ws-kigo':kiRun();return;
    case 'ws-mix':mixed(f,f.blocks[i],5);break;
    case 'ws-plus':addTask(f,b,v);break;
    case 'ws-minus':{for(let k=b.items.length-1;k>=0;k--)if(b.items[k].t.typ===v){b.items.splice(k,1);break;}break;}
    case 'ws-zf':{
      const had=b.items.filter(x=>ZTYPES.indexOf(x.t.typ)>=0);
      b.zf=b.zf||[];const k=b.zf.indexOf(v);if(k>=0)b.zf.splice(k,1);else b.zf.push(v);
      /* nicht mehr passende Sätze durch passende ersetzen */
      const out=had.filter(x=>!zOk(b,x.t));b.items=b.items.filter(x=>out.indexOf(x)<0);out.forEach(x=>addTask(f,b,x.t.typ));
      break;}
    case 'ws-swap':{const old=b.items[i],p=pool(f,b,old.t.typ);if(p.length)b.items[i]=item(p[Math.floor(Math.random()*p.length)]);break;}
    case 'ws-del':b.items.splice(i,1);break;
    case 'ws-list':if(W.open.has(v))W.open.delete(v);else W.open.add(v);break;
    case 'ws-up':{const x=f.blocks.splice(i,1)[0];f.blocks.splice(i-1,0,x);break;}
    case 'ws-down':{const x=f.blocks.splice(i,1)[0];f.blocks.splice(i+1,0,x);break;}
    case 'ws-rmblock':f.blocks.splice(i,1);break;
    case 'ws-niv':{
      f.niv=v;
      /* Aufgaben über dem Niveau ersetzen */
      f.blocks.forEach(bl=>{const out=bl.items.filter(x=>task(bl,x).lv>LVN[v]);bl.items=bl.items.filter(x=>out.indexOf(x)<0);out.forEach(x=>addTask(f,bl,x.t.typ));});
      break;}
    case 'ws-per':f.per=i;break;
    case 'ws-show':show();return;
    case 'ws-print':printFlow();return;
    case 'ws-lopen':W.cur=byId();W.view='edit';W.adding=false;top=true;break;
    case 'ws-lshow':W.cur=byId();show();A.render();return;
    case 'ws-lcopy':{const src=byId(),n=JSON.parse(JSON.stringify(src));n.id=uid();n.title=autoTitle(src)+' (Kopie)';n.u=0;n.blocks.forEach(x=>{x.bid=uid();});W.flows.unshift(n);break;}
    case 'ws-ldel':W.confirmDel=v;break;
    case 'ws-lno':W.confirmDel=null;break;
    case 'ws-lyes':remove(byId());W.confirmDel=null;break;
  }
  save();A.render();if(top)window.scrollTo(0,0);
}
document.addEventListener('change',e=>{
  const i=e.target.closest&&e.target.closest('[data-wsf]');if(!i||!W.cur)return;
  const k=i.dataset.wsf;
  if(k==='ki')return;
  if(k==='intro')W.cur.blocks[Number(i.dataset.b)].intro=i.checked;
  else if(k==='start')W.cur.start=i.checked;
  else if(k==='title')W.cur.title=i.value.trim();
  save();
});
document.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.wsf==='ki'){W.ki.text=e.target.value;return;}if(e.target.id==='wsTitle'&&W.cur){W.cur.title=e.target.value;put(KEY,W.flows.filter(real));}});

const css=document.createElement('style');
css.textContent=`
.wsrows{margin:.6rem 0}.wsrow{display:flex;justify-content:space-between;align-items:center;gap:.6rem;padding:.25rem 0;border-bottom:1px solid var(--line)}.wsrow.on>span:first-child{font-weight:700}
.wsstep{display:flex;align-items:center;gap:.5rem;white-space:nowrap}.wsstep button,.wsacts button{width:44px;height:44px;border-radius:.6rem;border:1px solid var(--line2);background:var(--surface);font-size:1.15rem;font-weight:700}.wsstep button:disabled{opacity:.35}.wsstep b{min-width:1.6rem;text-align:center}
.wshead{display:flex;justify-content:space-between;align-items:center;gap:.5rem;flex-wrap:wrap}.wshead h3{margin:0}
.wschk{display:flex;align-items:center;gap:.5rem;min-height:44px;font-weight:600}.wschk input{width:22px;height:22px}
.wsopts{display:flex;flex-wrap:wrap;gap:.6rem 1.4rem;align-items:center;margin-top:.7rem}
.wsblock .tchips button.on{background:var(--primary);border-color:var(--primary);color:#fff}
.wsit{display:grid;grid-template-columns:1.4fr 1fr auto;gap:.7rem;align-items:center;padding:.5rem 0;border-top:1px solid var(--line)}.wsa{color:#14532d;font-weight:700}.wsacts{display:flex;gap:.3rem}
@media (max-width:620px){.wsit{grid-template-columns:1fr auto}.wsa{grid-column:1}.wsacts{grid-column:2;grid-row:1 / span 2}}
.wsbar{position:sticky;bottom:0;display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;padding:.7rem 0;background:rgba(248,250,252,.96);z-index:15}
#wsShow{--wsz:1;position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;margin:0;border:0;padding:0;background:#fff;color:#0f172a;display:flex;flex-direction:column}
#wsShow::backdrop{background:#fff}
.wstop,.wsnav{display:flex;justify-content:space-between;align-items:center;gap:.6rem;flex-wrap:wrap;padding:.5rem .8rem;border-bottom:1px solid #e2e8f0}.wsnav{border:0;border-top:1px solid #e2e8f0;padding-bottom:max(.5rem,env(safe-area-inset-bottom))}
.wspal{display:flex;gap:.4rem}.wspal .wsb{width:46px;height:46px;border-radius:50%;border:2px solid #cbd5e1;font-size:1.2rem;background:#fff}.wsb.on{outline:3px solid #0f172a;outline-offset:2px}
.wspal{flex-wrap:wrap;justify-content:center;flex:1 1 20rem}.wspal .wsb[hidden]{display:none}.wspal .wsb.nm{width:auto;border-radius:.6rem;border:2px solid var(--c);background:var(--b);color:var(--t);font-size:.85rem;font-weight:700;padding:0 .6rem}.wsb.c1{background:#fde047}.wsb.c2{background:#93c5fd}.wsb.c3{background:#fca5a5}.wsb.c4{background:#86efac}.wsb.c5{background:#c4b5fd}
.wsstage{flex:1;overflow:auto;padding:1rem clamp(.8rem,4vw,3.5rem);font-size:calc(var(--wsz) * clamp(1.05rem,2.1vw,1.7rem))}
.wsslide{max-width:75rem;margin:0 auto}
.wstitle{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:62vh;gap:.9em}.wsbig{font-size:2em;font-weight:800;line-height:1.2}.wsico{font-size:3em}.wsq2{font-weight:800;color:#4f46e5}.wssub{max-width:40em;line-height:1.7}
.wskick{font-size:.8em;font-weight:800;color:#4f46e5;margin-bottom:.4em}
.wstask{display:flex;gap:.6em;padding:.7em 0;border-bottom:1px solid #e2e8f0}.wsno{font-weight:800;min-width:1.6em}.wsmain{flex:1;min-width:0}.wsinstr{font-size:.75em;color:#475569;margin-bottom:.3em}.wsp{margin-bottom:.3em}
.wssent{line-height:2.3}
.wsw{display:inline-block;cursor:pointer;padding:0 .12em;border-radius:.3em;line-height:1.6;border:2px solid transparent;user-select:none;-webkit-user-select:none}
.wsw.wsc{border-color:#cbd5e1;padding:0 .3em;margin:.1em 0}
.wsw.c1{background:#fde047}.wsw.c2{background:#93c5fd}.wsw.c3{background:#fca5a5}.wsw.c4{background:#86efac}.wsw.c5{background:#c4b5fd}
.wsw[class*=" f-"]{background:var(--b);color:var(--t);border-color:var(--c)}
.wsw.wshit{background:#bbf7d0;border-color:#16a34a;color:#14532d;font-weight:700}
.wssent .wshl .wsw,.wssent .hl{font-weight:800;text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:5px}
.wsbr{display:flex;flex-wrap:wrap;gap:.4em;margin-bottom:.4em}.wsbr .wsb{border:2px solid var(--c);background:var(--b);color:var(--t);font-weight:700;border-radius:.6em;padding:.2em .7em;min-height:44px;font-size:.8em}
.wsgap{display:inline-block;min-width:.9em;height:1.9em;vertical-align:middle;border:0;background:transparent;border-bottom:3px dotted #cbd5e1;font-weight:800;font-size:1.2em;color:#4f46e5;margin:0 .1em;padding:0 .15em;cursor:pointer}
.wsgap.set{border-bottom-color:#4f46e5}.wsgap.sol{color:#fff;background:#16a34a;border-radius:.25em}.wsgap.bad{background:#dc2626;color:#fff;border-radius:.25em}
.wsopt{display:flex;flex-wrap:wrap;gap:.5em;margin:.4em 0}.wso{border:2px solid #cbd5e1;background:#fff;border-radius:.6em;padding:.35em .9em;font:inherit;font-weight:600;color:inherit;cursor:pointer;min-height:46px}.wso.pick{border-color:#4f46e5;background:#eef2ff}.wso.sol{border-color:#16a34a;background:#bbf7d0;color:#14532d}
.wsin{display:block;width:100%;font:inherit;border:0;border-bottom:2px solid #94a3b8;padding:.2em 0;margin:.3em 0 .5em;background:transparent;color:inherit}
.wsrev{margin-top:.3em}.wssol{margin-top:.4em;padding:.5em .8em;border-radius:.6em;background:#f0fdf4;color:#14532d;font-size:.9em}
.wssols li{margin:.5em 0}
#wsShow .stage{font-size:.85em}#wsShow .tslide{box-shadow:none;border:0;padding:0}
textarea.wfield{width:100%;resize:vertical}`;
document.head.appendChild(css);

GT.WS={screen,click,W,show,fromPlan,catalog};
})();
