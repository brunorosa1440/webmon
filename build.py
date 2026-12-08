import re,base64
s=open('src/battle-engine.html').read()
def R(a,b,n=1):
    global s
    assert a in s, 'MISSING: '+a[:90]
    s=s.replace(a,b,n)
# --- HTML / CSS
s=re.sub(r"body\{margin:0;background:#10161d;[^}]*\}","",s,count=1)
R("</head>",open('src/portal.css').read()+"</head>")
R("function pix(size,pal,draw,{flip=false,outline='#1a1420',scale=1}={}){","function pix(size,pal,draw,{flip=false,outline='#1a1420',scale=1,shade=true}={}){")
R("    d[i]=P[b][0];d[i+1]=P[b][1];d[i+2]=P[b][2];d[i+3]=255}\n  if(outline){","    d[i]=P[b][0];d[i+1]=P[b][1];d[i+2]=P[b][2];d[i+3]=255}\n  if(shade)gbaShade(d,size);\n  if(outline){")
R("if((x>0&&a[i-1])||(x<size-1&&a[i+1])||(y>0&&a[i-size])||(y<size-1&&a[i+size])){const j=i*4;d[j]=o[0];d[j+1]=o[1];d[j+2]=o[2];d[j+3]=255}}}","const nb=x>0&&a[i-1]?i-1:x<size-1&&a[i+1]?i+1:y>0&&a[i-size]?i-size:y<size-1&&a[i+size]?i+size:-1;if(nb>=0){const j=i*4,k=nb*4,lum=d[k]+d[k+1]+d[k+2],m=shade&&lum>200&&lum<700?.22:0;d[j]=o[0]*(1-m)+d[k]*m*.55;d[j+1]=o[1]*(1-m)+d[k+1]*m*.55;d[j+2]=o[2]*(1-m)+d[k+2]*m*.55;d[j+3]=255}}}")
R("function mkH(g){",r"""function gbaShade(d,size){const n=size*size,a=new Uint8Array(n),src=new Uint8ClampedArray(d);for(let i=0;i<n;i++)a[i]=d[i*4+3]?1:0;
  const lum=i=>src[i*4]*.3+src[i*4+1]*.59+src[i*4+2]*.11,same=(i,j)=>a[j]&&src[i*4]===src[j*4]&&src[i*4+1]===src[j*4+1]&&src[i*4+2]===src[j*4+2];
  const adj=(i,f)=>{for(let c=0;c<3;c++)d[i*4+c]=Math.max(0,Math.min(255,f>0?src[i*4+c]+(255-src[i*4+c])*f:src[i*4+c]*(1+f)))};
  const R=size>40?2:1;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){const i=y*size+x;if(!a[i])continue;const L=lum(i);if(L<45||L>238)continue;
    const reg=(dx,dy)=>{const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=size||yy>=size)return false;return same(i,yy*size+xx)};
    let lit=!reg(-1,0)||!reg(0,-1),dark=false;for(let r=1;r<=R;r++)if(!reg(r,0)||!reg(0,r)||!reg(r,r))dark=true;
    if(lit&&!dark)adj(i,.22);else if(dark&&!lit)adj(i,-.24);else if(dark&&lit)adj(i,-.08)}}
function mkH(g){""")

R('<div id="holder"><div id="stage">','<div id="battle" class="hide"><div id="bhead"></div><div id="holder"><div id="stage">')
i=s.index('<div id="strip">');j=s.index('</div>',s.index('</span>',i))+6
s=s[:i]+'<div id="strip"><button id="mute">Sound: on</button><span><kbd>Arrows</kbd> move &middot; <kbd>Z</kbd> A &middot; <kbd>X</kbd> B</span></div></div>\n<div id="vapp"></div><div id="vtoasts" aria-live="polite"></div><div id="vmodal" class="hide"><div class="vmbox" role="dialog" aria-modal="true"><button class="vx" data-act="closeModal" aria-label="Close">&times;</button><div id="vmbody"></div></div></div>'+s[j:]
R('<span class="tag">TALL GRASS</span>','<span class="tag">VERDANT TRAILS</span>')
# --- JS
R("const $=id=>document.getElementById(id);","const $=id=>document.getElementById(id);let battleOn=false;",1)
R("document.addEventListener('keydown',e=>{if(e.target.closest","document.addEventListener('keydown',e=>{if(!battleOn)return;if(e.target.closest")
R("if(S.mode==='world')drawWorld(t);else{","{")
new_sp='''Object.assign(SP,{
 puffnimbus:{n:'Puffnimbus',t:'wind',b:[50,40,50,55],cr:120,xp:70,float:1,learn:[[1,'breeze'],[1,'brace'],[10,'peck'],[20,'cyclone']],pal:['#5a7ab0','#a8c4ec','#e4f0ff','#ffffff','#ffd23f',K,'#f7a6b8'],outline:'#3a4a70',
  draw(h,b){h.p([[48,48],[58,52],[54,53],[61,60],[49,55],[53,53]],'#ffd23f');h.e(18,40,12,10,'#a8c4ec');h.e(46,40,12,10,'#a8c4ec');h.e(32,30,16,14,'#a8c4ec');h.e(32,47,20,8,'#a8c4ec');
   h.e(18,39,11,9,'#e4f0ff');h.e(46,39,11,9,'#e4f0ff');h.e(31,29,15,13,'#e4f0ff');h.e(32,45,19,7,'#e4f0ff');h.e(26,22,5,3,'#ffffff');
   if(b){h.e(32,34,10,6,'#a8c4ec');return}h.e(26,36,2.5,3.5,K);h.e(38,36,2.5,3.5,K);h.r(25,34,1,1,'#ffffff');h.r(37,34,1,1,'#ffffff');h.e(21,41,3,2,'#f7a6b8');h.e(43,41,3,2,'#f7a6b8');h.r(30,41,4,1,'#5a7ab0')}},
 gloomcap:{n:'Gloomcap',t:'shadow',b:[48,56,48,40],cr:100,xp:68,learn:[[1,'lick'],[1,'snarl'],[12,'sneak'],[22,'terror']],pal:['#3a1f5a','#6a3aa0','#9a6ad0','#f4e8ff','#e8d8c0','#b8a088','#ffe45c',K],outline:'#1a0f2e',
  draw(h,b){h.e(25,57,5,3,'#b8a088');h.e(39,57,5,3,'#b8a088');h.r(21,34,22,22,'#b8a088');h.r(23,34,18,20,'#e8d8c0');
   h.e(32,28,27,16,'#3a1f5a');h.e(31,26,25,14,'#6a3aa0');h.r(5,32,54,6,'#3a1f5a');h.e(20,20,4,3,'#f4e8ff');h.e(36,15,3,2,'#f4e8ff');h.e(47,24,4,3,'#f4e8ff');h.e(27,29,2,2,'#f4e8ff');h.e(13,24,3,2,'#9a6ad0');
   if(b)return;h.r(26,42,3,4,'#ffe45c');h.r(35,42,3,4,'#ffe45c');h.r(30,49,4,1,'#3a1f5a')}},
 quartzling:{n:'Quartzling',t:'rock',b:[40,62,80,30],cr:80,xp:72,learn:[[1,'bash'],[1,'brace'],[10,'pebble'],[20,'boulder']],pal:['#3a4a6a','#6a8ac0','#a8d0f8','#e8f6ff','#4a4a5a','#7a6a8a','#c8a8e8',K,WH],
  draw(h,b){h.r(20,53,6,6,'#4a4a5a');h.r(38,53,6,6,'#4a4a5a');
   h.p([[18,46],[14,20],[20,10],[27,22],[28,46]],'#6a8ac0');h.p([[29,46],[29,14],[36,2],[43,14],[43,46]],'#a8d0f8');h.p([[44,46],[44,24],[50,15],[55,26],[51,46]],'#c8a8e8');
   h.p([[32,40],[32,16],[35,8],[36,40]],'#e8f6ff');h.p([[17,40],[16,22],[20,14],[20,40]],'#a8d0f8');
   h.e(32,50,22,9,'#4a4a5a');h.e(31,48,20,7,'#7a6a8a');
   if(b)return;h.r(24,46,3,3,K);h.r(36,46,3,3,K);h.r(24,46,1,1,WH);h.r(36,46,1,1,WH);h.r(29,51,5,1,'#4a4a5a')}},
 coralisk:{n:'Coralisk',t:'water',b:[52,50,52,46],cr:90,xp:66,learn:[[1,'jet'],[1,'snarl'],[11,'chomp'],[20,'tidal']],pal:['#8a2a4a','#e85a8a','#ff9ab8','#ffd8e4','#ffb03b','#40c0b0',K,WH],
  draw(h,b){for(let i=0;i<5;i++){h.e(24+i*7,33,4,8,'#ffb03b',(i-2)*.3);h.e(24+i*7,32,2,4,'#ffd8e4',(i-2)*.3)}
   h.l([[16,40],[10,27]],'#e85a8a',2);h.e(10,25,2.5,2.5,'#40c0b0');h.l([[21,38],[19,25]],'#e85a8a',2);h.e(19,23,2.5,2.5,'#40c0b0');
   h.e(32,47,25,11,'#8a2a4a');h.e(31,45,23,9,'#e85a8a');h.e(26,41,10,3,'#ff9ab8');h.e(40,49,3,2,'#ffd8e4');h.e(48,45,2,2,'#ffd8e4');h.e(52,50,2,1.5,'#ffd8e4');
   if(b)return;h.e(17,45,2.5,3,K);h.e(25,45,2.5,3,K);h.r(16,44,1,1,WH);h.r(24,44,1,1,WH);h.r(19,50,4,1,'#8a2a4a')}},
 cindermole:{n:'Cindermole',t:'fire',b:[50,60,50,44],cr:90,xp:70,learn:[[1,'bash'],[1,'cinder'],[12,'chomp'],[22,'blaze']],pal:['#2a1a1a','#4a3030','#6a4a44','#ff7a2a','#ffd23f','#f0c8a0','#e8e0d0',K,WH],
  draw(h,b){h.e(12,48,7,5,'#f0c8a0');h.e(52,48,7,5,'#f0c8a0');h.r(6,50,2,3,'#e8e0d0');h.r(9,52,2,3,'#e8e0d0');h.r(54,52,2,3,'#e8e0d0');h.r(57,50,2,3,'#e8e0d0');
   h.e(23,58,6,3,'#2a1a1a');h.e(41,58,6,3,'#2a1a1a');h.p([[26,26],[30,12],[33,20],[36,10],[39,26]],'#ff7a2a');h.p([[30,26],[33,16],[36,26]],'#ffd23f');
   h.se(32,40,19,17,['#2a1a1a','#4a3030','#6a4a44']);
   if(b){h.e(32,36,6,10,'#6a4a44');return}h.e(32,49,11,6,'#6a4a44');h.e(32,42,6,4,'#f0c8a0');h.e(32,39,3,2.5,'#ff7a2a');h.r(31,38,1,1,'#ffd23f');h.r(23,33,5,2,K);h.r(36,33,5,2,K)}},
 buzzlet:{n:'Buzzlet',t:'electric',b:[36,50,36,80],cr:150,xp:56,float:1,learn:[[1,'zap'],[1,'snarl'],[9,'bash'],[18,'storm']],pal:['#7a5a00','#ffcf2a','#fff09a','#2a2a3a','#a8e8ff','#e8f8ff',K,WH],
  draw(h,b){h.e(17,22,10,6,'#a8e8ff',-.6);h.e(47,22,10,6,'#a8e8ff',.6);h.e(17,21,5,3,'#e8f8ff',-.6);h.e(47,21,5,3,'#e8f8ff',.6);
   h.l([[27,27],[22,14]],'#2a2a3a',1.5);h.e(22,13,2.5,2.5,'#ffcf2a');h.l([[37,27],[42,14]],'#2a2a3a',1.5);h.e(42,13,2.5,2.5,'#ffcf2a');h.p([[29,53],[35,53],[32,61]],'#2a2a3a');
   h.se(32,40,16,15,['#7a5a00','#ffcf2a','#fff09a']);h.r(17,41,30,3,'#2a2a3a');h.r(19,48,26,3,'#2a2a3a');
   if(b)return;h.e(26,34,3,3.5,K);h.e(38,34,3,3.5,K);h.r(25,32,1,2,WH);h.r(37,32,1,2,WH);h.r(30,38,4,1,'#7a5a00')}}});
'''
R("const ITEM={",new_sp+"const ITEM={")
R("const POCKETS=[{n:'ITEMS',ids:['pot','spot']","ITEM.revive={n:'Revive Seed',d:'Revives a fainted creature with half its HP.',k:'revive'};\nconst POCKETS=[{n:'ITEMS',ids:['pot','spot','revive']")
R("const PLATC={","const PLATC={woods:['#2a4a2a','#4e7c40','#6e9e58','#1e3a1e'],peak:['#6a665e','#9a9488','#bcb6aa','#4a4640'],")
woods='''  }else if(kind==='woods'){
    band(0,40,'#2a5a44','#3e7a54');
    for(let x=-10;x<W+10;x+=22+R()*10){g.fillStyle='#3a2a1e';g.fillRect(x+6,8,5,46);fillE(g,x+8,12+R()*10,16,12,'#1f4a2c');fillE(g,x+6,10+R()*8,12,9,'#2a5e36')}
    for(let i=0;i<10;i++){g.fillStyle='rgba(255,250,200,.18)';g.fillRect(R()*W|0,0,3,50)}
    g.fillStyle='#1e3a1e';g.fillRect(0,50,W,4);
    stripes(54,'#5e8e4a','#527e40',4);
    for(let i=0;i<14;i++){const x=R()*W|0,y=60+R()*90|0;g.fillStyle='#c88ad8';g.fillRect(x,y,3,2);g.fillStyle='#e8e0d0';g.fillRect(x+1,y+2,1,2)}
  }else if(kind==='peak'){
    band(0,26,'#5a6898','#8a98c4');band(26,44,'#8a98c4','#c0c8e4');
    for(let i=0;i<5;i++){const x=R()*W;fillE(g,x,10+R()*14,20,4,'#6a7098');fillE(g,x+8,8+R()*8,12,4,'#7a80a8')}
    const mt=(x,w,h,c1,c2)=>{g.fillStyle=c1;for(let y=0;y<h;y++){const ww=Math.round(w*y/h);g.fillRect(x-ww,50-h+y,ww*2,1)}g.fillStyle=c2;for(let y=0;y<h/4;y++){const ww=Math.round(w*y/h);g.fillRect(x-ww,50-h+y,ww*2,1)}};
    mt(40,46,38,'#7a7a90','#ffffff');mt(130,60,46,'#6a6a80','#f4f8ff');mt(210,50,36,'#7a7a90','#ffffff');
    g.strokeStyle='#ffe85a';g.lineWidth=1;g.beginPath();g.moveTo(170,4);g.lineTo(166,14);g.lineTo(172,14);g.lineTo(167,26);g.stroke();
    g.fillStyle='#4a4640';g.fillRect(0,50,W,3);
    stripes(53,'#a8a296','#9a9488',4);
    for(let i=0;i<18;i++){const x=R()*W|0,y=60+R()*92|0;fillE(g,x,y,3,1,'#7a766c');g.fillStyle='#c8c2b6';g.fillRect(x-1,y-1,2,1)}
  }else{
    band(0,54,'#1e1816','#3a302a');'''
R("  }else{\n    band(0,54,'#1e1816','#3a302a');",woods)
R("else{bag[a.id]--;const m=party[a.t],f=m.hp;m.hp=Math.min(m.mhp,m.hp+it.v);","else{bag[a.id]--;const m=party[a.t],f=m.hp;m.hp=it.k==='revive'?Math.floor(m.mhp/2):Math.min(m.mhp,m.hp+it.v);")
R("if(mode==='item'){const it=ITEM[itemId];if(m.hp<=0||m.hp>=m.mhp){","if(mode==='item'){const it=ITEM[itemId];if(it.k==='revive'?m.hp>0:(m.hp<=0||m.hp>=m.mhp)){")
s=re.sub(r"  if\(Math\.random\(\)<\.4\)\{const id=[^\n]*\n","",s,count=1)
R("  const me=party[B.pi];await giveExp(me,Math.max(1,Math.floor(SP[w.sp].xp*w.lv/7)));","  B.result='win';const me=party[B.pi];await giveExp(me,Math.max(1,Math.floor(SP[w.sp].xp*w.lv/7)));B.coins=w.lv*12+rnd(20);G.money+=B.coins;sfx('ok');await say(`You picked up ${B.coins} coins!`);")
R("async function startBattle(pool,kind){","async function startBattle(spec,kind){")
R("  const sp=pool[rnd(pool.length)],w=mk(sp,clamp(party[lead].lv-3+rnd(4),2,60));\n  B={wild:w,pi:lead,runs:0,lastAct:0,lastMove:0,pk:0};","  const sp=spec.sp,w=mk(sp,spec.lv);G.seen[sp]=1;\n  B={wild:w,pi:lead,runs:0,lastAct:0,lastMove:0,pk:0,result:'ran',coins:0};")
R("  await loop();\n  stopMusic();\n}","  await loop();\n  stopMusic();\n  return B.result;\n}")
R("    w.st={atk:0,def:0};\n","    w.st={atk:0,def:0};B.result='caught';G.caught[w.sp]=1;G.seen[w.sp]=1;G.stats.catches++;\n")
R("stored++;","G.box.push(w);")
R("heal();WP.tx=6;WP.ty=7;WP.face='d';save();return 'end'}","B.result='lost';save();return 'end'}")
R("You blacked out... and woke up at the rest spot.","Take your team to the Rest House to recover.")
s=re.sub(r"function save\(\)\{[^\n]*\n","function save(){saveAcc()}\n",s,count=1)
s=re.sub(r"function load\(\)\{[^\n]*\n","",s,count=1)
R("m.spd=st(s.b[3],m.iv[3])}","m.spd=st(s.b[3],m.iv[3]);if(m.nat){const k=m.nat==='hp'?'mhp':m.nat;m[k]=Math.floor(m[k]*1.1)}}")
R("const m={sp,lv,exp:lv**3,","const m={sp,lv,nat:NATS[rnd(NATS.length)],exp:lv**3,")
R("  if(S.trainer)ctx.drawImage(TR[S.trainer.f],","  if(S.foeTr)ctx.drawImage(S.foeTr.img,Math.round(S.foeTr.x+S.ex),S.foeTr.y);\n  if(S.trainer)ctx.drawImage(trB()[S.trainer.f],")
R("  for(const b of S.balls){","  if(S.bars)drawBars();\n  for(const b of S.balls){")
R("const pLabel=m=>m===B.wild?`Wild ${nm(m)}`:nm(m);","const pLabel=m=>m===B.wild?(B.trainer?`Foe ${nm(m)}`:`Wild ${nm(m)}`):nm(m);")
R("  const sp=spec.sp,w=mk(sp,spec.lv);G.seen[sp]=1;\n  B={wild:w,pi:lead,runs:0,lastAct:0,lastMove:0,pk:0,result:'ran',coins:0};","  const T=spec.trainer||null,foes=T?T.team.map(t=>mk(t.sp,t.lv)):[mk(spec.sp,spec.lv)],w=foes[0],sp=w.sp;G.seen[sp]=1;\n  B={wild:w,foes,fi:0,trainer:T,pi:lead,runs:0,lastAct:0,lastMove:0,pk:0,result:'ran',coins:0};")
R("S.enemy=vis(w,'e');S.player=null;S.trainer={f:0,","S.enemy=T?null:vis(w,'e');S.foeTr=T?{img:trF(T.look),x:EP.x-32,y:EP.y-62}:null;S.bars=!!T;S.player=null;S.trainer={f:0,")
R("  cry(sp);box('e',w);boxOn('e',true);\n  await say(`A wild ${nm(w)} appeared!`);","  if(T)await foeIntro(T,w);else{cry(sp);box('e',w);boxOn('e',true);\n  await say(`A wild ${nm(w)} appeared!`)}")
R("if(B.wild.hp<=0){await enemyFaint();return 'end'}","if(B.wild.hp<=0)return await enemyFaint();")
R("  await say(`Wild ${nm(w)} fainted!`);stopMusic();music('win');","  await say(`${pLabel(w)} fainted!`);const more=B.trainer&&B.fi<B.foes.length-1;if(!more){stopMusic();music('win')}")
R("  B.result='win';const me=party[B.pi];await giveExp(me,Math.max(1,Math.floor(SP[w.sp].xp*w.lv/7)));B.coins=w.lv*12+rnd(20);G.money+=B.coins;sfx('ok');await say(`You picked up ${B.coins} coins!`);\n  save()}","  const me=party[B.pi];await giveExp(me,Math.max(1,Math.floor(SP[w.sp].xp*w.lv/7*(B.trainer?1.5:1))));\n  if(more){B.fi++;B.wild=B.foes[B.fi];await say(`${B.trainer.cls} ${B.trainer.n} is about to send out ${nm(B.wild)}.`);await foeSend(B.wild);save();return 'cont'}\n  B.result='win';if(B.trainer)await foeWin(B.trainer);else{B.coins=w.lv*12+rnd(20);G.money+=B.coins;sfx('ok');await say(`You picked up ${B.coins} coins!`)}\n  save();return 'end'}")
R("async function tryRun(){\n  B.runs++;","async function tryRun(){\n  if(B.trainer){await say(\"No! There's no running from a trainer battle!\");return null}\n  B.runs++;")
R("if(it.k==='ball'){if(!inBattle){sfx('err');desc(id,\"You can't use that here.\");await sleep(1100);continue}","if(it.k==='ball'){if(!inBattle){sfx('err');desc(id,\"You can't use that here.\");await sleep(1100);continue}if(B&&B.trainer){sfx('err');desc(id,\"You can't catch another trainer's creature!\");await sleep(1300);continue}")
R("function enemyMove(){const w=B.wild,ok=w.moves.filter(s=>s.pp>0);return ok.length?ok[rnd(ok.length)].id:'flail'}","function enemyMove(){const w=B.wild,ok=w.moves.filter(s=>s.pp>0);if(!ok.length)return 'flail';if(B.trainer&&B.trainer.smart&&Math.random()<.75){const me=party[B.pi];let best=null,bv=-1;for(const s of ok){const mv=MV[s.id];const v=mv.p?mv.p*eff(mv.t,SP[me.sp].t)*(mv.t===SP[w.sp].t?1.5:1)*(mv.a||100)/100:(w.st.atk>-1&&me.st.atk>-2?25:5);if(v>bv){bv=v;best=s.id}}return best}return ok[rnd(ok.length)].id}")
R("d.onmouseenter=()=>set(i);","d.onpointermove=e=>{if(e.pointerType==='mouse'&&sel!==i)set(i)};")
R("n.onmouseenter=null","n.onpointermove=null")
R("function setHP(w,m,v){const b=$(w==='e'?'eBox':'pBox'),f=b.querySelector('.fill');f.style.width=(Math.max(0,v)/m.mhp*100)+'%';f.className='fill '+hpCls(v,m);","const HPC={};function setHP(w,m,v){const b=$(w==='e'?'eBox':'pBox'),c=HPC[w]||(HPC[w]={f:b.querySelector('.fill'),n:b.querySelector('.num')}),f=c.f;v=Math.max(0,v);f.style.transform='scaleX('+(v/m.mhp)+')';const k='fill '+hpCls(v,m);if(f.className!==k)f.className=k;const t=Math.ceil(v);if(c.t===w+t+'/'+m.mhp)return;c.t=w+t+'/'+m.mhp;v=t;")
R("await tween(d,p=>setHP(w,m,Math.round(from+(to-from)*p)))}","await tween(d,p=>setHP(w,m,from+(to-from)*(p<.5?2*p*p:1-(-2*p+2)**2/2)));setHP(w,m,to)}")
R(".fill{height:100%;width:100%;background:#48d873;box-shadow:inset 0 4px 0 #a8ffbe;transition:background .2s}",".fill{height:100%;width:100%;background:#48d873;box-shadow:inset 0 4px 0 #a8ffbe;transform-origin:0 50%;will-change:transform;transition:background .25s}")
R("  await loop();\n  stopMusic();\n  return B.result;\n}","  await loop();\n  stopMusic();\n  if(B.result!=='lost'&&party.some(m=>evoTargets(m).length))await evolveParty(party.slice());\n  return B.result;\n}")
R("  if(S.bars)drawBars();\n","  if(S.bars)drawBars();\n  if(S.evo)drawEvo(t);\n")
R("else{G.box.push(w);await say(`Your party is full. ${nm(w)} was sent to storage.`)}","else{storeMon(w,true);await say(`Your party is full. ${nm(w)} was sent to ${G.boxes[w.bx].n}.`)}")
R("if(B&&B.trainer){sfx('err');desc(id,\"You can't catch another trainer's creature!\");await sleep(1300);continue}","if(B&&B.trainer){sfx('err');desc(id,\"You can't catch another trainer's creature!\");await sleep(1300);continue}if(party.length>=6&&freeBox()<0){sfx('err');desc(id,'Your party and all boxes are full! Buy a new box first.');await sleep(1500);continue}")
R("const pf=me.spd===w.spd?Math.random()<.5:me.spd>w.spd;","const sa=effSpd(me),sb=effSpd(w),pf=sa===sb?Math.random()<.5:sa>sb;")
R("      await useMove(user,isP?B.wild:party[B.pi],id||enemyMove(),isP);const r=await checkFaint();if(r)return r}\n    return null}","      await useMove(user,isP?B.wild:party[B.pi],id||enemyMove(),isP);const r=await checkFaint();if(r)return r}\n    return await endTurn()}")
R("  await useMove(B.wild,party[B.pi],enemyMove(),false);return await checkFaint()}\nasync function useMove(u,tg,id,isP){","  await useMove(B.wild,party[B.pi],enemyMove(),false);{const r=await checkFaint();if(r)return r}return await endTurn()}\nasync function useMove(u,tg,id,isP){")
R("  const mv=MV[id],slot=u.moves.find(s=>s.id===id);if(slot&&slot.pp>0)slot.pp--;\n  const un=pLabel(u),tn=pLabel(tg);","  const mv=MV[id],slot=u.moves.find(s=>s.id===id),un=pLabel(u),tn=pLabel(tg);if(!(await canAct(u,un)))return;if(slot&&slot.pp>0)slot.pp--;")
R("  if(mv.fx==='atk-1'||mv.fx==='def+1'){","  if(!mv.p&&mv.st){await inflict(tg,mv.st,tn,!isP,true);return}\n  if(mv.fx==='atk-1'||mv.fx==='def+1'){")
R("const A=u.atk*stg(u.st.atk),","const A=u.atk*stg(u.st.atk)*(u.status==='brn'?.5:1),")
R("  if(mv.fx==='drain'&&u.hp<u.mhp){","  if(mv.st&&mv.sc&&tg.hp>0&&Math.random()*100<mv.sc)await inflict(tg,mv.st,tn,!isP,false);\n  if(mv.fx==='drain'&&u.hp<u.mhp){")
R("const a=Math.floor(((3*w.mhp-2*w.hp)*SP[w.sp].cr*it.m)/(3*w.mhp));","const a=Math.floor(((3*w.mhp-2*w.hp)*SP[w.sp].cr*it.m*(w.status==='slp'?2:w.status?1.5:1))/(3*w.mhp));")
R("b.querySelector('.nm').textContent=nm(m);","b.querySelector('.nm').textContent=(m.shiny?'\u2605 ':'')+nm(m);stTag(w,m);")
R("function vis(m,side){const s=SPR[m.sp],","function vis(m,side){const s=sprOf(m),")
R("const m={sp,lv,nat:NATS[rnd(NATS.length)],","const m={sp,lv,shiny:Math.random()<1/256,nat:NATS[rnd(NATS.length)],")
R("await giveExp(me,Math.max(1,Math.floor(SP[w.sp].xp*w.lv/7*(B.trainer?1.5:1))));","{const g0=Math.max(1,Math.floor(SP[w.sp].xp*w.lv/7*(B.trainer?1.5:1)));await giveExp(me,g0);await shareExp(me,g0)}")
R("else{cry(sp);box('e',w);boxOn('e',true);","else{cry(sp);box('e',w);boxOn('e',true);if(w.shiny)await shinySparkle();")
R("B.result='caught';G.caught[w.sp]=1;","B.result='caught';G.caught[w.sp]=1;if(w.shiny){G.shinyDex=G.shinyDex||{};G.shinyDex[w.sp]=1}")
R("Lv${m.lv}${m.hp<=0?' &middot; FNT':''}","Lv${m.lv}${m.hp<=0?' &middot; FNT':m.status?' &middot; '+STN[m.status][0]:''}")
R("else{bag[a.id]--;const m=party[a.t],f=m.hp;m.hp=it.k==='revive'","else if(it.k==='cure'){bag[a.id]--;const m=party[a.t];m.status=null;m.sleep=0;if(a.t===B.pi)stTag('p',m);sfx('heal');await say(`You used a ${it.n}. ${nm(m)} is cured!`)}\n    else{bag[a.id]--;const m=party[a.t],f=m.hp;if(it.k==='revive'){m.status=null;m.sleep=0}m.hp=it.k==='revive'")
R("if(mode==='item'){const it=ITEM[itemId];if(it.k==='revive'?m.hp>0:","if(mode==='item'){const it=ITEM[itemId];if(it.k==='cure'?!(m.status&&m.hp>0):it.k==='revive'?m.hp>0:")
R("const v=mv.p?mv.p*eff(","const v=(!mv.p&&mv.st&&me.status)?0:mv.p?mv.p*eff(")
# ---- raid mode in the battle engine ----
R("(B.trainer?`Foe ${nm(m)}`:`Wild ${nm(m)}`)","(B.trainer?`Foe ${nm(m)}`:B.raid?`The raid boss ${nm(m)}`:`Wild ${nm(m)}`)")
R("result:'ran',coins:0};party.forEach(m=>m.st={atk:0,def:0});","result:'ran',coins:0};party.forEach(m=>m.st={atk:0,def:0});if(spec.raid){const X=spec.raid;w.mhp=X.max;w.hp=X.hp;w.atk=X.atk;w.def=X.def;w.shiny=X.shiny;w.raid=1;w.status=null;B.raid={turns:X.turns,used:0,dealt:0,mult:X.mult}}")
R("  const f=tg.hp;tg.hp=Math.max(0,tg.hp-d);","  if(B.raid){if(tg===B.wild){d=Math.max(1,Math.round(d*B.raid.mult));d=Math.min(d,tg.hp-1);B.raid.dealt+=Math.max(0,d)}else d=Math.max(1,Math.min(Math.round(d*.6),Math.ceil(tg.mhp*.22)))}\n  const f=tg.hp;tg.hp=Math.max(0,tg.hp-d);")
R("if(r==='end')return}}","if(r==='end')return;if(B.raid&&a===0){B.raid.used++;if(B.raid.used>=B.raid.turns&&B.wild.hp>0&&party.some(m=>m.hp>0)){await say(`You used all of today's raid attacks. ${nm(B.wild)} is still standing!`);B.result='raid';return}}}}")
R("if(it.k==='ball'){const r=await throwBall(a.id);if(r)return r}","if(it.k==='ball'){if(B.raid){const ok=raidBallOk();if(ok!==true){await say(ok);return}}const r=await throwBall(a.id);if(r)return r}")
R("await say(`A wild ${nm(w)} appeared!`)","await say(B.raid?`The raid boss ${nm(w)} appeared!`:`A wild ${nm(w)} appeared!`)")
R("*SP[w.sp].cr*it.m*","*(w.raid?raidCr(w.sp):SP[w.sp].cr)*it.m*")
R("  B.runs++;const me=party[B.pi],w=B.wild;let ok=me.spd>=w.spd;","  if(B.raid){sfx('run');await say('You left the raid.');B.result='raid';return 'end'}\n  B.runs++;const me=party[B.pi],w=B.wild;let ok=me.spd>=w.spd;")
i=s.index("/* ---------- title + field ---------- */");j=s.index("/* ---------- shell ---------- */")
s=s[:i]+"let held=[];\n"+open('src/portal.js').read()+"\n"+open('src/trdata.js').read()+"\n"+open('src/trainers.js').read()+"\n"+open('src/evo_species.js').read()+"\n"+open('src/sprdata.js').read()+"\n"+open('src/newmons.js').read()+"\n"+open('src/status.js').read()+"\n"+open('src/editor.js').read()+"\n"+open('src/gyms.js').read()+"\n"+open('src/activities.js').read()+"\n"+open('src/lotto.js').read()+"\n"+open('src/restevo.js').read()+"\n"+open('src/boxes.js').read()+"\n"+open('src/eggs.js').read()+"\n"+open('src/community.js').read()+"\n"+open('src/raid.js').read()+"\n"+s[j:]
s=re.sub(r"let armed=false;const rb=\$\('reset'\);\nrb\.onclick=[^\n]*\n[^\n]*location\.reload\(\)\};\n","",s,count=1)
R("\nmain();\n","\nboot();\n")
R("<title>Tall Grass Battle</title>","<title>Verdant Trails</title>")
s=s.replace('innerHeight-(touch?padH+90:110)','innerHeight-(touch?padH+110:150)')
f=base64.b64encode(open('src/pixelify-sans-400.woff2','rb').read()).decode()
open('index.html','w').write(s.replace('__FONT__',f))
print('built',len(s))
