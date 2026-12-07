/* ================= GAME CENTER: MONSTER LOTTERY ================= */
const LOT_COST=100,LOT_MAX=10,LOT_HOUR=18;
const LOT_PRIZE=[null,{c:50,t:'50 chips'},{c:300,t:'300 chips'},{c:2000,it:['sup',3],t:'2,000 chips + 3 Super Capsules'},{c:15000,it:['treat',3],t:'15,000 chips + 3 Level Treats'},{c:100000,it:['revive',5],t:'JACKPOT: 100,000 chips + 5 Revive Seeds'}];
/* draws: every Tuesday and Friday at 18:00 (local time) */
function lotNext(t=Date.now()){const d=new Date(t);d.setHours(LOT_HOUR,0,0,0);for(let i=0;i<8;i++){const x=new Date(d);x.setDate(d.getDate()+i);if((x.getDay()===2||x.getDay()===5)&&x.getTime()>t)return x}}
function lotPrev(t=Date.now()){const d=new Date(t);d.setHours(LOT_HOUR,0,0,0);for(let i=0;i<8;i++){const x=new Date(d);x.setDate(d.getDate()-i);if((x.getDay()===2||x.getDay()===5)&&x.getTime()<=t)return x}}
const lotId=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
const lotDate=id=>{const[y,m,d]=id.split('-').map(Number);return new Date(y,m-1,d,LOT_HOUR)};
function lotResult(id){let h=2166136261;for(const c of'verdant-lotto-'+id){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}
  const r=()=>{h^=h<<13;h>>>=0;h^=h>>>17;h^=h<<5;h>>>=0;return h/4294967296};const a=Array.from({length:50},(_,i)=>i+1);
  for(let i=49;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,5).sort((x,y)=>x-y)}
/* each of the 50 numbers is a monster stamp */
const LOT_SP=()=>{const base=DEX.filter(sp=>SP[sp]&&!SP[sp].legend);return Array.from({length:50},(_,i)=>base[i%base.length])};
const lotIc=n=>{const sp=LOT_SP()[n-1];return(G.seen[sp]||G.caught[sp])?imI(sp):imS(sp)};
const LS=()=>{G.lotto=G.lotto||{t:[],free:{},hist:[]};return G.lotto};
function lotSettle(){const L=LS(),now=Date.now();let won=[];
  for(const tk of L.t){if(tk.done||lotDate(tk.d).getTime()>now)continue;const res=lotResult(tk.d),m=tk.n.filter(x=>res.includes(x)).length;tk.done=1;tk.m=m;
    const p=LOT_PRIZE[m];if(p){G.chips=(G.chips||0)+p.c;if(p.it)bag[p.it[0]]=(bag[p.it[0]]||0)+p.it[1];won.push(`${m} match${m>1?'es':''}: ${p.t}`)}}
  const done=L.t.filter(t=>t.done);if(done.length>40){L.hist=(L.hist||[]).concat(done.slice(0,done.length-40)).slice(-20);L.t=L.t.filter(t=>!t.done).concat(done.slice(-40))}
  if(won.length){saveAcc();setTimeout(()=>{sfx('catch');toast('Lottery prize! '+won.join(' · '),'gold')},50)}else if(done.length)saveAcc()}
function fmtLeft(ms){const s=Math.max(0,Math.floor(ms/1000)),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);return(d?d+'d ':'')+h+'h '+String(m).padStart(2,'0')+'m'}
const ball=(n,hit,sm)=>`<span class="vball ${hit?'hit':''} ${sm?'sm':''}"><img class="px" src="${lotIc(n)}" alt=""><b>${n}</b></span>`;
PAGES['gc-lotto']=()=>{if(gate(GC_LV))return gate(GC_LV);lotSettle();const L=LS(),nx=lotNext(),id=lotId(nx),mine=L.t.filter(t=>t.d===id),free=!L.free[id],pick=UI.lotPick||[];
  const pv=lotPrev(),pid=lotId(pv),pres=lotResult(pid),ptk=L.t.filter(t=>t.d===pid);
  const wd=nx.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
  return gcHead('Monster Lottery','Draws every Tuesday and Friday at 18:00')+`<div class="vcard"><p style="margin:0">Pick <b>5 of the 50 monster stamps</b>. Each ticket costs <b>${LOT_COST} chips</b> &ndash; and your <b>first ticket for every draw is free!</b> Match more stamps to win bigger prizes. Up to ${LOT_MAX} tickets per draw.</p></div>
  <div class="vlotgrid"><div class="vcard"><h3 class="vh3" style="margin-top:0">Next draw: ${wd}, 18:00 <span class="vnote">(in <b data-lot="${nx.getTime()}">${fmtLeft(nx-Date.now())}</b>)</span></h3>
   <div class="vlotpick">${Array.from({length:50},(_,i)=>i+1).map(n=>`<button class="vball ${pick.includes(n)?'on':''}" data-act="lotTog" data-n="${n}" aria-pressed="${pick.includes(n)}" aria-label="Stamp ${n}"><img class="px" src="${lotIc(n)}" alt=""><b>${n}</b></button>`).join('')}</div>
   <p style="margin:10px 0 6px"><b>Your pick (${pick.length}/5):</b> ${pick.length?pick.slice().sort((a,b)=>a-b).map(n=>ball(n,0,1)).join(''):'<span class="vnote">tap 5 stamps</span>'}</p>
   <div class="vrow" style="flex-wrap:wrap"><button class="vbtn ghost sm" data-act="lotRand">Random pick</button><button class="vbtn ghost sm" data-act="lotClear">Clear</button>
    <button class="vbtn gold" data-act="lotBuy" ${pick.length===5&&mine.length<LOT_MAX?'':'disabled'}>${free?'Get FREE ticket':`Buy ticket (${LOT_COST} chips)`}</button>
    <button class="vbtn sm" data-act="lotQuick" ${mine.length<LOT_MAX?'':'disabled'}>${free?'Free random ticket':`Random ticket (${LOT_COST})`}</button></div>
   <h3 class="vh3">Your tickets for this draw (${mine.length}/${LOT_MAX})</h3>${mine.length?mine.map(t=>`<div class="vlotrow">${t.n.map(n=>ball(n,0,1)).join('')}${t.free?'<span class="vchip">free</span>':''}</div>`).join(''):'<p class="vnote">No tickets yet.</p>'}</div>
  <div class="vcard"><h3 class="vh3" style="margin-top:0">Last draw &middot; ${pv.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})}</h3><div class="vlotrow">${pres.map(n=>ball(n,1)).join('')}</div>
   ${ptk.length?`<h3 class="vh3">Your tickets</h3>${ptk.map(t=>`<div class="vlotrow">${t.n.map(n=>ball(n,pres.includes(n),1)).join('')}<b>${t.m||0} match${t.m===1?'':'es'}</b>${LOT_PRIZE[t.m]?` &middot; ${LOT_PRIZE[t.m].t}`:''}</div>`).join('')}`:'<p class="vnote">You had no tickets for this draw.</p>'}
   <table class="vt" style="margin-top:12px"><tr><th>Matches</th><th>Prize</th></tr>${[5,4,3,2,1].map(m=>`<tr><td>${m} stamp${m>1?'s':''}</td><td>${LOT_PRIZE[m].t}</td></tr>`).join('')}</table>
   <p class="vnote">Tickets played: ${fmt((G.gc||{}).lotto||0)}. Prizes are paid automatically after the draw.</p></div></div>`};
AFTER['gc-lotto']=()=>{const e=document.querySelector('[data-lot]');if(!e)return;const t=+e.dataset.lot;clearInterval(UI.lotTm);UI.lotTm=setInterval(()=>{if(!document.body.contains(e)){clearInterval(UI.lotTm);return}const l=t-Date.now();if(l<=0){clearInterval(UI.lotTm);render();return}e.textContent=fmtLeft(l)},20000)};
ACT.lotTog=d=>{const n=+d.n,p=UI.lotPick=UI.lotPick||[];const i=p.indexOf(n);if(i>=0)p.splice(i,1);else if(p.length<5)p.push(n);else return toast('You already picked 5 stamps.','bad');sfx('blip');render()};
ACT.lotClear=()=>{UI.lotPick=[];render()};
const lotRandom=()=>{const a=[];while(a.length<5){const n=1+rnd(50);if(!a.includes(n))a.push(n)}return a};
ACT.lotRand=()=>{UI.lotPick=lotRandom();sfx('blip');render()};
function lotIssue(nums){const L=LS(),id=lotId(lotNext()),mine=L.t.filter(t=>t.d===id);if(mine.length>=LOT_MAX){toast('You have the maximum number of tickets for this draw.','bad');return false}
  const free=!L.free[id];if(!free&&!spend(LOT_COST))return false;if(free)L.free[id]=1;
  L.t.push({d:id,n:nums.slice().sort((a,b)=>a-b),free:free?1:0});G.gc=G.gc||{};G.gc.lotto=(G.gc.lotto||0)+1;sfx('ok');saveAcc();render();toast(free?'Your free ticket is in! Good luck!':'Ticket bought! Good luck!','gold');return true}
ACT.lotBuy=()=>{const p=UI.lotPick||[];if(p.length!==5)return;UI.lotPick=[];if(!lotIssue(p)){UI.lotPick=p;render()}};
ACT.lotQuick=()=>lotIssue(lotRandom());
MACH.splice(4,0,['gc-lotto','Monster Lottery','Draws Tue & Fri','medal','#c08a20']);
