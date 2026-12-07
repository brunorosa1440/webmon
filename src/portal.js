/* ================= WEB PORTAL ================= */
const NATS=['atk','def','spd','hp',''];
const NATN={atk:'Bold',def:'Calm',spd:'Jolly',hp:'Gentle','':'Plain'};
const NATD={atk:'+10% Attack',def:'+10% Defense',spd:'+10% Speed',hp:'+10% HP','':'No bonus'};
const PERSONA={Cool:'spd',Cute:'hp',Calm:'def',Bold:'atk',Jolly:'spd',Curious:null};
const STARTERS={grass:'mossling',water:'dropple',fire:'emberkit'};
const PRICES={cap:200,sup:600,pot:300,spot:700,revive:1500};
const SHOPTABS=[{k:'daily',n:'Daily Offer'},{k:'balls',n:'Capsules',ids:['cap','sup']},{k:'med',n:'Medicine',ids:['pot','spot','revive']}];
const ZONES=[
 {id:'meadow',n:'Meadow Path',lv:1,kind:'meadow',lvr:[2,6],ic:'z_meadow',sub:'Soft grass just outside town',d:'Wildflowers and swaying grass where most trainers take their very first steps. The creatures here are gentle and curious.',pool:[['fluffin',30],['gustling',25],['buzzlet',15],['sparkern',10],['mossling',8],['emberkit',6],['dropple',6]]},
 {id:'shore',n:'Sunny Shore',lv:3,kind:'shore',lvr:[5,10],ic:'z_shore',sub:'Warm sand and rolling waves',d:'A bright beach east of town. Water creatures splash in the shallows while wind-riders glide over the dunes.',pool:[['dropple',28],['coralisk',26],['gustling',18],['puffnimbus',16],['sparkern',12]]},
 {id:'woods',n:'Whisper Woods',lv:5,kind:'woods',lvr:[8,14],ic:'z_woods',sub:'Shaded paths and glowing caps',d:'Old trees block out most of the sky. Trainers say the mushrooms here glow at night, and that some of them walk.',pool:[['mossling',24],['gloomcap',24],['shadeling',20],['buzzlet',16],['fluffin',16]]},
 {id:'cave',n:'Crystal Cave',lv:8,kind:'cave',lvr:[12,18],ic:'z_cave',sub:'Echoes and shining stone',d:'A winding cave full of crystal veins. Sturdy rock creatures live deep inside, and the warm tunnels attract fire dwellers.',pool:[['bouldo',28],['quartzling',24],['cindermole',20],['shadeling',16],['gloomcap',12]]},
 {id:'peak',n:'Storm Peak',lv:12,kind:'peak',lvr:[16,24],ic:'z_peak',sub:'Thunder above the clouds',d:'The highest point in the region, where storms never really stop. Only experienced trainers make the climb.',pool:[['sparkern',22],['puffnimbus',22],['cindermole',16],['quartzling',14],['gustling',14],['buzzlet',12]]}];
const DEX=['emberkit','dropple','mossling','fluffin','gustling','buzzlet','sparkern','coralisk','puffnimbus','gloomcap','shadeling','bouldo','quartzling','cindermole'];
const DESC={emberkit:'Its head flame flickers brighter when it is happy. It sleeps curled around its tail to stay warm.',dropple:'Made mostly of clean spring water. It wobbles when it laughs and can squirt a jet from its fin.',mossling:'Moss and leaves grow along its back. On sunny days it sits still for hours to soak up light.',
 fluffin:'Its fur is so soft that birds borrow tufts for their nests. It is easily startled but very loyal.',gustling:'Rides warm breezes for miles without flapping. Its tuft points toward the next change in weather.',buzzlet:'Its wings hum with static. Swarms of them light up summer meadows at dusk.',
 sparkern:'A living lantern that floats by itself. The spark on its antenna gets brighter when it senses danger.',coralisk:'A gentle sea slug whose frills change shade with its mood. It loves warm tide pools.',puffnimbus:'A tiny cloud that rains when it cries. Lightning crackles inside it when it gets excited.',
 gloomcap:'This mushroom creature glows faintly at night. It wanders the woods looking for damp, quiet places.',shadeling:'It hides in shadows and giggles at passing trainers. Its glowing eyes are the only part you can see at night.',bouldo:'Mistaken for an ordinary rock until it stands up. Moss grows on its head over the years.',
 quartzling:'Crystals grow from its back as it ages. It hums a high, clear note when sunlight hits them.',cindermole:'It digs through warm stone with its claws. Its nose glows like a coal in dark tunnels.'};

/* extra icons + images */
ICON.revive=pix(24,['#8a5a34','#c8904a','#f0c890','#5cc04a','#2f7a2a'],h=>{h.e(12,15,6,7,'#8a5a34');h.e(11,14,5,6,'#c8904a');h.e(9,11,2,2,'#f0c890');h.e(16,6,4,2,'#5cc04a',-.6);h.l([[12,9],[13,7]],'#2f7a2a',1.5)});
const URLC={};const durl=(k,c)=>URLC[k]||(URLC[k]=c.toDataURL());
function silh(c){const w=mkc(c.width,c.height),g=w.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#34474d';g.fillRect(0,0,w.width,w.height);return w}
const imF=sp=>durl('f'+sp,SPR[sp].f),imI=sp=>durl('i'+sp,SPR[sp].i),imS=sp=>durl('s'+sp,silh(SPR[sp].f));
const IC={};const ic=(k,pal,fn)=>IC[k]=pix(16,pal,fn).toDataURL();
ic('news',['#f4ead0','#b07848','#2b3140'],h=>{h.r(3,2,10,12,'#f4ead0');h.r(3,2,10,2,'#b07848');h.r(3,12,10,2,'#b07848');h.r(5,6,6,1,'#2b3140');h.r(5,8,6,1,'#2b3140');h.r(5,10,4,1,'#2b3140')});
IC.party=durl('ballc',BALL.cap);
ic('box',['#b07848','#8a5a34','#d8a068','#5a3a24'],h=>{h.r(2,5,12,9,'#8a5a34');h.r(3,6,10,7,'#d8a068');h.r(2,3,12,3,'#b07848');h.r(7,7,2,2,'#5a3a24')});
IC.bag=durl('bagi',BAGART[0]);
ic('book',['#e8602c','#a83a14','#f4ead0','#ffd23f'],h=>{h.r(3,2,10,12,'#a83a14');h.r(4,2,9,11,'#e8602c');h.r(5,3,1,10,'#a83a14');h.r(8,5,3,3,'#ffd23f');h.r(4,13,9,1,'#f4ead0')});
ic('lab',['#d8f0ff','#5a6a80','#7ad050','#3a9a3a'],h=>{h.r(6,2,4,5,'#d8f0ff');h.p([[6,6],[10,6],[14,14],[2,14]],'#d8f0ff');h.p([[5,9],[11,9],[13,13],[3,13]],'#7ad050');h.r(5,2,6,1,'#5a6a80');h.r(6,11,1,1,'#3a9a3a')});
ic('coin',['#ffd23f','#c89a20','#fff09a','#7a5a00'],h=>{h.e(8,8,6.5,6.5,'#c89a20');h.e(7.5,7.5,5.5,5.5,'#ffd23f');h.r(7,4,2,7,'#c89a20');h.e(6,6,1.5,1.5,'#fff09a')});
ic('shop',['#e8602c','#f4ead0','#d8a068','#8a5a34','#88c8f0'],h=>{h.r(1,3,14,4,'#e8602c');h.r(3,3,2,4,'#f4ead0');h.r(7,3,2,4,'#f4ead0');h.r(11,3,2,4,'#f4ead0');h.r(2,7,12,7,'#d8a068');h.r(4,9,3,5,'#8a5a34');h.r(9,9,3,2,'#88c8f0')});
ic('rest',['#f05a7a','#ff9ab0'],h=>{h.e(5.5,6,3.5,3.5,'#f05a7a');h.e(10.5,6,3.5,3.5,'#f05a7a');h.p([[2,7],[14,7],[8,14]],'#f05a7a');h.e(5,5,1.5,1.2,'#ff9ab0')});
ic('z_meadow',['#2f7a2a','#4aa83a','#7ad050'],h=>{h.p([[2,14],[4,4],[6,14]],'#4aa83a');h.p([[5,14],[8,2],[11,14]],'#7ad050');h.p([[10,14],[12,5],[14,14]],'#4aa83a')});
ic('z_shore',['#3a86e0','#88c8f8','#ffffff','#f2e2aa'],h=>{h.r(1,10,14,5,'#f2e2aa');h.e(8,8,7,4,'#3a86e0');h.r(3,6,4,1,'#88c8f8');h.r(9,8,4,1,'#ffffff')});
ic('z_woods',['#245a2a','#3a8a3c','#5cb050','#6a4224'],h=>{h.r(7,10,2,5,'#6a4224');h.e(8,7,6,5,'#245a2a');h.e(7,6,5,4,'#3a8a3c');h.e(6,4,2,1.5,'#5cb050')});
ic('z_cave',['#6b6257','#9a8f80','#1a1420','#c4bbad'],h=>{h.e(8,9,7,6,'#6b6257');h.e(8,8,6,5,'#9a8f80');h.e(8,11,3.5,4,'#1a1420');h.r(4,5,2,1,'#c4bbad')});
ic('z_peak',['#7a7a90','#a0a0b8','#ffffff','#ffd23f'],h=>{h.p([[1,15],[8,2],[15,15]],'#7a7a90');h.p([[4,15],[8,6],[13,15]],'#a0a0b8');h.p([[6,6],[8,2],[10,6]],'#ffffff');h.p([[12,1],[14,1],[13,4],[15,4],[11,9],[12,5],[11,5]],'#ffd23f')});
ic('lock',['#6a6a78','#c89a20','#ffd23f','#7a5a00'],h=>{h.l([[5,8],[5,5],[8,2.5],[11,5],[11,8]],'#6a6a78',2);h.r(3,8,10,7,'#c89a20');h.r(4,9,8,5,'#ffd23f');h.r(7,10,2,3,'#7a5a00')});
ic('gear',['#9a9aa8','#6a6a78','#2b3140'],h=>{for(let a=0;a<8;a++)h.r(8+Math.cos(a*.785)*6-1.5,8+Math.sin(a*.785)*6-1.5,3,3,'#6a6a78');h.e(8,8,5,5,'#9a9aa8');h.e(8,8,2,2,'#2b3140')});
ic('medal',['#ffd23f','#c89a20','#3a86e0','#e8602c'],h=>{h.p([[4,1],[8,7],[12,1]],'#3a86e0');h.r(7,1,2,6,'#e8602c');h.e(8,10.5,5,5,'#c89a20');h.e(8,10,4,4,'#ffd23f');h.r(7,8,2,4,'#c89a20')});
ic('door',['#8a5a34','#b07848','#ffd23f','#2fa3a0'],h=>{h.r(2,2,8,12,'#8a5a34');h.r(3,3,6,10,'#b07848');h.r(7,8,1,1,'#ffd23f');h.r(9,7,4,2,'#2fa3a0');h.p([[12,4],[15,8],[12,12]],'#2fa3a0')});
const PROF=pix(64,['#7a4a2a','#a8703a','#f0c8a0','#c89470','#ffffff','#d8e0e8','#9aa8b8','#2fa3a0','#1f6a6a','#3a3a4a','#e8602c','#1a1420'],h=>{
  h.e(32,8,7,6,'#7a4a2a');h.e(32,23,16,15,'#7a4a2a');h.e(32,26,11,12,'#f0c8a0');h.p([[20,19],[32,11],[44,19],[42,23],[32,17],[22,23]],'#a8703a');
  h.r(23,25,8,6,'#3a3a4a');h.r(33,25,8,6,'#3a3a4a');h.r(24,26,6,4,'#d8e0e8');h.r(34,26,6,4,'#d8e0e8');h.r(31,27,2,1,'#3a3a4a');h.r(26,27,2,2,'#1a1420');h.r(36,27,2,2,'#1a1420');h.r(29,34,6,1,'#c89470');
  h.r(28,37,8,4,'#f0c8a0');h.p([[8,64],[13,45],[24,39],[40,39],[51,45],[56,64]],'#d8e0e8');h.p([[11,64],[15,47],[25,41],[39,41],[49,47],[53,64]],'#ffffff');
  h.p([[26,41],[38,41],[32,54]],'#2fa3a0');h.r(25,38,14,4,'#1f6a6a');h.l([[25,41],[30,58]],'#9aa8b8',2);h.l([[39,41],[34,58]],'#9aa8b8',2);h.r(42,49,2,7,'#e8602c');h.r(40,53,8,1,'#9aa8b8')});
const TPAL2=['#1a1420','#1f6a6a','#2fa3a0','#7fdcd0','#e8742a','#b04a14','#5a3a24','#8a5a34','#f0c8a0','#2c3a6a','#f4f0e6','#3a2a1e','#c89470'];
const AVATAR=pix(32,TPAL2,h=>{h.r(11,25,4,6,'#2c3a6a');h.r(17,25,4,6,'#2c3a6a');h.r(10,30,5,2,'#3a2a1e');h.r(17,30,5,2,'#3a2a1e');
  h.r(9,16,14,10,'#e8742a');h.r(9,24,14,2,'#b04a14');h.r(12,16,1,8,'#5a3a24');h.r(19,16,1,8,'#5a3a24');h.r(6,16,3,8,'#b04a14');h.r(23,16,3,8,'#b04a14');h.r(6,23,3,2,'#f0c8a0');h.r(23,23,3,2,'#f0c8a0');
  h.r(10,8,12,8,'#f0c8a0');h.r(10,8,1,4,'#5a3a24');h.r(21,8,1,4,'#5a3a24');h.r(12,11,2,3,'#1a1420');h.r(18,11,2,3,'#1a1420');h.r(14,14,4,1,'#c89470');
  h.r(9,2,14,7,'#2fa3a0');h.r(9,8,14,2,'#7fdcd0');h.r(10,1,12,1,'#2fa3a0');h.r(15,0,3,1,'#f4f0e6');h.r(9,3,2,5,'#1f6a6a')});
const zoneImg=z=>durl('zb'+z.id,buildBg(z.kind));

/* banner */
let BAN=null;function drawBanner(){const c=$('bannerCv');if(!c)return;c.width=420;c.height=110;if(BAN){c.getContext('2d').drawImage(BAN,0,0);return}BAN=mkc(420,110);const g=BAN.getContext('2d');
  const R=mul(42);for(let y=0;y<62;y++){const t=y/62;for(let x=0;x<420;x++){g.fillStyle=t*16>BAYER[(y&3)*4+(x&3)]?(y<30?'#a8dcf4':'#d4f0f2'):(y<30?'#86c8ee':'#a8dcf4');g.fillRect(x,y,1,1)}}
  for(let i=0;i<6;i++){const x=R()*420,y=8+R()*22;fillE(g,x,y,16,4,'#ffffff');fillE(g,x+8,y-3,9,4,'#ffffff')}
  for(let x=-10;x<430;x+=26)fillE(g,x,64,22,14+R()*8,'#6ab070');
  for(let x=-6;x<430;x+=14){const hh=8+R()*6;fillE(g,x,70,9,hh,'#3f8a4a');fillE(g,x-1,69,8,hh-1,'#5aa860')}
  g.fillStyle='#88d058';g.fillRect(0,74,420,36);g.fillStyle='#78c048';for(let y=78;y<110;y+=5)g.fillRect(0,y,420,1);
  for(let i=0;i<60;i++){const x=R()*420|0,y=76+R()*32|0;g.fillStyle='#5ea838';g.fillRect(x,y,1,2);g.fillRect(x+2,y,1,2)}
  const put=(sp,x,y,fl)=>{const s=SPR[sp].f;if(fl){g.save();g.translate(x+64,y);g.scale(-1,1);g.drawImage(s,0,0);g.restore()}else g.drawImage(s,x,y)};
  put('mossling',236,40);put('emberkit',288,44,1);put('dropple',338,42);put('fluffin',190,48,1);put('gustling',300,0);put('sparkern',378,6);c.getContext('2d').drawImage(BAN,0,0)}

/* ---------- account store ---------- */
const AK='vt-accounts',SK='vt-session';
let ACC={};try{ACC=JSON.parse(localStorage.getItem(AK)||'{}')||{}}catch(e){ACC={}}
let G=null,UID=null;const UI={tab:{},zlog:{},open:null,del:0};
function persist(){try{localStorage.setItem(AK,JSON.stringify(ACC))}catch(e){toast('Could not save in this browser.','bad')}}
function saveAcc(){if(!G||!UID)return;G.party=party;G.bag=bag;ACC[UID].data=G;persist()}
async function hashPw(u,p){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(u+':'+p));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=7;for(const c of u+':'+p)h=(h*31+c.charCodeAt(0))|0;return 'x'+h}}
function login(key){const d=ACC[key]&&ACC[key].data;if(!d)return false;G=d;UID=key;
  for(const m of [...G.party,...G.box]){m.st={atk:0,def:0};if(m.nat===undefined)m.nat='';calc(m);m.hp=clamp(m.hp,0,m.mhp)}
  if(G.look==null)G.look=0;G.beaten=G.beaten||{};party=G.party;bag=G.bag;try{localStorage.setItem(SK,key)}catch(e){}return true}
function logout(){saveAcc();G=null;UID=null;party=[];bag={};try{localStorage.removeItem(SK)}catch(e){}location.hash='';render()}
setInterval(()=>{if(G&&!document.hidden){G.played=(G.played||0)+30;saveAcc()}},30000);

/* ---------- helpers ---------- */
const escH=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n).toLocaleString('en-US');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayNo=()=>{const d=new Date();return Math.floor(new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()/864e5)};
const need=L=>20+L*15;
const chip=t=>`<span class="vchip vpx" style="background:${TYPES[t][1]}">${TYPES[t][0]}</span>`;
const hpb=m=>`<div class="vbar"><i class="${hpCls(m.hp,m)}" style="width:${Math.max(0,m.hp)/m.mhp*100}%"></i></div>`;
const xpPct=m=>clamp((m.exp-m.lv**3)/((m.lv+1)**3-m.lv**3),0,1)*100;
const cnt=o=>Object.keys(o||{}).length;
function toast(msg,kind=''){const d=document.createElement('div');d.className='vtoast '+kind;d.textContent=msg;$('vtoasts').appendChild(d);setTimeout(()=>d.remove(),4200)}
function modal(html){$('vmbody').innerHTML=html;show('vmodal')}
function closeModal(){show('vmodal',false);UI.open=null;if(UI.lg){const f=UI.lg;UI.lg=null;f(false)}}
function wpick(pool){let t=pool.reduce((a,b)=>a+b[1],0),r=Math.random()*t;for(const [s,w] of pool){if((r-=w)<0)return s}return pool[0][0]}
function gainTXP(n){G.txp+=n;while(G.txp>=need(G.tlv)){G.txp-=need(G.tlv);G.tlv++;const c=100*G.tlv;G.money+=c;sfx('lvl');toast(`Trainer level ${G.tlv}! You received ${fmt(c)} coins.`,'gold');
  ZONES.filter(z=>z.lv===G.tlv).forEach(z=>toast(`New area unlocked: ${z.n}!`,'gold'))}}
const MEDALS=[{id:'first',n:'First Catch',d:'Catch your first wild creature.',ok:()=>G.stats.catches>=1},{id:'five',n:'Collector',d:'Catch 5 different species.',ok:()=>cnt(G.caught)>=5},
 {id:'all',n:'Catalog Master',d:`Catch all ${DEX.length} species.`,ok:()=>cnt(G.caught)>=DEX.length},{id:'w10',n:'Rookie',d:'Win 10 battles.',ok:()=>G.stats.wins>=10},
 {id:'w50',n:'Veteran',d:'Win 50 battles.',ok:()=>G.stats.wins>=50},{id:'zones',n:'Explorer',d:'Visit every area.',ok:()=>ZONES.every(z=>G.visited[z.id])},
 {id:'rich',n:'Saver',d:'Hold 5,000 coins.',ok:()=>G.money>=5000},{id:'lv20',n:'Strong Bond',d:'Raise a creature to Lv. 20.',ok:()=>[...G.party,...G.box].some(m=>m.lv>=20)}];
function checkMedals(){for(const m of MEDALS)if(!G.medals[m.id]&&m.ok()){G.medals[m.id]=today();toast(`Medal earned: ${m.n}!`,'gold')}}

/* ---------- battle overlay ---------- */
async function runBattle(spec,kind,label){
  battleOn=true;$('bhead').textContent=label;show('battle');document.body.style.overflow='hidden';fit();audio();
  S.black=1;S.enemy=S.player=S.trainer=null;S.bg=null;
  const r=await startBattle(spec,kind);
  await tween(300,p=>S.black=p);
  show('battle',false);document.body.style.overflow='';battleOn=false;keyH=clickH=null;held=[];
  S.enemy=S.player=S.trainer=S.foeTr=S.evo=null;S.bars=false;S.balls=[];S.parts=[];boxOn('e',false);boxOn('p',false);TX.textContent='';stopMusic();
  return{r,w:B.wild,coins:B.coins||0}}

/* ---------- pages ---------- */
const PAGES={};
const head=(t,s)=>`<div class="vph"><h1 class="vpx">${t}</h1></div><p class="vsub">${s}</p>`;
const HOMEL=[['news','News','news'],['party','Your Party','party'],['boxes','Storage Boxes','box'],['bag','Item Bag','bag'],['catalog','Catalog','book'],['profile','Trainer Card','medal']];
function townL(){return[['lab',"Professor's Lab",'lab',1],['shop','Item Shop','shop',1],['rest','Rest House','rest',1],['gyms','Gym Hall','medal',2],['league','Summit League','z_peak',17],...ZONES.map(z=>['zone-'+z.id,z.n,z.ic,z.lv])]}
function group(r){if(r.startsWith('creator'))return 'creator';if(r==='settings')return 'settings';if(r==='profile')return 'trainer';if(['lab','shop','rest','gyms','league'].includes(r)||r.startsWith('zone-'))return 'town';return 'home'}
function sideHTML(gr,r){
  if(gr==='town')return`<h3 class="vpx">Town:</h3>`+townL().map(([k,n,i,lv])=>G.tlv>=lv?`<a href="#${k}" class="${r===k?'on':''}"><img class="px" src="${IC[i]}" alt="">${n}</a>`:`<a href="#${k}" class="lock" title="Unlocks at trainer level ${lv}"><img class="px" src="${IC.lock}" alt="">????????????<span class="lv">Lv ${lv}</span></a>`).join('');
  if(gr==='creator')return`<h3 class="vpx">Creator:</h3>`+CREL.map(([k,n,i])=>`<a href="#${k}" class="${r===k?'on':''}"><img class="px" src="${IC[i]}" alt="">${n}</a>`).join('')+(creatorOpen()?`<a href="#" data-act="creatorLock"><img class="px" src="${IC.lock}" alt="">Lock tools</a>`:'');
  if(gr==='settings')return`<h3 class="vpx">Settings:</h3><a href="#settings" class="on"><img class="px" src="${IC.gear}" alt="">Game settings</a>`;
  return`<h3 class="vpx">${gr==='trainer'?'Trainer':'Home'}:</h3>`+HOMEL.map(([k,n,i])=>`<a href="#${k}" class="${r===k?'on':''}"><img class="px" src="${IC[i]}" alt="">${n}</a>`).join('')}
function render(){
  if(!G){renderAuth();return}
  const r=(location.hash.slice(1)||'news');const gr=group(r);
  $('vapp').innerHTML=`<div id="vtop"><a href="#profile">${escH(G.name)}</a><span>(Level: ${G.tlv})</span><span class="coin"><img class="px" src="${IC.coin}" alt="">${fmt(G.money)}</span><span class="sp"></span>
   <a class="ic" href="#bag" title="Item Bag"><img class="px" src="${IC.bag}" alt="Item Bag"></a><a class="ic" href="#catalog" title="Catalog"><img class="px" src="${IC.book}" alt="Catalog"></a><a class="ic" href="#party" title="Your Party"><img class="px" src="${IC.party}" alt="Party"></a><a class="ic" href="#" data-act="logout" title="Log out"><img class="px" src="${IC.door}" alt="Log out"></a></div>
   <div id="vban"><canvas id="bannerCv" class="px"></canvas><div class="vlogo vpx">Verdant Trails<small>a creature-collecting adventure</small></div></div>
   <nav id="vtabs" class="vpx"><a href="#news" class="${gr==='home'?'on':''}">Home</a><a href="#lab" class="${gr==='town'?'on':''}">Town</a><a href="#profile" class="${gr==='trainer'?'on':''}">Trainer</a><a href="#union" class="${gr==='community'?'on':''}">Community</a><a href="#settings" class="${gr==='settings'?'on':''}">Settings</a>${isCreator()?`<a href="#creator" class="${gr==='creator'?'on':''}">Creator</a>`:''}</nav>
   <div id="vwrap"><aside id="vside">${sideHTML(gr,r)}</aside><main id="vmain"></main></div><p id="vfoot">Test version &middot; your account and progress are saved only in this browser.</p>`;
  drawBanner();
  let pg;if(r.startsWith('zone-'))pg=PAGES.zone(r.slice(5));else pg=(PAGES[r]||PAGES.news)();
  $('vmain').innerHTML=pg;
  const af=AFTER[r.startsWith('zone-')?'zone':r];if(af)af();
  if(UI.welcome){UI.welcome=false;setTimeout(welcomeModal,80)}}
addEventListener('hashchange',()=>{closeModal();render();scrollTo(0,0)});

PAGES.news=()=>{const d=new Date(G.created).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
  const post=(date,ttl,sub,body,img)=>`<article class="vpost"><header><img class="px" src="${IC.news}" alt=""><span>${date}</span><span>News by Professor Hazel</span></header><div class="b"><div><h2 class="vpx">${ttl}</h2>${sub?`<p style="text-align:center;margin:-4px 0 10px;font-weight:700;color:#5a7a80">${sub}</p>`:''}${body}</div><img class="px" src="${img}" alt=""></div></article>`;
  return head('News','What is happening around Mossbrook')+
   post(d,`Welcome, ${escH(G.name)}!`,'Your journey starts today',`<p>Mossbrook is a cozy little town surrounded by tall grass, beaches, woods and mountains. ${G.starterGot?'You already met your partner, so head into the <a href="#zone-meadow">Meadow Path</a> and start exploring!':'Your partner is waiting for you at my <a href="#lab">Lab</a>. Open the <b>Town</b> tab and choose <b>Professor\'s Lab</b>.'}</p><p>Every battle you win and every creature you catch earns trainer experience. As your trainer level grows, new areas open up.</p>`,durl('prof',PROF))+
   post(d,'Storm clouds over the peak','Rumors from the mountain',`<p>Hikers report bright flashes above <b>Storm Peak</b>. Some say a cloud with a face followed them all the way down. The trail opens to trainers of level 12 and above.</p>`,imF('puffnimbus'))+
   post(d,'Fresh stock every day','At the Item Shop',`<p>The <a href="#shop">Item Shop</a> picks a new <b>Daily Offer</b> at midnight with 30% off. Don't forget to visit my Lab once a day too: I always have a small gift for hard-working trainers.</p>`,durl('bagart',BAGART[1]))};

function monCard(m,i,where){const fnt=m.hp<=0;
  return`<div><button class="vmon ${fnt?'fnt':''}" data-act="mon" data-w="${where}" data-i="${i}"><img class="px" src="${imFm(m)}" alt=""><div class="nm">${nm(m)}</div><div class="meta">${m.shiny?'\u2605 ':''}Lv ${m.lv} &middot; HP ${m.hp}/${m.mhp}${m.status&&m.hp>0?' &middot; <b style="color:'+STN[m.status][1]+'">'+STN[m.status][0]+'</b>':''}</div>${hpb(m)}<div class="vbar xp"><i style="width:${xpPct(m)}%"></i></div></button>
   ${where==='party'?`<div class="vctl"><button class="vbtn ghost sm" data-act="pmove" data-i="${i}" data-d="-1" ${i===0?'disabled':''} aria-label="Move left">&larr;</button><button class="vbtn ghost sm" data-act="pmove" data-i="${i}" data-d="1" ${i===party.length-1?'disabled':''} aria-label="Move right">&rarr;</button></div>`:''}</div>`}
PAGES.party=()=>head('Your Party','Up to six creatures travel with you')+(party.length?`<div class="vgrid">${party.map((m,i)=>monCard(m,i,'party')).join('')}${Array.from({length:6-party.length},()=>'<div class="vempty">Empty slot</div>').join('')}</div><p class="vnote" style="margin-top:12px">The first healthy creature in your party leads every battle. Use the arrows to change the order, or tap a creature for details.</p>`:`<div class="vcard">You don't have any creatures yet. Visit the <a href="#lab">Professor's Lab</a> to meet your partner.</div>`);
PAGES.boxes=()=>head('Storage Box','Creatures waiting at home')+(G.box.length?`<div class="vgrid">${G.box.map((m,i)=>monCard(m,i,'box')).join('')}</div>`:`<div class="vcard">Your storage box is empty. When your party is full, newly caught creatures are sent here.</div>`)+`<p class="vnote">${G.box.length} creature${G.box.length===1?'':'s'} in storage &middot; party ${party.length}/6</p>`;
function monModal(where,i){const arr=where==='party'?party:G.box,m=arr[i];if(!m)return;UI.open={where,i};const s=SP[m.sp];
  const st=[['HP',m.mhp],['Attack',m.atk],['Defense',m.def],['Speed',m.spd]],mx=Math.max(80,...st.map(x=>x[1]));
  modal(`<div class="vmhead"><img class="px" src="${imFm(m)}" alt=""><div><h2 class="vpx" style="margin:0;font-size:32px;color:var(--line)">${m.shiny?'<span title="Shiny" style="color:#c89a00">\u2605</span> ':''}${nm(m)}</h2><div class="vrow">${chip(s.t)}<b>Lv ${m.lv}</b><span>${NATN[m.nat]} nature (${NATD[m.nat]})</span></div>
   <div style="margin-top:8px;font-size:13px">HP ${m.hp}/${m.mhp}</div>${hpb(m)}<div style="margin-top:6px;font-size:13px">EXP ${fmt(m.exp)} &middot; next level at ${fmt((m.lv+1)**3)}</div><div class="vbar xp"><i style="width:${xpPct(m)}%"></i></div></div></div>
   <div class="vstat">${st.map(([l,v])=>`<span>${l}</span><span class="n">${v}</span><div class="vbar"><i style="width:${v/mx*100}%"></i></div>`).join('')}</div>
   <table class="vt"><tr><th>Move</th><th>Type</th><th class="n">Power</th><th class="n">PP</th></tr>${m.moves.map(x=>{const mv=MV[x.id];return`<tr><td>${mv.n}</td><td>${chip(mv.t)}</td><td class="n">${mv.p||'&ndash;'}</td><td class="n">${x.pp}/${mv.pp}</td></tr>`}).join('')}</table>
   <div class="vrow" style="margin-top:14px">${where==='party'?`${i>0?'<button class="vbtn" data-act="lead">Make leader</button>':''}<button class="vbtn ghost" data-act="toBox" ${party.length<2?'disabled':''}>Send to storage</button>`:`<button class="vbtn" data-act="toParty" ${party.length>=6?'disabled':''}>Add to party</button>`}
   <button class="vbtn red" data-act="release" ${where==='party'&&party.length<2?'disabled':''}>${UI.del===1?'Tap again to release':'Release'}</button></div>`)}

const bagTabs=[{k:'med',n:'Medicine',ids:['pot','spot','revive']},{k:'balls',n:'Capsules',ids:['cap','sup']}];
PAGES.bag=()=>{const t=UI.tab.bag||'med',T=bagTabs.find(x=>x.k===t);const ids=T.ids.filter(id=>(bag[id]||0)>0);
  return head('Item Bag','Everything you carry')+`<div class="vtabs2">${bagTabs.map(x=>`<button class="${x.k===t?'on':''}" data-act="tab" data-p="bag" data-t="${x.k}">${x.n}</button>`).join('')}</div><div class="vtabbody">`+
  (ids.length?`<table class="vt"><tr><th></th><th>Name</th><th>Description</th><th class="n hm">Stock</th><th></th></tr>${ids.map(id=>`<tr><td><img class="px" src="${durl('it'+id,ICON[id])}" alt=""></td><td><b>${ITEM[id].n}</b></td><td>${ITEM[id].d}</td><td class="n">${bag[id]}</td><td class="n">${t==='med'?`<button class="vbtn sm" data-act="useItem" data-id="${id}">Use</button>`:t==='berry'?'<a class="vnote" href="#clicklists">Feed in clicklists</a>':t==='mat'?'<span class="vnote">Sell at the shop</span>':'<span class="vnote">Use in battle</span>'}</td></tr>`).join('')}</table>`:`<p>You don't have any ${T.n.toLowerCase()}. The <a href="#shop">Item Shop</a> has plenty.</p>`)+`</div>`};
function useModal(id){const it=ITEM[id];modal(`<h2 class="vpx" style="margin:0 0 10px;color:var(--line)">Use ${it.n} on&hellip;</h2><table class="vt">${party.map((m,i)=>{const ok=it.k==='revive'?m.hp<=0:(m.hp>0&&m.hp<m.mhp);
  return`<tr><td><img class="px" src="${imIm(m)}" alt=""></td><td><b>${nm(m)}</b> Lv ${m.lv}<br><span class="vnote">HP ${m.hp}/${m.mhp}</span></td><td style="width:35%">${hpb(m)}</td><td class="n"><button class="vbtn sm" data-act="useOn" data-id="${id}" data-i="${i}" ${ok?'':'disabled'}>Use</button></td></tr>`}).join('')}</table>`)}

function dailyOffer(){const ids=['cap','sup','pot','spot','revive'],id=ids[dayNo()%ids.length];return{id,price:Math.floor(PRICES[id]*.7),left:3-((G.daily&&G.daily.d===today())?G.daily.n:0)}}
PAGES.shop=()=>{const t=UI.tab.shop||'daily';const D=dailyOffer();
  const row=(id,price,daily)=>{const open=UI.shopOpen===id+(daily?'d':'');return`<tr><td><img class="px" src="${durl('it'+id,ICON[id])}" alt=""></td><td><b>${ITEM[id].n}</b></td><td class="n">${fmt(price)} <img class="px" src="${IC.coin}" alt="coins" style="width:14px;height:14px">${daily?' <b style="color:#2a8a3a">(30% off)</b>':''}</td><td class="n hm">${daily?D.left+' left':'&infin;'}</td><td class="n"><button class="vbtn ghost sm" data-act="shopOpen" data-id="${id}" data-d="${daily?1:0}">${open?'Close':'Details'}</button></td></tr>`+
   (open?`<tr class="det"><td colspan="5"><i>&ldquo;${ITEM[id].d}&rdquo;</i><div class="vrow" style="justify-content:space-between;margin-top:8px"><span>You own <b>${bag[id]||0}</b> of this item.</span><span class="vrow"><input id="qty" type="number" min="1" max="${daily?Math.max(1,D.left):99}" value="1" style="width:70px;font:inherit;font-size:16px;padding:6px;border:2px solid #9ab8b0;border-radius:8px" aria-label="Quantity"><button class="vbtn" data-act="buy" data-id="${id}" data-d="${daily?1:0}" ${daily&&D.left<=0?'disabled':''}>Buy</button></span></div></td></tr>`:'')};
  let body;if(t==='daily')body=`<p>Today's deal changes at midnight. Limited to 3 per trainer per day.</p><table class="vt"><tr><th></th><th>Name</th><th class="n">Price</th><th class="n hm">Stock</th><th></th></tr>${row(D.id,D.price,1)}</table>`;
  else{const T=SHOPTABS.find(x=>x.k===t);body=`<table class="vt"><tr><th></th><th>Name</th><th class="n">Price</th><th class="n hm">Stock</th><th></th></tr>${T.ids.map(id=>row(id,PRICES[id])).join('')}</table>`}
  return head('Item Shop','Good quality at a low price')+`<div class="vtalk" style="margin-bottom:14px"><div class="bub"><b>Welcome, trainer!</b><br>Capsules for catching, medicine for healing &ndash; everything a traveler needs. Come back tomorrow for a new daily offer!</div><img class="px deco" src="${durl('bagart1',BAGART[0])}" alt="" style="width:110px;height:110px"></div>
   <div class="vtabs2">${SHOPTABS.map(x=>`<button class="${x.k===t?'on':''} ${x.k==='daily'?'hot':''}" data-act="tab" data-p="shop" data-t="${x.k}">${x.n}</button>`).join('')}</div><div class="vtabbody">${body}</div>`};

PAGES.lab=()=>{
  if(!G.starterGot){const sp=G.starterSp;
    return head("Professor's Lab",'Where every journey begins')+`<div class="vtalk"><div class="bub"><p><b>Ah, ${escH(G.name)}! You made it.</b></p><p>You told me your favorite element is <b>${TYPES[SP[sp].t][0].toLowerCase()}</b> and that you are <b>${G.persona.toLowerCase()}</b>. I've been looking after a partner that matches you perfectly. It's inside this capsule.</p>
     <div id="starterBox" style="display:grid;place-items:center;min-height:170px"><img id="starterImg" class="px shake" src="${IC.party}" alt="A capsule" style="width:72px;height:72px"></div>
     <div class="vrow" style="justify-content:center"><button class="vbtn gold" data-act="starter">Open the capsule</button></div></div><img class="px" src="${durl('prof',PROF)}" alt="Professor Hazel"></div>`}
  const got=G.lastGift===today();
  return head("Professor's Lab",'Research, advice and daily gifts')+`<div class="vtalk"><div class="bub"><p><b>Professor Hazel:</b> ${['A creature that leads your party gets all the experience from a battle. Switch leaders to train your whole team.','Weakened creatures are easier to catch. A Super Capsule helps with the stubborn ones.','Fire beats grass, grass beats water and water beats fire. Electric attacks do nothing to rock types!','Your trainer level goes up as you battle and catch. New areas open as it grows.','Some species only live in one area. Check your catalog to see where they were spotted.'][dayNo()%5]}</p></div><img class="px" src="${durl('prof',PROF)}" alt="Professor Hazel"></div>
   <div class="vcard" style="margin-top:16px"><h2 class="vpx">Daily gift</h2><p>Hard-working trainers deserve a little help. Come back every day for 2 Capsules, 1 Potion and 100 coins.</p><button class="vbtn gold" data-act="gift" ${got?'disabled':''}>${got?'Already claimed today':'Claim today\'s gift'}</button></div>
   <div class="vcard"><h2 class="vpx">Research progress</h2><p>Caught <b>${cnt(G.caught)}</b> of ${DEX.length} species &middot; seen <b>${cnt(G.seen)}</b>. <a href="#catalog">Open your catalog</a>.</p></div>`};

PAGES.rest=()=>head('Rest House','A warm bed and a hot meal')+`<div class="vcard"><p>Tired creatures can rest here for free. Their HP and PP are fully restored.</p>${party.length?`<table class="vt">${party.map(m=>`<tr><td><img class="px" src="${imIm(m)}" alt=""></td><td><b>${nm(m)}</b> Lv ${m.lv}</td><td style="width:40%">${hpb(m)}</td><td class="n">${m.hp}/${m.mhp}</td></tr>`).join('')}</table><div style="margin-top:12px"><button class="vbtn" data-act="rest">Rest your party</button></div>`:'<p>You have no creatures yet.</p>'}</div>`;

PAGES.zone=id=>{const z=ZONES.find(x=>x.id===id);if(!z)return PAGES.news();
  if(G.tlv<z.lv)return head('????????????','This area is still locked')+`<div class="vcard"><p>The path ahead is too dangerous for now. Reach <b>trainer level ${z.lv}</b> to explore it (you are level ${G.tlv}).</p></div>`;
  const lead=party.find(m=>m.hp>0),log=UI.zlog[id]||[];
  const spots=[...new Set(z.pool.map(p=>p[0]))].filter(sp=>SP[sp]).map(sp=>G.caught[sp]?`<span><img class="px" src="${imI(sp)}" alt="">${SP[sp].n}</span>`:G.seen[sp]?`<span><img class="px" src="${imS(sp)}" alt="">${SP[sp].n}</span>`:`<span><i>?</i>???</span>`).join('');
  return head(z.n,z.sub)+`<div class="vzone"><div><img class="scene px" src="${zoneImg(z)}" alt=""><p class="vnote" style="margin-top:8px">Wild creatures here are around <b>Lv ${z.lvr[0]}&ndash;${z.lvr[1]}</b>.</p><h3 class="vpx" style="margin:10px 0 6px;color:var(--line);font-size:20px">Spotted in this area</h3><div class="vspots">${spots}</div></div>
   <div><p>${z.d}</p>
   ${!G.starterGot?`<div class="vcard">You need a partner before exploring. Visit the <a href="#lab">Professor's Lab</a> first.</div>`:lead?`<div class="vcard vrow"><img class="px" src="${imIm(lead)}" alt="" style="width:48px;height:48px"><div style="flex:1"><b>${nm(lead)}</b> leads your party &middot; Lv ${lead.lv}<br>${hpb(lead)}<span class="vnote">HP ${lead.hp}/${lead.mhp}</span></div></div>
     <button class="vbtn gold" data-act="explore" data-z="${z.id}" style="width:100%;font-size:18px">Search the area</button>`:`<div class="vcard">All your creatures have fainted. Let them recover at the <a href="#rest">Rest House</a>.</div>`}
   ${zoneTrainers(z)}
   <ul class="vlog">${log.map(l=>`<li class="${l.k}">${l.t}</li>`).join('')}</ul></div></div>`};

PAGES.catalog=()=>head('Catalog',`Seen ${cnt(G.seen)} &middot; caught ${cnt(G.caught)} of ${DEX.length}`)+`<div class="vdex">${DEX.map((sp,i)=>{const c=G.caught[sp],s=G.seen[sp];
  return`<button data-act="dex" data-sp="${sp}"><img class="px" src="${c?imF(sp):imS(sp)}" alt="" style="${s||c?'':'opacity:.2'}"><div class="no">#${String(i+1).padStart(3,'0')}</div><b>${c||s?SP[sp].n:'???'}</b>${c?'':s?'<div class="no">seen</div>':''}</button>`}).join('')}</div>`;
function dexModal(sp){const c=G.caught[sp],s=G.seen[sp],S0=SP[sp];const zs=ZONES.filter(z=>z.pool.some(p=>p[0]===sp)).map(z=>G.tlv>=z.lv?z.n:'????????????').join(', ');
  const st=[['HP',S0.b[0]],['Attack',S0.b[1]],['Defense',S0.b[2]],['Speed',S0.b[3]]];
  modal(`<div class="vmhead"><img class="px" src="${c?imF(sp):imS(sp)}" alt="" style="${s||c?'':'opacity:.2'}"><div><div class="vnote">#${String(DEX.indexOf(sp)+1).padStart(3,'0')}</div><h2 class="vpx" style="margin:0;font-size:32px;color:var(--line)">${c||s?escH(S0.n):'???'}</h2>${c||s?chip(S0.t):''}</div></div>
   ${c?`<p>${escH(spDesc(sp))}</p><div class="vstat">${st.map(([l,v])=>`<span>${l}</span><span class="n">${v}</span><div class="vbar"><i style="width:${Math.min(100,v/80*100)}%"></i></div>`).join('')}</div><table class="vt"><tr><th class="n" style="width:60px">Lv</th><th>Move</th><th>Type</th></tr>${S0.learn.map(([l,m])=>`<tr><td class="n">${l}</td><td>${escH(MV[m].n)}</td><td>${chip(MV[m].t)}</td></tr>`).join('')}</table>`:`<p>${s?'You have seen this creature but not caught it yet. Catch one to learn more about it.':'You have not met this creature yet.'}</p>`}
   <p><b>Found in:</b> ${zs||'not found in the wild'}</p>${c?(()=>{const w=workOf(sp),ks=Object.keys(SKILLS).filter(k=>w[k]);return ks.length?`<p><b>Work skills:</b> ${ks.map(k=>`${SKILLS[k]} ${w[k]}`).join(', ')}</p>`:''})():''}${c?(S0.evo||[]).filter(e=>SP[e.to]).map(e=>`<p><b>Evolves into:</b> ${G.seen[e.to]||G.caught[e.to]?escH(SP[e.to].n):'???'} at Lv ${e.lv}</p>`).join(''):''}${creatorOpen()?`<button class="vbtn ghost sm" data-act="editSp" data-sp="${sp}">Edit in Creator</button>`:''}`)}

PAGES.profile=()=>{const id=String(Math.abs([...G.name].reduce((h,c)=>(h*131+c.charCodeAt(0))|0,7))%1e9).padStart(9,'0');const hrs=Math.floor((G.played||0)/3600),mins=Math.floor((G.played||0)%3600/60);
  return head('Trainer Card','Your records and achievements')+`<div class="vcard vprof"><img class="px" src="${trImg(G.look)}" alt="Your trainer"><div><h2 class="vpx" style="border:0;font-size:34px;margin:0">${escH(G.name)} <span style="font-size:22px;color:${G.gender==='Girl'?'#d04a7a':G.gender==='Boy'?'#2a6ad0':'#5a7a80'}">${G.gender==='Girl'?'&#9792;':G.gender==='Boy'?'&#9794;':''}</span></h2>
   <div style="font-size:20px;font-weight:800">Trainer level ${G.tlv}</div><div class="vbar tx" style="max-width:260px;margin:4px 0"><i style="width:${G.txp/need(G.tlv)*100}%"></i></div><div class="vnote">Trainer points: ${G.txp}/${need(G.tlv)}</div></div></div>
   <div class="vtwo"><div class="vcard"><h2 class="vpx">Game records</h2><table class="vt">
    <tr><td>Trainer ID</td><td class="n">#${id}</td></tr><tr><td>Registered</td><td class="n">${new Date(G.created).toLocaleDateString('en-GB')}</td></tr><tr><td>Time played</td><td class="n">${hrs}:${String(mins).padStart(2,'0')} h</td></tr>
    <tr><td>Areas searched</td><td class="n">${fmt(G.stats.explores)}</td></tr><tr><td>Battles won</td><td class="n">${fmt(G.stats.wins)}</td></tr><tr><td>Creatures caught</td><td class="n">${fmt(G.stats.catches)}</td></tr>
    <tr><td>Money</td><td class="n">${fmt(G.money)} <img class="px" src="${IC.coin}" alt="coins" style="width:14px;height:14px"></td></tr><tr><td>Starter</td><td class="n"><img class="px" src="${imI(G.starterSp)}" alt=""> ${SP[G.starterSp].n}</td></tr></table></div>
   <div class="vcard"><h2 class="vpx">Party</h2>${party.length?`<table class="vt"><tr><th></th><th>Name</th><th class="n">Level</th><th class="n">EXP</th></tr>${party.map(m=>`<tr><td><img class="px" src="${imIm(m)}" alt=""></td><td>${nm(m)}</td><td class="n">${m.lv}</td><td class="n">${fmt(m.exp)}</td></tr>`).join('')}</table>`:'<p>No creatures yet.</p>'}</div></div>
   <div class="vcard"><h2 class="vpx">Badges</h2><div class="vbadges">${GYMS.map(g=>`<span class="${(G.badges||{})[g.id]?'':'off'}"><img class="px" src="${BADGE[g.id]}" alt="${(G.badges||{})[g.id]?g.badge+' Badge':'Badge not earned'}"><small>${(G.badges||{})[g.id]?g.badge:'?????'}</small></span>`).join('')}</div>${G.hof&&G.hof.length?`<p style="margin:10px 0 0"><b>&#9733; Summit League Champion</b> &middot; Hall of Fame entries: ${G.hof.length}</p>`:''}</div>
   <div class="vcard"><h2 class="vpx">Medals</h2><div class="vmedals">${MEDALS.map(m=>`<div class="${G.medals[m.id]?'':'off'}"><img class="px" src="${IC.medal}" alt=""><span><b>${m.n}</b><br>${m.d}</span></div>`).join('')}</div></div>`};

PAGES.settings=()=>head('Settings','Make the game yours')+`<div class="vcard"><h2 class="vpx">Trainer sprite</h2><p>This is how you appear on your trainer card and in battle.</p>${lookGrid('lk2',G.look)}<div style="margin-top:10px"><button class="vbtn" data-act="saveLook">Save sprite</button></div></div><div class="vcard"><h2 class="vpx">Sound</h2><p>Music and sound effects play during battles.</p><button class="vbtn" data-act="sound">Sound: ${muted?'off':'on'}</button></div>
  <div class="vcard"><h2 class="vpx">Account</h2><p>Logged in as <b>${escH(G.name)}</b>. This test version keeps your account only in this browser, so clearing site data will erase it.</p><div class="vrow"><button class="vbtn ghost" data-act="logout">Log out</button><button class="vbtn red" data-act="delAcc">${UI.del===2?'Tap again to delete forever':'Delete this account'}</button></div></div>
  <div class="vcard"><h2 class="vpx">Creator tools</h2>${(()=>{if(DBH)return OWNER?`<p>You own this game, so the creator tools are on for you. Your edits are saved to the game's shared database and <b>every player sees them right away</b>.</p><a class="vbtn" href="#creator" style="display:inline-grid;place-items:center;text-decoration:none">Open creator tools</a>`:'<p>Only the owner of this game can edit creatures.</p>';const c=creatorRec();if(!c)return`<p>Become this game's creator to edit species, sprites and moves. Only this account will see the <b>Creator</b> tab, and it asks for the passcode each session.</p><p class="vnote">Test version: edits are saved in this browser. The passcode keeps casual players out, but it is not real security.</p><div class="vrow"><input id="cNew" type="password" placeholder="New passcode" autocomplete="new-password" style="font:inherit;font-size:16px;padding:8px 10px;border:2px solid #9ab8b0;border-radius:8px;min-height:44px" aria-label="New passcode"><input id="cNew2" type="password" placeholder="Repeat passcode" autocomplete="new-password" style="font:inherit;font-size:16px;padding:8px 10px;border:2px solid #9ab8b0;border-radius:8px;min-height:44px" aria-label="Repeat passcode"><button class="vbtn gold" data-act="creatorSet">Become creator</button></div><div class="verr" id="cSetErr"></div>`;
   if(c.owner===UID)return`<p>You are the creator of this game.</p><a class="vbtn" href="#creator" style="display:inline-grid;place-items:center;text-decoration:none">Open creator tools</a>`;return'<p>Creator tools belong to another account in this browser.</p>'})()}</div>`;

function welcomeModal(){modal(`<div class="vtalk"><div><h2 class="vpx" style="margin:0 0 8px;font-size:32px;color:var(--line)">Welcome to Mossbrook</h2><div class="bub"><p>My name is Hazel and I'm the creature professor of this town. On behalf of everyone here, welcome! I'm sure you'll have lots of fun and many exciting adventures.</p><p>But first, I'd like to give you your <b>partner creature</b>. Come to my <b>Lab</b> &ndash; it's already waiting there for you.</p><p class="vnote"><b>Navigating:</b> open the <b>Town</b> tab at the top, then choose <b>Professor's Lab</b>.</p></div><div style="margin-top:12px"><button class="vbtn gold" data-act="goLab">Go to the Lab &rarr;</button></div></div><img class="px" src="${durl('prof',PROF)}" alt="Professor Hazel"></div>`)}

/* ---------- auth ---------- */
function renderAuth(){
  const accs=Object.keys(ACC);
  $('vapp').innerHTML=`<div id="vban" style="margin-top:12px"><canvas id="bannerCv" class="px"></canvas><div class="vlogo vpx">Verdant Trails<small>a creature-collecting adventure</small></div></div>
  <div class="vauth"><form class="vform" id="regF" novalidate><h2 class="vpx">Create your trainer</h2>
   <div class="fr"><label class="l" for="ru">Username</label><input id="ru" type="text" autocomplete="username" maxlength="16" required></div>
   <div class="fr"><label class="l" for="rp">Password</label><input id="rp" type="password" autocomplete="new-password" required></div>
   <div class="fr"><label class="l" for="rp2">Repeat password</label><input id="rp2" type="password" autocomplete="new-password" required></div>
   <div class="fr"><span class="l" style="font-weight:800;text-align:right">Trainer</span><div class="vopts"><label><input type="radio" name="gd" value="Boy">&#9794; Boy</label><label><input type="radio" name="gd" value="Girl">&#9792; Girl</label><label><input type="radio" name="gd" value="None" checked>Prefer not to say</label></div></div>
   <div class="sec vpx" style="font-size:20px">Your trainer sprite</div><div style="padding:10px 16px">${lookGrid('lk',0)}</div>
   <div class="sec vpx" style="font-size:20px">Your starter creature</div>
   <div class="fr"><span class="l" style="font-weight:800;text-align:right">Favorite element?</span><div class="vopts">${['grass','water','fire'].map(t=>`<label><input type="radio" name="el" value="${t}">${chip(t)}</label>`).join('')}</div></div>
   <div class="fr"><span class="l" style="font-weight:800;text-align:right">Describe yourself!</span><div class="vopts">${Object.keys(PERSONA).map(p=>`<label><input type="radio" name="ps" value="${p}">${p}</label>`).join('')}</div></div>
   <div class="foot"><label class="vrow" style="font-size:14px;align-items:flex-start;flex-wrap:nowrap;gap:8px"><input type="checkbox" id="ragree" style="width:20px;height:20px;flex:none">I understand this is a test version: my account is stored only in this browser, and the password only protects it here.</label>
   <div class="verr" id="rerr" role="alert"></div><button class="vbtn gold" type="submit" style="font-size:17px">Start my adventure</button></div></form>
  <div><form class="vform" id="logF" novalidate><h2 class="vpx">Log in</h2>
   <div class="fr"><label class="l" for="lu">Username</label><input id="lu" type="text" autocomplete="username" value="${accs.length===1?escH(ACC[accs[0]].name):''}"></div>
   <div class="fr"><label class="l" for="lp">Password</label><input id="lp" type="password" autocomplete="current-password"></div>
   <div class="foot"><div class="verr" id="lerr" role="alert"></div><button class="vbtn" type="submit">Log in</button></div></form>
   <div class="vform" style="margin-top:16px;padding:14px 16px"><p style="margin:0" class="vnote">Your favorite element decides your partner: <b>grass</b> gives Mossling, <b>water</b> gives Dropple and <b>fire</b> gives Emberkit. How you describe yourself shapes its nature.</p>
   <div class="vrow" style="justify-content:center;margin-top:10px">${['mossling','dropple','emberkit'].map(s=>`<img class="px" src="${imF(s)}" alt="${SP[s].n}" style="width:96px;height:96px">`).join('')}</div></div></div></div>
  <p id="vfoot">Test version &middot; accounts are saved only in this browser.</p>`;
  drawBanner();
  $('regF').onsubmit=async e=>{e.preventDefault();const er=$('rerr');const u=$('ru').value.trim(),p=$('rp').value,p2=$('rp2').value,f=new FormData($('regF'));const el=f.get('el'),ps=f.get('ps'),gd=f.get('gd');
    if(!/^[A-Za-z0-9_]{3,16}$/.test(u))return er.textContent='Username: 3 to 16 letters, numbers or underscores.';
    if(ACC[u.toLowerCase()])return er.textContent='That username is already taken in this browser.';
    if(p.length<4)return er.textContent='Password: at least 4 characters.';if(p!==p2)return er.textContent='The passwords do not match.';
    if(!el)return er.textContent='Choose your favorite element.';if(!ps)return er.textContent='Choose how you describe yourself.';if(!$('ragree').checked)return er.textContent='Please tick the box to confirm.';
    const key=u.toLowerCase(),nat=PERSONA[ps]??NATS[rnd(4)],look=clamp(+(f.get('lk')||0),0,7);
    ACC[key]={name:u,hash:await hashPw(key,p),data:{name:u,gender:gd,look,persona:ps,created:Date.now(),money:500,tlv:1,txp:0,party:[],box:[],bag:{cap:5,pot:3},seen:{},caught:{},stats:{explores:0,battles:0,wins:0,catches:0},starterSp:STARTERS[el],nature:nat,starterGot:false,visited:{},lastGift:'',daily:null,medals:{},played:0}};
    persist();login(key);audio();UI.welcome=true;location.hash='#news';render()};
  $('logF').onsubmit=async e=>{e.preventDefault();const er=$('lerr'),key=$('lu').value.trim().toLowerCase();
    if(!ACC[key])return er.textContent='No trainer with that name in this browser.';if(ACC[key].hash!==await hashPw(key,$('lp').value))return er.textContent='Wrong password.';
    login(key);audio();if(!location.hash)location.hash='#news';render()}}

/* ---------- actions ---------- */
let busy=false;
function zlog(id,t,k=''){(UI.zlog[id]=UI.zlog[id]||[]).unshift({t,k});UI.zlog[id].length=Math.min(UI.zlog[id].length,8)}
async function explore(id){const z=ZONES.find(x=>x.id===id);if(busy||!z||G.tlv<z.lv)return;if(!party.some(m=>m.hp>0)){render();return}
  busy=true;G.stats.explores++;G.visited[id]=1;const r=Math.random();
  if(r<.62&&z.pool.length){const sp=wpick(z.pool),lv=z.lvr[0]+rnd(z.lvr[1]-z.lvr[0]+1),had=!!G.caught[sp];
    const res=await runBattle({sp,lv},z.kind,`${z.n} · wild encounter`);G.stats.battles++;const n=SP[sp].n;
    if(res.r==='win'){const x=5+lv;G.stats.wins++;gainTXP(x);zlog(id,`Defeated a wild ${n} (Lv ${lv}). +${res.coins} coins, +${x} trainer points.`,'win')}
    else if(res.r==='caught'){const x=10+(had?0:15);gainTXP(x);zlog(id,`Caught a wild ${n}!${had?'':' New catalog entry!'} +${x} trainer points.`,'catch');toast(`${n} was caught!`,'gold')}
    else if(res.r==='lost'){zlog(id,`Your party fainted against a wild ${n}. Let them recover at the Rest House.`,'bad')}
    else zlog(id,`You got away from a wild ${n}.`)}
  else if(r<.85){const q=Math.random();
    if(q<.45){const c=20+rnd(61);G.money+=c;zlog(id,`You found ${c} coins hidden in the grass.`,'win')}
    else{const it=q<.75?'cap':q<.92?'pot':q<.97?'sup':'revive';bag[it]=(bag[it]||0)+1;zlog(id,`You found a ${ITEM[it].n}!`,'win')}gainTXP(2);sfx('ok')}
  else zlog(id,['Only the wind rustling the leaves...','Something moved, but it was just a shadow.','You searched for a while and found nothing.','A bird flew off in the distance.'][rnd(4)]);
  checkMedals();saveAcc();busy=false;render()}
const ACT={
  logout:()=>logout(),goLab:()=>{closeModal();location.hash='#lab'},closeModal:()=>closeModal(),
  tab:d=>{UI.tab[d.p]=d.t;UI.shopOpen=null;render()},
  pmove:d=>{const i=+d.i,j=i+ +d.d;if(j<0||j>=party.length)return;[party[i],party[j]]=[party[j],party[i]];saveAcc();render()},
  mon:d=>{UI.del=0;monModal(d.w,+d.i)},
  lead:()=>{const{i}=UI.open;const m=party.splice(i,1)[0];party.unshift(m);saveAcc();closeModal();render();toast(`${nm(m)} now leads your party.`)},
  toBox:()=>{const{i}=UI.open;if(party.length<2)return;const m=party.splice(i,1)[0];G.box.push(m);saveAcc();closeModal();render();toast(`${nm(m)} was sent to storage.`)},
  toParty:()=>{const{i}=UI.open;if(party.length>=6)return;const m=G.box.splice(i,1)[0];party.push(m);saveAcc();closeModal();render();toast(`${nm(m)} joined your party.`)},
  release:()=>{const{where,i}=UI.open;if(UI.del!==1){UI.del=1;monModal(where,i);return}const arr=where==='party'?party:G.box;if(where==='party'&&party.length<2)return;const m=arr.splice(i,1)[0];UI.del=0;saveAcc();closeModal();render();toast(`${nm(m)} was released back into the wild.`)},
  useItem:d=>useModal(d.id),
  useOn:d=>{const it=ITEM[d.id],m=party[+d.i];if(!m||!(bag[d.id]>0))return;const f=m.hp;if(it.k==='revive'){if(m.hp>0)return;m.hp=Math.floor(m.mhp/2)}else{if(m.hp<=0||m.hp>=m.mhp)return;m.hp=Math.min(m.mhp,m.hp+it.v)}
    bag[d.id]--;sfx('heal');saveAcc();closeModal();render();toast(it.k==='revive'?`${nm(m)} was revived!`:`${nm(m)} recovered ${m.hp-f} HP.`)},
  shopOpen:d=>{const k=d.id+(d.d==='1'?'d':'');UI.shopOpen=UI.shopOpen===k?null:k;render()},
  buy:d=>{const daily=d.d==='1',D=dailyOffer();const price=daily?D.price:PRICES[d.id];let q=Math.floor(+($('qty')||{}).value||1);q=clamp(q,1,daily?Math.max(1,D.left):99);
    if(daily&&D.left<q)return toast('No more daily offers left today.','bad');const tot=price*q;if(G.money<tot)return toast(`You need ${fmt(tot)} coins for that.`,'bad');
    G.money-=tot;bag[d.id]=(bag[d.id]||0)+q;if(daily)G.daily={d:today(),n:((G.daily&&G.daily.d===today())?G.daily.n:0)+q};sfx('ok');checkMedals();saveAcc();render();toast(`You bought ${q}× ${ITEM[d.id].n} for ${fmt(tot)} coins!`,'gold')},
  rest:()=>{heal();sfx('heal');saveAcc();render();toast('Your party is fully rested!')},
  starter:async()=>{if(G.starterGot)return;const im=$('starterImg');document.querySelectorAll('[data-act=starter]').forEach(b=>b.disabled=true);audio();sfx('shake');await sleep(1300);
    const m=mk(G.starterSp,5);m.nat=G.nature||'';calc(m);m.hp=m.mhp;party.push(m);G.starterGot=true;G.seen[m.sp]=1;G.caught[m.sp]=1;
    im.classList.remove('shake');im.src=imFm(m);im.style.width=im.style.height='160px';im.classList.add('pop');sfx('pop');cry(m.sp);
    gainTXP(10);checkMedals();saveAcc();await sleep(900);
    modal(`<div class="vmhead"><img class="px" src="${imFm(m)}" alt=""><div><h2 class="vpx" style="margin:0;font-size:32px;color:var(--line)">${nm(m)} is yours!</h2><p>Your new partner has a <b>${NATN[m.nat]}</b> nature (${NATD[m.nat]}). Take good care of it!</p><p>The <b>Meadow Path</b> is a perfect place for your first steps together.</p><button class="vbtn gold" data-act="goMeadow">Go to Meadow Path &rarr;</button></div></div>`);render()},
  goMeadow:()=>{closeModal();location.hash='#zone-meadow'},
  gift:()=>{if(G.lastGift===today())return;G.lastGift=today();bag.cap=(bag.cap||0)+2;bag.pot=(bag.pot||0)+1;G.money+=100;gainTXP(10);sfx('ok');checkMedals();saveAcc();render();toast('Daily gift: 2 Capsules, 1 Potion and 100 coins!','gold')},
  explore:d=>explore(d.z),challenge:d=>challenge(d.t),
  saveLook:()=>{const el=document.querySelector('input[name=lk2]:checked');if(!el)return;G.look=clamp(+el.value,0,7);saveAcc();render();toast('Trainer sprite saved!')},
  dex:d=>dexModal(d.sp),
  sound:()=>{mb.click();render()},
  delAcc:()=>{if(UI.del!==2){UI.del=2;render();return}UI.del=0;delete ACC[UID];persist();G=null;UID=null;party=[];bag={};try{localStorage.removeItem(SK)}catch(e){}location.hash='';render();toast('Account deleted.')}};
document.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(!a||battleOn)return;if(a.tagName==='A')e.preventDefault();const f=ACT[a.dataset.act];if(f)f(a.dataset,a)});
$('vmodal').addEventListener('click',e=>{if(e.target.id==='vmodal')closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!battleOn&&!$('vmodal').classList.contains('hide'))closeModal()});
async function boot(){await applyMods();try{const k=localStorage.getItem(SK);if(k&&ACC[k])login(k)}catch(e){}render();initRemote()}
