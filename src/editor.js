/* ================= CREATOR MODE ================= */
const BASE={SP:{},MV:{},POOL:{},DEX:DEX.slice(),SPR:{}};
for(const k in SP)BASE.SP[k]={...SP[k],learn:SP[k].learn.map(x=>x.slice()),b:SP[k].b.slice()};
for(const k in MV)BASE.MV[k]={...MV[k]};
ZONES.forEach(z=>BASE.POOL[z.id]=z.pool.map(p=>p.slice()));
for(const k in SPR)BASE.SPR[k]=SPR[k];
let MOD={species:{},moves:{},order:[]};
try{const d=JSON.parse(localStorage.getItem('vt-mod')||'null');if(d&&typeof d==='object')MOD={species:d.species||{},moves:d.moves||{},order:d.order||[]}}catch(e){}
function saveMod(){try{localStorage.setItem('vt-mod',JSON.stringify(MOD))}catch(e){if(!DBH){toast('Could not save: browser storage is full.','bad');return false}}if(DBH&&OWNER)writeRemote();return true}
let DBH=null,OWNER=false,REMOTE=null,wq=Promise.resolve();
function writeRemote(){wq=wq.then(async()=>{const want={};for(const id in MOD.species)want['sp_'+id]=JSON.stringify(MOD.species[id]);for(const id in MOD.moves)want['mv_'+id]=JSON.stringify(MOD.moves[id]);want.order=JSON.stringify(MOD.order);
  const cur=REMOTE||{};try{for(const k in want)if(cur[k]!==want[k]){await DBH.doc('game/'+k).set({j:want[k]});cur[k]=want[k]}for(const k of Object.keys(cur))if(!(k in want)){await DBH.doc('game/'+k).delete();delete cur[k]}REMOTE=cur;toast('Published to every player.')}
  catch(err){toast('Could not publish the change'+(err&&err.code==='quota_exceeded'?': the game database is full.':'. Try again in a moment.'),'bad')}});return wq}
async function initRemote(){if(!window.claude||typeof claude.use!=='function')return;let db=null,user=null;try{[db,user]=await Promise.all([claude.use('db'),claude.use('user')])}catch(e){}
  if(!db)return;DBH=db;try{OWNER=!!(user&&await user.isOwner())}catch(e){OWNER=false}
  const local=Object.keys(MOD.species).length+Object.keys(MOD.moves).length;let first=true;
  db.collection('game').onSnapshot(async snap=>{if(snap.metadata.hasPendingWrites)return;const m={species:{},moves:{},order:[]},rem={};
    for(const d of snap.docs){const b=d.data()||{};if(typeof b.j!=='string')continue;rem[d.id]=b.j;try{const v=JSON.parse(b.j);if(d.id.startsWith('sp_'))m.species[d.id.slice(3)]=v;else if(d.id.startsWith('mv_'))m.moves[d.id.slice(3)]=v;else if(d.id==='order'&&Array.isArray(v))m.order=v}catch(_){}}
    REMOTE=rem;if(first&&snap.empty&&OWNER&&local&&!snap.metadata.fromCache){first=false;writeRemote();return}
    if(!snap.metadata.fromCache)first=false;MOD=m;try{localStorage.setItem('vt-mod',JSON.stringify(MOD))}catch(_){}await applyMods();if(!battleOn)render()},()=>{});
  render()}
const shade=(hx,f)=>{const[r,g,b]=hex(hx),t=f<0?0:255,a=Math.abs(f);return'#'+[r,g,b].map(v=>Math.round(v+(t-v)*a).toString(16).padStart(2,'0')).join('')};
function placeholder(t){const c=TYPES[t][1],d=shade(c,-.4),l=shade(c,.4);return pix(64,[d,c,l,K,WH],h=>{h.e(24,58,6,3,d);h.e(40,58,6,3,d);h.se(32,40,18,17,[d,c,l]);h.e(25,37,3,4,K);h.e(39,37,3,4,K);h.r(24,35,1,2,WH);h.r(38,35,1,2,WH);h.r(30,44,4,1,d)})}
const mirror=c=>{const f=mkc(64,64),g=f.getContext('2d');g.translate(64,0);g.scale(-1,1);g.drawImage(c,0,0);return f};
const half=c=>{const f=mkc(32,32),g=f.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(c,0,0,32,32);return f};
const imgCanvas=url=>new Promise(res=>{const im=new Image();im.onload=()=>{const c=mkc(64,64),g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im,0,0,64,64);res(c)};im.onerror=()=>res(null);im.src=url});
const spDesc=sp=>SP[sp].desc!=null?SP[sp].desc:(DESC[sp]||'');
async function applyMods(){
  for(const k of Object.keys(SP))if(!BASE.SP[k])delete SP[k];
  for(const k in BASE.SP)SP[k]={...BASE.SP[k],learn:BASE.SP[k].learn.map(x=>x.slice()),b:BASE.SP[k].b.slice(),evo:(BASE.SP[k].evo||[]).map(e=>({...e})),work:BASE.SP[k].work?{...BASE.SP[k].work}:undefined};
  for(const k of Object.keys(MV))if(!BASE.MV[k])delete MV[k];
  for(const k in BASE.MV)MV[k]={...BASE.MV[k]};
  for(const k in MOD.moves)MV[k]={...(MV[k]||{}),...MOD.moves[k]};
  ZONES.forEach(z=>z.pool=BASE.POOL[z.id].map(p=>p.slice()));
  MOD.order=MOD.order.filter(id=>MOD.species[id]);
  DEX.length=0;DEX.push(...BASE.DEX,...MOD.order);
  for(const k of Object.keys(SPR))if(!BASE.SPR[k])delete SPR[k];
  for(const k in BASE.SPR)SPR[k]=BASE.SPR[k];
  for(const id in MOD.species){const{sprite,hab,...rest}=MOD.species[id];SP[id]={...(SP[id]||{}),...rest};
    if(!SP[id].learn||!SP[id].learn.length)SP[id].learn=[[1,'bash']];
    SP[id].learn=SP[id].learn.filter(x=>MV[x[1]]);
    if(hab)ZONES.forEach(z=>{z.pool=z.pool.filter(p=>p[0]!==id);if(hab[z.id]>0)z.pool.push([id,+hab[z.id]])});
    const f=sprite&&sprite.f?await imgCanvas(sprite.f):null,b=sprite&&sprite.b?await imgCanvas(sprite.b):null;
    const F=f||(SPR[id]&&BASE.SPR[id]?SPR[id].f:placeholder(SP[id].t));const Bk=b||(f||!BASE.SPR[id]?mirror(F):SPR[id].b);
    SPR[id]={f:F,b:Bk,wf:whiten(F),wb:whiten(Bk),i:f||!BASE.SPR[id]?half(F):SPR[id].i}}
  for(const k of Object.keys(URLC))if(/^[fis]/.test(k)&&!k.startsWith('it'))delete URLC[k];
  BAN=null}

/* creator access */
const CK='vt-creator';
const creatorRec=()=>{try{return JSON.parse(localStorage.getItem(CK)||'null')}catch(e){return null}};
const isCreator=()=>{if(DBH)return OWNER&&!!G;const c=creatorRec();return!!(c&&G&&c.owner===UID)};
const creatorOpen=()=>{if(DBH)return OWNER&&!!G;try{return isCreator()&&sessionStorage.getItem(CK)===UID}catch(e){return false}};

/* pages */
const CREL=[['creator','Species','book'],['creator-moves','Moves','medal'],['creator-pack','Import / export','box']];
function creatorGate(){if(!isCreator())return head('Creator','Restricted area')+`<div class="vcard">Creator tools are only available to the game's creator account.</div>`;
  return head('Creator','Unlock creator tools')+`<form class="vcard" id="cUnlock" style="max-width:420px"><h2 class="vpx">Enter your creator passcode</h2><input id="cPass" type="password" autocomplete="off" style="font:inherit;font-size:16px;padding:8px 10px;border:2px solid #9ab8b0;border-radius:8px;width:100%;min-height:44px" aria-label="Creator passcode"><div class="verr" id="cErr"></div><button class="vbtn gold" type="submit">Unlock</button></form>`}
const AFTER={};
AFTER.creator=AFTER['creator-moves']=AFTER['creator-pack']=()=>{const f=$('cUnlock');if(f)f.onsubmit=async e=>{e.preventDefault();const c=creatorRec();if(c&&c.hash===await hashPw('creator',$('cPass').value)){try{sessionStorage.setItem(CK,UID)}catch(_){}render()}else $('cErr').textContent='Wrong passcode.'}};

function draftOf(id){const s=SP[id],hab={};ZONES.forEach(z=>{const p=z.pool.find(x=>x[0]===id);if(p)hab[z.id]=p[1]});
  return{id,n:s.n,t:s.t,b:s.b.slice(),cr:s.cr,xp:s.xp,float:!!s.float,desc:spDesc(id),learn:s.learn.map(x=>x.slice()),hab,evo:(s.evo||[]).map(e=>({...e})),work:{...workOf(id)}}}
const inp=(id,v,extra='')=>`<input id="${id}" value="${escH(v)}" ${extra}>`;
const moveOpts=sel=>Object.keys(MV).filter(k=>k!=='flail').sort((a,b)=>MV[a].n.localeCompare(MV[b].n)).map(k=>`<option value="${k}" ${k===sel?'selected':''}>${escH(MV[k].n)} (${TYPES[MV[k].t][0]})</option>`).join('');
PAGES.creator=()=>{if(!creatorOpen())return creatorGate();
  if(!UI.edSp||!SP[UI.edSp])UI.edSp=DEX[0];const id=UI.edSp;if(!UI.draft||UI.draft.id!==id)UI.draft=draftOf(id);const d=UI.draft,tab=UI.edTab||'details',custom=!BASE.SP[id],modded=!!MOD.species[id];
  const list=DEX.map((sp,i)=>`<button class="${sp===id?'on':''}" data-act="edPick" data-sp="${sp}"><img class="px" src="${imI(sp)}" alt=""><span>#${String(i+1).padStart(3,'0')} ${escH(SP[sp].n)}</span>${MOD.species[sp]?'<i title="Edited">&#9679;</i>':''}</button>`).join('');
  let body;
  if(tab==='details'){const tot=d.b.reduce((a,b)=>a+b,0);
    body=`<form id="spF" class="vedf" novalidate>
    <label>Name${inp('f_n',d.n,'maxlength="14"')}</label>
    <label>Type<select id="f_t">${Object.keys(TYPES).map(t=>`<option value="${t}" ${t===d.t?'selected':''}>${TYPES[t][0]}</option>`).join('')}</select></label>
    <label class="w">Catalog description<textarea id="f_d" rows="3" maxlength="240">${escH(d.desc)}</textarea></label>
    <fieldset class="w"><legend>Base stats <span class="vnote">(total ${tot})</span></legend><div class="vstats4">${['HP','Attack','Defense','Speed'].map((l,i)=>`<label>${l}<input id="f_b${i}" type="number" min="10" max="150" value="${d.b[i]}"></label>`).join('')}</div></fieldset>
    <label>Catch rate <span class="vnote">1 hard &ndash; 255 easy</span>${inp('f_cr',d.cr,'type="number" min="1" max="255"')}</label>
    <label>Base EXP${inp('f_xp',d.xp,'type="number" min="10" max="300"')}</label>
    <label class="chk"><input id="f_fl" type="checkbox" ${d.float?'checked':''}> Floats above the ground in battle</label>
    <fieldset class="w"><legend>Moves learned by level</legend><table class="vt"><tr><th style="width:90px">Level</th><th>Move</th><th></th></tr>${d.learn.map((x,i)=>`<tr><td><input class="ls_l" data-i="${i}" type="number" min="1" max="100" value="${x[0]}" aria-label="Level"></td><td><select class="ls_m" data-i="${i}" aria-label="Move">${moveOpts(x[1])}</select></td><td class="n"><button type="button" class="vbtn ghost sm" data-act="lsDel" data-i="${i}" ${d.learn.length<2?'disabled':''} aria-label="Remove move">&times;</button></td></tr>`).join('')}</table>
     <button type="button" class="vbtn ghost sm" data-act="lsAdd" style="margin-top:8px">+ Add move</button> <span class="vnote">Creatures start with the last 4 moves at or below their level.</span></fieldset>
    <fieldset class="w"><legend>Work skills (Base Camp)</legend><div class="vstats4" style="grid-template-columns:repeat(3,minmax(0,1fr))">${Object.keys(SKILLS).map(k=>`<label>${SKILLS[k]}<select class="wk" data-k="${k}">${[0,1,2,3,4].map(v=>`<option value="${v}" ${(d.work[k]||0)===v?'selected':''}>${v?'Level '+v:'None'}</option>`).join('')}</select></label>`).join('')}</div><p class="vnote" style="margin:6px 0 0">Stations accept creatures with the matching skill. Each level makes them work faster.</p></fieldset>
    <fieldset class="w"><legend>Evolution</legend>${d.evo.length?`<table class="vt"><tr><th>Evolves into</th><th style="width:110px">At level</th><th></th></tr>${d.evo.map((e,i)=>`<tr><td><select class="ev_t" data-i="${i}" aria-label="Evolves into">${DEX.filter(sp=>sp!==id).map(sp=>`<option value="${sp}" ${sp===e.to?'selected':''}>${escH(SP[sp].n)}</option>`).join('')}</select></td><td><input class="ev_l" data-i="${i}" type="number" min="2" max="100" value="${e.lv}" aria-label="Level"></td><td class="n"><button type="button" class="vbtn ghost sm" data-act="evDel" data-i="${i}" aria-label="Remove evolution">&times;</button></td></tr>`).join('')}</table>`:'<p class="vnote" style="margin:0 0 6px">This species does not evolve.</p>'}
     <button type="button" class="vbtn ghost sm" data-act="evAdd" style="margin-top:8px">+ Add evolution</button> <span class="vnote">It evolves at the end of a battle once it reaches the level. With several options, the player picks one.</span></fieldset>
    <fieldset class="w"><legend>Where it lives in the wild</legend><p class="vnote" style="margin:0 0 6px">Tick an area and set how common it is (1 rare &ndash; 50 very common). Leave all unticked to remove it from the wild.</p><div class="vhab">${ZONES.map(z=>`<label><input type="checkbox" class="hb_c" data-z="${z.id}" ${d.hab[z.id]?'checked':''}><img class="px" src="${IC[z.ic]}" alt="">${z.n}<input type="number" class="hb_w" data-z="${z.id}" min="1" max="50" value="${d.hab[z.id]||10}" aria-label="${z.n} weight"></label>`).join('')}</div></fieldset>
    <div class="w vrow"><button class="vbtn gold" type="submit">Save species</button>${modded&&!custom?'<button type="button" class="vbtn ghost" data-act="spReset">Restore original</button>':''}${custom?`<button type="button" class="vbtn red" data-act="spDel">${UI.del===3?'Tap again to delete':'Delete species'}</button>`:''}<span class="verr" id="spErr"></span></div></form>`}
  else body=spriteEditorHTML(id);
  return head('Creator','Edit the creatures of your world')+`<div class="ved"><div class="vedlist"><button class="vbtn sm" data-act="spNew" style="width:100%;margin-bottom:8px">+ New species</button>${list}</div>
   <div><div class="vrow" style="margin-bottom:10px"><img class="px" src="${imF(id)}" alt="" style="width:72px;height:72px;background:var(--mint);border-radius:10px"><div><h2 class="vpx" style="margin:0;font-size:28px;color:var(--line)">${escH(SP[id].n)}</h2>${chip(SP[id].t)} <span class="vnote">${custom?'Custom species':'Built-in species'}${modded?' &middot; edited':''}</span></div></div>
   <div class="vtabs2"><button class="${tab==='details'?'on':''}" data-act="edTab" data-t="details">Details</button><button class="${tab==='sprite'?'on':''}" data-act="edTab" data-t="sprite">Sprite</button></div><div class="vtabbody">${body}</div></div></div>`};
function readDraft(){const d=UI.draft;if(!$('spF'))return d;d.n=$('f_n').value.trim();d.t=$('f_t').value;d.desc=$('f_d').value.trim();d.b=[0,1,2,3].map(i=>clamp(Math.round(+$('f_b'+i).value||10),10,150));
  d.cr=clamp(Math.round(+$('f_cr').value||1),1,255);d.xp=clamp(Math.round(+$('f_xp').value||10),10,300);d.float=$('f_fl').checked;
  d.learn=[...document.querySelectorAll('.ls_l')].map(el=>[clamp(Math.round(+el.value||1),1,100),document.querySelector(`.ls_m[data-i="${el.dataset.i}"]`).value]);
  d.evo=[...document.querySelectorAll('.ev_t')].map(el=>({to:el.value,lv:clamp(Math.round(+document.querySelector(`.ev_l[data-i="${el.dataset.i}"]`).value||2),2,100)}));
  d.work={};document.querySelectorAll('.wk').forEach(el=>{const v=+el.value;if(v>0)d.work[el.dataset.k]=v});
  d.hab={};document.querySelectorAll('.hb_c').forEach(c=>{if(c.checked)d.hab[c.dataset.z]=clamp(Math.round(+document.querySelector(`.hb_w[data-z="${c.dataset.z}"]`).value||10),1,50)});return d}
AFTER.creator=(prev=>()=>{prev();const f=$('spF');if(f){f.onsubmit=async e=>{e.preventDefault();const d=readDraft();
  if(!/^[A-Za-z][A-Za-z0-9 \-']{1,13}$/.test(d.n))return $('spErr').textContent='Name: 2 to 14 letters.';
  if(DEX.some(sp=>sp!==d.id&&SP[sp].n.toLowerCase()===d.n.toLowerCase()))return $('spErr').textContent='Another species already has that name.';
  d.learn.sort((a,b)=>a[0]-b[0]);const o=MOD.species[d.id]||{};
  MOD.species[d.id]={...o,n:d.n,t:d.t,b:d.b,cr:d.cr,xp:d.xp,float:d.float,desc:d.desc,learn:d.learn,hab:d.hab,work:d.work,evo:d.evo.filter(e=>e.to&&e.to!==d.id)};
  if(!saveMod())return;await applyMods();UI.draft=null;sfx('ok');toast(`${d.n} saved.`,'gold');render()};
  f.oninput=()=>{readDraft()};f.onchange=()=>{readDraft()}}
  if($('pe'))peInit()})(AFTER.creator);

/* moves page */
PAGES['creator-moves']=()=>{if(!creatorOpen())return creatorGate();const ids=Object.keys(MV).filter(k=>k!=='flail').sort((a,b)=>MV[a].n.localeCompare(MV[b].n));
  if(!UI.edMv||!MV[UI.edMv])UI.edMv=ids[0];const m=MV[UI.edMv],custom=!BASE.MV[UI.edMv];const FX={'':'None','atk-1':"Lowers the target's Attack",'def+1':'Raises own Defense','drain':'Heals by half the damage dealt'};
  const users=DEX.filter(sp=>SP[sp].learn.some(x=>x[1]===UI.edMv)).map(sp=>SP[sp].n);
  return head('Creator','Moves your creatures can learn')+`<div class="ved"><div class="vedlist"><button class="vbtn sm" data-act="mvNew" style="width:100%;margin-bottom:8px">+ New move</button>${ids.map(k=>`<button class="${k===UI.edMv?'on':''}" data-act="mvPick" data-m="${k}"><span class="vchip vpx" style="background:${TYPES[MV[k].t][1]};font-size:11px;line-height:16px;padding:0 4px">${TYPES[MV[k].t][0].slice(0,3)}</span><span>${escH(MV[k].n)}</span>${MOD.moves[k]?'<i>&#9679;</i>':''}</button>`).join('')}</div>
   <form id="mvF" class="vtabbody vedf" style="border-radius:10px" novalidate><label>Name${inp('m_n',m.n,'maxlength="16"')}</label><label>Type<select id="m_t">${Object.keys(TYPES).map(t=>`<option value="${t}" ${t===m.t?'selected':''}>${TYPES[t][0]}</option>`).join('')}</select></label>
   <label>Power <span class="vnote">0 = status move</span>${inp('m_p',m.p,'type="number" min="0" max="200"')}</label><label>Accuracy <span class="vnote">0 = never misses</span>${inp('m_a',m.a,'type="number" min="0" max="100"')}</label>
   <label>PP${inp('m_pp',m.pp,'type="number" min="1" max="60"')}</label><label>Status <span class="vnote">burn, paralysis, sleep, poison</span><select id="m_st"><option value="">None</option>${Object.keys(STN).map(k=>`<option value="${k}" ${m.st===k?'selected':''}>${STN[k][2]}</option>`).join('')}</select></label><label>Status chance % <span class="vnote">for damaging moves</span>${inp('m_sc',m.sc||0,'type="number" min="0" max="100"')}</label><label>Effect<select id="m_fx">${Object.keys(FX).map(k=>`<option value="${k}" ${(m.fx||'')===k?'selected':''}>${FX[k]}</option>`).join('')}</select></label>
   <p class="w vnote" style="margin:0">Learned by: ${users.length?users.map(escH).join(', '):'no species yet'}</p>
   <div class="w vrow"><button class="vbtn gold" type="submit">Save move</button>${MOD.moves[UI.edMv]&&!custom?'<button type="button" class="vbtn ghost" data-act="mvReset">Restore original</button>':''}${custom?`<button type="button" class="vbtn red" data-act="mvDel" ${users.length?'disabled title="Remove it from every learnset first"':''}>Delete move</button>`:''}<span class="verr" id="mvErr"></span></div></form></div>`};
AFTER['creator-moves']=(prev=>()=>{prev();const f=$('mvF');if(f)f.onsubmit=async e=>{e.preventDefault();const n=$('m_n').value.trim();if(n.length<2)return $('mvErr').textContent='Name: at least 2 characters.';
  const p=clamp(Math.round(+$('m_p').value||0),0,200),fx=$('m_fx').value;const st=$('m_st').value,sc=clamp(Math.round(+$('m_sc').value||0),0,100);if(p===0&&!st&&(fx===''||fx==='drain'))return $('mvErr').textContent='A move with power 0 needs a stat effect or a status.';
  MOD.moves[UI.edMv]={n,t:$('m_t').value,p,a:clamp(Math.round(+$('m_a').value||0),0,100),pp:clamp(Math.round(+$('m_pp').value||1),1,60),fx:fx||undefined,st:st||undefined,sc:st&&p?sc:undefined};
  if(!saveMod())return;await applyMods();sfx('ok');toast(`${n} saved.`,'gold');render()}})(AFTER['creator-moves']);

/* pack page */
PAGES['creator-pack']=()=>{if(!creatorOpen())return creatorGate();const n=Object.keys(MOD.species).length,m=Object.keys(MOD.moves).length;
  return head('Creator','Back up or share your changes')+`<div class="vcard"><h2 class="vpx">Export</h2><p>Your edits (${n} species, ${m} moves, sprites included) are ${DBH?'published to every player':'saved in this browser'}. Copy this text to keep a backup or move it to another browser.</p><textarea id="pkOut" readonly rows="5" style="width:100%;font:12px/1.4 monospace">${escH(JSON.stringify(MOD))}</textarea><button class="vbtn" data-act="pkCopy">Copy to clipboard</button></div>
   <div class="vcard"><h2 class="vpx">Import</h2><p>Paste an exported pack. It replaces your current edits.</p><textarea id="pkIn" rows="5" style="width:100%;font:12px/1.4 monospace" aria-label="Pack to import"></textarea><div class="vrow"><button class="vbtn gold" data-act="pkIn">Import pack</button><span class="verr" id="pkErr"></span></div></div>
   <div class="vcard"><h2 class="vpx">Reset</h2><p>Remove every edit and custom species and go back to the original game data. Creatures players already caught keep their levels, but custom species they own will disappear.</p><button class="vbtn red" data-act="pkReset">${UI.del===4?'Tap again to reset everything':'Reset to original data'}</button></div>`};

/* ---------- pixel sprite editor ---------- */
const PE={id:null,which:'f',px:null,tool:'pen',color:'#1a1420',mirror:false,grid:true,undo:[]};
const BASEPAL=['#1a1420','#ffffff','#9a9aa8','#4a4a5a','#e8402a','#ff8a1f','#ffd23f','#7ad050','#2f7a2a','#5aa8f0','#2f6fd0','#9c7fd1','#6a3aa0','#f7a6b8','#c9a582','#6a4a2e'];
function pxFromCanvas(c){const d=c.getContext('2d').getImageData(0,0,64,64).data,a=new Array(4096).fill(null);for(let i=0;i<4096;i++)if(d[i*4+3]>120)a[i]='#'+[d[i*4],d[i*4+1],d[i*4+2]].map(v=>v.toString(16).padStart(2,'0')).join('');return a}
function pxToCanvas(a){const c=mkc(64,64),g=c.getContext('2d'),im=g.createImageData(64,64);for(let i=0;i<4096;i++)if(a[i]){const[r,gg,b]=hex(a[i]);im.data.set([r,gg,b,255],i*4)}g.putImageData(im,0,0);return c}
function spriteEditorHTML(id){
  if(PE.id!==id||!PE.px){PE.id=id;PE.which='f';PE.px=pxFromCanvas(SPR[id].f);PE.undo=[]}
  const pal=[...new Set([...(SP[id].pal||[]),...BASEPAL].map(c=>c.toLowerCase()))].slice(0,28);const hasB=MOD.species[id]&&MOD.species[id].sprite&&MOD.species[id].sprite.b;
  return`<div class="vpe"><div><div class="vrow" style="margin-bottom:8px"><button class="vbtn sm ${PE.which==='f'?'':'ghost'}" data-act="peWhich" data-w="f">Front</button><button class="vbtn sm ${PE.which==='b'?'':'ghost'}" data-act="peWhich" data-w="b">Back</button>${PE.which==='b'&&!hasB?'<span class="vnote">Currently a mirror of the front</span>':''}</div>
   <div class="pewrap ${PE.grid?'grid':''}"><canvas id="pe" width="64" height="64" class="px"></canvas></div>
   <div class="vrow" style="margin-top:8px;justify-content:center"><span class="vnote">Battle preview</span><img id="pePrev" class="px" alt="" style="width:128px;height:128px;background:#cdeccb;border-radius:10px"></div></div>
   <div class="petools"><div class="vrow">${[['pen','Pencil'],['eraser','Eraser'],['fill','Fill'],['pick','Picker']].map(([k,n])=>`<button class="vbtn sm ${PE.tool===k?'':'ghost'}" data-act="peTool" data-t="${k}">${n}</button>`).join('')}</div>
   <div class="pechk"><label><input type="checkbox" id="peMir" ${PE.mirror?'checked':''}> Mirror drawing</label><label><input type="checkbox" id="peGrid" ${PE.grid?'checked':''}> Grid</label></div>
   <div class="vrow"><input type="color" id="peCol" value="${PE.color}" aria-label="Custom color" style="width:48px;height:44px;border:0;padding:0;background:none"><div class="pepal">${pal.map(c=>`<button style="background:${c}" data-act="peCol" data-c="${c}" class="${c===PE.color?'on':''}" aria-label="Color ${c}"></button>`).join('')}</div></div>
   <div class="vrow"><button class="vbtn ghost sm" data-act="peUndo" ${PE.undo.length?'':'disabled'}>Undo</button><button class="vbtn ghost sm" data-act="peClear">Clear</button><button class="vbtn ghost sm" data-act="peFlip">Flip</button><button class="vbtn ghost sm" data-act="peOutline">Add outline</button><button class="vbtn ghost sm" data-act="peLoad">Reload saved</button><button class="vbtn ghost sm" data-act="peBg">Remove background</button></div>
   <div class="vrow"><label class="vbtn ghost sm" style="display:inline-flex;align-items:center">Import image<input type="file" id="peFile" accept="image/png,image/gif,image/webp,image/jpeg" hidden></label><span class="vnote">Scaled to 64&times;64 pixels; the background is removed automatically.</span></div>
   <div class="vrow"><button class="vbtn gold" data-act="peSave">Save ${PE.which==='f'?'front':'back'} sprite</button>${MOD.species[id]&&MOD.species[id].sprite&&MOD.species[id].sprite[PE.which]?`<button class="vbtn ghost sm" data-act="peReset">Remove custom ${PE.which==='f'?'front':'back'}</button>`:''}</div>
   <p class="vnote">Draw on the 64&times;64 grid. The outline color is the one currently selected. The back sprite is what players see of their own creature in battle.</p></div></div>`}
function removeBg(c,tol=48){const w=c.width,h=c.height,g=c.getContext('2d'),im=g.getImageData(0,0,w,h),d=im.data;
  const edge=[];for(let x=0;x<w;x++)edge.push([x,0],[x,h-1]);for(let y=0;y<h;y++)edge.push([0,y],[w-1,y]);
  const seeds=edge.filter(([x,y])=>d[(y*w+x)*4+3]>16);if(!seeds.length)return 0;
  const cnt={};for(const[x,y]of seeds){const i=(y*w+x)*4,k=(d[i]>>4)+','+(d[i+1]>>4)+','+(d[i+2]>>4);cnt[k]=(cnt[k]||0)+1}
  const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,3).filter(([,n])=>n>=seeds.length*.08).map(([k])=>k.split(',').map(v=>v*16+8));
  const near=i=>top.some(([r,gg,b])=>(d[i]-r)**2+(d[i+1]-gg)**2+(d[i+2]-b)**2<=tol*tol*3);
  const seen=new Uint8Array(w*h),st=[];for(const[x,y]of seeds){const p=y*w+x;if(near(p*4)){seen[p]=1;st.push(p)}}let n=0;
  while(st.length){const p=st.pop();d[p*4+3]=0;n++;const x=p%w,y=(p-x)/w;for(const q of[x>0?p-1:-1,x<w-1?p+1:-1,y>0?p-w:-1,y<h-1?p+w:-1])if(q>=0&&!seen[q]&&d[q*4+3]>16&&near(q*4)){seen[q]=1;st.push(q)}}
  g.putImageData(im,0,0);return n}
function peDraw(){const c=$('pe');if(!c)return;const g=c.getContext('2d');g.clearRect(0,0,64,64);g.drawImage(pxToCanvas(PE.px),0,0);const p=$('pePrev');if(p)p.src=pxToCanvas(PE.px).toDataURL()}
function pePush(){PE.undo.push(PE.px.slice());if(PE.undo.length>40)PE.undo.shift()}
function peSet(x,y,v){if(x<0||y<0||x>63||y>63)return;PE.px[y*64+x]=v;if(PE.mirror)PE.px[y*64+63-x]=v}
function peFill(x,y,v){const t=PE.px[y*64+x];if(t===v)return;const st=[[x,y]];while(st.length){const[a,b]=st.pop();if(a<0||b<0||a>63||b>63||PE.px[b*64+a]!==t)continue;PE.px[b*64+a]=v;st.push([a+1,b],[a-1,b],[a,b+1],[a,b-1])}}
function peInit(){const c=$('pe');peDraw();let down=false,last=null;
  const at=e=>{const r=c.getBoundingClientRect();return[Math.floor((e.clientX-r.left)/r.width*64),Math.floor((e.clientY-r.top)/r.height*64)]};
  const paint=(x,y)=>{const v=PE.tool==='eraser'?null:PE.color;if(last){let[x0,y0]=last;const dx=Math.abs(x-x0),dy=-Math.abs(y-y0),sx=x0<x?1:-1,sy=y0<y?1:-1;let er=dx+dy;for(;;){peSet(x0,y0,v);if(x0===x&&y0===y)break;const e2=2*er;if(e2>=dy){er+=dy;x0+=sx}if(e2<=dx){er+=dx;y0+=sy}}}else peSet(x,y,v);last=[x,y]};
  c.onpointerdown=e=>{e.preventDefault();const[x,y]=at(e);if(x<0||y<0||x>63||y>63)return;
    if(PE.tool==='pick'){const v=PE.px[y*64+x];if(v){PE.color=v;render()}return}
    pePush();if(PE.tool==='fill'){peFill(x,y,PE.color);peDraw();refreshUndo();return}
    down=true;last=null;try{c.setPointerCapture(e.pointerId)}catch(_){}paint(x,y);peDraw();refreshUndo()};
  c.onpointermove=e=>{if(!down)return;const[x,y]=at(e);paint(clamp(x,0,63),clamp(y,0,63));peDraw()};
  c.onpointerup=c.onpointercancel=()=>{down=false;last=null};
  $('peMir').onchange=e=>{PE.mirror=e.target.checked};
  $('peGrid').onchange=e=>{PE.grid=e.target.checked;document.querySelector('.pewrap').classList.toggle('grid',PE.grid)};
  $('peCol').oninput=e=>{PE.color=e.target.value.toLowerCase();document.querySelectorAll('.pepal button').forEach(b=>b.classList.toggle('on',b.dataset.c===PE.color));if(PE.tool==='eraser'||PE.tool==='pick'){PE.tool='pen'}};
  $('peFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,512/Math.max(im.width,im.height)),src=mkc(Math.max(1,Math.round(im.width*k)),Math.max(1,Math.round(im.height*k))),sg=src.getContext('2d');sg.drawImage(im,0,0,src.width,src.height);const cut=removeBg(src);
    const t=mkc(64,64),g=t.getContext('2d'),s=Math.min(64/src.width,64/src.height),w=Math.max(1,Math.round(src.width*s)),h=Math.max(1,Math.round(src.height*s));
    g.imageSmoothingEnabled=src.width>128;g.drawImage(src,Math.floor((64-w)/2),64-h,w,h);pePush();PE.px=pxFromCanvas(t);peDraw();refreshUndo();if(cut)toast('Background removed. Use Undo if it took too much.')};im.onerror=()=>toast('That file could not be read as an image.','bad');im.src=rd.result};rd.readAsDataURL(f)}}
function refreshUndo(){const b=document.querySelector('[data-act=peUndo]');if(b)b.disabled=!PE.undo.length}
Object.assign(ACT,{
  edPick:d=>{UI.edSp=d.sp;UI.draft=null;UI.del=0;PE.px=null;render()},
  edTab:d=>{if(UI.edTab!=='sprite')readDraft();UI.edTab=d.t;render()},
  lsAdd:()=>{readDraft();UI.draft.learn.push([Math.min(100,(UI.draft.learn.at(-1)||[1])[0]+5),'bash']);render()},
  lsDel:d=>{readDraft();UI.draft.learn.splice(+d.i,1);render()},
  evAdd:()=>{readDraft();const t=DEX.find(sp=>sp!==UI.draft.id);if(t)UI.draft.evo.push({to:t,lv:16});render()},
  evDel:d=>{readDraft();UI.draft.evo.splice(+d.i,1);render()},
  spNew:async()=>{const id='c'+Date.now().toString(36);let k=1;while(DEX.some(sp=>SP[sp].n==='Newmon'+(k>1?k:'')))k++;
    MOD.species[id]={n:'Newmon'+(k>1?k:''),t:'normal',b:[45,45,45,45],cr:120,xp:60,float:false,desc:'',learn:[[1,'bash'],[1,'snarl']],hab:{}};MOD.order.push(id);
    if(!saveMod())return;await applyMods();UI.edSp=id;UI.draft=null;UI.edTab='details';PE.px=null;render();toast('New species created. Give it a name and a sprite!','gold')},
  spReset:async()=>{const o=MOD.species[UI.edSp];if(!o)return;const sprite=o.sprite;delete MOD.species[UI.edSp];if(sprite)MOD.species[UI.edSp]={sprite};saveMod();await applyMods();UI.draft=null;render();toast('Original data restored (custom sprites kept).')},
  spDel:async()=>{const id=UI.edSp;if(BASE.SP[id])return;const owned=Object.values(ACC).some(a=>a.data&&[...a.data.party,...a.data.box].some(m=>m.sp===id));
    if(owned){toast('A trainer in this browser owns this species, so it cannot be deleted. Remove it from the wild instead.','bad');return}
    if(UI.del!==3){UI.del=3;render();return}UI.del=0;delete MOD.species[id];MOD.order=MOD.order.filter(x=>x!==id);Object.values(ACC).forEach(a=>{if(a.data){delete a.data.seen[id];delete a.data.caught[id]}});persist();saveMod();await applyMods();UI.edSp=DEX[0];UI.draft=null;render();toast('Species deleted.')},
  mvPick:d=>{UI.edMv=d.m;render()},
  mvNew:async()=>{const id='m'+Date.now().toString(36);MOD.moves[id]={n:'New Move',t:'normal',p:50,a:100,pp:20};saveMod();await applyMods();UI.edMv=id;render()},
  mvReset:async()=>{delete MOD.moves[UI.edMv];saveMod();await applyMods();render();toast('Original move restored.')},
  mvDel:async()=>{const id=UI.edMv;if(BASE.MV[id]||DEX.some(sp=>SP[sp].learn.some(x=>x[1]===id)))return;
    Object.values(ACC).forEach(a=>{if(a.data)[...a.data.party,...a.data.box].forEach(m=>{m.moves=m.moves.filter(s=>s.id!==id);if(!m.moves.length)m.moves=[{id:'bash',pp:35}]})});persist();
    delete MOD.moves[id];saveMod();await applyMods();UI.edMv=null;render();toast('Move deleted.')},
  pkCopy:()=>{const t=$('pkOut');try{navigator.clipboard.writeText(t.value).then(()=>toast('Copied!'),()=>{t.select();toast('Select the text and copy it manually.','bad')})}catch(e){t.select()}},
  pkIn:async()=>{try{const d=JSON.parse($('pkIn').value);if(!d||typeof d!=='object'||typeof d.species!=='object')throw 0;MOD={species:d.species||{},moves:d.moves||{},order:Array.isArray(d.order)?d.order:[]};saveMod();await applyMods();render();toast('Pack imported.','gold')}catch(e){$('pkErr').textContent='That text is not a valid pack.'}},
  pkReset:async()=>{if(UI.del!==4){UI.del=4;render();return}UI.del=0;MOD={species:{},moves:{},order:[]};saveMod();await applyMods();Object.values(ACC).forEach(a=>{if(a.data){a.data.party=a.data.party.filter(m=>SP[m.sp]);a.data.box=a.data.box.filter(m=>SP[m.sp])}});if(G){party=G.party=ACC[UID].data.party;G.box=ACC[UID].data.box}persist();render();toast('All creator edits were removed.')},
  peTool:d=>{PE.tool=d.t;render()},peCol:d=>{PE.color=d.c;if(PE.tool==='eraser'||PE.tool==='pick')PE.tool='pen';render()},
  peWhich:d=>{PE.which=d.w;PE.px=pxFromCanvas(d.w==='f'?SPR[PE.id].f:SPR[PE.id].b);PE.undo=[];render()},
  peUndo:()=>{if(PE.undo.length){PE.px=PE.undo.pop();peDraw();refreshUndo()}},
  peClear:()=>{pePush();PE.px=new Array(4096).fill(null);peDraw();refreshUndo()},
  peFlip:()=>{pePush();const n=new Array(4096);for(let y=0;y<64;y++)for(let x=0;x<64;x++)n[y*64+x]=PE.px[y*64+63-x];PE.px=n;peDraw();refreshUndo()},
  peOutline:()=>{pePush();const s=PE.px.slice();for(let y=0;y<64;y++)for(let x=0;x<64;x++){const i=y*64+x;if(s[i])continue;if((x>0&&s[i-1])||(x<63&&s[i+1])||(y>0&&s[i-64])||(y<63&&s[i+64]))PE.px[i]=PE.color}peDraw();refreshUndo()},
  peBg:()=>{const c=pxToCanvas(PE.px);const n=removeBg(c,40);if(!n)return toast('No background found at the edges.','bad');pePush();PE.px=pxFromCanvas(c);peDraw();refreshUndo();toast('Background removed.')},
  peLoad:()=>{pePush();PE.px=pxFromCanvas(PE.which==='f'?SPR[PE.id].f:SPR[PE.id].b);peDraw();refreshUndo()},
  peSave:async()=>{if(!PE.px.some(Boolean))return toast('The sprite is empty.','bad');const id=PE.id,o=MOD.species[id]||(MOD.species[id]={});o.sprite=o.sprite||{};o.sprite[PE.which]=pxToCanvas(PE.px).toDataURL();
    if(!saveMod()){delete o.sprite[PE.which];return}await applyMods();PE.px=pxFromCanvas(PE.which==='f'?SPR[id].f:SPR[id].b);sfx('ok');toast('Sprite saved!','gold');render()},
  peReset:async()=>{const o=MOD.species[PE.id];if(o&&o.sprite){delete o.sprite[PE.which];if(!o.sprite.f&&!o.sprite.b)delete o.sprite;if(!Object.keys(o).length)delete MOD.species[PE.id]}saveMod();await applyMods();PE.px=pxFromCanvas(PE.which==='f'?SPR[PE.id].f:SPR[PE.id].b);render();toast('Custom sprite removed.')},
  creatorSet:async()=>{const a=$('cNew').value,b=$('cNew2').value;if(a.length<4)return $('cSetErr').textContent='Passcode: at least 4 characters.';if(a!==b)return $('cSetErr').textContent='The passcodes do not match.';
    if(creatorRec())return;try{localStorage.setItem(CK,JSON.stringify({owner:UID,hash:await hashPw('creator',a)}));sessionStorage.setItem(CK,UID)}catch(e){}sfx('lvl');toast('You are now the creator of this game!','gold');location.hash='#creator'},
  creatorLock:()=>{try{sessionStorage.removeItem(CK)}catch(e){}render();toast('Creator tools locked.')},
  dexSel:d=>{UI.dexSel=d.sp;render()},dexTab:d=>{UI.dexTab=d.t;UI.dexSel=null;render()},dexInfo:()=>{if(UI.dexSel)dexModal(UI.dexSel)},editSp:d=>{closeModal();UI.edSp=d.sp;UI.draft=null;PE.px=null;UI.edTab='details';location.hash='#creator'}});

/* ---------- catalog (dex) ---------- */
PAGES.catalog=()=>{const tab=UI.dexTab||'all',q=(UI.dexQ||'').trim().toLowerCase();
  const inZone=sp=>tab==='all'||(ZONES.find(z=>z.id===tab)||{pool:[]}).pool.some(p=>p[0]===sp);
  let list=DEX.map((sp,i)=>({sp,i})).filter(o=>inZone(o.sp));
  if(q)list=list.filter(o=>String(o.i+1).padStart(3,'0').includes(q)||((G.seen[o.sp]||G.caught[o.sp])&&SP[o.sp].n.toLowerCase().includes(q)));
  const sel=UI.dexSel&&DEX.includes(UI.dexSel)?UI.dexSel:(list[0]||{}).sp;const known=sp=>G.seen[sp]||G.caught[sp];
  const zc=tab==='all'?null:list.filter(o=>G.caught[o.sp]).length;
  return head('Catalog','Your personal database of creatures')+`<div class="vdx"><div class="vdxtabs">${[['all','All'],...ZONES.map(z=>[z.id,G.tlv>=z.lv?z.n:'???'])].map(([k,n])=>`<button class="${k===tab?'on':''}" data-act="dexTab" data-t="${k}">${n}</button>`).join('')}</div>
   <div class="vdxmain"><div class="vdxleft"><form id="dexS" class="vrow" style="flex-wrap:nowrap;gap:0"><input id="dexQ" value="${escH(UI.dexQ||'')}" placeholder="Name or number..." aria-label="Search the catalog"><button class="vdxbtn" type="submit">Search</button></form>
    <div class="vdxprev">${sel?`<img class="px" src="${G.caught[sel]?imF(sel):imS(sel)}" alt="" style="${known(sel)?'':'opacity:.15'}">`:''}</div>
    ${sel?`<div class="vdxname vpx">${known(sel)?escH(SP[sel].n):'??????????'}</div><button class="vdxbtn" data-act="dexInfo" style="width:100%">View info</button>`:''}</div>
   <div class="vdxlist" role="list">${list.length?list.map(({sp,i})=>`<button role="listitem" class="${sp===sel?'on':''}" data-act="dexSel" data-sp="${sp}"><span class="st">${G.caught[sp]?`<img class="px" src="${IC.party}" alt="Caught">`:G.seen[sp]?'<b title="Seen">&#9679;</b>':''}</span><span class="ic">${known(sp)?`<img class="px" src="${imI(sp)}" alt="">`:'<i>?</i>'}</span><span class="no">${String(i+1).padStart(3,'0')}</span><span class="nm">${known(sp)?escH(SP[sp].n):'??????????'}</span></button>`).join(''):'<p style="color:#cfe4d8;padding:12px">No creatures match that search.</p>'}</div></div>
   <div class="vdxfoot">${tab!=='all'?`${escH((ZONES.find(z=>z.id===tab)||{}).n||'')}: ${zc}/${list.length} caught &nbsp;||&nbsp; `:''}Catalog: seen ${cnt(G.seen)}/${DEX.length} &nbsp;||&nbsp; caught ${cnt(G.caught)}/${DEX.length} &nbsp;||&nbsp; shiny ${cnt(G.shinyDex)}/${DEX.length}</div></div>`};
AFTER.catalog=()=>{const f=$('dexS');if(f)f.onsubmit=e=>{e.preventDefault();UI.dexQ=$('dexQ').value;UI.dexSel=null;render()};const on=document.querySelector('.vdxlist .on');if(on&&on.scrollIntoView)on.scrollIntoView({block:'nearest'})};
