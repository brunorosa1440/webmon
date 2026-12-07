/* ================= EVOLUTION ================= */
function evoTargets(m){if(!SP[m.sp])return[];if(m.noEvo&&m.noEvo>=m.lv)return[];return(SP[m.sp].evo||[]).filter(e=>SP[e.to]&&m.lv>=e.lv)}
let EVOBG=null;
function drawEvo(t){if(!EVOBG){EVOBG=mkc(W,112);const g=EVOBG.getContext('2d');for(let y=0;y<112;y++){g.fillStyle=y%6<3?'#e6f6ee':'#d6eee4';g.fillRect(0,y,W,1)}g.fillStyle='#bfe2d4';for(let i=0;i<40;i++)g.fillRect((i*53)%W,(i*29)%112,2,2)}
  ctx.drawImage(EVOBG,0,0);const im=S.evo.img,bob=Math.round(Math.sin(t/300)*1.5);ctx.drawImage(im,W/2-32,22+bob)}
async function evoScene(m,to){
  boxOn('e',false);boxOn('p',false);S.enemy=S.player=S.trainer=S.foeTr=null;S.bars=false;S.balls=[];
  const a=SPR[m.sp],b=SPR[to],old=nm(m);S.evo={img:a.f};stopMusic();
  await say(`What? ${old} is evolving!`);
  TX.textContent='';const sp=document.createElement('span');sp.textContent='(Press B to stop it)';sp.style.opacity='.75';TX.appendChild(sp);
  let cancel=false;keyH=k=>{if(k==='b')cancel=true};clickH=null;
  const t0=performance.now(),dur=4200;let last=-1;
  while(!cancel){const el=performance.now()-t0;if(el>=dur)break;const per=420-360*(el/dur),ph=Math.floor(el/per)%2;S.evo.img=ph?b.wf:a.wf;if(ph!==last){last=ph;tone(ph?660:520,.06,'triangle',.05)}
    if(Math.random()<.3)P({x:W/2-28+rnd(56),y:90,vy:-40-rnd(40),c:Math.random()<.5?'#ffffff':'#ffd23f',s:2,life:700});await sleep(30)}
  keyH=null;
  if(cancel){S.evo.img=a.f;sfx('err');await say(`Huh? ${old} stopped evolving!`);m.noEvo=m.lv;S.evo=null;return false}
  S.flashC='#fff';S.flash=1;S.evo.img=b.f;await tween(600,p=>S.flash=1-p);S.flash=0;
  const o=m.mhp;m.sp=to;calc(m);m.hp=Math.min(m.mhp,m.hp+Math.max(0,m.mhp-o));G.seen[to]=1;G.caught[to]=1;delete m.noEvo;cry(to);sfx('catch');
  for(let i=0;i<16;i++){const ang=i/16*6.28;P({x:W/2,y:54,vx:Math.cos(ang)*80,vy:Math.sin(ang)*80,c:'#ffd23f',s:3,life:500})}
  await say(`Congratulations! Your ${old} evolved into ${SP[to].n}!`);
  for(const[l,id]of SP[to].learn)if(l===m.lv&&MV[id])await learn(m,id);
  S.evo=null;return true}
async function evolveParty(list){for(const m of list){const ev=evoTargets(m);if(!ev.length)continue;let to=ev[0].to;
  if(ev.length>1){S.evo={img:SPR[m.sp].f};await say(`${nm(m)} is ready to evolve! Into which form?`,'none');const c=$('choice');c.className='panel';
    const k=await menu(c,ev.map(e=>({label:SP[e.to].n.toUpperCase()})).concat([{label:"DON'T EVOLVE"}]),{cancel:true});c.className='panel hide';
    if(k<0||k>=ev.length){m.noEvo=m.lv;S.evo=null;continue}to=ev[k].to}
  await evoScene(m,to)}save()}
async function evolveStandalone(list){if(!list.some(m=>evoTargets(m).length))return;
  battleOn=true;$('bhead').textContent='Evolution';show('battle');document.body.style.overflow='hidden';fit();audio();S.bg=null;S.black=0;S.stripes=null;show('bottom');TX.textContent='';
  await evolveParty(list);await tween(300,p=>S.black=p);
  show('battle',false);document.body.style.overflow='';battleOn=false;keyH=clickH=null;S.evo=null;TX.textContent='';stopMusic();checkMedals();saveAcc();render()}
const _useOn2=ACT.useOn;ACT.useOn=d=>{const m=party[+d.i];_useOn2(d);if(ITEM[d.id].k==='treat'&&m)evolveStandalone([m])};

/* ================= REST HOUSE (timed) ================= */
const REST_FULL=30;
function restMs(m){const miss=(m.mhp-Math.max(0,m.hp))/m.mhp,pp=m.moves.some(s=>MV[s.id]&&s.pp<MV[s.id].pp)||!!m.status;if(miss<=0&&!pp)return 0;return Math.max(pp&&miss<.17?5:1,Math.round(REST_FULL*miss))*60000}
const restFrac=a=>clamp((Date.now()-a.job.start)/(a.job.end-a.job.start),0,1);
function restHp(a){return Math.floor(a.job.hp0+(a.m.mhp-a.job.hp0)*restFrac(a))}
function backFromRest(a){const arr=a.job.from==='party'&&party.length<6?party:G.box;a.m.st={atk:0,def:0};arr.push(a.m)}
function settleRest(){if(!G||!G.away)return;const now=Date.now();for(const a of G.away.slice())if(a.job.t==='rest'&&now>=a.job.end){a.m.hp=a.m.mhp;a.m.status=null;a.m.sleep=0;a.m.moves.forEach(s=>{if(MV[s.id])s.pp=MV[s.id].pp});G.away.splice(G.away.indexOf(a),1);backFromRest(a);toast(`${nm(a.m)} is fully rested!`)}}
const _render=render;render=function(){if(G&&!battleOn)settleRest();_render()};
PAGES.rest=()=>{G.away=G.away||[];const resting=G.away.filter(a=>a.job.t==='rest'),now=Date.now();const cand=[];party.forEach((m,i)=>{if(restMs(m))cand.push(['party',i,m])});G.box.forEach((m,i)=>{if(restMs(m))cand.push(['box',i,m])});
  return head('Rest House','A warm bed and a hot meal')+`<div class="vcard"><p style="margin:0">Leave tired creatures here to recover their HP and PP. A creature with no HP left needs <b>${REST_FULL} minutes</b> to recover fully; lightly hurt ones are quicker. Resting creatures can't battle or explore until they're back. Potions still heal instantly.</p></div>
   <h3 class="vh3">Resting now</h3>${resting.length?`<div class="vtrs">${resting.map(a=>{const hp=restHp(a);return`<div class="vtr"><img class="px" src="${imIm(a.m)}" alt=""><div style="flex:1;min-width:0"><b>${nm(a.m)}</b> Lv ${a.m.lv}<div class="vbar" style="margin:4px 0"><i class="${hpCls(hp,a.m)}" style="width:${hp/a.m.mhp*100}%"></i></div><span class="vnote">Fully rested in <b data-end="${a.job.end}">${fmtDur(a.job.end-now)}</b></span></div><button class="vbtn ghost sm" data-act="restBack" data-i="${G.away.indexOf(a)}">Take back now</button></div>`}).join('')}</div><p class="vnote">Taking a creature back early keeps only the HP it has recovered so far.</p>`:'<p>Nobody is resting right now.</p>'}
   <h3 class="vh3">Who needs a rest?</h3>${cand.length?`<table class="vt">${cand.map(([w,i,m])=>`<tr><td><img class="px" src="${imIm(m)}" alt=""></td><td><b>${nm(m)}</b> Lv ${m.lv}<br><span class="vnote">${w==='party'?'In your party':'In storage'} &middot; HP ${Math.max(0,m.hp)}/${m.mhp}</span></td><td style="width:28%">${hpb(m)}</td><td class="n">${Math.round(restMs(m)/60000)} min</td><td class="n"><button class="vbtn sm" data-act="restOne" data-w="${w}" data-i="${i}">Rest</button></td></tr>`).join('')}</table>
    ${cand.filter(c=>c[0]==='party').length>1?'<div style="margin-top:10px"><button class="vbtn gold" data-act="restParty">Rest the whole party</button></div>':''}`:'<p>All your creatures are in top shape!</p>'}`};
function startRest(w,i){const arr=w==='party'?party:G.box,m=arr[i];if(!m)return null;const ms=restMs(m);if(!ms)return null;arr.splice(i,1);const now=Date.now();G.away=G.away||[];G.away.push({m,job:{t:'rest',start:now,end:now+ms,hp0:Math.max(0,m.hp),from:w}});return m}
ACT.restOne=d=>{const m=startRest(d.w,+d.i);if(!m)return;sfx('heal');saveAcc();render();toast(`${nm(m)} is resting.`)};
ACT.restParty=()=>{let n=0;for(let i=party.length-1;i>=0;i--)if(startRest('party',i))n++;if(!n)return;sfx('heal');saveAcc();render();toast(`${n} creatures are resting.`)};
ACT.restBack=d=>{const a=G.away[+d.i];if(!a||a.job.t!=='rest')return;a.m.hp=restHp(a);G.away.splice(+d.i,1);backFromRest(a);saveAcc();render();toast(`${nm(a.m)} came back with ${a.m.hp}/${a.m.mhp} HP.`)};
const _party2=PAGES.party;PAGES.party=()=>{const r=(G.away||[]).filter(a=>a.job.t==='rest').length;return _party2()+(r?`<p class="vnote">${r} creature${r>1?'s are':' is'} resting at the <a href="#rest">Rest House</a>.</p>`:'')};
