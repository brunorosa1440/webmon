/* ================= GYMS + LEAGUE ================= */
const GYMS=[
 {id:'g1',t:'normal',n:'Bram',badge:'Hearth',lv:2,look:27,team:[['fluffin',6],['fluffin',8]],quote:'Simple and steady... and still you beat me. Well earned!'},
 {id:'g2',t:'grass',n:'Fern',badge:'Sprout',lv:3,look:15,team:[['mossling',9],['mossling',10],['mossling',11]],quote:'You grew stronger right before my eyes.'},
 {id:'g3',t:'water',n:'Marin',badge:'Tide',lv:5,look:18,team:[['coralisk',12],['dropple',13],['coralisk',14]],quote:'The tide turned in your favor today.'},
 {id:'g4',t:'electric',n:'Volta',badge:'Spark',lv:7,look:42,team:[['buzzlet',14],['sparkern',15],['buzzlet',16],['sparkern',17]],quote:'Shocking! I did not see that coming.'},
 {id:'g5',t:'wind',n:'Skye',badge:'Gale',lv:9,look:8,team:[['gustling',17],['puffnimbus',18],['gustling',19],['puffnimbus',20]],quote:'You flew past every gust I threw at you.'},
 {id:'g6',t:'shadow',n:'Nox',badge:'Dusk',lv:11,look:23,team:[['gloomcap',19],['shadeling',20],['gloomcap',21],['shadeling',22]],quote:'Even the darkness could not hide from you.'},
 {id:'g7',t:'rock',n:'Petra',badge:'Crag',lv:13,look:7,team:[['bouldo',21],['quartzling',22],['bouldo',23],['quartzling',24]],quote:'You cracked my defense wide open.'},
 {id:'g8',t:'fire',n:'Ignis',badge:'Flare',lv:15,look:26,team:[['cindermole',23],['pyrolynx',24],['cindermole',25],['pyrolynx',26],['cindermole',27]],quote:'That fire in you is the real thing. Go to the Summit!'}];
const LEAGUE={lv:17,members:[
 {cls:'Elite Four',n:'Aurelio',look:9,team:[['bouldo',28],['quartzling',29],['sparkern',29],['cindermole',30]],quote:'Solid work. The next room will not be so kind.'},
 {cls:'Elite Four',n:'Mirela',look:5,team:[['coralisk',29],['cascadrop',30],['puffnimbus',30],['gustling',31]],quote:'Calm waters, strong currents... you handled both.'},
 {cls:'Elite Four',n:'Corvin',look:37,team:[['shadeling',30],['gloomcap',31],['shadeling',31],['gloomcap',32]],quote:'You walked through the dark without fear.'},
 {cls:'Elite Four',n:'Solange',look:31,team:[['buzzlet',31],['sparkern',32],['pyrolynx',32],['thornback',33]],quote:'Only the Champion stands between you and glory.'},
 {cls:'Champion',n:'Rhea',look:22,team:[['gustling',32],['quartzling',33],['cascadrop',33],['cindermole',34],['sparkern',34],['gloomcap',35]],quote:'A new Champion is born. Welcome to the Hall of Fame!'}]};
const GKIND={normal:'meadow',grass:'meadow',water:'shore',electric:'peak',wind:'peak',shadow:'woods',rock:'cave',fire:'cave'};
const BADGE={};GYMS.forEach((g,i)=>{const c=TYPES[g.t][1],d=shade(c,-.45),l=shade(c,.45);
  BADGE[g.id]=pix(16,[c,d,l,'#ffd23f','#ffffff'],h=>{const sh=[()=>h.e(8,8,6,6,c),()=>h.e(8,8,6,4,c,-.7),()=>h.p([[8,1],[13,10],[8,15],[3,10]],c),()=>h.p([[9,1],[3,9],[8,9],[6,15],[13,6],[8,6]],c),
    ()=>{h.e(8,8,6,6,c);h.e(10,6,3,3,l)},()=>{h.e(8,8,6,6,c);h.e(11,6,5,5,d)},()=>h.p([[8,1],[14,6],[12,14],[4,14],[2,6]],c),()=>h.p([[8,1],[13,9],[11,15],[5,15],[3,9],[6,5],[7,8]],c)][i];sh();h.e(6,5,1.5,1.2,'#ffffff')},{outline:d}).toDataURL()});
const leagueOK=()=>GYMS.every(g=>(G.badges||{})[g.id])&&G.tlv>=LEAGUE.lv;
function gymAvail(i){const g=GYMS[i];return G.starterGot&&G.tlv>=g.lv&&(i===0||(G.badges||{})[GYMS[i-1].id])}
const tteam=team=>team.map(([sp,lv])=>({sp,lv}));
PAGES.gyms=()=>{G.badges=G.badges||{};const own=GYMS.filter(g=>G.badges[g.id]).length;
  return head('Gym Hall','Eight leaders, eight badges')+`<div class="vcard"><h2 class="vpx">Badge case &middot; ${own}/8</h2><div class="vbadges">${GYMS.map(g=>`<span class="${G.badges[g.id]?'':'off'}" title="${G.badges[g.id]?g.badge+' Badge':'Not earned yet'}"><img class="px" src="${BADGE[g.id]}" alt="${G.badges[g.id]?g.badge+' Badge':'Badge not earned'}"><small>${G.badges[g.id]?g.badge:'?????'}</small></span>`).join('')}</div><p class="vnote" style="margin:8px 0 0">Beat the leaders in order. Each one opens at a minimum trainer level. With all eight badges you can enter the <a href="#league">Summit League</a>.</p></div>
   <div class="vtrs">${GYMS.map((g,i)=>{const won=G.badges[g.id],av=gymAvail(i),lvs=g.team.map(t=>t[1]);
     if(!won&&!av)return`<div class="vtr locked"><img class="px" src="${trImg(g.look)}" alt=""><div style="flex:1;min-width:0"><b>Leader ?????</b><div class="balls"><span class="vnote">? ? ?</span></div><span class="vnote">${G.tlv<g.lv?`Opens at trainer level ${g.lv}`:'Beat the previous leader first'}</span></div><img class="px" src="${BADGE[g.id]}" alt="" style="width:32px;height:32px;filter:brightness(0);opacity:.25"><button class="vbtn sm" disabled>Locked</button></div>`;
     return`<div class="vtr"><img class="px" src="${trImg(g.look)}" alt=""><div style="flex:1;min-width:0"><b>Leader ${g.n}</b> ${chip(g.t)}<div class="balls">${g.team.map(()=>`<img class="px" src="${IC.party}" alt="">`).join('')}</div><span class="vnote">${won?`${g.badge} Badge earned · rematch pays half`:av?`Lv ${lvs[0]}–${lvs.at(-1)} · reward: ${g.badge} Badge`:G.tlv<g.lv?`Opens at trainer level ${g.lv}`:`Beat Leader ${GYMS[i-1].n} first`}</span></div>
     <img class="px" src="${BADGE[g.id]}" alt="" style="width:32px;height:32px;${won?'':'filter:grayscale(1);opacity:.4'}"><button class="vbtn sm ${won?'ghost':'gold'}" data-act="gym" data-g="${g.id}" ${av&&party.some(m=>m.hp>0)?'':'disabled'}>${won?'Rematch':'Challenge'}</button></div>`}).join('')}</div>`};
async function gymBattle(id){const i=GYMS.findIndex(g=>g.id===id),g=GYMS[i];if(busy||!gymAvail(i)||!party.some(m=>m.hp>0))return;busy=true;G.badges=G.badges||{};
  const won=!!G.badges[id],lvSum=g.team.reduce((a,t)=>a+t[1],0),prize=Math.round(lvSum*(won?20:45));
  const res=await runBattle({trainer:{cls:'Leader',n:g.n,look:g.look,team:tteam(g.team),prize,quote:g.quote,smart:1}},GKIND[g.t],`Gym Hall · Leader ${g.n}`);G.stats.battles++;
  if(res.r==='win'){G.stats.wins++;if(!won){G.badges[id]=today();const x=30+i*10;gainTXP(x);sfx('catch');modal(`<div class="vmhead"><img class="px" src="${BADGE[id]}" alt="" style="width:128px;height:128px;background:var(--mint)"><div><h2 class="vpx" style="margin:0;font-size:30px;color:var(--line)">${g.badge} Badge!</h2><p>You defeated Leader ${g.n} and earned the <b>${g.badge} Badge</b>.</p><p>+${fmt(res.coins)} coins &middot; +${x} trainer points</p>${i<7?`<p class="vnote">Next: Leader ${GYMS[i+1].n} (${TYPES[GYMS[i+1].t][0].toLowerCase()} type), from trainer level ${GYMS[i+1].lv}.</p>`:'<p><b>You have all eight badges!</b> The Summit League awaits.</p>'}</div></div>`)}
    else{gainTXP(Math.round(lvSum/4));toast(`You beat Leader ${g.n} again!`)}}
  else toast(`Leader ${g.n} won this time. Train up and try again!`,'bad');
  checkMedals();saveAcc();busy=false;render();if(!won&&res.r==='win')show('vmodal')}

PAGES.league=()=>{const ok=leagueOK(),own=GYMS.filter(g=>(G.badges||{})[g.id]).length;
  return head('Summit League','Five battles, no rest in between')+`<div class="vcard"><p>Face the four members of the Elite Four and then the Champion, one after another. <b>Your party is not healed between battles</b> &ndash; only the items you use in battle can help. Lose once and the challenge starts over.</p>
   <p>Requirements: all 8 badges (${own}/8) and trainer level ${LEAGUE.lv} (you are ${G.tlv}).</p><button class="vbtn gold" data-act="league" ${ok&&party.some(m=>m.hp>0)?'':'disabled'}>Begin the challenge</button>${G.hof&&G.hof.length?`<p style="margin-bottom:0">Hall of Fame entries: <b>${G.hof.length}</b></p>`:''}</div>
   <div class="vtrs">${LEAGUE.members.map((m,i)=>`<div class="vtr ${ok||G.hof?'':'locked'}"><img class="px" src="${trImg(m.look)}" alt=""><div style="flex:1;min-width:0"><b>${ok||G.hof?`${m.cls} ${m.n}`:`${m.cls} ?????`}</b><div class="balls">${ok||G.hof?m.team.map(()=>`<img class="px" src="${IC.party}" alt="">`).join(''):'<span class="vnote">? ? ?</span>'}</div><span class="vnote">Battle ${i+1} of 5</span></div></div>`).join('')}</div>
   ${G.hof&&G.hof.length?`<div class="vcard" style="margin-top:16px"><h2 class="vpx">Hall of Fame</h2>${G.hof.slice(-3).reverse().map(h=>`<div class="vrow" style="margin-bottom:6px"><span class="vnote" style="width:90px">${h.d}</span>${h.team.map(sp=>SP[sp]?`<img class="px" src="${imI(sp)}" alt="${escH(SP[sp].n)}" style="width:40px;height:40px">`:'').join('')}</div>`).join('')}</div>`:''}`};
function waitChoice(html){return new Promise(res=>{UI.lg=res;modal(html)})}
async function leagueRun(){if(busy||!leagueOK())return;busy=true;
  for(let i=0;i<5;i++){const m=LEAGUE.members[i],lvSum=m.team.reduce((a,t)=>a+t[1],0);
    const res=await runBattle({trainer:{...m,team:tteam(m.team),prize:Math.round(lvSum*(i===4?80:50)),smart:1,noHeal:1}},['cave','shore','woods','peak','meadow'][i],`Summit League · ${m.cls} ${m.n}`);G.stats.battles++;
    if(res.r!=='win'){saveAcc();busy=false;render();toast(`${m.cls} ${m.n} won. The challenge starts over.`,'bad');return}
    G.stats.wins++;gainTXP(20+i*10);saveAcc();
    if(i<4){const next=LEAGUE.members[i+1];render();
      const go=await waitChoice(`<h2 class="vpx" style="margin:0 0 6px;color:var(--line)">${m.cls} ${m.n} defeated!</h2><p>Next up: <b>${next.cls}</b>. Your party is not healed between battles.</p><table class="vt">${party.map(x=>`<tr><td><img class="px" src="${imI(x.sp)}" alt=""></td><td><b>${nm(x)}</b> Lv ${x.lv}</td><td style="width:40%">${hpb(x)}</td><td class="n">${x.hp}/${x.mhp}</td></tr>`).join('')}</table><div class="vrow" style="margin-top:12px"><button class="vbtn gold" data-act="lgNext" ${party.some(x=>x.hp>0)?'':'disabled'}>Continue</button><button class="vbtn ghost" data-act="lgQuit">Give up</button></div>`);
      closeModal();if(!go){busy=false;render();toast('You left the Summit League.');return}}}
  G.hof=G.hof||[];G.hof.push({d:today(),team:party.map(m=>m.sp)});gainTXP(100);sfx('catch');checkMedals();saveAcc();busy=false;render();
  modal(`<div class="vmhead"><img class="px" src="${trImg(G.look)}" alt="" style="background:var(--mint)"><div><h2 class="vpx" style="margin:0;font-size:32px;color:var(--line)">Champion ${escH(G.name)}!</h2><p>You beat the Elite Four and Champion Rhea. Your team has been added to the Hall of Fame.</p><div class="vrow">${party.map(m=>`<img class="px" src="${imI(m.sp)}" alt="" style="width:40px;height:40px">`).join('')}</div></div></div>`)}
Object.assign(ACT,{gym:d=>gymBattle(d.g),league:()=>leagueRun(),lgNext:()=>{const f=UI.lg;UI.lg=null;f&&f(true)},lgQuit:()=>{const f=UI.lg;UI.lg=null;f&&f(false)}});
MEDALS.push({id:'badges',n:'Badge Master',d:'Earn all 8 gym badges.',ok:()=>GYMS.every(g=>(G.badges||{})[g.id])},{id:'champ',n:'Champion',d:'Win the Summit League.',ok:()=>!!(G.hof&&G.hof.length)});
