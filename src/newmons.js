/* ================= NEW SPECIES: hand-drawn sprites + new evolutions + legendaries ================= */
TYPES.dragon=['DRAGON','#6a4ae0'];
EFF.dragon={dragon:2,rock:.5};for(const t of['fire','water','grass','electric'])EFF[t].dragon=.5;
Object.assign(MV,{
 hornrush:{n:'Horn Rush',t:'rock',p:75,a:95,pp:15},
 pollen:{n:'Pollen Puff',t:'grass',p:0,a:85,pp:20,st:'par'},
 nectar:{n:'Nectar Drain',t:'grass',p:55,a:100,pp:15,fx:'drain'},
 talon:{n:'Crest Talon',t:'wind',p:70,a:100,pp:20},
 dclaw:{n:'Dragon Claw',t:'dragon',p:80,a:100,pp:15},
 halo:{n:'Sky Halo',t:'dragon',p:110,a:90,pp:5},
 tidefang:{n:'Sapphire Fang',t:'dragon',p:95,a:95,pp:10},
 plushpound:{n:'Plush Pound',t:'normal',p:90,a:90,pp:10},
 lumen:{n:'Lumen Burst',t:'electric',p:90,a:90,pp:10,st:'par',sc:20},
 crush:{n:'Crag Crush',t:'rock',p:95,a:85,pp:10},
 tremor:{n:'Titan Tremor',t:'rock',p:120,a:85,pp:5},
 umbral:{n:'Umbral Rend',t:'shadow',p:95,a:95,pp:10}});
function imgSpr(code,pal){const c=mkc(64,64),g=c.getContext('2d'),im=g.createImageData(64,64),P=pal.map(hex);
  for(let i=0;i<4096;i++){const ch=code.charCodeAt(i)-97;if(ch<0)continue;const p=P[ch];im.data.set([p[0],p[1],p[2],255],i*4)}g.putImageData(im,0,0);return c}
function halfSpr(c){const h=mkc(32,32),g=h.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(c,0,0,32,32);return h}
const NEWSP={
 crestwing:{n:'Crestwing',t:'wind',b:[44,54,40,66],cr:190,xp:54,learn:[[1,'breeze'],[1,'snarl'],[8,'peck'],[14,'talon'],[22,'cyclone']],
  d:'A plucky bird whose red crest stands up when it gets excited. Flocks chatter loudly at sunrise.'},
 honeywisp:{n:'Honeywisp',t:'grass',float:1,b:[42,44,42,72],cr:170,xp:56,learn:[[1,'sap'],[1,'snarl'],[7,'pollen'],[12,'nectar'],[19,'leaf']],
  d:'It drifts between flowers collecting nectar. The dust on its wings can leave foes too stiff to move.'},
 ladhorn:{n:'Ladhorn',t:'rock',b:[60,74,72,34],cr:120,xp:66,learn:[[1,'bash'],[1,'brace'],[7,'pebble'],[14,'hornrush'],[23,'boulder']],
  d:'Its spotted shell is as hard as stone. It charges horn-first at anything that threatens its tree.'},
 rocklet:{n:'Rocklet',t:'rock',b:[48,62,68,24],cr:190,xp:58,learn:[[1,'bash'],[1,'brace'],[6,'pebble'],[14,'hornrush']],
  d:'It curls up among loose stones and is almost impossible to spot. It grows a new rock plate every winter.'},
 stonebrute:{n:'Stonebrute',t:'rock',b:[70,90,92,34],cr:90,xp:142,learn:[[1,'bash'],[1,'brace'],[6,'pebble'],[14,'hornrush'],[24,'boulder'],[30,'crush']],
  d:'It charges down mountainsides like a landslide. The amber crystals on its back sharpen as it ages.'},
 terragolem:{n:'Terragolem',t:'rock',b:[90,116,120,40],cr:45,xp:215,learn:[[1,'bash'],[1,'brace'],[14,'hornrush'],[24,'boulder'],[30,'crush'],[42,'tremor']],
  d:'Molten light glows through the cracks in its body. A single stomp can split the ground for miles.'},
 shadowyn:{n:'Shadow',t:'shadow',float:1,b:[68,96,62,94],cr:45,xp:172,learn:[[1,'lick'],[1,'snarl'],[9,'sneak'],[19,'terror'],[26,'toxicmist'],[34,'umbral']],
  d:'A wisp of living darkness that flickers like purple flame. Only its red eye can be seen at night.'},
 aurexion:{n:'Aurexion',t:'dragon',b:[100,112,100,108],cr:3,xp:255,legend:1,learn:[[1,'dclaw'],[1,'cyclone'],[1,'brace'],[40,'halo']],
  d:'A legendary creature said to ride the clouds above Storm Peak. Its golden halo glows brighter than lightning.'},
 azuryth:{n:'Azuryth',t:'dragon',b:[104,108,96,112],cr:3,xp:255,legend:1,learn:[[1,'dclaw'],[1,'tidal'],[1,'brace'],[40,'tidefang']],
  d:'A legendary creature sleeping deep in the Crystal Cave. Its sapphire charms hum with ancient power.'}};
for(const id in NEWSP){const s=NEWSP[id],I=IMGSPR[id];SP[id]={n:s.n,t:s.t,b:s.b,cr:s.cr,xp:s.xp,learn:s.learn,pal:I.p,float:s.float,legend:s.legend,draw(){}};DESC[id]=s.d;
  const f=imgSpr(I.f,I.p),bk=imgSpr(I.b,I.p);SPR[id]={f,b:bk,wf:whiten(f),wb:whiten(bk),i:halfSpr(f)}}

/* procedural evolutions */
Object.assign(SP,{
 plushare:{n:'Plushare',t:'normal',b:[82,74,66,64],cr:90,xp:150,learn:[[1,'bash'],[1,'snarl'],[6,'chomp'],[14,'fluff'],[26,'plushpound']],
  pal:['#6a4a2e','#a87e5a','#c9a582','#f2d7b6','#fff3e2','#f7a6b8','#d05a7a',K,WH],outline:'#3a2a1c',
  draw(h,b){h.e(19,14,6,15,'#a87e5a',-.35);h.e(45,14,6,15,'#a87e5a',.35);if(!b){h.e(19,15,3,10,'#f7a6b8',-.35);h.e(45,15,3,10,'#f7a6b8',.35)}
   h.e(20,59,8,4,'#a87e5a');h.e(44,59,8,4,'#a87e5a');h.e(54,48,6,5,'#fff3e2');
   h.se(32,46,21,16,['#a87e5a','#c9a582','#f2d7b6']);h.se(32,28,15,13,['#a87e5a','#c9a582','#f2d7b6']);
   for(const x of[18,24,40,46])h.e(x,38,4,3,'#fff3e2');h.e(10,47,5,5,'#c9a582');h.e(54,47,5,5,'#c9a582');
   if(b){h.e(32,50,10,8,'#fff3e2');h.e(32,24,8,5,'#a87e5a');return}
   h.e(32,50,12,9,'#fff3e2');h.e(26,27,3,3.5,K);h.e(38,27,3,3.5,K);h.r(25,25,1,2,WH);h.r(37,25,1,2,WH);h.e(32,32,2,1.5,'#d05a7a');
   h.e(21,32,3,2,'#f7a6b8');h.e(43,32,3,2,'#f7a6b8');h.p([[29,40],[35,40],[32,44]],'#d05a7a');h.e(32,40,2.5,1.5,'#d05a7a')}},
 lanternox:{n:'Lanternox',t:'electric',b:[62,72,60,90],cr:60,xp:160,float:1,learn:[[1,'zap'],[1,'snarl'],[7,'bash'],[15,'storm'],[28,'lumen']],
  pal:['#7a5a00','#e0a800','#ffe14d','#fff7b0','#2d3450','#4b5a80','#8a9cc0','#7df9ff','#c8ffff',K,WH],
  draw(h,b){h.l([[32,14],[32,4]],'#2d3450',2.5);h.p([[32,0],[38,5],[34,5],[38,11],[27,4],[31,4]],'#7df9ff');
   h.p([[8,26],[2,14],[16,22]],'#4b5a80');h.p([[56,26],[62,14],[48,22]],'#4b5a80');
   h.e(8,42,6,8,'#4b5a80');h.e(56,42,6,8,'#4b5a80');h.e(7,48,3,3,'#7df9ff');h.e(57,48,3,3,'#7df9ff');
   h.r(16,14,32,8,'#4b5a80');h.r(16,20,32,3,'#2d3450');h.r(18,14,10,2,'#8a9cc0');
   h.se(32,38,19,17,['#e0a800','#ffe14d','#fff7b0']);h.e(32,38,11,10,'#fff7b0');h.e(32,38,6,6,'#c8ffff');
   for(const x of[16,24,40,48])h.r(x-1,23,2,30,'#4b5a80');
   h.r(18,52,28,6,'#4b5a80');h.r(24,57,16,4,'#2d3450');h.r(20,52,8,2,'#8a9cc0');
   if(b)return;h.e(26,34,2.5,3.5,K);h.e(38,34,2.5,3.5,K);h.r(25,32,1,2,WH);h.r(37,32,1,2,WH);h.r(29,42,6,1.5,'#7a5a00')}},
 cragmaw:{n:'Cragmaw',t:'rock',b:[76,92,104,30],cr:60,xp:165,learn:[[1,'bash'],[1,'brace'],[6,'pebble'],[16,'boulder'],[30,'crush']],
  pal:['#2e2a26','#544c42','#7a7062','#a89c8a','#d0c6b4','#4f8a3a','#7ac05a','#e05a3a',K,WH],
  draw(h,b){h.r(12,50,12,12,'#544c42');h.r(40,50,12,12,'#544c42');h.r(13,50,5,9,'#7a7062');h.r(41,50,5,9,'#7a7062');
   h.p([[3,46],[6,22],[18,8],[44,6],[60,20],[62,44],[54,56],[10,56]],'#544c42');h.p([[7,43],[9,24],[20,11],[42,9],[56,22],[58,41],[51,52],[13,52]],'#7a7062');
   h.p([[12,24],[22,13],[34,12],[20,24]],'#a89c8a');h.p([[14,10],[20,1],[26,10]],'#544c42');h.p([[38,9],[46,0],[50,11]],'#544c42');h.p([[17,9],[20,3],[23,9]],'#a89c8a');
   h.e(34,9,12,4,'#4f8a3a');h.e(30,7,7,2.5,'#7ac05a');h.l([[50,26],[54,34],[50,42]],'#544c42',1.5);
   if(b){h.l([[24,28],[30,38],[26,48]],'#544c42',1.5);h.p([[22,20],[28,14],[34,20]],'#a89c8a');return}
   h.p([[16,24],[26,27],[17,29]],'#2e2a26');h.p([[48,24],[38,27],[47,29]],'#2e2a26');h.r(20,26,3,2,'#e05a3a');h.r(42,26,3,2,'#e05a3a');
   h.p([[14,36],[50,36],[46,47],[18,47]],'#2e2a26');for(let x=17;x<48;x+=5){h.p([[x,36],[x+4,36],[x+2,41]],'#d0c6b4');h.p([[x,47],[x+4,47],[x+2,43]],'#d0c6b4')}}}});
for(const id of['plushare','lanternox','cragmaw']){const s=SP[id],o={outline:s.outline||K};const f=pix(64,s.pal,h=>s.draw(h,false),o),bk=pix(64,s.pal,h=>s.draw(h,true),{...o,flip:true});SPR[id]={f,b:bk,wf:whiten(f),wb:whiten(bk),i:pix(32,s.pal,h=>s.draw(h,false),{...o,scale:.5})}}
Object.assign(DESC,{plushare:'It hugs its friends so warmly that they fall asleep. Its huge ears can hear a seed drop across a field.',
 lanternox:'Its glowing belly lights up mountain paths during storms. Lost travellers follow its light home.',
 cragmaw:'Its jaws can crunch through solid granite. Moss grows on its back after years of sleeping in caves.'});
SP.fluffin.evo=[{to:'plushare',lv:18}];SP.sparkern.evo=[{to:'lanternox',lv:20}];SP.bouldo.evo=[{to:'cragmaw',lv:22}];
DEX.splice(DEX.indexOf('fluffin')+1,0,'plushare');DEX.splice(DEX.indexOf('sparkern')+1,0,'lanternox');DEX.splice(DEX.indexOf('bouldo')+1,0,'cragmaw');
DEX.splice(DEX.indexOf('shadeling')+1,0,'shadowyn');DEX.push('crestwing','honeywisp','ladhorn','rocklet','stonebrute','terragolem','aurexion','azuryth');
SP.shadeling.evo=[{to:'shadowyn',lv:26}];SP.rocklet.evo=[{to:'stonebrute',lv:18}];SP.stonebrute.evo=[{to:'terragolem',lv:34}];
Object.assign(WORKDEF,{plushare:{spin:3,farm:2},lanternox:{craft:3,gold:2},cragmaw:{mine:3,gold:2},crestwing:{spin:2,chop:1},honeywisp:{farm:3},ladhorn:{chop:2,mine:2},rocklet:{mine:2},shadowyn:{gold:2,craft:2},stonebrute:{mine:3,gold:1},terragolem:{mine:4,gold:3},aurexion:{spin:3,craft:3,gold:2},azuryth:{gold:3,mine:3,farm:2}});
for(const k in WORKDEF)if(SP[k])SP[k].work=WORKDEF[k];TYPEWORK.dragon={craft:2,gold:2};
const zp=(id,a)=>{const z=ZONES.find(x=>x.id===id);if(z)z.pool.push(...a)};
zp('meadow',[['crestwing',18],['honeywisp',10]]);zp('woods',[['honeywisp',16],['ladhorn',12]]);zp('cave',[['ladhorn',14],['rocklet',22]]);zp('woods',[['shadowyn',3]]);zp('peak',[['rocklet',8]]);zp('peak',[['crestwing',12]]);zp('shore',[['crestwing',8]]);

/* legendary encounters: after becoming Champion, once per day per legend */
const LEGENDS={peak:{sp:'aurexion',lv:45,place:'Sky Shrine',hint:'Golden light flickers between the storm clouds at the summit...'},
 cave:{sp:'azuryth',lv:45,place:'Sapphire Depths',hint:'A deep hum echoes from a sealed tunnel full of blue crystals...'}};
const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function legendCard(z){const L=LEGENDS[z.id];if(!L)return'';const champ=!!(G.hof&&G.hof.length),got=G.caught[L.sp],tried=(G.legTry||{})[L.sp]===dayKey();
  if(!champ)return`<div class="vcard vleg locked"><b>????????????</b><p class="vnote" style="margin:4px 0 0">Something powerful sleeps here. Only a Summit League Champion may approach.</p></div>`;
  if(got)return`<div class="vcard vleg"><b>${L.place}</b><p class="vnote" style="margin:4px 0 0">The shrine is quiet now. ${SP[L.sp].n} travels with you.</p></div>`;
  return`<div class="vcard vleg"><b>${L.place}</b><p style="margin:4px 0 8px">${L.hint}</p>${tried?'<p class="vnote" style="margin:0">It vanished for today. Come back tomorrow.</p>':`<button class="vbtn gold" data-act="legend" data-z="${z.id}" style="width:100%" ${party.some(m=>m.hp>0)?'':'disabled'}>Approach the ${L.place}</button>`}</div>`}
{const old=PAGES.zone;PAGES.zone=id=>{const h=old(id),z=ZONES.find(x=>x.id===id);if(!z||G.tlv<z.lv||!LEGENDS[id])return h;return h.replace('<ul class="vlog">',legendCard(z)+'<ul class="vlog">')}}
ACT.legend=async d=>{const L=LEGENDS[d.z],z=ZONES.find(x=>x.id===d.z);if(!L||busy||!(G.hof&&G.hof.length)||G.caught[L.sp])return;G.legTry=G.legTry||{};if(G.legTry[L.sp]===dayKey())return;
  G.legTry[L.sp]=dayKey();saveAcc();busy=true;const n=SP[L.sp].n;
  const res=await runBattle({sp:L.sp,lv:L.lv},z.kind,`${L.place} · legendary encounter`);G.stats.battles++;
  if(res.r==='caught'){gainTXP(200);zlog(z.id,`You caught the legendary ${n}! +200 trainer points.`,'catch');toast(`${n} was caught!`,'gold')}
  else if(res.r==='win'){G.stats.wins++;gainTXP(60);zlog(z.id,`${n} was defeated and vanished into the light. It may return tomorrow.`,'win')}
  else zlog(z.id,`${n} disappeared. It may return tomorrow.`,res.r==='lost'?'bad':'');
  checkMedals();busy=false;saveAcc();render()};
