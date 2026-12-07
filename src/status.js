/* ================= STATUS CONDITIONS ================= */
const STN={brn:['BRN','#e8602c','burned'],par:['PAR','#c8a000','paralyzed'],slp:['SLP','#6a7a8a','asleep'],psn:['PSN','#9c4fc0','poisoned']};
const IMMUNE={brn:'fire',par:'electric',psn:'shadow'};
Object.assign(MV.cinder,{st:'brn',sc:10});Object.assign(MV.blaze,{st:'brn',sc:20});Object.assign(MV.zap,{st:'par',sc:10});Object.assign(MV.storm,{st:'par',sc:20});
Object.assign(MV.lick,{st:'par',sc:30});Object.assign(MV.terror,{st:'slp',sc:10});
Object.assign(MV,{spores:{n:'Sleep Spores',t:'grass',p:0,a:75,pp:15,st:'slp'},staticwave:{n:'Static Wave',t:'electric',p:0,a:90,pp:20,st:'par'},toxicmist:{n:'Toxic Mist',t:'shadow',p:0,a:85,pp:20,st:'psn'},
 glare:{n:'Searing Glow',t:'fire',p:0,a:85,pp:15,st:'brn'},venomfang:{n:'Venom Fang',t:'shadow',p:50,a:100,pp:20,st:'psn',sc:30}});
for(const[sp,lv,id]of[['mossling',8,'spores'],['thornback',8,'spores'],['sparkern',12,'staticwave'],['buzzlet',13,'staticwave'],['gloomcap',6,'toxicmist'],['gloomcap',15,'venomfang'],['shadeling',14,'venomfang'],['emberkit',14,'glare'],['pyrolynx',14,'glare'],['cindermole',16,'glare']])
  if(SP[sp]){SP[sp].learn.push([lv,id]);SP[sp].learn.sort((a,b)=>a[0]-b[0])}
ITEM.cure={n:'Cure Herb',d:'Heals burns, poison, sleep and paralysis.',k:'cure'};
ICON.cure=pix(24,['#2f7a2a','#5cc04a','#a8f07a','#f4f0e6','#8a5a34'],h=>{h.l([[12,21],[12,8]],'#2f7a2a',2);h.e(8,10,5,3,'#5cc04a',-.6);h.e(16,8,5,3,'#5cc04a',.6);h.e(9,15,4,2.5,'#5cc04a',-.5);h.e(15,14,4,2.5,'#5cc04a',.5);h.e(7,9,2,1,'#a8f07a');h.r(9,20,7,2,'#8a5a34')});
POCKETS[0].ids.push('cure');
function stTag(w,m){const b=$(w==='e'?'eBox':'pBox');let t=b.querySelector('.stt');if(!t){t=document.createElement('span');t.className='stt';b.querySelector('.row').insertBefore(t,b.querySelector('.lv'))}
  if(m&&m.status&&m.hp>0){t.textContent=STN[m.status][0];t.style.background=STN[m.status][1];t.style.display=''}else t.style.display='none'}
const effSpd=m=>m.spd*(m.status==='par'?.5:1);
async function inflict(m,st,label,toPlayer,direct){if(m.hp<=0)return;
  if(m.status){if(direct)await say(`${label} is already ${STN[m.status][2]}!`,'auto');return}
  if(IMMUNE[st]===SP[m.sp].t){if(direct)await say(`It doesn't affect ${lower(label)}...`,'auto');return}
  m.status=st;if(st==='slp')m.sleep=2+rnd(3);stTag(toPlayer?'p':'e',m);
  const c=toPlayer?{x:PPOS.x,y:PPOS.y-28}:{x:EP.x,y:EP.y-26};sfx('down');for(let i=0;i<16;i++)P({x:c.x-20+rnd(40),y:c.y-10+rnd(30),vy:-30-rnd(30),c:STN[st][1],s:2,life:500,delay:rnd(200)});await sleep(400);
  await say(`${label} ${st==='slp'?'fell asleep':'was '+STN[st][2]}!`,'auto')}
async function canAct(u,un){
  if(u.status==='slp'){u.sleep=(u.sleep||1)-1;if(u.sleep>0){await say(`${un} is fast asleep.`,'auto');return false}u.status=null;u.sleep=0;stTag(u===B.wild?'e':'p',u);await say(`${un} woke up!`,'auto');return true}
  if(u.status==='par'&&Math.random()<.25){await say(`${un} is paralyzed! It can't move!`,'auto');return false}return true}
async function endTurn(){for(const[m,w]of[[party[B.pi],'p'],[B.wild,'e']]){if(!m||m.hp<=0||!(m.status==='brn'||m.status==='psn'))continue;
  const d=Math.max(1,Math.floor(m.mhp/(m.status==='psn'?8:16))),f=m.hp;m.hp=Math.max(0,m.hp-d);sfx('weak');const v=w==='p'?S.player:S.enemy;if(v){v.blink=true;await sleep(300);v.blink=false}
  await anHP(m,f,m.hp,w);await say(`${pLabel(m)} is hurt by its ${m.status==='psn'?'poison':'burn'}!`,'auto');const r=await checkFaint();if(r)return r}return null}
async function shareExp(me,g){const others=party.filter(m=>m!==me&&m.hp>0);if(!others.length)return;const s=Math.max(1,Math.floor(g*.35));await say(`The rest of your team gained ${s} EXP. Points!`,'auto');
  for(const m of others)for(const t of levelSilent(m,s))await say(t,'auto')}

/* ================= SHINIES ================= */
const SHN={};
function hueShift(c,deg){const o=mkc(c.width,c.height),g=o.getContext('2d');g.drawImage(c,0,0);const im=g.getImageData(0,0,o.width,o.height),d=im.data,sh=deg/360;
  const h2r=(p,q,t)=>{t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<1/2?q:t<2/3?p+(q-p)*(2/3-t)*6:p};
  for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const r=d[i]/255,gg=d[i+1]/255,b=d[i+2]/255,mx=Math.max(r,gg,b),mn=Math.min(r,gg,b),l=(mx+mn)/2,dd=mx-mn;if(dd<.1)continue;
    const s=l>.5?dd/(2-mx-mn):dd/(mx+mn);let h=mx===r?(gg-b)/dd+(gg<b?6:0):mx===gg?(b-r)/dd+2:(r-gg)/dd+4;h=(h/6+sh)%1;const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;
    d[i]=Math.round(h2r(p,q,h+1/3)*255);d[i+1]=Math.round(h2r(p,q,h)*255);d[i+2]=Math.round(h2r(p,q,h-1/3)*255)}g.putImageData(im,0,0);return o}
function shinySpr(sp){const s=SPR[sp];if(!SHN[sp]||SHN[sp].src!==s.f){const dg=[140,200,260,70][[...sp].reduce((a,c)=>a+c.charCodeAt(0),0)%4],f=hueShift(s.f,dg),b=hueShift(s.b,dg);SHN[sp]={src:s.f,f,b,wf:whiten(f),wb:whiten(b),i:hueShift(s.i,dg)}}return SHN[sp]}
const sprOf=m=>m&&m.shiny?shinySpr(m.sp):SPR[m.sp];
const imFm=m=>m&&m.shiny?durl('sh_f'+m.sp,shinySpr(m.sp).f):imF(m.sp),imIm=m=>m&&m.shiny?durl('sh_i'+m.sp,shinySpr(m.sp).i):imI(m.sp);
async function shinySparkle(){sfx('catch');for(let k=0;k<3;k++){for(let i=0;i<10;i++){const a=i/10*6.28;P({x:EP.x,y:EP.y-28,vx:Math.cos(a)*70,vy:Math.sin(a)*70,c:k%2?'#ffffff':'#ffd23f',s:2,life:400})}await sleep(220)}}
