/* ================= ACTIVITIES ================= */
Object.assign(ITEM,{
 berry:{n:'Sweet Berry',d:'Restores 15 HP. Grown at the ranch orchard.',k:'heal',v:15},
 treat:{n:'Level Treat',d:'A rare snack that raises a creature by one level.',k:'treat'},
 wool:{n:'Soft Wool',d:'Fluffy wool from the ranch mill. Sell it at the Item Shop.',k:'mat'},
 ore:{n:'Shiny Ore',d:'Glittering ore from the ranch mine. Sells well.',k:'mat'},
 pearl:{n:'Sea Pearl',d:'A rare pearl found on expeditions. Very valuable.',k:'mat'}});
const SELL={wool:40,ore:70,pearl:180,berry:15,cap:80,sup:240,pot:120,spot:280,revive:600,treat:400};
ICON.berry=pix(24,['#e84a7a','#ff9ab8','#5cc04a','#2f7a2a'],h=>{h.e(9,15,6,6,'#e84a7a');h.e(16,14,5,5,'#e84a7a');h.e(7,13,2,1.5,'#ff9ab8');h.e(15,12,1.5,1.2,'#ff9ab8');h.e(13,6,4,2,'#5cc04a',-.5);h.l([[12,10],[13,7]],'#2f7a2a',1.5)});
ICON.treat=pix(24,['#ffd23f','#e8a020','#e8602c','#ffffff'],h=>{h.p([[2,12],[7,8],[7,16]],'#e8602c');h.p([[22,12],[17,8],[17,16]],'#e8602c');h.e(12,12,7,5,'#e8a020');h.e(11,11,6,4,'#ffd23f');h.e(9,10,2,1,'#ffffff')});
ICON.wool=pix(24,['#f4f0e6','#c8c0b0','#ffffff'],h=>{h.e(8,14,5,5,'#c8c0b0');h.e(16,14,5,5,'#c8c0b0');h.e(12,10,6,5,'#c8c0b0');h.e(8,13,4,4,'#f4f0e6');h.e(16,13,4,4,'#f4f0e6');h.e(12,9,5,4,'#f4f0e6');h.e(10,8,2,1,'#ffffff')});
ICON.ore=pix(24,['#6b6257','#9a8f80','#ffd23f','#fff09a'],h=>{h.p([[3,18],[6,8],[13,5],[20,9],[21,18]],'#6b6257');h.p([[5,16],[7,9],[13,7],[18,10],[19,16]],'#9a8f80');h.r(9,11,2,2,'#ffd23f');h.r(14,13,2,2,'#ffd23f');h.r(12,9,1,1,'#fff09a')});
ICON.pearl=pix(24,['#e8a0b8','#c86a8a','#f4f0ff','#ffffff','#c8c0e0'],h=>{h.e(12,16,9,5,'#c86a8a');h.e(12,15,8,4,'#e8a0b8');h.e(12,11,5,5,'#c8c0e0');h.e(11,10,4.5,4.5,'#f4f0ff');h.e(10,9,1.5,1.5,'#ffffff')});
POCKETS[0].ids.push('berry');
bagTabs[0].ids.push('berry','treat');bagTabs.push({k:'mat',n:'Materials',ids:['wool','ore','pearl']});
ic('dice',['#f4f0e6','#c8c0b0','#e8602c','#1a1420'],h=>{h.r(2,4,10,10,'#c8c0b0');h.r(3,3,10,10,'#f4f0e6');h.r(5,5,2,2,'#e8602c');h.r(9,9,2,2,'#e8602c');h.r(7,7,2,2,'#1a1420')});
ic('compass',['#c89a20','#ffd23f','#f4f0e6','#e8402a','#2b3140'],h=>{h.e(8,8,7,7,'#c89a20');h.e(8,8,5.5,5.5,'#f4f0e6');h.p([[8,3],[10,8],[6,8]],'#e8402a');h.p([[8,13],[10,8],[6,8]],'#2b3140')});
ic('barn',['#c84a3a','#8a2a1a','#f4f0e6','#ffd23f'],h=>{h.p([[1,7],[8,1],[15,7]],'#8a2a1a');h.r(2,7,12,8,'#c84a3a');h.r(6,9,4,6,'#f4f0e6');h.r(7,10,2,5,'#ffd23f');h.l([[6,9],[10,15]],'#c84a3a',1);h.l([[10,9],[6,15]],'#c84a3a',1)});
ic('gavel',['#8a5a34','#b07848','#5a3a24','#ffd23f'],h=>{h.p([[3,5],[8,1],[11,4],[6,8]],'#b07848');h.l([[8,6],[14,12]],'#8a5a34',2.5);h.r(1,13,9,2,'#5a3a24');h.r(4,4,3,2,'#ffd23f')});
ic('globe',['#3a86e0','#5cc04a','#2a6ad0','#ffffff'],h=>{h.e(8,8,7,7,'#3a86e0');h.e(6,6,3,2.5,'#5cc04a');h.e(11,10,2.5,3,'#5cc04a');h.e(4,11,1.5,1.5,'#5cc04a');h.e(5,4,1.5,1,'#ffffff')});
ic('star',['#ffd23f','#e8a020','#fff09a'],h=>{const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?3:7;p.push([8+Math.cos(a)*r,8.5+Math.sin(a)*r])}h.p(p,'#ffd23f');h.e(7,6,1.5,1,'#fff09a')});
ic('chest',['#8a5a34','#b07848','#ffd23f','#5a3a24'],h=>{h.r(1,6,14,9,'#8a5a34');h.r(2,7,12,7,'#b07848');h.e(8,6,7,3,'#8a5a34');h.r(1,8,14,1,'#5a3a24');h.r(7,7,2,3,'#ffd23f')});
const COIN=[0,1].map(k=>pix(32,['#c89a20','#ffd23f','#fff09a','#7a5a00','#5cc04a','#3a86e0'],h=>{h.e(16,16,14,14,'#7a5a00');h.e(16,16,12.5,12.5,'#c89a20');h.e(15,15,11,11,'#ffd23f');h.e(11,10,3,2,'#fff09a');
  if(k===0){h.e(16,17,4,7,'#7a5a00',-.5);h.e(16,16,3,6,'#c89a20',-.5);h.l([[13,22],[19,11]],'#7a5a00',1)}else{for(let y=11;y<23;y+=4)h.l([[9,y],[13,y-2],[17,y],[21,y-2],[23,y]],'#7a5a00',1.5)}}).toDataURL());

/* shared helpers */
const fmtDur=ms=>{const s=Math.max(0,Math.ceil(ms/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
function levelSilent(m,g){const out=[];m.exp+=g;while(m.lv<100&&m.exp>=(m.lv+1)**3){const o=m.mhp;m.lv++;calc(m);m.hp=Math.min(m.mhp,m.hp+(m.mhp-o));out.push(`${nm(m)} grew to Lv. ${m.lv}!`);
  for(const[l,id]of SP[m.sp].learn)if(l===m.lv&&MV[id]&&!m.moves.some(s=>s.id===id)&&m.moves.length<4){m.moves.push({id,pp:MV[id].pp});out.push(`${nm(m)} learned ${MV[id].n}!`)}}return out}
const valueOf=(sp,lv)=>Math.round((40+lv*25)*(1+(255-(SP[sp]?SP[sp].cr:120))/100));
function giveMon(m){m.st={atk:0,def:0};G.seen[m.sp]=1;G.caught[m.sp]=1;if(party.length<6){party.push(m);return'party'}G.box.push(m);return'storage'}
function takeMon(w,i){return(w==='party'?party:G.box).splice(i,1)[0]}
const avgLv=()=>{const a=[...party,...G.box];return a.length?Math.round(a.reduce((s,m)=>s+m.lv,0)/a.length):5};
const NPCN=['Avery','Bea','Caio','Dina','Eli','Flor','Gus','Hana','Ines','Joel','Kira','Lulu','Mateo','Nina','Omar','Pia','Quim','Rosa','Tito','Vera'];
const gate=(lv,ttl)=>G.tlv>=lv?null:head('????????????','This place is still locked')+`<div class="vcard">Reach <b>trainer level ${lv}</b> to unlock this place (you are level ${G.tlv}).</div>`;
function pickMon(title,filter,cb,extra){const rows=[];party.forEach((m,i)=>{if(party.length>1&&filter(m))rows.push(['party',i,m])});G.box.forEach((m,i)=>{if(filter(m))rows.push(['box',i,m])});UI.pickCb=cb;
  modal(`<h2 class="vpx" style="margin:0 0 10px;color:var(--line)">${title}</h2>${rows.length?`<table class="vt">${rows.map(([w,i,m])=>`<tr><td><img class="px" src="${imI(m.sp)}" alt=""></td><td><b>${nm(m)}</b> Lv ${m.lv} ${chip(SP[m.sp].t)}<br><span class="vnote">${w==='party'?'In your party':'In storage'}${extra?' &middot; '+extra(m):''}</span></td><td class="n"><button class="vbtn sm" data-act="pick" data-w="${w}" data-i="${i}">Choose</button></td></tr>`).join('')}</table>`:'<p>No creature fits. Your party must keep at least one creature.</p>'}`)}
ACT.pick=d=>{const cb=UI.pickCb;UI.pickCb=null;closeModal();cb&&cb(d.w,+d.i)};
setInterval(()=>{if(!G)return;const now=Date.now();let due=false;document.querySelectorAll('[data-end]').forEach(el=>{const r=+el.dataset.end-now;if(r<=0){el.textContent='Done!';if(!el.dataset.done){el.dataset.done=1;due=true}}else el.textContent=fmtDur(r)});
  if(due&&!battleOn&&$('vmodal').classList.contains('hide')&&!busy)render()},1000);

/* bag: level treat + materials */
useModal=function(id){const it=ITEM[id];modal(`<h2 class="vpx" style="margin:0 0 10px;color:var(--line)">Use ${it.n} on&hellip;</h2><table class="vt">${party.map((m,i)=>{const ok=it.k==='treat'?m.lv<100:it.k==='revive'?m.hp<=0:(m.hp>0&&m.hp<m.mhp);
  return`<tr><td><img class="px" src="${imI(m.sp)}" alt=""></td><td><b>${nm(m)}</b> Lv ${m.lv}<br><span class="vnote">HP ${m.hp}/${m.mhp}</span></td><td style="width:35%">${hpb(m)}</td><td class="n"><button class="vbtn sm" data-act="useOn" data-id="${id}" data-i="${i}" ${ok?'':'disabled'}>Use</button></td></tr>`}).join('')}</table>`)};
const _useOn=ACT.useOn;ACT.useOn=d=>{const it=ITEM[d.id];if(it.k!=='treat')return _useOn(d);const m=party[+d.i];if(!m||!(bag[d.id]>0))return;bag[d.id]--;const msg=levelSilent(m,(m.lv+1)**3-m.exp);sfx('lvl');checkMedals();saveAcc();closeModal();render();msg.forEach(t=>toast(t,'gold'))};

/* shop: sell tab */
SHOPTABS.push({k:'sell',n:'Sell',ids:[]});
const _shop=PAGES.shop;PAGES.shop=()=>{if((UI.tab.shop||'daily')!=='sell')return _shop();const ids=Object.keys(SELL).filter(id=>(bag[id]||0)>0);
  return _shop().replace(/<div class="vtabbody">[\s\S]*<\/div>$/,`<div class="vtabbody"><p>Sell what you don't need. Materials from the ranch and expeditions sell for the most.</p>${ids.length?`<table class="vt"><tr><th></th><th>Item</th><th class="n">You have</th><th class="n">Pays</th><th></th></tr>${ids.map(id=>`<tr><td><img class="px" src="${durl('it'+id,ICON[id])}" alt=""></td><td><b>${ITEM[id].n}</b></td><td class="n">${bag[id]}</td><td class="n">${SELL[id]} <img class="px" src="${IC.coin}" alt="coins" style="width:14px;height:14px"></td><td class="n"><span class="vrow" style="justify-content:flex-end;gap:4px"><button class="vbtn ghost sm" data-act="sell" data-id="${id}" data-q="1">Sell 1</button><button class="vbtn ghost sm" data-act="sell" data-id="${id}" data-q="all">All</button></span></td></tr>`).join('')}</table>`:'<p>You have nothing to sell right now.</p>'}</div>`)};
ACT.sell=d=>{const have=bag[d.id]||0;const q=d.q==='all'?have:Math.min(1,have);if(!q)return;bag[d.id]-=q;const c=q*SELL[d.id];G.money+=c;sfx('ok');checkMedals();saveAcc();render();toast(`Sold ${q}× ${ITEM[d.id].n} for ${fmt(c)} coins.`)};

/* ---------- GAME CENTER ---------- */
const GC_LV=2;
const MACH=[['gc-flip','Coin Flip','Heads or tails?','coin','#3a5ac0'],['gc-hilo','Higher or Lower','Ride a lucky streak','dice','#b07040'],['gc-treasure','Treasure Hunt','Nine chests, one prize','chest','#6a4aa0'],['gc-slots','Lucky Slots','Spin the reels','star','#2a8a6a'],['gc-prizes','Prize Exchange','Trade chips for prizes','medal','#c84a5a']];
const gcHead=(t,s)=>head(t,s)+`<div class="vcard vrow" style="justify-content:space-between"><span><b>Game Chips:</b> ${fmt(G.chips||0)} <img class="px" src="${IC.star}" alt="" style="width:16px;height:16px;vertical-align:-3px"></span><a href="#gamecenter" class="vbtn ghost sm" style="display:inline-grid;place-items:center;text-decoration:none">&larr; Lobby</a></div>`;
PAGES.gamecenter=()=>gate(GC_LV)||head('Game Center','Feeling lucky?')+`<div class="vtalk"><div class="bub"><p><b>Welcome to the Mossbrook Game Center!</b> Swap your coins for <b>Game Chips</b> here in the lobby and play the machines. Chips can't be turned back into coins, but the Prize Exchange has some lovely things.</p>
  <p style="margin:0"><b>Your chips:</b> ${fmt(G.chips||0)} &middot; <b>Your coins:</b> ${fmt(G.money)} &middot; rate 1 coin = 1 chip</p>
  <form id="gcx" class="vrow" style="margin-top:10px"><input id="gcxIn" type="number" min="10" step="10" value="100" aria-label="Coins to exchange" style="width:110px;font:inherit;font-size:16px;padding:6px 8px;border:2px solid #9ab8b0;border-radius:8px;min-height:44px"><button class="vbtn" type="submit">Exchange</button></form></div><img class="px deco" src="${IC.dice}" alt="" style="width:120px;height:120px"></div>
  <div class="vmach">${MACH.map(([k,n,s,i,c])=>`<a href="#${k}" style="--c:${c}"><img class="px" src="${IC[i]}" alt=""><b class="vpx">${n}</b><small>${s}</small></a>`).join('')}</div>`;
AFTER.gamecenter=()=>{const f=$('gcx');if(f)f.onsubmit=e=>{e.preventDefault();const n=Math.floor(+$('gcxIn').value||0);if(n<10)return toast('Exchange at least 10 coins.','bad');if(n>G.money)return toast("You don't have that many coins.",'bad');G.money-=n;G.chips=(G.chips||0)+n;sfx('ok');saveAcc();render();toast(`You got ${fmt(n)} Game Chips!`,'gold')}};
const spend=n=>{if((G.chips||0)<n){toast('Not enough Game Chips. Exchange some coins in the lobby.','bad');return false}G.chips-=n;return true};
const betIn=(id,v)=>`<input id="${id}" type="number" min="10" max="2000" step="10" value="${v}" aria-label="Bet" style="width:110px;font:inherit;font-size:16px;padding:6px 8px;border:2px solid #9ab8b0;border-radius:8px;min-height:44px">`;
const readBet=id=>clamp(Math.floor(+($(id)||{}).value||0),0,2000);
/* coin flip */
PAGES['gc-flip']=()=>gate(GC_LV)||gcHead('Coin Flip','Heads or tails?')+`<div class="vcard" style="text-align:center"><p><b>Chance:</b> 50:50 &middot; <b>Prize:</b> bet &times; 2 &middot; <b>Bet:</b> 10&ndash;2,000 chips</p>
  <div class="vrow" style="justify-content:center;gap:24px"><label class="vcoinpick"><input type="radio" name="side" value="0" checked><img class="px" src="${COIN[0]}" alt=""><span>Heads</span></label><label class="vcoinpick"><input type="radio" name="side" value="1"><img class="px" src="${COIN[1]}" alt=""><span>Tails</span></label></div>
  <div id="flipArea" style="min-height:110px;display:grid;place-items:center"><img id="flipC" class="px" src="${COIN[UI.flipLast??0]}" alt="" style="width:96px;height:96px"></div>
  <div class="vrow" style="justify-content:center">${betIn('fBet',UI.fBet||50)}<button class="vbtn gold" data-act="flip">Flip the coin!</button></div><p class="vnote" id="flipMsg">${UI.flipMsg||''}</p><p class="vnote">You have flipped the coin ${fmt((G.gc||{}).flips||0)} times.</p></div>`;
ACT.flip=async()=>{if(busy)return;const bet=readBet('fBet');if(bet<10)return toast('Bet at least 10 chips.','bad');if(!spend(bet))return;busy=true;UI.fBet=bet;const side=+document.querySelector('input[name=side]:checked').value;
  const c=$('flipC');c.classList.add('vflip');sfx('throw');await sleep(1000);const r=rnd(2);G.gc=G.gc||{};G.gc.flips=(G.gc.flips||0)+1;UI.flipLast=r;
  if(r===side){G.chips+=bet*2;sfx('catch');UI.flipMsg=`It's ${r?'tails':'heads'}! You won ${fmt(bet*2)} chips!`}else{sfx('err');UI.flipMsg=`It's ${r?'tails':'heads'}. Better luck next time!`}
  saveAcc();busy=false;render()};
/* higher or lower */
const HL=[0,0.6,1,1.4,1.9,2.6,3.5,4.6,6,8,11];
PAGES['gc-hilo']=()=>{if(gate(GC_LV))return gate(GC_LV);const s=UI.hilo;
  return gcHead('Higher or Lower','Let me think of a number...')+`<div class="vcard"><p>I show you a number from 2 to 9. Then I think of another number from 1 to 10 that is <b>not</b> the same. Guess whether it is higher or lower! Cash out whenever you like &ndash; one wrong guess and the bet is gone.</p>
   <div class="vrow" style="align-items:flex-start;gap:20px"><table class="vt" style="width:auto"><tr><th>Correct</th><th class="n">Cash out</th></tr>${HL.slice(1).map((x,i)=>`<tr${s&&s.streak===i+1?' style="outline:2px solid var(--gold)"':''}><td>${i+1}</td><td class="n">${Math.round(x*100)}%</td></tr>`).join('')}</table>
   <div style="flex:1;min-width:200px;text-align:center">${s?`<div class="vnum vpx">${s.cur}</div><p>Streak: <b>${s.streak}</b> &middot; bet ${fmt(s.bet)} &middot; cash out now: <b>${fmt(Math.floor(s.bet*HL[Math.min(s.streak,10)]))}</b></p>
    <div class="vrow" style="justify-content:center"><button class="vbtn" data-act="hl" data-g="1">&uarr; Higher</button><button class="vbtn" data-act="hl" data-g="-1">&darr; Lower</button><button class="vbtn gold" data-act="hlOut" ${s.streak?'':'disabled'}>Cash out</button></div>`
    :`<div class="vnum vpx">?</div><div class="vrow" style="justify-content:center">${betIn('hBet',UI.hBet||100)}<button class="vbtn gold" data-act="hlStart">Start!</button></div>`}<p class="vnote">${UI.hlMsg||''}</p></div></div></div>`};
ACT.hlStart=()=>{const bet=readBet('hBet');if(bet<10)return toast('Bet at least 10 chips.','bad');if(!spend(bet))return;UI.hBet=bet;UI.hilo={bet,cur:2+rnd(8),streak:0};UI.hlMsg='';saveAcc();render()};
ACT.hl=d=>{const s=UI.hilo;if(!s)return;let n;do{n=1+rnd(10)}while(n===s.cur);const ok=d.g==='1'?n>s.cur:n<s.cur;
  if(ok){s.streak++;s.cur=n;sfx('blip');UI.hlMsg=`It was ${n}. Correct!`;if(s.streak>=10){ACT.hlOut();return}}else{sfx('err');UI.hlMsg=`It was ${n}. Wrong guess &ndash; you lose ${fmt(s.bet)} chips.`;UI.hilo=null}render()};
ACT.hlOut=()=>{const s=UI.hilo;if(!s||!s.streak)return;const w=Math.floor(s.bet*HL[Math.min(s.streak,10)]);G.chips+=w;UI.hilo=null;sfx('catch');UI.hlMsg=`You cashed out ${fmt(w)} chips after ${s.streak} correct guesses!`;saveAcc();render()};
/* treasure hunt */
const TH_COST=150,THP=[['chips',40,'1,000 Game Chips'],['sup',25,'3 Super Capsules'],['pearl',20,'2 Sea Pearls'],['treat',10,'1 Level Treat'],['revive',5,'2 Revive Seeds']];
PAGES['gc-treasure']=()=>{if(gate(GC_LV))return gate(GC_LV);const t=UI.th;
  return gcHead('Treasure Hunt','Decide wisely.')+`<div class="vcard"><p>Nine chests, and only one holds a super-special prize! Pick one and open it. The chance of choosing the right chest is 1 in 9.</p>
   ${t?`<div class="vchests">${Array.from({length:9},(_,i)=>`<button data-act="thPick" data-i="${i}" ${t.done?'disabled':''} class="${t.done?(i===t.win?'win':i===t.pick?'open':''):''}"><img class="px" src="${IC.chest}" alt="Chest ${i+1}"></button>`).join('')}</div><p style="text-align:center;font-weight:700">${t.msg||'Choose a chest!'}</p>${t.done?'<div style="text-align:center"><button class="vbtn gold" data-act="thStart">Play again ('+TH_COST+' chips)</button></div>':''}`
   :`<button class="vbtn gold" data-act="thStart" style="width:100%;font-size:20px;min-height:64px">Start (${TH_COST} chips)</button>`}
   <table class="vt" style="margin-top:14px"><tr><th>Prize</th><th class="n">Probability</th></tr>${THP.map(p=>`<tr><td>${p[2]}</td><td class="n">${p[1]}%</td></tr>`).join('')}</table><p class="vnote">You have opened ${fmt((G.gc||{}).chests||0)} chests.</p></div>`};
ACT.thStart=()=>{if(!spend(TH_COST))return;UI.th={win:rnd(9),done:false};saveAcc();render()};
ACT.thPick=d=>{const t=UI.th;if(!t||t.done)return;t.pick=+d.i;t.done=true;G.gc=G.gc||{};G.gc.chests=(G.gc.chests||0)+1;
  if(t.pick===t.win){let r=Math.random()*100,p=THP[0];for(const x of THP){if((r-=x[1])<0){p=x;break}}
    if(p[0]==='chips')G.chips+=1000;else{const q={sup:3,pearl:2,treat:1,revive:2}[p[0]];bag[p[0]]=(bag[p[0]]||0)+q}sfx('catch');t.msg=`Jackpot! You found ${p[2]}!`}
  else{sfx('err');t.msg='Empty! The prize was in the glowing chest.'}saveAcc();render()};
/* slots */
const SLS=['star','cap','emberkit','dropple','mossling','fluffin'];const slImg=s=>s==='star'?IC.star:s==='cap'?IC.party:imI(s);
PAGES['gc-slots']=()=>{if(gate(GC_LV))return gate(GC_LV);const r=UI.reels||['star','cap','emberkit'];
  return gcHead('Lucky Slots','Spin the reels')+`<div class="vcard" style="text-align:center"><div class="vslot">${r.map((s,i)=>`<div class="reel"><img id="reel${i}" class="px" src="${slImg(s)}" alt=""></div>`).join('')}</div>
   <div class="vrow" style="justify-content:center;margin-top:12px">${[10,50,100].map(b=>`<button class="vbtn ${b===(UI.sBet||10)?'':'ghost'} sm" data-act="slBet" data-b="${b}">${b} chips</button>`).join('')}<button class="vbtn gold" data-act="spin" style="min-width:140px">Spin!</button></div><p style="font-weight:700" id="slMsg">${UI.slMsg||''}</p>
   <table class="vt" style="max-width:360px;margin:0 auto"><tr><th>Line</th><th class="n">Pays</th></tr><tr><td>${[0,1,2].map(()=>`<img class="px" src="${IC.star}" alt="star">`).join('')}</td><td class="n">bet &times; 50</td></tr><tr><td>${[0,1,2].map(()=>`<img class="px" src="${IC.party}" alt="capsule">`).join('')}</td><td class="n">bet &times; 20</td></tr><tr><td>Three of the same creature</td><td class="n">bet &times; 8</td></tr><tr><td>Any two matching</td><td class="n">bet &times; 1</td></tr></table></div>`};
ACT.slBet=d=>{UI.sBet=+d.b;render()};
ACT.spin=async()=>{if(busy)return;const bet=UI.sBet||10;if(!spend(bet))return;busy=true;const res=[0,1,2].map(()=>SLS[rnd(6)]);const els=[0,1,2].map(i=>$('reel'+i));
  const t0=performance.now();await new Promise(ok=>{const iv=setInterval(()=>{const e=performance.now()-t0;els.forEach((el,i)=>{if(e<600+i*300)el.src=slImg(SLS[rnd(6)]);else el.src=slImg(res[i])});sfx('blip');if(e>1300){clearInterval(iv);ok()}},90)});
  UI.reels=res;let w=0;if(res[0]===res[1]&&res[1]===res[2])w=bet*(res[0]==='star'?50:res[0]==='cap'?20:8);else if(res[0]===res[1]||res[1]===res[2]||res[0]===res[2])w=bet;
  G.chips+=w;UI.slMsg=w>bet?`You won ${fmt(w)} chips!`:w?'A pair! You get your bet back.':'No luck this time.';sfx(w>bet?'catch':w?'ok':'err');saveAcc();busy=false;render()};
/* prizes */
const PRIZES=[{k:'treat',c:900},{k:'sup',c:250,q:1},{k:'revive',c:500},{k:'pearl',c:400},{sp:'puffnimbus',lv:10,c:2500},{sp:'gloomcap',lv:12,c:3000},{sp:'quartzling',lv:12,c:3500}];
PAGES['gc-prizes']=()=>gate(GC_LV)||gcHead('Prize Exchange','Trade your chips for prizes')+`<table class="vt"><tr><th></th><th>Prize</th><th class="n">Chips</th><th></th></tr>${PRIZES.map((p,i)=>`<tr><td><img class="px" src="${p.k?durl('it'+p.k,ICON[p.k]):imI(p.sp)}" alt=""></td><td><b>${p.k?ITEM[p.k].n:`${SP[p.sp].n} Lv ${p.lv}`}</b><br><span class="vnote">${p.k?ITEM[p.k].d:'A creature raised by the Game Center staff.'}</span></td><td class="n">${fmt(p.c)}</td><td class="n"><button class="vbtn sm" data-act="prize" data-i="${i}" ${(G.chips||0)>=p.c?'':'disabled'}>Get</button></td></tr>`).join('')}</table>`;
ACT.prize=d=>{const p=PRIZES[+d.i];if(!p||!spend(p.c))return;if(p.k){bag[p.k]=(bag[p.k]||0)+1;toast(`You got a ${ITEM[p.k].n}!`,'gold')}else{const m=mk(p.sp,p.lv);toast(`${nm(m)} joined your ${giveMon(m)}!`,'gold')}sfx('catch');checkMedals();saveAcc();render()};

/* ---------- EXPLORER RUMBLE (expeditions) ---------- */
const EXP_LV=3,DURS=[5,15,30,60,120,240,480];
const EXPS=[{id:'grove',n:'Silent Grove',kind:'woods',lv:3,loot:['berry','cap','treat'],bonus:['grass','shadow']},{id:'dunes',n:'Windy Dunes',kind:'shore',lv:5,loot:['berry','pearl','sup'],bonus:['water','wind']},
 {id:'mine',n:'Echo Mine',kind:'cave',lv:7,loot:['ore','revive','treat'],bonus:['rock','fire']},{id:'summit',n:'Cloud Summit',kind:'peak',lv:10,loot:['sup','pearl','treat'],bonus:['electric','wind','normal']}];
const expSlots=()=>Math.min(4,1+Math.floor(G.tlv/6));
const awayOf=t=>(G.away||[]).filter(a=>a.job.t===t);
PAGES.expeditions=()=>{if(gate(EXP_LV))return gate(EXP_LV);G.away=G.away||[];G.disc=G.disc||{};G.elv=G.elv||{};const act=awayOf('exp'),sel=UI.expMon,area=UI.expArea||'grove',dur=UI.expDur||15,now=Date.now();
  const card=a=>{const e=EXPS.find(x=>x.id===a.job.a),done=now>=a.job.end,pc=clamp((now-a.job.start)/(a.job.end-a.job.start),0,1)*100;
    return`<div class="vexp"><img class="px" src="${imI(a.m.sp)}" alt=""><div style="flex:1;min-width:0"><b>${nm(a.m)}</b> is exploring <b>${e.n}</b><div class="vbar xp" style="margin:4px 0"><i style="width:${pc}%"></i></div><span class="vnote">Returns in <span data-end="${a.job.end}">${done?'Done!':fmtDur(a.job.end-now)}</span> &middot; ${a.job.min} min</span></div><button class="vbtn ${done?'gold':'ghost'} sm" data-act="expCollect" data-i="${G.away.indexOf(a)}" ${done?'':'disabled'}>Retrieve</button></div>`};
  const m=sel?(sel.w==='party'?party:G.box)[sel.i]:null;
  return head('Explorer Rumble',"It's always fun to explore an area!")+`<div class="vcard"><h2 class="vpx">Expeditions &middot; ${act.length}/${expSlots()} slots</h2>${act.length?act.map(card).join(''):'<p style="margin:0">No creatures are out exploring. Send one below!</p>'}<p class="vnote" style="margin:8px 0 0">You get one more slot every 6 trainer levels (max 4). Creatures away on an expedition can't battle until they return.</p></div>
   <div class="vcard"><h2 class="vpx">Start a new mission</h2>
    <h3 class="vh3">1. Choose a creature</h3><div class="vrow">${m?`<img class="px" src="${imI(m.sp)}" alt="" style="width:48px;height:48px;background:var(--mint);border-radius:8px"><b>${nm(m)}</b> Lv ${m.lv} ${chip(SP[m.sp].t)}`:'<span class="vnote">No creature selected.</span>'}<button class="vbtn ghost sm" data-act="expPick">${m?'Change':'Choose a creature'}</button></div>
    <h3 class="vh3">2. Choose an area</h3><div class="vareas">${EXPS.map(e=>{const lock=G.tlv<e.lv;return lock?`<div class="varea lock"><div class="img" style="background:#34474d"></div><b>????????????</b><small>Trainer Lv ${e.lv}</small></div>`
      :`<label class="varea"><input type="radio" name="ea" value="${e.id}" ${e.id===area?'checked':''}><img class="px img" src="${durl('eb'+e.id,buildBg(e.kind))}" alt=""><b>${e.n}</b><small>Area level ${G.elv[e.id]||1} &middot; ${Math.floor(G.disc[e.id]||0)}% explored</small><small>Bonus: ${e.bonus.map(t=>TYPES[t][0].toLowerCase()).join(', ')}</small></label>`}).join('')}</div>
    <h3 class="vh3">3. Set a duration</h3><select id="eDur" aria-label="Duration" style="font:inherit;font-size:16px;padding:8px;border:2px solid #9ab8b0;border-radius:8px;min-height:44px">${DURS.map(x=>`<option value="${x}" ${x===dur?'selected':''}>${x<60?x+' minutes':x/60+' hour'+(x>60?'s':'')}</option>`).join('')}</select>
    <div style="margin-top:14px"><button class="vbtn gold" data-act="expStart" ${m&&act.length<expSlots()?'':'disabled'}>Start mission</button></div></div>`};
AFTER.expeditions=()=>{document.querySelectorAll('input[name=ea]').forEach(r=>r.onchange=()=>{UI.expArea=r.value});const d=$('eDur');if(d)d.onchange=()=>{UI.expDur=+d.value}};
ACT.expPick=()=>pickMon('Send which creature?',m=>m.hp>0,(w,i)=>{UI.expMon={w,i};render()});
ACT.expStart=()=>{const sel=UI.expMon;if(!sel)return;const e=EXPS.find(x=>x.id===(UI.expArea||'grove'));if(!e||G.tlv<e.lv)return;if(awayOf('exp').length>=expSlots())return toast('All expedition slots are busy.','bad');
  if(sel.w==='party'&&party.length<2)return toast('Your party must keep at least one creature.','bad');const m=takeMon(sel.w,sel.i);if(!m)return;const min=UI.expDur||15,now=Date.now();
  G.away.push({m,job:{t:'exp',a:e.id,min,start:now,end:now+min*60000}});UI.expMon=null;sfx('run');saveAcc();render();toast(`${nm(m)} set off for ${e.n}!`)};
ACT.expCollect=d=>{const a=G.away[+d.i];if(!a||a.job.t!=='exp'||Date.now()<a.job.end)return;const e=EXPS.find(x=>x.id===a.job.a),m=a.m,alv=G.elv[e.id]||1,bon=e.bonus.includes(SP[m.sp].t),mult=(bon?1.5:1)*(1+(alv-1)*.2),min=a.job.min;
  const coins=Math.round(min*(1.5+m.lv*.08)*mult*(.7+Math.random()*.6));const got={};for(let r=0;r<Math.floor(min/5);r++)if(Math.random()<.16*mult){const w=Math.random()*10,it=w<6?e.loot[0]:w<9?e.loot[1]:e.loot[2];got[it]=(got[it]||0)+1}
  const pct=+(min*.8*(bon?1.5:1)/alv).toFixed(1);G.disc[e.id]=(G.disc[e.id]||0)+pct;let up=false;while(G.disc[e.id]>=100){G.disc[e.id]-=100;G.elv[e.id]=(G.elv[e.id]||1)+1;up=true}
  const lv=levelSilent(m,Math.round(min*m.lv*.9*mult));G.money+=coins;for(const k in got)bag[k]=(bag[k]||0)+got[k];G.away.splice(+d.i,1);const whereTo=giveMon(m);gainTXP(Math.max(1,Math.round(min/15)));
  UI.resend={w:whereTo,a:e.id,min,uid:m};sfx('catch');checkMedals();saveAcc();render();
  modal(`<div style="text-align:center"><img class="px" src="${imF(m.sp)}" alt="" style="width:120px;height:120px"><p><b>${nm(m)}</b> explored <b>${e.n}</b> for ${min} minutes.<br>It discovered <b style="color:#2a8a3a">${pct}%</b> of a new place in this area.${up?`<br><b>${e.n} reached area level ${G.elv[e.id]}!</b>`:''}<br>It found <b>${fmt(coins)}</b> coins while exploring.</p>
   ${Object.keys(got).length?`<div class="vrow" style="justify-content:center">${Object.entries(got).map(([k,q])=>`<span class="vrow" style="gap:4px"><img class="px" src="${durl('it'+k,ICON[k])}" alt="" style="width:32px;height:32px">${q}&times; ${ITEM[k].n}</span>`).join('')}</div>`:'<p><b>It wasn\'t able to find any items.</b></p>'}${lv.map(t=>`<p style="margin:4px 0">${t}</p>`).join('')}
   <div class="vrow" style="justify-content:center;margin-top:10px"><button class="vbtn" data-act="expResend">Resend</button><button class="vbtn ghost" data-act="closeModal">Close</button></div></div>`)};
ACT.expResend=()=>{const r=UI.resend;closeModal();if(!r)return;const arr=r.w==='party'?party:G.box,i=arr.indexOf(r.uid);if(i<0)return;UI.expMon={w:r.w,i};UI.expArea=r.a;UI.expDur=r.min;ACT.expStart()};

/* ---------- BASE CAMP (Palworld-style work) ---------- */
const RANCH_LV=4,CAP_H=12;
Object.assign(ITEM,{wood:{n:'Wood',d:'Logs chopped at the Lumber Camp. Used for crafting and building.',k:'mat'},stone:{n:'Stone',d:'Rocks broken at the Quarry. Used for crafting and building.',k:'mat'},gold:{n:'Gold Nugget',d:'A shiny nugget from the Gold Mine. Valuable for crafting.',k:'mat'}});
Object.assign(SELL,{wood:6,stone:8,gold:90});bagTabs[bagTabs.length-1].ids.unshift('wood','stone','gold');
ICON.wood=pix(24,['#6a4224','#8a5a34','#c89a6a','#e8c890'],h=>{h.r(3,9,16,8,'#6a4224');h.r(3,10,16,6,'#8a5a34');h.e(19,13,3,4,'#c89a6a');h.e(19,13,1.5,2,'#e8c890');h.r(6,12,8,1,'#6a4224');h.r(4,4,14,5,'#6a4224');h.r(4,5,14,3,'#8a5a34');h.e(18,6.5,2,2.5,'#c89a6a')});
ICON.stone=pix(24,['#5a5650','#8a857c','#b4aea2','#d8d2c6'],h=>{h.p([[3,19],[5,10],[11,6],[18,8],[21,16],[17,20]],'#5a5650');h.p([[5,17],[7,10],[11,8],[17,10],[19,16],[16,18]],'#8a857c');h.p([[8,11],[11,9],[14,10],[10,13]],'#b4aea2');h.r(9,10,2,1,'#d8d2c6')});
ICON.gold=pix(24,['#a87a10','#e8b820','#ffd23f','#fff09a'],h=>{h.p([[4,17],[6,10],[12,6],[18,9],[20,16],[14,19]],'#a87a10');h.p([[6,15],[8,10],[12,8],[17,10],[18,15],[13,17]],'#e8b820');h.p([[9,11],[12,9],[15,11],[11,14]],'#ffd23f');h.r(10,10,2,1,'#fff09a')});
const STATIONS=[
 {id:'lumber',n:'Lumber Camp',job:'Chopping',skill:'chop',item:'wood',rate:4,d:'Creatures chop trees into logs.'},
 {id:'quarry',n:'Stone Quarry',job:'Mining',skill:'mine',item:'stone',rate:3.5,d:'Strong creatures break rocks into stone.'},
 {id:'goldmine',n:'Gold Mine',job:'Deep mining',skill:'gold',item:'gold',rate:.6,d:'Deep tunnels hide precious gold nuggets.',build:{wood:40,stone:40}},
 {id:'orchard',n:'Berry Farm',job:'Farming',skill:'farm',item:'berry',rate:3,d:'Grass and water creatures plant and water the berry fields.'},
 {id:'mill',n:'Wool Mill',job:'Spinning',skill:'spin',item:'wool',rate:1.6,d:'Fluffy and breezy creatures spin soft wool.',build:{wood:20,stone:10}},
 {id:'shed',n:'Capsule Workshop',job:'Crafting',skill:'craft',item:'cap',rate:.8,d:'Powered presses turn out fresh capsules.',build:{wood:30,stone:30,gold:3}}];
const RECIPES=[{out:'cap',q:1,need:{wood:2,stone:1}},{out:'sup',q:1,need:{stone:3,gold:1}},{out:'pot',q:1,need:{berry:4,wool:1}},{out:'spot',q:1,need:{berry:6,wool:2,gold:1}},{out:'revive',q:1,need:{berry:8,gold:2}},{out:'treat',q:1,need:{gold:5,berry:10}}];
const stOf=id=>{G.ranch=G.ranch||{};if(G.ranch.mine&&!G.ranch.quarry){G.ranch.quarry=G.ranch.mine;delete G.ranch.mine}(G.away||[]).forEach(a=>{if(a.job.t==='ranch'&&a.job.st==='mine')a.job.st='quarry'});
  const s=STATIONS.find(x=>x.id===id);return G.ranch[id]||(G.ranch[id]={last:Date.now(),carry:0,lvl:1,built:!s.build})};
const stLvl=id=>stOf(id).lvl||1,stMax=id=>Math.min(6,2+stLvl(id)),stMult=id=>1+.3*(stLvl(id)-1);
const workers=id=>(G.away||[]).filter(a=>a.job.t==='ranch'&&a.job.st===id);
const SKM=[.6,1,1.5,2,2.6];const skl=(m,k)=>workOf(m.sp)[k]||0;
const skTag=(k,l)=>`<span class="vskill"><img class="px" src="${IC['sk_'+k]}" alt="">${SKILLS[k]}${l!=null?' '+l:''}</span>`;
const perHour=id=>{const s=STATIONS.find(x=>x.id===id);return workers(id).reduce((t,a)=>t+s.rate*(1+a.m.lv/25)*SKM[Math.min(4,skl(a.m,s.skill))],0)*stMult(id)};
ic('sk_chop',['#6a4224','#9aa8b8','#d8e0e8','#5a6a80'],h=>{h.l([[4,14],[11,3]],'#6a4224',2);h.p([[9,2],[14,4],[13,9],[9,6]],'#9aa8b8');h.r(11,4,2,2,'#d8e0e8')});
ic('sk_mine',['#6a4224','#9aa8b8','#5a6a80'],h=>{h.l([[4,14],[11,5]],'#6a4224',2);h.p([[3,5],[8,2],[14,4],[15,7],[9,5]],'#9aa8b8')});
IC.sk_gold=durl('it'+'gold',ICON.gold);IC.sk_spin=durl('it'+'wool',ICON.wool);
ic('sk_farm',['#5cc04a','#2f7a2a','#8a5a34'],h=>{h.r(3,12,10,3,'#8a5a34');h.l([[8,12],[8,6]],'#2f7a2a',1.5);h.e(5,6,3,2,'#5cc04a',-.4);h.e(11,5,3,2,'#5cc04a',.4)});
ic('sk_craft',['#6a4224','#9aa8b8','#5a6a80'],h=>{h.l([[4,14],[9,8]],'#6a4224',2);h.p([[6,4],[12,2],[15,7],[10,10]],'#9aa8b8');h.r(9,4,2,2,'#5a6a80')});
function settle(id){const st=stOf(id),now=Date.now(),ph=perHour(id);st.carry=Math.min(ph*CAP_H,(st.carry||0)+ph*Math.max(0,now-st.last)/3.6e6);st.last=now;return st}
const upCost=l=>({wood:15*l,stone:10*l,...(l>=2?{gold:2*(l-1)}:{})});
const hasAll=need=>Object.entries(need).every(([k,v])=>(bag[k]||0)>=v);
const costTxt=need=>Object.entries(need).map(([k,v])=>`<span class="vcost ${(bag[k]||0)>=v?'':'no'}"><img class="px" src="${durl('it'+k,ICON[k])}" alt="">${v} ${ITEM[k].n}</span>`).join(' ');
const pay=need=>{for(const[k,v]of Object.entries(need))bag[k]-=v};
PAGES.ranch=()=>{if(gate(RANCH_LV))return gate(RANCH_LV);G.away=G.away||[];const mats=['wood','stone','gold','berry','wool'];
  return head('Base Camp','Put your creatures to work')+`<div class="vcard"><p style="margin:0 0 8px">Every species has its own work skills, from level 1 to 4. Assign creatures to stations that need one of their skills &ndash; a higher skill level means faster work. They work even while you're away, storing up to ${CAP_H} hours of output. Use what they make at the <b>Workbench</b> below, or to build and upgrade stations. Higher-level creatures work faster.</p>
   <div class="vrow">${mats.map(k=>`<span class="vcost"><img class="px" src="${durl('it'+k,ICON[k])}" alt="">${fmt(bag[k]||0)} ${ITEM[k].n}</span>`).join('')}</div></div>
   <div class="vst">${STATIONS.map(s=>{const st=settle(s.id);
    if(!st.built)return`<div class="vcard vlockst"><div class="vrow" style="justify-content:space-between"><h2 class="vpx" style="border:0;margin:0">${s.n}</h2><img class="px" src="${durl('it'+s.item,ICON[s.item])}" alt="" style="width:40px;height:40px;filter:grayscale(1);opacity:.6"></div><p class="vnote" style="margin:2px 0 8px">${s.d} Not built yet.</p><div class="vrow" style="margin-bottom:8px">${costTxt(s.build)}</div><button class="vbtn gold sm" data-act="rBuild" data-s="${s.id}" ${hasAll(s.build)?'':'disabled'}>Build</button></div>`;
    const w=workers(s.id),ready=Math.floor(st.carry),ph=perHour(s.id),lvl=stLvl(s.id),uc=upCost(lvl);
    return`<div class="vcard"><div class="vrow" style="justify-content:space-between"><h2 class="vpx" style="border:0;margin:0">${s.n} <small class="vnote">Lv ${lvl}</small></h2><img class="px" src="${durl('it'+s.item,ICON[s.item])}" alt="" style="width:40px;height:40px"></div><p class="vnote" style="margin:2px 0 8px">${s.d} Needs ${skTag(s.skill)}</p><div class="vrow" style="gap:2px;margin:-4px 0 8px">${DEX.filter(sp=>SP[sp]&&(workOf(sp)[s.skill]||0)>0&&(G.caught[sp]||G.seen[sp])).slice(0,8).map(sp=>`<img class="px" src="${imI(sp)}" alt="${escH(SP[sp].n)}" title="${escH(SP[sp].n)}: ${SKILLS[s.skill]} ${workOf(sp)[s.skill]}" style="width:28px;height:28px">`).join('')}</div>
     <div class="vrow" style="margin-bottom:8px">${w.map(a=>`<span class="vworker"><img class="px wbob" src="${imI(a.m.sp)}" alt=""><span>${nm(a.m)} Lv ${a.m.lv}<br><small style="font-weight:600">${SKILLS[s.skill]} ${skl(a.m,s.skill)}</small></span><button class="vbtn ghost sm" data-act="rCall" data-i="${G.away.indexOf(a)}" aria-label="Call back ${nm(a.m)}">&times;</button></span>`).join('')}${w.length<stMax(s.id)?`<button class="vbtn ghost sm" data-act="rAdd" data-s="${s.id}">+ Worker (${w.length}/${stMax(s.id)})</button>`:''}</div>
     <div class="vbar tx"><i style="width:${ph?st.carry/(ph*CAP_H)*100:0}%"></i></div><div class="vrow" style="justify-content:space-between;margin-top:6px"><span class="vnote">${ph?`${ph.toFixed(1)} ${ITEM[s.item].n} per hour`:'No workers yet'}</span><button class="vbtn ${ready?'gold':''} sm" data-act="rCollect" data-s="${s.id}" ${ready?'':'disabled'}>Collect ${ready}</button></div>
     ${lvl<5?`<details class="vup"><summary>Upgrade to Lv ${lvl+1} &middot; +1 worker slot, +30% speed</summary><div class="vrow" style="margin:6px 0">${costTxt(uc)}</div><button class="vbtn sm" data-act="rUp" data-s="${s.id}" ${hasAll(uc)?'':'disabled'}>Upgrade</button></details>`:'<p class="vnote" style="margin:8px 0 0">Max level</p>'}</div>`}).join('')}</div>
   <h3 class="vh3">Workbench</h3><table class="vt"><tr><th></th><th>Make</th><th>Needs</th><th></th></tr>${RECIPES.map((r,i)=>`<tr><td><img class="px" src="${durl('it'+r.out,ICON[r.out])}" alt=""></td><td><b>${ITEM[r.out].n}</b><br><span class="vnote">You have ${bag[r.out]||0}</span></td><td>${costTxt(r.need)}</td><td class="n"><span class="vrow" style="justify-content:flex-end;gap:4px"><button class="vbtn sm" data-act="craft" data-i="${i}" data-q="1" ${hasAll(r.need)?'':'disabled'}>Craft</button><button class="vbtn ghost sm" data-act="craft" data-i="${i}" data-q="5" ${hasAll(Object.fromEntries(Object.entries(r.need).map(([k,v])=>[k,v*5])))?'':'disabled'}>&times;5</button></span></td></tr>`).join('')}</table>`};
ACT.rAdd=d=>{const s=STATIONS.find(x=>x.id===d.s);pickMon(`Who can do ${s.job.toLowerCase()} at the ${s.n}?`,m=>skl(m,s.skill)>=1,(w,i)=>{if(workers(s.id).length>=stMax(s.id))return;settle(s.id);const m=takeMon(w,i);G.away=G.away||[];G.away.push({m,job:{t:'ranch',st:s.id,start:Date.now()}});saveAcc();render();toast(`${nm(m)} started ${s.job.toLowerCase()} at the ${s.n}.`)},m=>`${SKILLS[s.skill]} level ${skl(m,s.skill)}`)};
ACT.rCall=d=>{const a=G.away[+d.i];if(!a||a.job.t!=='ranch')return;settle(a.job.st);G.away.splice(+d.i,1);const hrs=(Date.now()-a.job.start)/3.6e6;const lv=levelSilent(a.m,Math.round(Math.min(hrs,24)*a.m.lv*4));giveMon(a.m);saveAcc();render();toast(`${nm(a.m)} came back from the base.`);lv.forEach(t=>toast(t,'gold'))};
ACT.rCollect=d=>{const s=STATIONS.find(x=>x.id===d.s),st=settle(s.id),n=Math.floor(st.carry);if(!n)return;st.carry-=n;bag[s.item]=(bag[s.item]||0)+n;gainTXP(Math.max(1,Math.floor(n/4)));sfx('ok');checkMedals();saveAcc();render();toast(`Collected ${n}× ${ITEM[s.item].n}!`,'gold')};
ACT.rBuild=d=>{const s=STATIONS.find(x=>x.id===d.s),st=stOf(s.id);if(st.built||!hasAll(s.build))return;pay(s.build);st.built=true;st.last=Date.now();sfx('lvl');gainTXP(15);saveAcc();render();toast(`You built the ${s.n}!`,'gold')};
ACT.rUp=d=>{const s=STATIONS.find(x=>x.id===d.s),st=settle(s.id),c=upCost(st.lvl||1);if((st.lvl||1)>=5||!hasAll(c))return;pay(c);st.lvl=(st.lvl||1)+1;sfx('lvl');gainTXP(10);saveAcc();render();toast(`${s.n} upgraded to Lv ${st.lvl}!`,'gold')};
ACT.craft=d=>{const r=RECIPES[+d.i],q=+d.q;const need=Object.fromEntries(Object.entries(r.need).map(([k,v])=>[k,v*q]));if(!hasAll(need))return;pay(need);bag[r.out]=(bag[r.out]||0)+r.q*q;sfx('ok');saveAcc();render();toast(`Crafted ${r.q*q}× ${ITEM[r.out].n}!`,'gold')};

/* ---------- AUCTION HOUSE (computer traders) ---------- */
const AUC_LV=5,AUC_WIN=2*3.6e6;
function aucSync(){const w=Math.floor(Date.now()/AUC_WIN);G.auc=G.auc||{};const A=G.auc;
  if(A.w!==w){(A.list||[]).forEach(l=>{if(l.top==='you'&&!l.sold){const m=mk(l.sp,l.lv);toast(`You won the auction for ${nm(m)}! It went to your ${giveMon(m)}.`,'gold')}});
    const R=mul(w*7919+[...(G.name||'')].reduce((a,c)=>a+c.charCodeAt(0),0)),pool=DEX.filter(sp=>SP[sp]),base=avgLv();
    A.w=w;A.list=Array.from({length:5},(_,i)=>{const sp=pool[Math.floor(R()*pool.length)],lv=clamp(base-3+Math.floor(R()*10),3,60),val=valueOf(sp,lv),has=R()<.5;
      return{id:w+'-'+i,sp,lv,val,seller:NPCN[Math.floor(R()*NPCN.length)],bid:Math.round(val*(has?.5:.35)),top:has?NPCN[Math.floor(R()*NPCN.length)]:'',instant:Math.round(val*1.6),ends:(w+1)*AUC_WIN,chk:Date.now()}})}
  const now=Date.now();(A.list||[]).forEach(l=>{if(l.top!=='you'||l.sold)return;const mins=Math.floor((Math.min(now,l.ends)-l.chk)/6e4);if(mins<1)return;l.chk+=mins*6e4;
    const p=l.bid<l.val?.06:l.bid<l.val*1.3?.015:.002;if(Math.random()<1-Math.pow(1-p,mins)){G.money+=l.mine;l.bid=Math.round(l.bid*1.08+10);l.top=NPCN[rnd(NPCN.length)];l.mine=0;toast(`You were outbid on ${SP[l.sp].n}! Your coins were returned.`,'bad')}});
  G.myAuc=G.myAuc||[];G.myAuc.forEach(a=>{if(a.done)return;const mins=Math.floor((Math.min(now,a.ends)-a.chk)/6e4);if(mins>=1){a.chk+=mins*6e4;const val=valueOf(a.m.sp,a.m.lv),cap=val*(1.1+Math.random()*.4);
      for(let k=0;k<mins;k++){const p=(a.bid||a.start)<=cap?.04:0;if(Math.random()>=p)continue;if(!a.bid&&a.start>cap)break;const nb=a.bid?Math.round(a.bid*1.07+5):a.start;if(nb>cap)break;a.bid=nb;a.bidder=NPCN[rnd(NPCN.length)]}}
    if(now>=a.ends){a.done=true;if(a.bid){G.money+=a.bid;toast(`${nm(a.m)} sold for ${fmt(a.bid)} coins to ${a.bidder}!`,'gold')}else{giveMon(a.m);toast(`Nobody bought ${nm(a.m)}. It came back to you.`)}}});
  G.myAuc=G.myAuc.filter(a=>!a.done)}
PAGES.auction=()=>{if(gate(AUC_LV))return gate(AUC_LV);aucSync();const A=G.auc,now=Date.now();saveAcc();
  return head('Auction House','Bid on creatures from other trainers')+`<p class="vnote">Trainers of Mossbrook list creatures here. When you bid, your coins are held until you are outbid (they come back) or the auction ends (the creature is yours). New lots arrive every 2 hours. <i>Test version: the other bidders are computer trainers.</i></p>
   <h3 class="vh3">Currently expiring auctions</h3><table class="vt vauc"><tr><th>Creature</th><th>Seller</th><th>Price</th><th class="n">Ends in</th></tr>${A.list.map(l=>`<tr><td style="text-align:center"><img class="px" src="${imF(l.sp)}" alt="" style="width:64px;height:64px"><br><b>${escH(SP[l.sp].n)}</b><br><span class="vnote">Level ${l.lv}</span></td><td>${l.seller}</td>
    <td>${l.sold?'<b>Sold</b>':`<b>Bid:</b> ${fmt(l.bid)} <img class="px" src="${IC.coin}" alt="coins" style="width:14px;height:14px"><br><span class="vnote">${l.top==='you'?'<b style="color:#2a8a3a">You are the top bidder</b>':l.top?'Top bidder: '+l.top:'Starting bid'}</span><br><b>Instant:</b> ${fmt(l.instant)}
     <div class="vrow" style="margin-top:6px;gap:4px"><button class="vbtn sm" data-act="aBid" data-id="${l.id}" ${l.top==='you'?'disabled':''}>Bid ${fmt(Math.round(l.bid*1.08+10))}</button><button class="vbtn ghost sm" data-act="aBuy" data-id="${l.id}">Buy now</button></div>`}</td><td class="n"><span data-end="${l.ends}">${fmtDur(l.ends-now)}</span></td></tr>`).join('')}</table>
   <h3 class="vh3">Your auctions</h3>${G.myAuc.length?`<table class="vt">${G.myAuc.map((a,i)=>`<tr><td><img class="px" src="${imI(a.m.sp)}" alt=""></td><td><b>${nm(a.m)}</b> Lv ${a.m.lv}</td><td>${a.bid?`Top bid: <b>${fmt(a.bid)}</b> by ${a.bidder}`:`Starting bid ${fmt(a.start)} &middot; no bids yet`}</td><td class="n"><span data-end="${a.ends}">${fmtDur(a.ends-now)}</span></td><td class="n">${a.bid?'':`<button class="vbtn ghost sm" data-act="aCancel" data-i="${i}">Cancel</button>`}</td></tr>`).join('')}</table>`:'<p>You haven\'t set up any auctions.</p>'}
   <div class="vcard"><h2 class="vpx">Set up an auction</h2><div class="vrow"><button class="vbtn ghost sm" data-act="aPick">${UI.aMon?'Change creature':'Choose a creature'}</button>${UI.aMon?(()=>{const m=(UI.aMon.w==='party'?party:G.box)[UI.aMon.i];return m?`<img class="px" src="${imI(m.sp)}" alt="" style="width:40px;height:40px"><b>${nm(m)}</b> Lv ${m.lv} <span class="vnote">(estimated value ${fmt(valueOf(m.sp,m.lv))})</span>`:''})():''}</div>
    <div class="vrow" style="margin-top:10px"><label>Starting bid <input id="aStart" type="number" min="10" value="${UI.aMon?Math.round(valueOf(((UI.aMon.w==='party'?party:G.box)[UI.aMon.i]||{sp:'fluffin'}).sp,((UI.aMon.w==='party'?party:G.box)[UI.aMon.i]||{lv:5}).lv)*.6):100}" style="width:110px;font:inherit;font-size:16px;padding:6px 8px;border:2px solid #9ab8b0;border-radius:8px;min-height:44px"></label>
    <select id="aDur" aria-label="Duration" style="font:inherit;font-size:16px;padding:8px;border:2px solid #9ab8b0;border-radius:8px;min-height:44px"><option value="30">30 minutes</option><option value="60" selected>1 hour</option><option value="180">3 hours</option><option value="360">6 hours</option></select>
    <button class="vbtn gold" data-act="aList" ${UI.aMon?'':'disabled'}>List it</button></div><p class="vnote">Price it near its value or below and someone will likely bid. If nobody bids, the creature comes back to you.</p></div>`};
ACT.aBid=d=>{aucSync();const l=G.auc.list.find(x=>x.id===d.id);if(!l||l.sold||l.top==='you'||Date.now()>=l.ends)return render();const nb=Math.round(l.bid*1.08+10);if(G.money<nb)return toast(`You need ${fmt(nb)} coins to bid.`,'bad');
  G.money-=nb;l.bid=nb;l.mine=nb;l.top='you';l.chk=Date.now();sfx('ok');saveAcc();render();toast(`You bid ${fmt(nb)} coins on ${SP[l.sp].n}.`)};
ACT.aBuy=d=>{aucSync();const l=G.auc.list.find(x=>x.id===d.id);if(!l||l.sold)return;const refund=l.top==='you'?l.mine:0;if(G.money+refund<l.instant)return toast(`You need ${fmt(l.instant)} coins.`,'bad');
  G.money+=refund;G.money-=l.instant;l.sold=true;l.top='';const m=mk(l.sp,l.lv);const w=giveMon(m);sfx('catch');checkMedals();saveAcc();render();toast(`You bought ${nm(m)}! It went to your ${w}.`,'gold')};
ACT.aPick=()=>pickMon('Auction which creature?',()=>true,(w,i)=>{UI.aMon={w,i};render()});
ACT.aList=()=>{const s=UI.aMon;if(!s)return;if(s.w==='party'&&party.length<2)return toast('Your party must keep at least one creature.','bad');const start=Math.max(10,Math.floor(+$('aStart').value||0)),dur=+$('aDur').value;const m=takeMon(s.w,s.i);if(!m)return;
  const now=Date.now();G.myAuc=G.myAuc||[];G.myAuc.push({m,start,ends:now+dur*6e4,chk:now,bid:0});UI.aMon=null;sfx('ok');saveAcc();render();toast(`${nm(m)} is up for auction!`)};
ACT.aCancel=d=>{const a=G.myAuc[+d.i];if(!a||a.bid)return;G.myAuc.splice(+d.i,1);giveMon(a.m);saveAcc();render();toast(`${nm(a.m)} was taken off the auction.`)};

/* ---------- TRADE STATION (computer traders) ---------- */
const TR_LV=6,TR_WIN=4*3.6e6;
function tradeSync(){const w=Math.floor(Date.now()/TR_WIN);G.trade=G.trade||{};const T=G.trade;
  if(T.w!==w){const R=mul(w*104729+7),reach=[...new Set(ZONES.filter(z=>G.tlv>=z.lv).flatMap(z=>z.pool.map(p=>p[0])))].filter(sp=>SP[sp]),all=DEX.filter(sp=>SP[sp]),base=avgLv();
    T.w=w;T.offers=Array.from({length:5},(_,i)=>({id:w+'-'+i,who:NPCN[Math.floor(R()*NPCN.length)],give:all[Math.floor(R()*all.length)],lv:clamp(base-2+Math.floor(R()*7),3,60),want:reach.length?reach[Math.floor(R()*reach.length)]:'fluffin',done:false}))}
  G.myTrades=G.myTrades||[]}
PAGES.trade=()=>{if(gate(TR_LV))return gate(TR_LV);tradeSync();const T=G.trade,now=Date.now();saveAcc();
  return head('Trade Station','Swap creatures with other trainers')+`<p class="vnote">Trainers post the creature they offer and the species they want in return. New offers every 4 hours. <i>Test version: the other trainers are computer players.</i></p>
   <h3 class="vh3">Public trades</h3><div class="vtrs">${T.offers.map(o=>`<div class="vtr"><img class="px" src="${imI(o.give)}" alt=""><div style="flex:1;min-width:0"><b>${o.who}</b> offers <b>${escH(SP[o.give].n)}</b> Lv ${o.lv}<br><span class="vnote">Wants: ${G.seen[o.want]||G.caught[o.want]?`<b>${escH(SP[o.want].n)}</b>`:'??????????'} (any level)</span></div>${o.done?'<b>Traded</b>':`<button class="vbtn sm" data-act="tOffer" data-id="${o.id}" ${[...party,...G.box].some(m=>m.sp===o.want)?'':'disabled'}>Trade</button>`}</div>`).join('')}</div>
   <h3 class="vh3">Your trade requests</h3>${G.myTrades.length?`<div class="vtrs">${G.myTrades.map((r,i)=>{const ready=now>=r.ready;return`<div class="vtr"><img class="px" src="${imI(r.m.sp)}" alt=""><div style="flex:1;min-width:0">You offer <b>${nm(r.m)}</b> Lv ${r.m.lv} for <b>${escH(SP[r.want].n)}</b><br><span class="vnote">${ready?`<b style="color:#2a8a3a">${r.who} accepted your trade!</b>`:'Waiting for a trainer to accept...'}</span></div>${ready?`<button class="vbtn gold sm" data-act="tClaim" data-i="${i}">Receive</button>`:`<button class="vbtn ghost sm" data-act="tCancel" data-i="${i}">Cancel</button>`}</div>`}).join('')}</div>`:'<p>You have no open trade requests.</p>'}
   <div class="vcard" style="margin-top:12px"><h2 class="vpx">Set up a new trade</h2><div class="vrow"><button class="vbtn ghost sm" data-act="tPick">${UI.tMon?'Change creature':'Choose what you offer'}</button>${UI.tMon?(()=>{const m=(UI.tMon.w==='party'?party:G.box)[UI.tMon.i];return m?`<img class="px" src="${imI(m.sp)}" alt="" style="width:40px;height:40px"><b>${nm(m)}</b> Lv ${m.lv}`:''})():''}</div>
    <div class="vrow" style="margin-top:10px"><label>You want <select id="tWant" style="font:inherit;font-size:16px;padding:8px;border:2px solid #9ab8b0;border-radius:8px;min-height:44px">${DEX.filter(sp=>SP[sp]&&(G.seen[sp]||G.caught[sp])).map(sp=>`<option value="${sp}">${escH(SP[sp].n)}</option>`).join('')}</select></label><button class="vbtn gold" data-act="tPost" ${UI.tMon?'':'disabled'}>Post trade</button></div><p class="vnote">You can ask for any species you have seen. A trainer usually answers within an hour.</p></div>`};
ACT.tOffer=d=>{tradeSync();const o=G.trade.offers.find(x=>x.id===d.id);if(!o||o.done)return;pickMon(`Give which ${SP[o.want].n}?`,m=>m.sp===o.want,(w,i)=>{const mine=takeMon(w,i);if(!mine)return;o.done=true;const got=mk(o.give,o.lv);const to=giveMon(got);sfx('catch');checkMedals();saveAcc();render();toast(`You traded ${nm(mine)} for ${nm(got)}! It went to your ${to}.`,'gold')})};
ACT.tPick=()=>pickMon('Offer which creature?',()=>true,(w,i)=>{UI.tMon={w,i};render()});
ACT.tPost=()=>{const s=UI.tMon;if(!s)return;if(s.w==='party'&&party.length<2)return toast('Your party must keep at least one creature.','bad');const want=$('tWant').value;if(!want)return;const m=takeMon(s.w,s.i);if(!m)return;
  G.myTrades=G.myTrades||[];G.myTrades.push({m,want,ready:Date.now()+(10+rnd(80))*6e4,who:NPCN[rnd(NPCN.length)]});UI.tMon=null;sfx('ok');saveAcc();render();toast('Your trade request is posted!')};
ACT.tCancel=d=>{const r=G.myTrades[+d.i];if(!r||Date.now()>=r.ready)return;G.myTrades.splice(+d.i,1);giveMon(r.m);saveAcc();render();toast(`${nm(r.m)} came back to you.`)};
ACT.tClaim=d=>{const r=G.myTrades[+d.i];if(!r||Date.now()<r.ready)return;G.myTrades.splice(+d.i,1);const got=mk(r.want,clamp(r.m.lv-2+rnd(5),2,100));const to=giveMon(got);sfx('catch');checkMedals();saveAcc();render();toast(`${r.who} sent you ${nm(got)} Lv ${got.lv}! It went to your ${to}.`,'gold')};

/* ---------- wiring ---------- */
const _townL=townL;townL=function(){const t=_townL();t.splice(5,0,['gamecenter','Game Center','dice',GC_LV],['expeditions','Explorer Rumble','compass',EXP_LV],['ranch','Base Camp','barn',RANCH_LV],['auction','Auction House','gavel',AUC_LV],['trade','Trade Station','globe',TR_LV]);return t};
const _group=group;group=function(r){if(r.startsWith('gc-')||['gamecenter','expeditions','ranch','auction','trade'].includes(r))return'town';return _group(r)};
const _sideHTML=sideHTML;sideHTML=function(gr,r){return _sideHTML(gr,r.startsWith('gc-')?'gamecenter':r)};
const _party=PAGES.party;PAGES.party=()=>{const a=(G.away||[]).filter(x=>x.job.t!=='rest').length,m=(G.myAuc||[]).length+(G.myTrades||[]).length;return _party()+(a||m?`<p class="vnote">${a?`${a} creature${a>1?'s are':' is'} away (<a href="#expeditions">expeditions</a> / <a href="#ranch">base camp</a>). `:''}${m?`${m} listed at the <a href="#auction">Auction House</a> or <a href="#trade">Trade Station</a>.`:''}</p>`:'')};

const _mmW=monModal;monModal=function(where,i){_mmW(where,i);const m=(where==='party'?party:G.box)[i];if(!m)return;const w=workOf(m.sp),ks=Object.keys(SKILLS).filter(k=>w[k]);const row=document.createElement('div');row.className='vrow';row.style.margin='10px 0 0';
  row.innerHTML='<b>Work skills:</b> '+(ks.length?ks.map(k=>skTag(k,w[k])).join(' '):'<span class="vnote">none</span>');const t=$('vmbody').querySelector('table.vt');t?t.after(row):$('vmbody').appendChild(row)};
