/* ================= COMMUNITY: Union Room, clicklists, trainers, ranklist, berry garden ================= */
/* --- icons --- */
ic('hand',['#f4e0c8','#c89a78','#1a1420'],h=>{h.r(6,2,3,8,'#f4e0c8');h.r(9,6,5,7,'#f4e0c8');h.r(3,8,3,4,'#f4e0c8');h.r(5,11,9,4,'#f4e0c8');h.r(9,8,1,3,'#c89a78');h.r(11,8,1,3,'#c89a78');h.r(6,13,7,1,'#c89a78')});
ic('clist',['#f4f0e6','#c8c0b0','#22a39a','#1a1420'],h=>{h.r(3,1,11,14,'#c8c0b0');h.r(4,2,9,12,'#f4f0e6');for(const y of[4,7,10]){h.r(5,y,2,2,'#22a39a');h.r(8,y+1,4,1,'#1a1420')}});
ic('people',['#e8602c','#3a86e0','#f4d0a8','#1a1420'],h=>{h.e(5,5,2.5,2.5,'#f4d0a8');h.e(11,5,2.5,2.5,'#f4d0a8');h.r(2,8,6,7,'#e8602c');h.r(8,8,6,7,'#3a86e0');h.r(4,4,1,1,'#1a1420');h.r(10,4,1,1,'#1a1420')});
ic('trophy',['#ffd23f','#e0a800','#8a5a20','#fff09a'],h=>{h.p([[3,2],[13,2],[12,8],[4,8]],'#e0a800');h.p([[4,2],[12,2],[11,7],[5,7]],'#ffd23f');h.r(7,8,2,4,'#e0a800');h.r(4,12,8,3,'#8a5a20');h.r(5,3,2,3,'#fff09a');h.r(1,3,2,3,'#e0a800');h.r(13,3,2,3,'#e0a800')});
ic('sprout',['#5cc04a','#2f7a2a','#8a5a34','#b07848'],h=>{h.r(2,11,12,4,'#8a5a34');h.r(2,11,12,1,'#b07848');h.r(7,5,2,7,'#2f7a2a');h.e(4,5,3,2,'#5cc04a',-.4);h.e(11,4,3,2,'#5cc04a',.4)});
ic('heartc',['#e84a7a','#ff9ab8','#9a2a4a'],h=>{h.e(5,6,3.5,3.5,'#e84a7a');h.e(11,6,3.5,3.5,'#e84a7a');h.p([[2,7],[14,7],[8,14]],'#e84a7a');h.r(4,4,2,1,'#ff9ab8')});

/* --- berries (each species loves the berry of its type) --- */
const BERRY={normal:['b_plain','Plain Berry','#d8c090',1,30],fire:['b_ember','Ember Berry','#e8602c',2,50],water:['b_drip','Drip Berry','#3a86e0',2,50],grass:['b_leaf','Leaf Berry','#4caa3c',2,50],
 electric:['b_zap','Zap Berry','#e8c020',3,80],rock:['b_pebble','Pebble Berry','#a08060',3,80],wind:['b_gale','Gale Berry','#7ac8e0',3,80],shadow:['b_dusk','Dusk Berry','#7a5ab0',4,120],dragon:['b_star','Star Berry','#9a7af0',6,250]};
for(const t in BERRY){const[id,n,c]=BERRY[t];ITEM[id]={n,d:`A favourite treat of ${TYPES[t]?TYPES[t][0]:t} creatures. Feed it to them in clicklists.`,k:'berry'};SELL[id]=12;
 ICON[id]=pix(24,[c,shade(c,-.35),shade(c,.4),'#5cc04a','#2f7a2a','#ffffff'],h=>{h.e(12,14,8,8,shade(c,-.35));h.e(11.5,13.5,7,7,c);h.e(9,11,2.5,2,shade(c,.4));h.r(8,10,1,1,'#ffffff');h.e(15,5,4,2,'#5cc04a',-.5);h.l([[12,7],[13,4]],'#2f7a2a',1.5)})}
const BERRY_IDS=Object.values(BERRY).map(b=>b[0]);
bagTabs.push({k:'berry',n:'Berries',ids:BERRY_IDS});
const favBerry=sp=>BERRY[SP[sp]?SP[sp].t:'normal']||BERRY.normal;

/* --- the community (NPC trainers, generated once per account) --- */
const CN=['Mira','Tobias','Finn','Lena','Rafa','Ines','Kai','Nora','Dario','Yuki','Otto','Sana','Leo','Ivy','Marco','Bea','Hugo','Tara','Nico','Alma','Remy','Zoe','Bruna','Theo','Lia','Pedro','Maya','Joao','Elsa','Ravi','Clara','Diogo','Uma','Felix','Rosa','Tiago','Nina','Omar','Vera','Gil','Ana','Samu','Iris','Rui','Luna','Max','Eva','Caio'];
const CS=['Bloom','Skye','Storm','Fox','Moss','Pixel','Ember','Wave','Stone','Star','Breeze','Volt','Leaf','Nova','Drift','Frost'];
const NICKS=['Sparky','Pebbles','Mr. Fluff','Nugget','Biscuit','Thunder','Mochi','Captain','Pixel','Bean','Ziggy','Noodle','Waffles','Comet','Pudding','Rocky','Blaze','Sunny'];
let cSeed=1;const crnd=n=>{cSeed=(cSeed*1103515245+12345)&0x7fffffff;return cSeed%n};
const hashS=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
function commGen(){cSeed=hashS(G.name)||1;const pool=DEX.filter(sp=>SP[sp]&&!SP[sp].legend),npcs=[],used=new Set;
  for(let i=0;i<CN.length;i++){let u=CN[i]+(crnd(3)?CS[crnd(CS.length)]:'')+(crnd(4)?'':String(crnd(99)));if(used.has(u))u+=i;used.add(u);
    const tl=3+crnd(38),mons=[],np=1+crnd(6);
    for(let k=0;k<np;k++){const lv=Math.max(3,Math.min(80,Math.round(tl*(.8+crnd(60)/100)))),sp=pool[crnd(pool.length)];mons.push({u:k,sp,lv,exp:lv**3,shiny:crnd(300)===0,nick:crnd(10)<3?NICKS[crnd(NICKS.length)]:'',got:Date.now()-crnd(400)*864e5})}
    for(let k=0,ne=crnd(3);k<ne;k++){const sp=baseForm(pool[crnd(pool.length)]),need=eggNeed(sp);mons.push({u:np+k,sp,egg:1,ehp:crnd(Math.floor(need*.7)),need,got:Date.now()-crnd(10)*864e5})}
    npcs.push({id:i,u,look:crnd(LOOKS.length),tlv:tl,mons,nu:np+3,fav:0,owe:0,ip:crnd(5000)*tl})}
  return npcs}
const CM=()=>{if(!G.comm){G.comm={npcs:commGen(),done:{d:'',ids:{}},last:Date.now()-2*36e5,acc:0,log:[],given:0,recv:0,ip:0,gold:0,friends:[],daily:{d:'',n:0,ok:0},streak:0,lastDay:'',seen:0}}
  const c=G.comm;if(c.done.d!==today())c.done={d:today(),ids:{}};if(c.daily.d!==today())c.daily={d:today(),n:0,ok:0};return c};
const online=n=>hashS(n.u+Math.floor(Date.now()/36e5))%100<38;
const npcBy=u=>CM().npcs.find(n=>n.u.toLowerCase()===String(u).toLowerCase());
const tkey=(n,m)=>n.id+':'+m.u;
const mName=m=>m.nick||SP[m.sp].n;
const trI=n=>durl('trf'+n.look,trFront(LOOKS[n.look]));

/* --- favors: other trainers interact with YOUR creatures over time --- */
function commTick(){const c=CM(),now=Date.now();if(!party.length&&!(G.box||[]).length&&!(G.eggs||[]).length){c.last=now-2*36e5;return 0}let h=Math.min(48,(now-c.last)/36e5);c.last=now;if(h<=0)return 0;
  const owed=c.npcs.reduce((s,n)=>s+n.owe,0);c.acc+=h*(2.5+Math.min(8,owed*.6));let k=Math.min(80,Math.floor(c.acc));c.acc-=k;if(!k)return 0;
  const mine=[...party,...G.box].filter(m=>m&&SP[m.sp]),eggs=G.eggs||[];let got=0;
  for(let i=0;i<k;i++){const ow=c.npcs.filter(n=>n.owe>0),n=ow.length&&Math.random()<.7?ow[rnd(ow.length)]:c.npcs[rnd(c.npcs.length)];if(n.owe>0)n.owe--;
    const useEgg=eggs.length&&Math.random()<.3;let txt;
    if(useEgg){const e=eggs[rnd(eggs.length)];e.ehp=Math.min(e.need,e.ehp+Math.round(e.need*.04));txt=`warmed your ${SP[e.sp]?'':''}egg`}
    else if(mine.length){const m=mine[rnd(mine.length)],fed=Math.random()<.25,g=Math.max(4,Math.round(((m.lv+1)**3-m.lv**3)*(fed?.1:.035)));if(m.lv<100)levelSilent(m,g);txt=`${fed?'fed':'trained with'} your ${nm(m)} (+${g} EXP)`}
    else continue;
    n.fav++;c.recv++;got++;c.log.unshift({t:now-Math.round(Math.random()*h*36e5),u:n.u,x:txt})}
  c.log.sort((a,b)=>b.t-a.t);c.log=c.log.slice(0,40);c.seen+=got;return got}
{const _r=render;render=function(){if(G){const g=commTick();if(g){saveAcc();if(g>=3&&!UI.favT){UI.favT=1;setTimeout(()=>{UI.favT=0},6e4);setTimeout(()=>toast(`Other trainers interacted with your creatures ${g} times!`,'gold'),300)}}}_r()}}

/* --- interacting with someone else's creature --- */
function interact(n,m,kind){const c=CM(),key=tkey(n,m);if(c.done.ids[key])return{err:'You already interacted with this one today.'};
  let msg,coins=0;const out=[];
  if(m.egg){if(kind!=='warm')return{err:'Eggs can only be warmed.'};m.ehp=Math.min(m.need,m.ehp+Math.round(m.need*.08));msg=`You warmed ${n.u}'s egg.`;
    if(m.ehp>=m.need){delete m.egg;m.lv=5;m.exp=125;delete m.ehp;delete m.need;m.got=Date.now();coins=50;out.push(`It hatched into ${SP[m.sp].n}! ${n.u} thanks you.`)}}
  else{const fed=kind==='feed';if(fed){const b=favBerry(m.sp)[0];if(!(bag[b]>0))return{err:'You have no '+ITEM[b].n+'.'};bag[b]--}
    const g=Math.max(8,Math.round(m.lv*(fed?9:3)));m.exp+=g;let lv0=m.lv;while(m.lv<100&&m.exp>=(m.lv+1)**3)m.lv++;
    msg=fed?`${mName(m)} happily ate the ${favBerry(m.sp)[1]}! It gained ${fmt(g)} EXP.`:`You trained with ${mName(m)}! It gained ${fmt(g)} EXP.`;
    if(m.lv>lv0)out.push(`${mName(m)} grew to Lv. ${m.lv}!`);const ev=evoTargets(m);if(ev.length){const o=SP[m.sp].n;m.sp=ev[0].to;out.push(`${o} evolved into ${SP[m.sp].n}!`)}
    if(fed)coins=15+rnd(26);else if(Math.random()<.1)coins=5+rnd(26)}
  c.done.ids[key]=1;c.given++;c.ip+=m.egg||kind==='feed'?2:1;c.daily.n++;
  if(n.fav>0){n.fav--;}if(Math.random()<.65)n.owe++;
  if(coins){G.money+=coins;out.push(`You found ${coins} coins!`)}
  if(Math.random()<1/120){G.chips=(G.chips||0)+100;c.gold++;out.push('WOW! You found a Golden Game Chip (+100 chips)!')}
  if(c.given%4===0)gainTXP(1);
  if(c.daily.n===DAILY_GOAL){if(c.lastDay!==today()){const y=new Date(Date.now()-864e5);const yk=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');c.streak=c.lastDay===yk?c.streak+1:1;c.lastDay=today()}out.push('Daily goal reached! Claim your reward in the Union Room.')}
  saveAcc();return{msg,out}}
const DAILY_GOAL=25;

/* --- clicklists --- */
function allTargets(f){const c=CM(),r=[];for(const n of c.npcs)for(const m of n.mons)if(!c.done.ids[tkey(n,m)]&&(!f||f(n,m)))r.push(tkey(n,m));return r}
const CLISTS=[['online','Online Userlist',()=>allTargets(n=>online(n)&&!0).filter(k=>true)],['favors','Unreturned Favors',()=>allTargets(n=>n.fav>0)],
 ['friends','Friendlist',()=>allTargets(n=>CM().friends.includes(n.u))],['eggs','Newest Adoptions (eggs)',()=>allTargets((n,m)=>!!m.egg)],
 ['random','Random Clicklist',()=>{const a=allTargets();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,30)}]];
function startList(name,q){if(!q.length){toast('Nothing left to interact with in this list today!','bad');return}CM().cl={name,q,i:0,res:null,fresh:1};saveAcc();location.hash='click';render()}
const tget=k=>{const[a,b]=k.split(':').map(Number),n=CM().npcs[a];return n?{n,m:n.mons.find(x=>x.u===b)}:{}};

const CL_LV=1;
const COMML=[['union','Union Room','hand'],['clicklists','Clicklists','clist'],['userlist','Userlist','people'],['friends','Friendlist','heartc'],['ranklist','Ranklist','trophy'],['garden','Berry Garden','sprout']];
{const _g=group;group=function(r){if(['union','clicklists','click','userlist','npc','friends','ranklist','garden'].includes(r))return'community';return _g(r)}}
{const _s=sideHTML;sideHTML=function(gr,r){if(gr!=='community')return _s(gr,r);const rr=r==='click'?'clicklists':r==='npc'?'userlist':r;
  return`<h3 class="vpx">Community:</h3>`+COMML.map(([k,n,i])=>`<a href="#${k}" class="${rr===k?'on':''}"><img class="px" src="${IC[i]}" alt="">${n}</a>`).join('')}}

const ago=t=>{const s=(Date.now()-t)/1e3;return s<90?'just now':s<5400?Math.round(s/60)+' min ago':s<129600?Math.round(s/3600)+' h ago':Math.round(s/86400)+' days ago'};
const barH=(v,mx,col)=>`<div class="vcbar"><i style="width:${Math.min(100,v/mx*100)}%;background:${col||'#22a39a'}"></i></div>`;

PAGES.union=()=>{const c=CM(),on=c.npcs.filter(online).length,d=c.daily,newF=c.seen;c.seen=0;
  return head('Union Room',"It's all about being connected")+`<div class="vcomm2"><div>
  <div class="vcard"><h3 class="vh3" style="margin-top:0">Daily goal</h3><p style="margin:0 0 6px">Interact with <b>${DAILY_GOAL}</b> creatures or eggs of other trainers today.</p>${barH(d.n,DAILY_GOAL,'#e8b820')}
   <p class="vnote" style="margin:4px 0 8px">${Math.min(d.n,DAILY_GOAL)} / ${DAILY_GOAL} today &middot; streak: <b>${c.streak} day${c.streak===1?'':'s'}</b></p>
   ${d.ok?'<p class="vnote" style="margin:0">Reward claimed. See you tomorrow!</p>':`<button class="vbtn gold" data-act="dailyClaim" ${d.n>=DAILY_GOAL?'':'disabled'}>Claim reward: ${fmt(300+50*Math.min(10,c.streak))} coins + Level Treat</button>`}</div>
  <div class="vcard"><h3 class="vh3" style="margin-top:0">Interaction panel</h3><ul class="vlinks"><li><a href="#clicklists">Start a clicklist</a></li><li><a href="#userlist">View who's online</a> <span class="vnote">(${on} trainers)</span></li><li><a href="#friends">Your friends</a></li><li><a href="#garden">Grow berries</a> to feed creatures</li></ul>
   <table class="vt"><tr><td>Interactions today</td><td class="n">${fmt(d.n)}</td></tr><tr><td>Interactions given</td><td class="n">${fmt(c.given)}</td></tr><tr><td>Favors received</td><td class="n">${fmt(c.recv)}</td></tr><tr><td>Interaction points</td><td class="n">${fmt(c.ip)}</td></tr><tr><td>Golden Game Chips found</td><td class="n">${c.gold}</td></tr></table></div>
  <div class="vcard"><h3 class="vh3" style="margin-top:0">What is interacting?</h3><p style="margin:0">Visit another trainer's creature and choose how to help: <b>train</b> with it to give it EXP, or <b>feed</b> it the berry its type loves for much more EXP (the berry is used up). Eggs can be <b>warmed</b> to help them hatch. You can help each creature once per day.</p>
   <p>Helping others pays off: you sometimes find coins, and if you're really lucky a <b>Golden Game Chip</b> worth 100 chips at the Game Center. Trainers you help will often <b>return the favour</b> to your own creatures and eggs, so they grow stronger while you're away.</p></div></div>
  <div class="vcard"><h3 class="vh3" style="margin-top:0">Recent visitors ${newF?`<span class="vchip">${newF} new</span>`:''}</h3>${c.log.length?`<ul class="vvis">${c.log.slice(0,18).map(l=>{const n=npcBy(l.u);return`<li><img class="px" src="${n?trI(n):''}" alt=""><div><a href="#npc" data-act="viewNpc" data-u="${escH(l.u)}">${escH(l.u)}</a> ${l.x}<br><span class="vnote">${ago(l.t)}</span></div></li>`}).join('')}</ul>`:'<p class="vnote">Nobody has visited yet. Help other trainers and they will return the favour!</p>'}</div></div>`};
AFTER.union=()=>saveAcc();
ACT.dailyClaim=()=>{const c=CM();if(c.daily.ok||c.daily.n<DAILY_GOAL)return;c.daily.ok=1;const co=300+50*Math.min(10,c.streak);G.money+=co;bag.treat=(bag.treat||0)+1;sfx('lvl');toast(`Daily reward: ${fmt(co)} coins + 1 Level Treat!`,'gold');saveAcc();render()};

PAGES.clicklists=()=>{const c=CM(),cur=c.cl&&c.cl.i<c.cl.q.length?c.cl:null;
  return head('Your Clicklist','Useful for easy interacting')+(cur?`<div class="vcard vrow" style="justify-content:space-between;flex-wrap:wrap"><span>You have an unfinished clicklist: <b>${cur.name}</b> (${cur.i} / ${cur.q.length})</span><a class="vbtn" href="#click">Continue</a></div>`:'')+
  `<div class="vcard"><h3 class="vh3" style="margin-top:0">Default clicklists</h3><p style="margin:0 0 8px">Load a list to help the creatures and eggs of other trainers, one after another.</p>
  <table class="vt"><tr><th>Clicklist</th><th class="n">Creatures</th><th></th></tr>${CLISTS.map(([k,n,f])=>{const q=f();return`<tr><td>${n}</td><td class="n">${k==='random'?'30':q.length}</td><td class="n"><button class="vbtn sm" data-act="startCl" data-k="${k}" ${q.length?'':'disabled'}>Start</button></td></tr>`}).join('')}</table></div>
  <div class="vcard"><h3 class="vh3" style="margin-top:0">Mass-click a trainer</h3><p style="margin:0 0 8px">Type a trainer's name to load all of their creatures into a clicklist.</p>
  <form id="massF" class="vrow" style="flex-wrap:wrap"><input id="massU" list="massL" placeholder="Username" autocomplete="off" style="flex:1;min-width:160px"><datalist id="massL">${c.npcs.map(n=>`<option value="${n.u}">`).join('')}</datalist><button class="vbtn" type="submit">Mass-Click</button></form></div>`};
AFTER.clicklists=()=>{const f=document.getElementById('massF');if(f)f.onsubmit=e=>{e.preventDefault();const v=document.getElementById('massU').value.trim(),n=npcBy(v);if(!n)return toast(`No trainer called "${v.slice(0,20)}".`,'bad');massClick(n)}};
function massClick(n){startList('Mass-click: '+n.u,n.mons.filter(m=>!CM().done.ids[tkey(n,m)]).map(m=>tkey(n,m)))}
ACT.startCl=d=>{const L=CLISTS.find(x=>x[0]===d.k);if(L)startList(L[1],L[2]())};
ACT.massNpc=d=>{const n=npcBy(d.u);if(n)massClick(n)};

PAGES.click=()=>{const c=CM(),cl=c.cl;if(!cl)return head('Clicklist','Useful for easy interacting')+`<div class="vcard"><p>No clicklist loaded. <a href="#clicklists">Pick one</a>.</p></div>`;
  while(cl.i<cl.q.length){const t=tget(cl.q[cl.i]);if(t.m&&!c.done.ids[cl.q[cl.i]])break;cl.i++}
  const res=cl.res?`<div class="vflash ok">${cl.res.map(escH).join('<br>')}</div>`:cl.fresh?'<div class="vflash ok">You have started a new clicklist!</div>':'';cl.fresh=0;
  if(cl.i>=cl.q.length)return head('Clicklist complete!',cl.name)+res+`<div class="vcard"><p>You helped every creature in this list. Great job!</p><div class="vrow"><a class="vbtn" href="#clicklists">More clicklists</a><a class="vbtn ghost" href="#union">Union Room</a></div></div>`;
  const{n,m}=tget(cl.q[cl.i]),b=favBerry(m.sp),dex=DEX.indexOf(m.sp)+1,next=m.egg?0:(m.lv+1)**3;
  const card=`<div class="vmoncard"><div class="vmctop"><img class="px" src="${m.egg?eggImg(m.sp):imFm(m)}" alt=""><div><b>${m.egg?'Egg':escH(mName(m))}</b>${m.shiny?' <span style="color:#e8b820">&#9733;</span>':''}${m.nick&&!m.egg?`<br><span class="vnote">${SP[m.sp].n}</span>`:''}</div></div>
   ${m.egg?`<p style="margin:8px 0 2px">Warmth</p>${barH(m.ehp,m.need,'#e8602c')}`:`<p style="margin:8px 0 0"><b>Level:</b> ${m.lv}<br><b>EXP:</b> ${fmt(m.exp)} / ${fmt(next)}</p>`}
   <table class="vt vmct"><tr><th>Catalog No.</th><td>${m.egg?'???':'#'+dex}</td></tr><tr><th>Type</th><td>${m.egg?'???':TYPES[SP[m.sp].t][0]}</td></tr><tr><th>Trainer</th><td><a href="#npc" data-act="viewNpc" data-u="${n.u}">${n.u}</a></td></tr><tr><th>Obtained</th><td>${ago(m.got)}</td></tr></table></div>`;
  const acts=m.egg?`<h3 class="vh3">Warming</h3><p>${n.u}'s egg feels a little cold. Warm it to help it hatch!</p><button class="vbtn" data-act="clDo" data-k="warm">Warm the egg</button>`:
   `<h3 class="vh3">Training</h3><p>${escH(mName(m))} wants to <b>train</b> with you a bit!</p><button class="vbtn" data-act="clDo" data-k="train">Train with ${escH(mName(m))}</button>
    <h3 class="vh3">Feeding</h3>${bag[b[0]]>0?`<p>${escH(mName(m))} looks hungrily at your <b>${b[1]}</b>. Do you want to feed it?</p><button class="vfeed" data-act="clDo" data-k="feed" title="Feed ${b[1]}"><img class="px" src="${durl('it'+b[0],ICON[b[0]])}" alt="${b[1]}"><span>Stock: ${bag[b[0]]}</span></button>`:`<p>${escH(mName(m))} would love a <b>${b[1]}</b>, but you don't have any. Grow some in the <a href="#garden">Berry Garden</a>.</p>`}`;
  return head(m.egg?n.u+"'s egg":escH(mName(m)),`${cl.name} &middot; ${cl.i+1} / ${cl.q.length}`)+res+`<div class="vclick">${card}<div>${acts}<div class="vrow" style="margin-top:16px;flex-wrap:wrap"><button class="vbtn ghost sm" data-act="clSkip">Skip</button><button class="vbtn ghost sm" data-act="clStop">Stop clicklist</button></div></div></div>`};
ACT.clDo=d=>{const c=CM(),cl=c.cl;if(!cl)return;const{n,m}=tget(cl.q[cl.i]);if(!m)return;const r=interact(n,m,d.k);if(r.err){toast(r.err,'bad');return}sfx('ok');cl.res=[r.msg,...r.out];cl.i++;saveAcc();render();scrollTo(0,0)};
ACT.clSkip=()=>{const cl=CM().cl;if(!cl)return;cl.i++;cl.res=null;render()};
ACT.clStop=()=>{CM().cl=null;saveAcc();location.hash='clicklists'};

const npcRow=n=>`<tr><td><img class="px vtrs" src="${trI(n)}" alt=""></td><td><a href="#npc" data-act="viewNpc" data-u="${n.u}"><b>${n.u}</b></a><br><span class="vnote">Level ${n.tlv}</span></td><td class="hm">${n.mons.filter(m=>!m.egg).length} creatures${n.mons.some(m=>m.egg)?' + eggs':''}</td><td>${online(n)?'<span class="von">online</span>':'<span class="vnote">offline</span>'}${n.fav?`<br><span class="vnote">${n.fav} unreturned</span>`:''}</td><td class="n"><button class="vbtn sm" data-act="massNpc" data-u="${n.u}">Mass-click</button></td></tr>`;
PAGES.userlist=()=>{const c=CM(),L=c.npcs.slice().sort((a,b)=>online(b)-online(a)||b.fav-a.fav||a.u.localeCompare(b.u));
  return head('Userlist',`${c.npcs.filter(online).length} trainers online right now`)+`<div class="vcard"><table class="vt">${L.map(npcRow).join('')}</table></div>`};
PAGES.friends=()=>{const c=CM(),L=c.npcs.filter(n=>c.friends.includes(n.u));
  return head('Friendlist','Trainers you follow')+`<div class="vcard">${L.length?`<table class="vt">${L.map(npcRow).join('')}</table>`:'<p>No friends yet. Open a trainer from the <a href="#userlist">Userlist</a> and add them as a friend.</p>'}</div>`};
ACT.viewNpc=d=>{UI.npc=d.u;if(location.hash==='#npc'){render();scrollTo(0,0)}else location.hash='npc'};
PAGES.npc=()=>{const n=npcBy(UI.npc||'');if(!n)return PAGES.userlist();const c=CM(),fr=c.friends.includes(n.u);
  return head(n.u,`Trainer level ${n.tlv}`)+`<div class="vcard vrow" style="flex-wrap:wrap;gap:14px"><img class="px" src="${trI(n)}" alt="" style="width:96px;height:96px"><div style="flex:1;min-width:180px"><p style="margin:0">${online(n)?'<span class="von">online</span>':'<span class="vnote">offline</span>'} &middot; ${fmt(n.ip)} interaction points</p><p class="vnote" style="margin:4px 0 0">${n.fav?`${n.fav} favours you haven't returned yet.`:'You are even with this trainer.'}</p></div>
   <div class="vrow" style="flex-wrap:wrap"><button class="vbtn sm" data-act="massNpc" data-u="${n.u}">Mass-click</button><button class="vbtn ghost sm" data-act="friendT" data-u="${n.u}">${fr?'Remove friend':'Add friend'}</button></div></div>
   <div class="vgrid">${n.mons.map(m=>{const done=c.done.ids[tkey(n,m)];return`<div class="vmon"><img class="px" src="${m.egg?eggImg(m.sp):imFm(m)}" alt=""><b>${m.egg?'Egg':escH(mName(m))}</b><span class="vnote">${m.egg?'warmth '+Math.floor(m.ehp/m.need*100)+'%':'Lv '+m.lv+' '+SP[m.sp].n}</span>
    <button class="vbtn sm" data-act="oneClick" data-k="${tkey(n,m)}" ${done?'disabled':''}>${done?'Done today':m.egg?'Warm':'Interact'}</button></div>`}).join('')}</div>`};
ACT.friendT=d=>{const c=CM(),i=c.friends.indexOf(d.u);if(i>=0)c.friends.splice(i,1);else c.friends.push(d.u);saveAcc();render()};
ACT.oneClick=d=>{const t=tget(d.k);if(!t.m)return;startList('Visit: '+t.n.u,[d.k])};

PAGES.ranklist=()=>{const c=CM(),me={u:G.name,tlv:G.tlv,ip:c.ip,dex:Object.keys(G.caught).length,me:1},all=[me,...c.npcs.map(n=>({u:n.u,tlv:n.tlv,ip:n.ip,dex:Math.min(DEX.length,3+Math.round(n.tlv*.9)),n}))];
  const tab=UI.tab.rank||'tlv',L=all.slice().sort((a,b)=>b[tab]-a[tab]),pos=L.findIndex(x=>x.me)+1;
  return head('Ranklist',`You are #${pos} of ${L.length}`)+`<div class="vtabs2">${[['tlv','Trainer level'],['ip','Interaction points'],['dex','Catalog']].map(([k,t])=>`<button class="${k===tab?'on':''}" data-act="tab" data-p="rank" data-t="${k}">${t}</button>`).join('')}</div>
  <div class="vtabbody"><table class="vt"><tr><th class="n">#</th><th>Trainer</th><th class="n">${tab==='tlv'?'Level':tab==='ip'?'Points':'Caught'}</th></tr>${L.slice(0,25).map((x,i)=>`<tr class="${x.me?'vme':''}"><td class="n">${i+1}</td><td>${x.me?`<b>${escH(x.u)}</b> (you)`:`<a href="#npc" data-act="viewNpc" data-u="${x.u}">${x.u}</a>`}</td><td class="n">${fmt(x[tab])}</td></tr>`).join('')}${pos>25?`<tr class="vme"><td class="n">${pos}</td><td><b>${escH(G.name)}</b> (you)</td><td class="n">${fmt(me[tab])}</td></tr>`:''}</table></div>`};

/* --- berry garden (timed) --- */
const PLOT_COST=[0,0,0,800,2000,5000];
const GD=()=>{if(!G.garden){const s={};s.normal=3;s[(SP[party[0]&&party[0].sp]||{}).t||'grass']=2;G.garden={plots:[null,null,null],seeds:s}}return G.garden};
const stageOf=p=>{const T=BERRY[p.t][3]*36e5,f=Math.min(1,(Date.now()-p.at)/T);return{f,st:f>=1?4:Math.floor(f*4),left:Math.max(0,p.at+T-Date.now())}};
const STG=['Seedling','Sprouting','Growing','Blooming','Ready to harvest!'];
function plotArt(t,st){const c=BERRY[t][2];return durl('plot'+t+st,pix(48,['#8a5a34','#6a4426','#b07848','#5cc04a','#2f7a2a','#7ad86a',c,shade(c,-.3),'#ffffff'],h=>{
  h.e(24,40,20,7,'#6a4426');h.e(24,38,19,6,'#8a5a34');for(const x of[12,20,28,36])h.r(x,37,3,1,'#b07848');
  if(st>=0){h.l([[24,38],[24,38-6-st*5]],'#2f7a2a',2)}
  if(st>=1){h.e(19,33-st*2,4,2,'#5cc04a',-.5);h.e(29,32-st*2,4,2,'#5cc04a',.5)}
  if(st>=2){h.e(17,25-st,5,2.5,'#7ad86a',-.4);h.e(31,23-st,5,2.5,'#7ad86a',.4);h.e(24,14,6,5,'#5cc04a')}
  if(st===3){for(const[x,y]of[[18,18],[30,16],[24,10]]){h.e(x,y,2.5,2.5,'#ffffff');h.r(x,y,1,1,c)}}
  if(st>=4){for(const[x,y]of[[17,19],[31,17],[24,10],[22,22],[28,24]]){h.e(x,y,3.5,3.5,shade(c,-.3));h.e(x-.5,y-.5,3,3,c);h.r(x-2,y-2,1,1,'#ffffff')}}}))}
PAGES.garden=()=>{const g=GD(),tier=Object.keys(BERRY).filter(t=>t!=='dragon'||G.hof&&G.hof.length);
  return head('Berry Garden','Plant, water and harvest berries')+`<div class="vcard"><p style="margin:0">Every creature loves the berry of its own type. Plant a seed and come back later &ndash; <b>water it once in every growth stage</b> for a bigger harvest (up to +4 berries).</p></div>
  <div class="vplots">${g.plots.map((p,i)=>{if(!p)return`<div class="vplot"><img class="px" src="${plotArt('normal',-1)}" alt=""><b>Empty plot</b><span class="vnote">Pick a seed below</span><div class="vrow" style="flex-wrap:wrap;justify-content:center">${Object.keys(g.seeds).filter(t=>g.seeds[t]>0&&BERRY[t]).map(t=>`<button class="vbtn sm" data-act="plant" data-i="${i}" data-t="${t}">${BERRY[t][1].replace(' Berry','')} (${g.seeds[t]})</button>`).join('')||'<span class="vnote">No seeds. Buy some below.</span>'}</div></div>`;
    const s=stageOf(p),wet=p.w&&p.w[s.st];return`<div class="vplot ${s.st>=4?'ready':''}"><img class="px" src="${plotArt(p.t,s.st)}" alt=""><b>${BERRY[p.t][1]}</b><span class="vnote">${STG[s.st]}${s.st<4?' &middot; '+fmtDur(s.left)+' left':''}</span>${barH(s.f*100,100,BERRY[p.t][2])}
     <span class="vnote">Waterings: ${(p.w||[]).filter(Boolean).length} / 4</span>${s.st>=4?`<button class="vbtn gold sm" data-act="harvest" data-i="${i}">Harvest</button>`:`<button class="vbtn sm" data-act="water" data-i="${i}" ${wet?'disabled':''}>${wet?'Watered':'Water'}</button>`}</div>`}).join('')}
   ${g.plots.length<6?`<div class="vplot buy"><b>New plot</b><span class="vnote">Grow more at once</span><button class="vbtn sm" data-act="buyPlot" ${G.money>=PLOT_COST[g.plots.length]?'':'disabled'}>Buy for ${fmt(PLOT_COST[g.plots.length])}</button></div>`:''}</div>
  <div class="vcard"><h3 class="vh3" style="margin-top:0">Seed stand</h3><table class="vt"><tr><th></th><th>Seed</th><th class="hm">Loved by</th><th class="n">Grows in</th><th class="n">You have</th><th></th></tr>${tier.map(t=>{const[id,n,,hrs,pr]=BERRY[t];return`<tr><td><img class="px" src="${durl('it'+id,ICON[id])}" alt=""></td><td><b>${n}</b></td><td class="hm">${TYPES[t]?TYPES[t][0]:t} creatures</td><td class="n">${hrs} h</td><td class="n">${g.seeds[t]||0} seeds &middot; ${bag[id]||0} berries</td><td class="n"><button class="vbtn sm" data-act="buySeed" data-t="${t}" ${G.money>=pr?'':'disabled'}>Buy (${pr})</button></td></tr>`}).join('')}</table></div>`};
AFTER.garden=()=>{clearInterval(UI.gdT);UI.gdT=setInterval(()=>{if(location.hash!=='#garden'){clearInterval(UI.gdT);return}render()},30000)};
ACT.plant=d=>{const g=GD(),i=+d.i;if(g.plots[i]||!(g.seeds[d.t]>0))return;g.seeds[d.t]--;g.plots[i]={t:d.t,at:Date.now(),w:[0,0,0,0]};sfx('ok');saveAcc();render()};
ACT.water=d=>{const p=GD().plots[+d.i];if(!p)return;const s=stageOf(p);if(s.st>=4||p.w[s.st])return;p.w[s.st]=1;p.at-=BERRY[p.t][3]*36e5*.05;sfx('blip');toast('Watered! It grows a little faster.');saveAcc();render()};
ACT.harvest=d=>{const g=GD(),i=+d.i,p=g.plots[i];if(!p||stageOf(p).st<4)return;const n=2+rnd(2)+p.w.filter(Boolean).length,id=BERRY[p.t][0],sd=1+(Math.random()<.5?1:0);
  bag[id]=(bag[id]||0)+n;g.seeds[p.t]=(g.seeds[p.t]||0)+sd;g.plots[i]=null;sfx('catch');toast(`Harvested ${n} ${ITEM[id].n}${n>1?'s':''} and ${sd} seed${sd>1?'s':''}!`,'gold');gainTXP(2);saveAcc();render()};
ACT.buySeed=d=>{const g=GD(),pr=BERRY[d.t][4];if(G.money<pr)return;G.money-=pr;g.seeds[d.t]=(g.seeds[d.t]||0)+1;sfx('ok');saveAcc();render()};
ACT.buyPlot=()=>{const g=GD(),pr=PLOT_COST[g.plots.length];if(g.plots.length>=6||G.money<pr)return;G.money-=pr;g.plots.push(null);sfx('ok');saveAcc();render()};
