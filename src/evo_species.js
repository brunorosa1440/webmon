/* ================= EVOLVED FORMS (built-in) ================= */
Object.assign(SP,{
 pyrolynx:{n:'Pyrolynx',t:'fire',b:[64,82,58,84],cr:45,xp:142,learn:[[1,'bash'],[1,'snarl'],[5,'cinder'],[11,'chomp'],[17,'blaze'],[24,'fluff']],
  pal:['#7a2416','#d8482a','#f47a3a','#ffd27a','#ffb020','#fff06a',K,WH],
  draw(h,b){h.p([[44,46],[60,30],[57,18],[63,8],[52,20],[48,36]],'#ffb020');h.p([[47,44],[56,30],[55,22],[51,32]],'#fff06a');
   h.r(18,48,7,12,'#7a2416');h.r(39,48,7,12,'#7a2416');h.e(21,60,5,3,'#7a2416');h.e(42,60,5,3,'#7a2416');
   h.se(32,43,17,13,['#7a2416','#d8482a','#f47a3a']);
   h.p([[14,28],[16,6],[22,16],[28,2],[33,14],[39,2],[43,16],[49,6],[50,28]],'#ffb020');h.p([[20,26],[24,10],[29,18],[33,8],[37,18],[42,10],[44,26]],'#fff06a');
   h.se(32,27,13,11,['#7a2416','#d8482a','#f47a3a']);h.p([[19,22],[16,9],[26,17]],'#d8482a');h.p([[45,22],[48,9],[38,17]],'#d8482a');
   if(b){h.e(32,38,7,9,'#f47a3a');h.r(31,30,2,14,'#d8482a');return}
   h.e(32,32,6,4,'#ffd27a');h.p([[23,25],[29,24],[28,28]],K);h.p([[41,25],[35,24],[36,28]],K);h.r(25,25,1,1,WH);h.r(38,25,1,1,WH);h.r(31,30,2,1,'#7a2416');h.e(32,46,8,6,'#ffd27a')}},
 cascadrop:{n:'Cascadrop',t:'water',b:[70,66,76,62],cr:45,xp:142,learn:[[1,'bash'],[1,'brace'],[5,'jet'],[12,'chomp'],[18,'tidal'],[26,'pebble']],
  pal:['#183a7a','#2f6fd0','#5aa8f0','#b6e4ff','#22c0b0','#7ff0e0',K,WH],
  draw(h,b){h.e(10,40,6,10,'#2f6fd0',.4);h.e(54,40,6,10,'#2f6fd0',-.4);h.e(8,47,4,3,'#7ff0e0');h.e(56,47,4,3,'#7ff0e0');
   h.e(22,60,7,3,'#183a7a');h.e(42,60,7,3,'#183a7a');
   h.p([[32,5],[14,33],[50,33]],'#183a7a');h.p([[32,7],[15,33],[49,33]],'#2f6fd0');h.se(32,43,21,18,['#183a7a','#2f6fd0','#5aa8f0']);
   h.p([[32,1],[26,12],[38,12]],'#22c0b0');h.p([[25,7],[17,10],[24,15]],'#22c0b0');h.p([[39,7],[47,10],[40,15]],'#22c0b0');h.r(31,3,2,6,'#7ff0e0');
   if(b){h.e(26,36,3,3,'#b6e4ff');h.e(38,46,3,3,'#b6e4ff');h.e(30,52,2,2,'#b6e4ff');return}
   h.e(32,51,13,7,'#b6e4ff');h.e(24,37,4,4,WH);h.e(40,37,4,4,WH);h.e(25,38,2,3,K);h.e(39,38,2,3,K);h.r(20,32,7,2,'#183a7a');h.r(37,32,7,2,'#183a7a');h.r(28,46,8,1,'#183a7a')}},
 thornback:{n:'Thornback',t:'grass',b:[72,74,78,50],cr:45,xp:142,learn:[[1,'bash'],[1,'snarl'],[5,'sap'],[10,'leaf'],[18,'root'],[26,'boulder']],
  pal:['#1f5a22','#3d9a3a','#6fd05a','#5a3a1e','#a8784a','#e0b888','#ff7ab0','#ffd0e4',K,WH],
  draw(h,b){for(let a=-3.05;a<=-.05;a+=.32){h.e(32+Math.cos(a)*24,42+Math.sin(a)*21,6,12,'#1f5a22',a+Math.PI/2);h.e(32+Math.cos(a)*22,41+Math.sin(a)*19,4.5,10,'#3d9a3a',a+Math.PI/2)}
   h.r(15,52,9,9,'#5a3a1e');h.r(40,52,9,9,'#5a3a1e');h.r(16,52,4,7,'#a8784a');
   h.se(32,45,21,16,['#5a3a1e','#a8784a','#e0b888']);
   if(b){h.e(32,38,18,14,'#1f5a22');h.e(31,36,16,12,'#3d9a3a');for(let i=0;i<7;i++)h.e(20+i*4,32+(i%2)*7,2,5,'#6fd05a',.4);return}
   h.e(32,50,14,9,'#e0b888');h.p([[22,40],[29,42],[22,44]],'#5a3a1e');h.p([[42,40],[35,42],[42,44]],'#5a3a1e');h.e(26,45,2,3,K);h.e(38,45,2,3,K);h.r(25,44,1,1,WH);h.r(37,44,1,1,WH);h.e(32,51,2.5,2,'#5a3a1e');
   h.p([[24,54],[27,58],[28,54]],'#6fd05a');h.p([[40,54],[37,58],[36,54]],'#6fd05a');
   for(const[x,y]of[[22,20],[32,15],[42,20]]){h.e(x-2.5,y,2.5,2.5,'#ff7ab0');h.e(x+2.5,y,2.5,2.5,'#ff7ab0');h.e(x,y-2.5,2.5,2.5,'#ff7ab0');h.e(x,y+2.5,2.5,2.5,'#ff7ab0');h.e(x,y,1.5,1.5,'#ffd0e4')}}}});
Object.assign(DESC,{pyrolynx:'Its blazing mane grows wilder the more it trusts its trainer. It can leap across rooftops in a single bound.',cascadrop:'It can carry a small river in its body. When angry, it fires water hard enough to split stone.',thornback:'A walking garden. Birds nest in the leaves on its back, and it protects them fiercely.'});
for(const id of['pyrolynx','cascadrop','thornback']){const s=SP[id],o={outline:s.outline||K};const f=pix(64,s.pal,h=>s.draw(h,false),o),bk=pix(64,s.pal,h=>s.draw(h,true),{...o,flip:true});SPR[id]={f,b:bk,wf:whiten(f),wb:whiten(bk),i:pix(32,s.pal,h=>s.draw(h,false),{...o,scale:.5})}}
SP.emberkit.evo=[{to:'pyrolynx',lv:16}];SP.dropple.evo=[{to:'cascadrop',lv:16}];SP.mossling.evo=[{to:'thornback',lv:16}];
DEX.splice(DEX.indexOf('emberkit')+1,0,'pyrolynx');DEX.splice(DEX.indexOf('dropple')+1,0,'cascadrop');DEX.splice(DEX.indexOf('mossling')+1,0,'thornback');
/* ================= WORK SKILLS ================= */
const SKILLS={chop:'Chopping',mine:'Mining',gold:'Deep mining',farm:'Farming',spin:'Spinning',craft:'Crafting'};
const TYPEWORK={grass:{farm:1,chop:1},normal:{chop:1,spin:1},shadow:{gold:1},rock:{mine:1},fire:{craft:1,mine:1},water:{farm:1},wind:{spin:1},electric:{craft:1}};
const WORKDEF={emberkit:{craft:1,chop:1},pyrolynx:{craft:2,chop:2,mine:1},dropple:{farm:1},cascadrop:{farm:2,mine:1},mossling:{farm:1,chop:1},thornback:{farm:2,chop:2},
 fluffin:{spin:2,farm:1},gustling:{spin:1},buzzlet:{craft:1,farm:1},sparkern:{craft:2,gold:1},coralisk:{farm:1,spin:1},puffnimbus:{spin:2,farm:1},
 gloomcap:{chop:1,gold:1,farm:1},shadeling:{gold:1,craft:1},bouldo:{mine:2,gold:1},quartzling:{mine:2,gold:2},cindermole:{mine:2,gold:1,craft:1}};
for(const k in WORKDEF)if(SP[k])SP[k].work=WORKDEF[k];
function workOf(sp){const s=SP[sp];if(!s)return{};return s.work?s.work:(TYPEWORK[s.t]||{})}
