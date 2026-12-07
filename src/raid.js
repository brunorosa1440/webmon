/* ================= WEEKLY RAIDS ================= */
ic('raid',['#e8402a','#8a1a10','#ffd23f','#1a1420'],h=>{h.p([[8,1],[15,8],[8,15],[1,8]],'#8a1a10');h.p([[8,3],[13,8],[8,13],[3,8]],'#e8402a');h.r(7,5,2,4,'#ffd23f');h.r(7,10,2,2,'#ffd23f')});
const RAID_LV=5,RAID_HP=25000,RAID_HITS=20,RAID_CATCH=.15,RAID_BOSSLV=60;
const RAID_POOL=['terragolem','lanternox','cragmaw','plushare','pyrolynx','cascadrop','thornback','stonebrute','crestwing','ladhorn','honeywisp'];
const weekStart=(t=Date.now())=>{const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d};
const wkId=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function raidBossSp(id){const n=Math.floor(weekStart().getTime()/6048e5);const pool=RAID_POOL.filter(s=>SP[s]);
  if(n%4===3){const L=['aurexion','azuryth'].filter(s=>SP[s]);if(L.length)return L[(n>>2)%L.length]}return pool[hashS(id)%pool.length]}
function RD(){const w=weekStart(),id=wkId(w);if(!G.raid||G.raid.w!==id){const sp=raidBossSp(id),b=mk(sp,RAID_BOSSLV);
    G.raid={w:id,sp,shiny:hashS(id+G.name)%64===0,atk:b.atk,def:b.def,dmg:0,hits:{d:'',n:0},tries:0,caught:0,ms:{},log:[]}}
  const r=G.raid;if(r.hits.d!==today())r.hits={d:today(),n:0};return r}
/* the rest of the community wears the boss down through the week */
function npcDmg(r){const f=Math.min(1,(Date.now()-weekStart().getTime())/(6.5*864e5));return Math.round(RAID_HP*.72*(1-Math.pow(1-f,1.6)))}
const raidLeft=r=>Math.max(1,RAID_HP-npcDmg(r)-r.dmg);
const raidEnds=()=>weekStart().getTime()+6048e5;
function raidBoard(r){const c=CM(),f=npcDmg(r)/(RAID_HP*.72||1);const L=c.npcs.map(n=>({u:n.u,d:Math.round((hashS(n.u+r.w)%1000)/1000*n.tlv*95*f)})).filter(x=>x.d>0);
  L.push({u:G.name,d:r.dmg,me:1});return L.sort((a,b)=>b.d-a.d)}
const RMS=[[500,'2 Super Capsules',r=>{bag.sup=(bag.sup||0)+2}],[1500,'1 Level Treat',r=>{bag.treat=(bag.treat||0)+1}],[3000,'1,500 coins',r=>{G.money+=1500}],[6000,'2 Level Treats + 300 chips',r=>{bag.treat=(bag.treat||0)+2;G.chips=(G.chips||0)+300}]];
const catchTries=r=>Math.min(6,1+Math.floor(r.dmg/600));

COMML.push(['raid','Raid Den','raid']);
{const _g=group;group=function(r){return r==='raid'?'community':_g(r)}}

const raidCr=sp=>SP[sp].legend?30:Math.max(60,SP[sp].cr);
function raidBallOk(){const r=RD(),w=B.wild;if(r.caught)return'You already caught this raid boss!';if(w.hp/w.mhp>RAID_CATCH)return`${nm(w)} is too strong to catch! Weaken it below ${RAID_CATCH*100}% HP first.`;
  if(r.tries>=catchTries(r))return'You have no catch attempts left this week. Deal more damage to earn more!';r.tries++;return true}
PAGES.raid=()=>{if(G.tlv<RAID_LV)return head('Raid Den','Team up against a mighty creature')+`<div class="vcard"><p>The Raid Den opens at trainer level ${RAID_LV}.</p></div>`;
  const r=RD(),bs=SP[r.sp],left=raidLeft(r),pct=left/RAID_HP,canCatch=pct<=RAID_CATCH&&!r.caught,res=UI.raidRes;UI.raidRes=null;
  const hitsLeft=RAID_HITS-r.hits.n,board=raidBoard(r),pos=board.findIndex(x=>x.me)+1,alive=party.some(m=>m.hp>0);
  const bimg=r.shiny?durl('sh_f'+r.sp,shinySpr(r.sp).f):imF(r.sp);
  return head('Raid Den',`This week: ${bs.n}${bs.legend?' (LEGENDARY)':''} &middot; ends in ${fmtLeft(raidEnds()-Date.now())}`)+`<div class="vraid">
  <div class="vraidboss ${bs.legend?'leg':''}"><div class="vrbhead"><b class="vpx">${bs.n}${r.shiny?' &#9733;':''}</b><span class="vtype" style="background:${TYPES[bs.t][1]}">${TYPES[bs.t][0]}</span><span>Lv ${RAID_BOSSLV}</span></div>
   <div class="vrbart"><img class="px" src="${bimg}" alt="${bs.n}"></div>
   <div class="vrbhp"><span>HP</span><div class="vcbar big"><i style="width:${pct*100}%;background:${pct>.5?'#3cc04a':pct>RAID_CATCH?'#e8b820':'#e8402a'}"></i><em style="left:${RAID_CATCH*100}%" title="Catchable below this line"></em></div></div>
   <p class="vnote" style="margin:4px 0 0;text-align:center">${fmt(left)} / ${fmt(RAID_HP)} HP &middot; ${board.length} trainers have joined</p></div>
  <div>${res?`<div class="vflash ${res.bad?'bad':'ok'}">${res.msg.map(escH).join('<br>')}</div>`:''}
   <div class="vcard ${canCatch?'vleg':''}">${r.caught?`<h3 class="vh3" style="margin-top:0">You caught ${bs.n}!</h3><p style="margin:0">A new raid boss arrives on Monday. You can still attack to earn coins and damage rewards.</p>`:
    canCatch?`<h3 class="vh3" style="margin-top:0">${bs.n} is weak &ndash; catch it!</h3><p style="margin:0 0 4px">Enter the raid and throw capsules from your BAG. Catch attempts left this week: <b>${Math.max(0,catchTries(r)-r.tries)}</b>.</p>`:
    `<h3 class="vh3" style="margin-top:0">Fight the raid boss</h3><p style="margin:0 0 4px">Everyone attacks the same ${bs.n}. Its HP goes down as trainers fight it during the week. Below <b>${RAID_CATCH*100}% HP</b> it can be caught by trainers who helped.</p>`}
    <p style="margin:6px 0 10px">Attacks left today: <b>${hitsLeft}</b> / ${RAID_HITS} &middot; your catch attempts: ${catchTries(r)} (1 + 1 per 600 damage)</p>
    <button class="vbtn gold" data-act="raidGo" style="width:100%" ${(hitsLeft>0||canCatch&&r.tries<catchTries(r))&&alive&&left>0?'':'disabled'}>${canCatch&&!r.caught?'Enter the raid and catch it!':'Enter the raid'}</button>
    ${alive?'':'<p class="vnote">All your creatures have fainted. Let them recover at the <a href="#rest">Rest House</a>.</p>'}<p class="vnote" style="margin:8px 0 0">Each move you use costs one attack. Your creatures keep their damage after the raid. Attacks reset at midnight.</p></div>
   <div class="vcard"><h3 class="vh3" style="margin-top:0">Your damage: ${fmt(r.dmg)} <span class="vnote">(#${pos} of ${board.length})</span></h3>
    <table class="vt">${RMS.map(([n,t],i)=>`<tr><td>${fmt(n)} damage</td><td>${t}</td><td class="n">${r.ms[i]?'<span class="vnote">claimed</span>':`<button class="vbtn sm" data-act="raidMs" data-i="${i}" ${r.dmg>=n?'':'disabled'}>Claim</button>`}</td></tr>`).join('')}</table>
    <h3 class="vh3">Top raiders</h3><table class="vt">${board.slice(0,8).map((x,i)=>`<tr class="${x.me?'vme':''}"><td class="n">${i+1}</td><td>${escH(x.u)}${x.me?' (you)':''}</td><td class="n">${fmt(x.d)}</td></tr>`).join('')}${pos>8?`<tr class="vme"><td class="n">${pos}</td><td>${escH(G.name)} (you)</td><td class="n">${fmt(r.dmg)}</td></tr>`:''}</table></div></div></div>`};
ACT.raidGo=async()=>{const r=RD(),left=raidLeft(r);if(busy||left<=0||!party.some(m=>m.hp>0))return;const canCatch=left/RAID_HP<=RAID_CATCH&&!r.caught&&r.tries<catchTries(r);
  const turns=Math.max(canCatch?1:0,RAID_HITS-r.hits.n);if(turns<=0)return;busy=true;const bs=SP[r.sp];
  const res=await runBattle({sp:r.sp,lv:RAID_BOSSLV,raid:{hp:left,max:RAID_HP,atk:r.atk,def:Math.round(r.def*.5),shiny:r.shiny,turns,mult:10}},'peak',`Raid Den · ${bs.n}`);
  const X=B.raid||{used:0,dealt:0};r.hits.n=Math.min(RAID_HITS,r.hits.n+X.used);r.dmg+=X.dealt;const coins=Math.round(X.dealt/12);G.money+=coins;if(X.used)gainTXP(Math.ceil(X.used/5));G.stats.battles++;
  const msg=[`You dealt ${fmt(X.dealt)} damage to ${bs.n} in ${X.used} attack${X.used===1?'':'s'}. +${fmt(coins)} coins.`];
  if(res.r==='caught'){r.caught=1;const all=[...party,...G.box];const m=all.find(x=>x.raid);if(m){const n=mk(r.sp,bs.legend?45:40);n.shiny=r.shiny;Object.keys(m).forEach(k=>delete m[k]);Object.assign(m,n);m.st={atk:0,def:0}}
    gainTXP(30);msg.unshift(`You caught ${bs.n}!`)}
  else if(res.r==='lost')msg.push('Your team was defeated. Heal them at the Rest House before the next raid.');
  if(raidLeft(r)/RAID_HP<=RAID_CATCH&&!r.caught)msg.push(`${bs.n} is weak enough to catch now!`);
  UI.raidRes={msg,bad:res.r==='lost'};checkMedals();busy=false;saveAcc();render()};
ACT.raidMs=d=>{const r=RD(),i=+d.i;if(r.ms[i]||r.dmg<RMS[i][0])return;r.ms[i]=1;RMS[i][2](r);sfx('lvl');toast('Raid reward: '+RMS[i][1]+'!','gold');saveAcc();render()};
