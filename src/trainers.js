/* ================= TRAINERS ================= */
const LOOKS=[
 {n:'Scout',hat:'beanie',hc:'#2fa3a0',hc2:'#1f6a6a',hc3:'#7fdcd0',hair:'#5a3a24',hs:'short',skin:'#f0c8a0',sk2:'#c89470',top:'#e8742a',top2:'#b04a14',pants:'#2c3a6a',bag:'#8a5a34'},
 {n:'Wanderer',hat:'cap',hc:'#7a4fd0',hc2:'#4a2a90',hc3:'#b098f0',hair:'#2a2030',hs:'long',skin:'#f4d0b0',sk2:'#d0a080',top:'#f0c830',top2:'#b08a10',pants:'#5a6070',bag:'#4a5ea0'},
 {n:'Breeze',hat:'none',hc:'#f07aa8',hc2:'#b04a78',hc3:'#ffc0d8',hair:'#f07aa8',hs:'pony',skin:'#d8a070',sk2:'#a87040',top:'#22a39a',top2:'#146a64',pants:'#e8e0d0',bag:'#e8602c'},
 {n:'Trailblazer',hat:'band',hc:'#e8602c',hc2:'#a83a14',hc3:'#ffa070',hair:'#1a1420',hs:'short',skin:'#8a5a3a',sk2:'#6a4028',top:'#4caa3c',top2:'#2a6a22',pants:'#6a4a2e',bag:'#c89a20'},
 {n:'Sunny',hat:'cap',hc:'#f4f0e6',hc2:'#c8c0b0',hc3:'#22a39a',hair:'#f0d060',hs:'short',skin:'#f8d8b8',sk2:'#d8a888',top:'#e85a6a',top2:'#a83040',pants:'#2c3a6a',bag:'#5a3a24'},
 {n:'Frost',hat:'beanie',hc:'#7a4fd0',hc2:'#4a2a90',hc3:'#d8c8ff',hair:'#3a6ad0',hs:'long',skin:'#f0c8a0',sk2:'#c89470',top:'#f4f0e6',top2:'#b8b0a0',pants:'#2a2a3a',bag:'#7a4fd0'},
 {n:'Ember',hat:'none',hc:'#d0602a',hc2:'#8a3a14',hc3:'#f09060',hair:'#d0602a',hs:'short',skin:'#f4d0b0',sk2:'#d0a080',top:'#3a86e0',top2:'#1f4a90',pants:'#b8a070',bag:'#8a5a34'},
 {n:'Moss',hat:'band',hc:'#22a39a',hc2:'#146a64',hc3:'#7fdcd0',hair:'#6a4a2e',hs:'pony',skin:'#6a4028',sk2:'#4a2a18',top:'#b098f0',top2:'#7a5ac0',pants:'#2c3a6a',bag:'#e8b820'},
 {n:'Hiker',hat:'cap',hc:'#6a8a3a',hc2:'#3a5a1a',hc3:'#9ab86a',hair:'#3a2a1e',hs:'short',skin:'#e0b088',sk2:'#b08058',top:'#9a6a3a',top2:'#6a4220',pants:'#4a4a5a',bag:'#c84a3a'},
 {n:'Sage',hat:'none',hc:'#e8e8f0',hc2:'#a8a8b8',hc3:'#ffffff',hair:'#e8e8f0',hs:'long',skin:'#f0c8a0',sk2:'#c89470',top:'#3a2a5a',top2:'#22163a',pants:'#3a2a5a',bag:'#ffd23f'}];
const lpal=L=>[...new Set([L.hc,L.hc2,L.hc3,L.hair,L.skin,L.sk2,L.top,L.top2,L.pants,L.bag,K,WH,'#3a2a1e','#f4f0e6'])];
function trFront(L){const hd=shade(L.hair,-.3),hl=shade(L.hair,.35),tp3=shade(L.top,.3),pn2=shade(L.pants,-.3),bg2=shade(L.bag,-.3);
 return pix(64,[...lpal(L),hd,hl,tp3,pn2,bg2,'#e86a6a','#5a3a2a'],h=>{
  if(L.hs==='long'){h.p([[21,12],[43,12],[45,36],[40,33],[24,33],[19,36]],hd);h.p([[23,13],[41,13],[42,32],[22,32]],L.hair)}
  if(L.hs==='pony'){h.e(44,24,4,10,hd,.3);h.e(43,23,3,8,L.hair,.3);h.r(40,15,4,3,L.hc2)}
  /* legs + shoes */
  h.r(24,46,7,12,L.pants);h.r(33,46,7,12,L.pants);h.r(29,46,2,12,pn2);h.r(38,46,2,12,pn2);h.r(31,46,2,6,pn2);
  h.p([[22,57],[31,57],[32,61],[21,61]],'#3a2a1e');h.p([[33,57],[42,57],[43,61],[32,61]],'#3a2a1e');h.r(23,57,4,1,'#5a3a2a');h.r(35,57,4,1,'#5a3a2a');h.r(21,60,11,1,'#f4f0e6');h.r(32,60,11,1,'#f4f0e6');
  /* arms */
  h.p([[18,28],[22,29],[21,44],[15,44]],L.top2);h.p([[46,28],[42,29],[43,44],[49,44]],L.top2);h.r(16,33,3,9,L.top);h.r(45,33,3,9,L.top);
  h.r(15,41,6,2,L.hc);h.r(43,41,6,2,L.hc);h.e(18,45.5,3,2.5,L.skin);h.e(46,45.5,3,2.5,L.skin);h.r(17,46,3,1,L.sk2);h.r(45,46,3,1,L.sk2);
  /* torso */
  h.p([[21,27],[43,27],[44,46],[20,46]],L.top);h.r(21,28,3,16,tp3);h.r(40,28,4,18,L.top2);
  h.r(20,43,24,3,pn2);h.r(30,43,4,3,'#c8c0b0');h.r(31,44,2,1,'#3a2a1e');
  h.p([[27,27],[32,32],[37,27]],L.top2);h.p([[28,27],[32,30],[36,27]],L.skin);h.r(31,30,2,12,L.top2);h.r(31,33,1,1,'#f4f0e6');h.r(31,37,1,1,'#f4f0e6');
  h.l([[22,28],[41,45]],bg2,3);h.l([[22,27],[41,44]],L.bag,1.5);h.r(29,34,4,4,'#9a9aa8');h.r(30,35,2,2,'#f4f0e6');
  /* head */
  h.r(29,24,6,4,L.sk2);h.e(32,18,9,9,L.skin);h.e(23,19,1.8,2.5,L.sk2);h.e(41,19,1.8,2.5,L.sk2);h.e(34,22,6,4,L.sk2);h.e(31,18,8,8,L.skin);
  h.e(32,12,10.5,6.5,hd);h.e(31.5,11,10,6,L.hair);h.p([[22,11],[25,11],[24,20],[22,19]],L.hair);h.p([[42,11],[39,11],[40,20],[42,19]],L.hair);
  h.p([[24,13],[29,13],[26,17]],L.hair);h.p([[29,13],[35,13],[31,16]],L.hair);h.p([[34,13],[40,13],[38,17]],L.hair);h.r(27,8,6,1,hl);h.r(25,10,3,1,hl);
  h.r(26,16,4,1,hd);h.r(34,16,4,1,hd);
  h.r(27,18,3,4,K);h.r(34,18,3,4,K);h.r(27,18,1,1,WH);h.r(34,18,1,1,WH);h.r(28,21,2,1,L.hc2);h.r(35,21,2,1,L.hc2);
  h.r(24,22,2,1,'#e86a6a');h.r(38,22,2,1,'#e86a6a');h.r(30,24,4,1,'#5a3a2a');h.r(31,25,2,1,'#e86a6a');
  if(L.hat==='beanie'){h.e(32,10,11.5,8,L.hc2);h.e(31,9,10,7,L.hc);h.r(26,5,3,6,shade(L.hc,.3));h.r(21,13,22,4,L.hc3);for(let x=22;x<43;x+=3)h.r(x,13,1,4,L.hc2);h.e(32,2,3.5,3,'#f4f0e6');h.r(31,1,1,1,WH)}
  if(L.hat==='cap'){h.e(32,10,10.5,7,L.hc2);h.e(31,9,9.5,6,L.hc);h.r(26,6,4,3,shade(L.hc,.3));h.p([[20,14],[44,14],[47,16],[18,16]],L.hc3);h.r(20,16,26,1,shade(L.hc3,-.35));h.e(32,9,3,2.5,L.hc3);h.r(31,3,2,2,L.hc2)}
  if(L.hat==='band'){h.r(22,11,20,3,L.hc);h.r(22,11,20,1,L.hc3);h.p([[41,12],[47,14],[46,20],[43,15]],L.hc2);h.p([[41,13],[45,19],[43,21]],L.hc)}},{outline:K})}
function trBack(L,fr){return pix(64,lpal(L),h=>{
  h.r(18,56,12,8,L.pants);h.r(34,56,12,8,L.pants);
  h.p([[15,31],[49,31],[51,60],[13,60]],L.top2);h.p([[17,29],[47,29],[48,57],[16,57]],L.top);
  h.r(10,32,8,21,L.top2);h.r(11,33,5,18,L.top);h.e(14,55,3.5,3.5,L.skin);
  if(fr===0){h.r(46,32,8,21,L.top2);h.r(48,33,5,18,L.top);h.e(50,55,3.5,3.5,L.skin)}
  if(fr===1){h.p([[45,33],[52,30],[60,15],[55,12]],L.top2);h.e(58,10,4,4,'#22a39a');h.r(54,9,8,2,K);h.e(56,14,3,3,L.skin)}
  if(fr===2){h.p([[45,33],[52,30],[60,26],[57,21]],L.top2);h.e(59,24,3.5,3.5,L.skin)}
  if(L.hs==='long')h.r(21,20,22,12,L.hair);
  h.r(21,33,22,20,shade(L.bag,-.3));h.r(22,34,20,17,L.bag);h.r(22,34,20,6,shade(L.bag,-.3));h.r(30,38,4,4,'#9a9aa8');h.r(24,45,16,5,shade(L.bag,-.3));
  h.r(20,30,3,10,shade(L.bag,-.3));h.r(41,30,3,10,shade(L.bag,-.3));
  h.r(28,24,8,5,L.sk2);h.e(32,18,12,10,L.hair);
  if(L.hs==='pony')h.e(32,29,3.5,7,L.hair);
  if(L.hat==='beanie'){h.e(32,13,12,10,L.hc2);h.e(31,11,10,7,L.hc);h.r(20,17,24,5,L.hc3);h.e(32,3,3.5,3.5,'#f4f0e6')}
  if(L.hat==='cap'){h.e(32,13,12,9,L.hc2);h.e(31,11,10,7,L.hc);h.r(28,20,8,2,L.hc3)}
  if(L.hat==='band'){h.r(20,15,24,4,L.hc);h.r(30,19,3,6,L.hc2);h.r(34,19,3,5,L.hc2)}},{outline:K})}
const TRF={},TRBK={};
const trF=i=>TRF[i]||(TRF[i]=trFront(LOOKS[i]||LOOKS[0]));
const trBs=i=>TRBK[i]||(TRBK[i]=[0,1,2].map(f=>trBack(LOOKS[i]||LOOKS[0],f)));
const trB=()=>trBs(G&&G.look!=null?G.look:0);
const trImg=i=>durl('trf'+i,trF(i));
function lookGrid(name,sel){return`<div class="vlooks">${LOOKS.slice(0,8).map((L,i)=>`<label><input type="radio" name="${name}" value="${i}" ${i===sel?'checked':''}><img class="px" src="${trImg(i)}" alt=""><span>${L.n}</span></label>`).join('')}</div>`}

const TRAINERS=[
 {id:'lia',z:'meadow',cls:'Camper',n:'Lia',look:2,team:[['fluffin',4],['gustling',5]],quote:'Aww, I really thought my bunny could win!'},
 {id:'otto',z:'meadow',cls:'Bug Fan',n:'Otto',look:3,team:[['buzzlet',5],['buzzlet',6]],quote:'My Buzzlets need more practice.'},
 {id:'nami',z:'shore',cls:'Swimmer',n:'Nami',look:4,team:[['dropple',8],['coralisk',9]],quote:'You made a big splash out there!'},
 {id:'rui',z:'shore',cls:'Kite Flyer',n:'Rui',look:6,team:[['gustling',8],['puffnimbus',9],['sparkern',9]],quote:'The wind was on your side today.'},
 {id:'ivo',z:'woods',cls:'Ranger',n:'Ivo',look:8,team:[['mossling',12],['gloomcap',12],['buzzlet',13]],quote:'You know these woods better than I thought.'},
 {id:'sela',z:'woods',cls:'Mystic',n:'Sela',look:9,team:[['shadeling',13],['gloomcap',14]],quote:'The shadows told me you would win...'},
 {id:'duda',z:'cave',cls:'Spelunker',n:'Duda',look:0,team:[['bouldo',15],['quartzling',16],['cindermole',16]],quote:'Rock solid battling, trainer!'},
 {id:'kai',z:'peak',cls:'Storm Chaser',n:'Kai',look:5,team:[['sparkern',20],['puffnimbus',21],['cindermole',21],['quartzling',22]],quote:'Now THAT was electrifying!'}];

/* in-battle helpers */
function drawBars(){const row=(x,y,list)=>{ctx.fillStyle='#2b3140';ctx.fillRect(x-4,y+9,6*11+6,2);ctx.fillStyle='#f8f4e3';ctx.fillRect(x-4,y+8,6*11+6,1);
  for(let i=0;i<6;i++){const m=list[i],cx=x+i*11;if(!m){ctx.strokeStyle='#2b3140';ctx.lineWidth=1;ctx.beginPath();ctx.arc(cx+4.5,y+4,3.5,0,7);ctx.stroke();continue}
    ctx.globalAlpha=m.hp>0?1:.3;ctx.drawImage(BALL.cap,cx,y,9,9);ctx.globalAlpha=1}};
  row(16,22,B.foes||[]);row(160,96,party)}
async function foeSend(w){const T=B.trainer;say(`${T.cls} ${T.n} sent out ${nm(w)}!`,'none');
  const b={img:BALL.cap,x:EP.x+60,y:EP.y-50,rot:0};S.balls=[b];sfx('throw');await tween(380,p=>{b.x=EP.x+60-60*p;b.y=EP.y-50+20*p-Math.sin(p*Math.PI)*16;b.rot=-p*8});
  S.balls=[];sfx('pop');burst(EP.x,EP.y-30,['#ffffff','#7fe8d8','#ffd23f'],16,80);G.seen[w.sp]=1;
  const v=vis(w,'e');v.scale=0;v.white=true;S.enemy=v;await tween(260,p=>v.scale=p);v.white=false;cry(w.sp);box('e',w);boxOn('e',true);await sleep(500)}
async function foeIntro(T,w){await say(`${T.cls} ${T.n} would like to battle!`);
  S.bars=false;sfx('run');await tween(420,p=>S.foeTr.x=EP.x-32+130*p);S.foeTr=null;await foeSend(w)}
async function foeWin(T){S.foeTr={img:trF(T.look),x:EP.x+98,y:EP.y-62};await tween(450,p=>S.foeTr.x=EP.x+98-130*p);
  await say(`You defeated ${T.cls} ${T.n}!`);await say(`“${T.quote}”`);B.coins=T.prize;G.money+=B.coins;sfx('ok');await say(`You got ${B.coins} coins for winning!`)}

/* zone trainers */
function zoneTrainers(z){const list=TRAINERS.filter(t=>t.z===z.id);if(!list.length||!G.starterGot)return'';const ok=party.some(m=>m.hp>0);
  return`<h3 class="vpx" style="margin:18px 0 8px;color:var(--line);font-size:22px">Trainers in this area</h3><div class="vtrs">${list.map(t=>{const n=(G.beaten||{})[t.id]||0;
    return`<div class="vtr"><img class="px" src="${trImg(t.look)}" alt=""><div style="flex:1;min-width:0"><b>${t.cls} ${t.n}</b><div class="balls">${t.team.map(()=>`<img class="px" src="${IC.party}" alt="">`).join('')}</div><span class="vnote">${n?`Beaten ${n}× · rematch pays half`:`Lv ${t.team[0][1]}–${t.team.at(-1)[1]} · not beaten yet`}</span></div><button class="vbtn sm ${n?'ghost':''}" data-act="challenge" data-t="${t.id}" ${ok?'':'disabled'}>${n?'Rematch':'Challenge'}</button></div>`}).join('')}</div>`}
async function challenge(tid){const T0=TRAINERS.find(t=>t.id===tid);if(!T0||busy)return;const z=ZONES.find(x=>x.id===T0.z);if(G.tlv<z.lv||!party.some(m=>m.hp>0))return;
  busy=true;G.beaten=G.beaten||{};const n=G.beaten[tid]||0,lvSum=T0.team.reduce((a,t)=>a+t[1],0),prize=Math.round(lvSum*(n?18:36));
  const res=await runBattle({trainer:{...T0,team:T0.team.map(([sp,lv])=>({sp,lv})),prize}},z.kind,`${z.n} · ${T0.cls} ${T0.n}`);G.stats.battles++;
  if(res.r==='win'){G.beaten[tid]=n+1;G.stats.wins++;const x=n?Math.round(lvSum/4):10+Math.round(lvSum/2);gainTXP(x);zlog(z.id,`You beat ${T0.cls} ${T0.n}! +${res.coins} coins, +${x} trainer points.`,'win');toast(`You beat ${T0.cls} ${T0.n}!`,'gold')}
  else zlog(z.id,`${T0.cls} ${T0.n} won this time. Rest your party at the Rest House.`,'bad');
  checkMedals();saveAcc();busy=false;render()}
