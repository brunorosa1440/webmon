/* ================= EGGS, DAYCARE ================= */
const EGG_MAX=6,DAY_LV=3,EGG_PASSIVE=25;
const eggNeed=sp=>1200+(255-(SP[sp]?SP[sp].cr:120))*10;
function baseForm(sp){for(let k=0;k<5;k++){const p=Object.keys(SP).find(x=>(SP[x].evo||[]).some(e=>e.to===sp));if(!p)break;sp=p}return sp}
const EGGIMG={};function eggImg(sp){const t=SP[sp]?SP[sp].t:'normal';if(!EGGIMG[t]){const c=TYPES[t][1];EGGIMG[t]=pix(32,['#f4ecd8','#d8ccb0','#ffffff',c,shade(c,-.3)],h=>{h.e(16,18,10,13,'#d8ccb0');h.e(15.5,17,9,12,'#f4ecd8');h.e(12,11,2.5,3.5,'#ffffff');h.e(19,13,3,2.5,c);h.e(13,22,2.5,2,c);h.e(20,24,2,1.5,shade(c,-.3));h.e(11,17,1.5,1.5,shade(c,-.3))},{outline:'#5a4a30'}).toDataURL()}return EGGIMG[t]}
function addEHP(n){if(!G||!G.eggs)return;for(const e of G.eggs)e.ehp=Math.min(e.need,e.ehp+n)}
function eggTick(){if(!G)return;G.eggs=G.eggs||[];const now=Date.now();for(const e of G.eggs){const m=(now-(e.t||now))/6e4;if(m>0)e.ehp=Math.min(e.need,e.ehp+m*EGG_PASSIVE);e.t=now}}
function newEgg(sp,from){G.eggs=G.eggs||[];if(G.eggs.length>=EGG_MAX)return false;G.eggs.push({sp:baseForm(sp),ehp:0,need:eggNeed(baseForm(sp)),t:Date.now(),from});return true}
const _render2=render;render=function(){if(G&&!battleOn){eggTick();daySettle()}_render2()};
const _runBattle=runBattle;runBattle=async function(...a){const r=await _runBattle(...a);addEHP(r.r==='win'?60:r.r==='caught'?45:20);return r};
const _explore=explore;explore=async function(id){addEHP(15);return _explore(id)};

PAGES.eggs=()=>{G.eggs=G.eggs||[];const now=Date.now();
  return head('Your Eggs','Keep them warm and they will hatch')+`<p>Eggs warm up over time (even while you're away) and hatch faster when you battle, catch and explore with them in your basket. You can carry up to ${EGG_MAX} eggs. Get eggs from the <a href="#daycare">Daycare</a> and, now and then, from the Professor's daily gift.</p>
   ${G.eggs.length?`<div class="vgrid">${G.eggs.map((e,i)=>{const ready=e.ehp>=e.need,mins=Math.ceil((e.need-e.ehp)/EGG_PASSIVE);return`<div class="vmon vegg ${ready?'ready':''}"><img class="px ${ready?'shake':''}" src="${eggImg(e.sp)}" alt="Egg"><div class="nm">EGG</div><div class="meta">EHP: ${fmt(Math.floor(e.ehp))}/${fmt(e.need)}</div><div class="vbar tx"><i style="width:${e.ehp/e.need*100}%"></i></div>
     <div style="margin-top:6px">${ready?`<button class="vbtn gold sm" data-act="hatch" data-i="${i}">Hatch!</button>`:`<span class="vnote">About ${mins<60?mins+' min':Math.round(mins/6)/10+' h'} left on its own</span>`}</div></div>`}).join('')}${Array.from({length:EGG_MAX-G.eggs.length},()=>'<div class="vempty">Empty nest</div>').join('')}</div>`:`<div class="vcard">You have no eggs yet. Leave two creatures at the <a href="#daycare">Daycare</a> and see what happens!</div>`}`};
ACT.hatch=async d=>{const i=+d.i,e=G.eggs[i];if(!e||e.ehp<e.need||busy)return;busy=true;G.eggs.splice(i,1);
  const m=mk(e.sp,5);m.shiny=Math.random()<1/128;const to=giveMon(m);G.stats.hatched=(G.stats.hatched||0)+1;if(m.shiny){G.shinyDex=G.shinyDex||{};G.shinyDex[m.sp]=1}gainTXP(10);checkMedals();saveAcc();
  modal(`<div style="text-align:center"><img id="hatchImg" class="px shake" src="${eggImg(e.sp)}" alt="" style="width:128px;height:128px"><p id="hatchTxt" style="font-weight:700">Oh? The egg is moving!</p></div>`);audio();sfx('shake');await sleep(700);sfx('shake');await sleep(700);sfx('pop');
  const im=$('hatchImg');if(im){im.classList.remove('shake');im.src=imFm(m);im.style.width=im.style.height='160px';im.classList.add('pop')}cry(m.sp);if(m.shiny)sfx('catch');
  const t=$('hatchTxt');if(t)t.innerHTML=`${m.shiny?'<b style="color:#c89a00">★ A shiny one! ★</b><br>':''}<b>${escH(nm(m))}</b> hatched from the egg! It went to your ${escH(to)}.<br><span class="vnote">${NATN[m.nat]} nature &middot; Lv ${m.lv}</span>`;busy=false;render();show('vmodal')};

/* daycare */
function compat(a,b){if(!a||!b)return 0;if(baseForm(a.sp)===baseForm(b.sp))return .5;if(SP[a.sp].t===SP[b.sp].t)return .3;return .12}
function daySettle(){if(!G)return;const D=G.daycare=G.daycare||{slots:[],last:Date.now(),egg:null};const now=Date.now(),hrs=(now-D.last)/3.6e6;if(hrs<=0)return;
  for(const s of D.slots){const before=s.m.lv;levelSilent(s.m,Math.round(hrs*25*Math.max(5,s.m.lv)));s.gain=(s.gain||0)+(s.m.lv-before)}
  if(D.slots.length===2&&!D.egg){const ticks=Math.floor((now-(D.eggT||D.last))/9e5);if(ticks>0){const p=compat(D.slots[0].m,D.slots[1].m);for(let k=0;k<ticks;k++)if(Math.random()<p){D.egg=(Math.random()<.5?D.slots[0]:D.slots[1]).m.sp;break}D.eggT=(D.eggT||D.last)+ticks*9e5}}else D.eggT=now;
  D.last=now}
PAGES.daycare=()=>{if(gate(DAY_LV))return gate(DAY_LV);daySettle();const D=G.daycare;const c=compat(D.slots[0]&&D.slots[0].m,D.slots[1]&&D.slots[1].m);
  const talk=D.slots.length<2?'Leave two creatures with me and I will look after them.':c>=.5?'The two seem to get along very well!':c>=.3?'The two seem to get along.':"The two don't seem to like each other much.";
  return head('Daycare','We raise them with love')+`<div class="vtalk"><div class="bub"><p><b>Daycare lady:</b> ${talk}</p><p class="vnote" style="margin:0">Creatures here slowly gain experience. Two creatures together may leave an egg &ndash; more likely if they are the same species, or at least the same type. Picking a creature up costs 100 coins plus 25 for each level it gained.</p></div><img class="px deco" src="${eggImg('fluffin')}" alt="" style="width:110px;height:110px"></div>
   ${D.egg?`<div class="vcard vrow" style="background:#fff8e0;border-color:#e8c860"><img class="px shake" src="${eggImg(D.egg)}" alt="" style="width:56px;height:56px"><div style="flex:1"><b>We found an egg!</b><br><span class="vnote">Your two creatures left it for you.</span></div><button class="vbtn gold" data-act="dayEgg" ${(G.eggs||[]).length<EGG_MAX?'':'disabled'}>Take the egg</button></div>${(G.eggs||[]).length>=EGG_MAX?'<p class="vnote">Your egg basket is full. Hatch some eggs first.</p>':''}`:''}
   <div class="vtwo">${[0,1].map(k=>{const s=D.slots[k];return s?`<div class="vcard vrow"><img class="px" src="${imIm(s.m)}" alt="" style="width:64px;height:64px;background:var(--mint);border-radius:10px"><div style="flex:1"><b>${escH(nm(s.m))}</b> Lv ${s.m.lv} ${chip(SP[s.m.sp].t)}<br><span class="vnote">Gained ${s.gain||0} level${s.gain===1?'':'s'} here</span></div><button class="vbtn ghost sm" data-act="dayOut" data-k="${k}">Pick up &middot; ${100+25*(s.gain||0)}</button></div>`
     :`<div class="vcard vempty" style="min-height:96px"><button class="vbtn sm" data-act="dayIn">Leave a creature</button></div>`}).join('')}</div>`};
Object.assign(ACT,{
  dayIn:()=>{daySettle();if(G.daycare.slots.length>=2)return;pickMon('Leave which creature at the Daycare?',m=>m.hp>0,(w,i)=>{if(G.daycare.slots.length>=2)return;if(w==='party'&&party.length<2)return;const m=takeMon(w,i);daySettle();G.daycare.slots.push({m,gain:0});G.daycare.eggT=Date.now();saveAcc();render();toast(`${nm(m)} is staying at the Daycare.`)})},
  dayOut:d=>{daySettle();const s=G.daycare.slots[+d.k];if(!s)return;const fee=100+25*(s.gain||0);if(G.money<fee)return toast(`You need ${fee} coins.`,'bad');G.money-=fee;G.daycare.slots.splice(+d.k,1);const to=giveMon(s.m);saveAcc();render();toast(`${nm(s.m)} came back to your ${to}.`);if(party.includes(s.m))evolveStandalone([s.m])},
  dayEgg:()=>{daySettle();const D=G.daycare;if(!D.egg)return;if(!newEgg(D.egg,'daycare'))return toast('Your egg basket is full.','bad');D.egg=null;D.eggT=Date.now();sfx('ok');saveAcc();render();toast('You received an egg! Find it under Home → Your Eggs.','gold')}});
/* lab gift may include an egg */
const _gift=ACT.gift;ACT.gift=()=>{const was=G.lastGift===today();_gift();if(was||G.lastGift!==today())return;if(Math.random()<.3){const pool=[...new Set(ZONES.filter(z=>G.tlv>=z.lv).flatMap(z=>z.pool.map(p=>baseForm(p[0]))))].filter(sp=>SP[sp]);if(pool.length&&newEgg(pool[rnd(pool.length)],'gift')){saveAcc();render();toast('The Professor also handed you a Mystery Egg!','gold')}}};

/* cure herb + status in bag */
PRICES.cure=150;SELL.cure=60;SHOPTABS.find(t=>t.k==='med').ids.push('cure');bagTabs[0].ids.push('cure');RECIPES.push({out:'cure',q:1,need:{berry:3,wool:1}});
useModal=function(id){const it=ITEM[id];modal(`<h2 class="vpx" style="margin:0 0 10px;color:var(--line)">Use ${it.n} on&hellip;</h2><table class="vt">${party.map((m,i)=>{const ok=it.k==='treat'?m.lv<100:it.k==='cure'?!!(m.status&&m.hp>0):it.k==='revive'?m.hp<=0:(m.hp>0&&m.hp<m.mhp);
  return`<tr><td><img class="px" src="${imIm(m)}" alt=""></td><td><b>${escH(nm(m))}</b> Lv ${m.lv}${m.status&&m.hp>0?` <span class="vchip vpx" style="background:${STN[m.status][1]}">${STN[m.status][0]}</span>`:''}<br><span class="vnote">HP ${m.hp}/${m.mhp}</span></td><td style="width:35%">${hpb(m)}</td><td class="n"><button class="vbtn sm" data-act="useOn" data-id="${id}" data-i="${i}" ${ok?'':'disabled'}>Use</button></td></tr>`}).join('')}</table>`)};
const _useOn3=ACT.useOn;ACT.useOn=d=>{const it=ITEM[d.id];if(it.k!=='cure')return _useOn3(d);const m=party[+d.i];if(!m||!m.status||!(bag[d.id]>0))return;bag[d.id]--;m.status=null;m.sleep=0;sfx('heal');saveAcc();closeModal();render();toast(`${nm(m)} is cured!`)};
/* wiring */
HOMEL.splice(2,0,['eggs','Your Eggs','egg']);IC.egg=eggImg('normal');
const _townL2=townL;townL=function(){const t=_townL2();t.splice(3,0,['daycare','Daycare','egg',DAY_LV]);return t};
const _group2=group;group=function(r){if(r==='daycare')return'town';return _group2(r)};
MEDALS.push({id:'hatch',n:'First Hatch',d:'Hatch an egg.',ok:()=>(G.stats.hatched||0)>=1},{id:'shiny',n:'Shiny Hunter',d:'Own a shiny creature.',ok:()=>cnt(G.shinyDex)>=1});
const _gm2=giveMon;giveMon=function(m){if(m.shiny){G.shinyDex=G.shinyDex||{};G.shinyDex[m.sp]=1}return _gm2(m)};
