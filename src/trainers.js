/* ================= TRAINERS ================= */
const LOOKS=TRIMG;
function trCanvas(L,flip){const c=mkc(64,64),g=c.getContext('2d'),im=g.createImageData(64,64),P=L.p.map(hex);
  for(let i=0;i<4096;i++){const k=L.f.charCodeAt(i)-97;if(k<0)continue;const p=P[k],x=i%64,y=i>>6,j=(y*64+(flip?63-x:x))*4;im.data[j]=p[0];im.data[j+1]=p[1];im.data[j+2]=p[2];im.data[j+3]=255}
  g.putImageData(im,0,0);return c}
function trFront(L){return trCanvas(L,false)}
/* the player is seen from the side in battle: the same sprite, turned to face the foe */
function trBack(L,fr){return trCanvas(L,true)}
const TRF={},TRBK={};
const trF=i=>TRF[i]||(TRF[i]=trFront(LOOKS[i]||LOOKS[0]));
const trBs=i=>TRBK[i]||(TRBK[i]=[0,1,2].map(f=>trBack(LOOKS[i]||LOOKS[0],f)));
const trB=()=>trBs(G&&G.look!=null?G.look:0);
const trImg=i=>durl('trf'+i,trF(i));
function lookGrid(name,sel){return`<div class="vlooks">${LOOKS.map((L,i)=>`<label><input type="radio" name="${name}" value="${i}" ${i===sel?'checked':''}><img class="px" src="${trImg(i)}" alt=""><span>${L.n}</span></label>`).join('')}</div>`}

const TRAINERS=[
 {id:'lia',z:'meadow',cls:'Camper',n:'Lia',look:28,team:[['fluffin',4],['gustling',5]],quote:'Aww, I really thought my bunny could win!'},
 {id:'otto',z:'meadow',cls:'Bug Fan',n:'Otto',look:17,team:[['buzzlet',5],['buzzlet',6]],quote:'My Buzzlets need more practice.'},
 {id:'nami',z:'shore',cls:'Swimmer',n:'Nami',look:18,team:[['dropple',8],['coralisk',9]],quote:'You made a big splash out there!'},
 {id:'rui',z:'shore',cls:'Kite Flyer',n:'Rui',look:14,team:[['gustling',8],['puffnimbus',9],['sparkern',9]],quote:'The wind was on your side today.'},
 {id:'ivo',z:'woods',cls:'Ranger',n:'Ivo',look:7,team:[['mossling',12],['gloomcap',12],['buzzlet',13]],quote:'You know these woods better than I thought.'},
 {id:'sela',z:'woods',cls:'Mystic',n:'Sela',look:23,team:[['shadeling',13],['gloomcap',14]],quote:'The shadows told me you would win...'},
 {id:'duda',z:'cave',cls:'Spelunker',n:'Duda',look:6,team:[['bouldo',15],['quartzling',16],['cindermole',16]],quote:'Rock solid battling, trainer!'},
 {id:'kai',z:'peak',cls:'Storm Chaser',n:'Kai',look:20,team:[['sparkern',20],['puffnimbus',21],['cindermole',21],['quartzling',22]],quote:'Now THAT was electrifying!'}];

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
