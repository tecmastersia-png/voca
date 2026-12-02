/* ================= ESCENAS JUGABLES ================= */
const BB=[];let AC=null,snd=true;
function sfx(k){if(!snd||cuidando)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
  const N={pop:[[620,0,.09,'sine',.12],[880,.05,.1,'sine',.1]],clue:[[784,0,.12,'triangle',.13],[1046,.09,.14,'triangle',.13],[1318,.18,.2,'triangle',.12]],stamp:[[150,0,.12,'square',.1],[95,.03,.16,'sine',.2]],warm:[[392,0,.25,'sine',.1],[494,.12,.28,'sine',.1],[587,.24,.35,'sine',.1]],tense:[[220,0,.22,'sawtooth',.05],[233,.02,.22,'sawtooth',.05]],win:[[523,0,.16,'triangle',.14],[659,.13,.16,'triangle',.14],[784,.26,.18,'triangle',.14],[1046,.4,.5,'triangle',.15]]}[k];
  N.forEach(n=>{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+n[1];o.type=n[3];o.frequency.value=n[0];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(n[4],t+.015);g.gain.exponentialRampToValueAtTime(.001,t+n[2]);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+n[2]+.05)})}catch(_){}}
$('#bSnd').onclick=()=>{snd=!snd;$('#bSnd').setAttribute('aria-pressed',snd);$('#bSnd').style.opacity=snd?1:.5;if(snd)sfx('pop')};
let gen=0;const later=(f,ms)=>{const g=gen;setTimeout(()=>{if(g===gen)f()},ms)};
function cut(f0){const g0=gen,f=()=>{if(g0===gen)f0()},c=$('#cut');if(calm||!ok){f();snap=true;return}c.classList.add('on');setTimeout(()=>{f();snap=true;setTimeout(()=>c.classList.remove('on'),140)},310)}
function bub(o,txt,click,ms,cls){if(!ok)return null;const e=document.createElement(click?'button':'div');e.className='bub'+(cls?' '+cls:'');e.textContent=txt;if(click)e.onclick=click;$('#bubs').append(e);const b={el:e,o,dy:2.72};BB.push(b);if(ms)setTimeout(()=>rm(b),ms);return b}
function rm(b){const i=BB.indexOf(b);if(i>=0)BB.splice(i,1);if(b)b.el.remove()}
function clearB(){BB.splice(0).forEach(b=>b.el.remove())}
function emote(n,c){return bub(n,c,null,1400,'em')}
const BI={esc:'<path d="M7 11a5 5 0 0 1 10 0c0 3-3 3.500-3 6a2.500 2.500 0 0 1-5 0M10 11a2 2 0 0 1 4 0"/>',inv:'<circle cx="10.500" cy="10.500" r="5.500"/><path d="M15 15l5 5"/>',dia:'<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 19c0-6 10-6 10 0M11 19c0-6 10-6 10 0"/>',pra:'<path d="M14 6a4 4 0 0 0-5 5l-6 6 3 3 6-6a4 4 0 0 0 5-5l-3 2-2-2z"/>',reg:'<path d="M5 4h10v16H5zM8 9h4M8 13h4M15 15l5-6"/>'};
function badges(){$('#bd').innerHTML=Object.keys(TAG).map(k=>'<span class="'+(S.badges[k]?'y':'')+'" title="'+TAG[k]+'" aria-label="'+TAG[k]+(S.badges[k]?': vivido':': por vivir')+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+BI[k]+'</svg></span>').join('')}
/* actores */
const cast=()=>S.p&&ok?npcs[S.p.id]:[];
function goHome(){gen++;walk=null;if(!ok)return;Object.keys(npcs).forEach(k=>npcs[k].forEach(n=>{const h=n.userData.home;n.position.set(h[0],.09,h[1]);n.rotation.y=h[2];n.userData.look=null;n.userData.goto=null;n.userData.talk=0}));(fx.items||[]).forEach(o=>scene.remove(o));fx.items=[];if(S.p)avatar.position.set(S.p.at[0],.06,S.p.at[1])}
let conf=null;
function confetti(x,y,z){if(!ok||calm||cuidando)return;if(!conf){conf=new THREE.InstancedMesh(new THREE.PlaneGeometry(.13,.2),new THREE.MeshBasicMaterial({side:THREE.DoubleSide}),130);conf.frustumCulled=false;for(let i=0;i<130;i++)conf.setColorAt(i,C([0xff5f8f,0xffc53d,0x2f6bff,0x23c08a,0x7448ff][i%5]));scene.add(conf)}conf.userData.p=Array.from({length:130},()=>({x,y,z,vx:(Math.random()-.5)*7,vy:4+Math.random()*6,vz:(Math.random()-.5)*7,r:Math.random()*6}));conf.visible=true}
function actors(dt,t){
  Object.keys(npcs).forEach(k=>npcs[k].forEach(n=>{const u=n.userData;if(u.goto){const dx=u.goto.x-n.position.x,dz=u.goto.z-n.position.z,d=Math.hypot(dx,dz);if(d<.06){const g=u.goto;u.goto=null;if(u.lL){u.lL.rotation.x=u.lR.rotation.x=0}if(g.cb)g.cb()}else{const s=Math.min(d,2.6*dt);n.position.x+=dx/d*s;n.position.z+=dz/d*s;n.rotation.y=Math.atan2(dx,dz);if(u.lL){const q=Math.sin(t*10)*.55;u.lL.rotation.x=q;u.lR.rotation.x=-q;u.aL.rotation.x=-q*.7;u.aR.rotation.x=q*.7}}}
    else if(u.look){const a=Math.atan2(u.look.x-n.position.x,u.look.z-n.position.z),d=Math.atan2(Math.sin(a-n.rotation.y),Math.cos(a-n.rotation.y));n.rotation.y+=d*Math.min(1,dt*6)}
    if(u.talk>t){u.aR.rotation.x=-1.1+Math.sin(t*9)*.35;u.aL.rotation.x=-.5+Math.sin(t*7)*.25;n.position.y=.09+Math.abs(Math.sin(t*8))*.05}else if(S.st)n.position.y=.09}));
  if(S.st&&S.st.speak>t){avatar.userData.aR.rotation.x=-1.2+Math.sin(t*8)*.35;avatar.userData.aL.rotation.x=-.6+Math.sin(t*6)*.3}
  if(S.st&&S.st.room&&!walk){const L=S.st.look,a=Math.atan2(L.x-avatar.position.x,L.z+(S.st.dist===8.2?2:0)-avatar.position.z);turn(a,dt)}
  (fx.items||[]).forEach((o,i)=>{o.rotation.y=t*1.6;o.children[0].position.y=.95+Math.sin(t*3+i)*.14;if(S.st&&S.st.free&&o.visible&&Math.hypot(avatar.position.x-o.position.x,avatar.position.z-o.position.z)<.75)S.st.grab(o)});
  if(fx.bulbs)fx.bulbs.forEach((b,i)=>b.material.color.copy(C((Math.floor(t*2)+i)%3?0xfff0b0:[0xff7aa8,0x7fe0ff,0xffc53d][i%3])));
  if(conf&&conf.visible){let al=0;const M4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();conf.userData.p.forEach((c,i)=>{c.vy-=9*dt;c.vx*=.985;c.vz*=.985;c.x+=c.vx*dt;c.y+=Math.max(-2.4,c.vy)*dt;c.z+=c.vz*dt;c.r+=dt*7;if(c.y>-2)al=1;M4.compose(new THREE.Vector3(c.x,c.y,c.z),q.setFromEuler(e.set(c.r,c.r*.7,0)),new THREE.Vector3(1,1,1));conf.setMatrixAt(i,M4)});conf.instanceMatrix.needsUpdate=true;conf.visible=!!al}
}
/* escenarios: local comunal y sala */
const ROOM={com:[90,0],sala:[140,0]};
function rooms(){
  const wall=(g,w,d,c,fl)=>{g.add(box(w,.4,d,fl,0,-.2,0,.06),box(w,4,.2,c,0,1.9,-d/2+.1,.04),box(.2,4,d,c,-w/2+.1,1.9,0,.04),box(.2,4,d,c,w/2-.1,1.9,0,.04),box(w+.1,.2,.3,0xffffff,0,3.9,-d/2+.12,.04),box(w,.3,.12,0xffffff,0,.15,-d/2+.22,.03));for(let i=0;i<w*2;i++)g.add(box(.46,.02,d-.4,i%2?fl:0xd9b184,-w/2+.25+i*.5,.01,0,.004))};
  const a=new THREE.Group();wall(a,11,9,0xffe9d2,0xcfa271);
  a.add(cyl(1.25,1.25,.1,0xb97b4a,0,.82,0,40),cyl(.16,.24,.8,0x8a5a36,0,.4,0,16),cyl(.55,.6,.08,0x8a5a36,0,.05,0,24));
  a.add(box(.5,.02,.66,0xffffff,.2,.89,.1,.004),box(.4,.02,.5,0xfff3c4,-.45,.89,-.2,.004),cyl(.07,.06,.13,0x2f6bff,.6,.94,-.35,14),cyl(.07,.06,.13,0xff5f8f,-.5,.94,.45,14));
  [[-3.4,2.2],[0,2.5],[3.4,2.2]].forEach((q,i)=>{const w=win(1.2,1.3,q[0],q[1],-4.34);a.add(w)});
  a.add(box(3.4,.5,.06,0x7448ff,0,3.45,-4.3,.03));for(let i=0;i<12;i++)a.add(me(G('fl',()=>new THREE.ConeGeometry(.16,.3,3)),[0xff5f8f,0xffc53d,0x2f6bff,0x23c08a][i%4],-4.6+i*.84,3.5-.22*Math.sin(i/11*3.14),-3.9));
  [[-4.6,-3.4],[4.6,-3.4]].forEach(q=>{a.add(cyl(.3,.24,.5,0xe2603f,q[0],.25,q[1],18));for(let i=0;i<7;i++){const l=me(cap(.06,.12,.6),0x3fb57f,q[0]+Math.sin(i)*.16,.85,q[1]+Math.cos(i)*.16);l.rotation.set(Math.cos(i)*.5,0,-Math.sin(i)*.5);a.add(l)}});
  for(let i=0;i<6;i++){const g=i*1.047+.5;if(Math.sin(g)<-.2||1){a.add(cyl(.28,.25,.08,0x2f6bff,Math.cos(g)*2.9,.46,Math.sin(g)*2.9,18),cyl(.04,.04,.44,0x26355f,Math.cos(g)*2.9,.22,Math.sin(g)*2.9,8))}}
  a.add(cyl(.02,.02,1.1,0x26355f,0,3.7,0,6),me(G('lm',()=>new THREE.ConeGeometry(.55,.4,24,1,true)),0xffb545,0,3.1,0),me(G('lmb',()=>new THREE.SphereGeometry(.17,14,10)),glow(0xfff0c0),0,2.95,0));
  const A=bake(a);A.position.set(ROOM.com[0],0,ROOM.com[1]);scene.add(A);
  const b=new THREE.Group();wall(b,12,10,0xe9e4f8,0xb98a5c);
  b.add(box(4.6,.5,1.6,0x8a5a36,0,.25,-3.4,.05),box(3.6,1,.5,0x6f4426,0,1,-3,.06),box(3.8,.1,.8,0x8a5a36,0,1.52,-3,.03),box(1.1,1.7,.2,0x5a3bd1,0,1.6,-4,.08),tor(.4,.07,0xffd34d,0,3.1,-4.75),sph(.16,0xffd34d,0,3.1,-4.75,14));
  [-3.2,3.2].forEach(x=>{b.add(win(1.1,1.6,x*1.25,2.2,-4.84),cyl(.2,.24,3.6,0xffffff,x,1.8,-4.4,18))});
  b.add(box(.95,1.05,.6,0x8a5a36,0,.52,-.2,.06),box(1.1,.07,.75,0x6f4426,0,1.08,-.2,.02),cyl(.015,.015,.35,0x26355f,.2,1.28,-.35,6),sph(.05,0x26355f,.2,1.47,-.35,10));
  [-2.6,2.6].forEach(x=>[1.7,3].forEach(z=>{b.add(box(2.8,.09,.5,0x8a5a36,x,.48,z,.02),box(2.8,.6,.09,0x8a5a36,x,.8,z+.26,.02),box(.1,.5,.46,0x6f4426,x-1.2,.24,z,.02),box(.1,.5,.46,0x6f4426,x+1.2,.24,z,.02))}));
  const B=bake(b);B.position.set(ROOM.sala[0],0,ROOM.sala[1]);scene.add(B);
  /* estado del barrio: antes y después */
  const g=fx.b4={losa:new THREE.Group(),cel:new THREE.Group(),agua:new THREE.Group()},h=fx.af={losa:new THREE.Group(),cel:new THREE.Group(),agua:new THREE.Group()};
  [-9.6,-8,-6.4].forEach(x=>g.losa.add(cyl(.05,.07,.7,0xff5a3d,x,.4,1.25,8)));g.losa.add(box(3.3,.1,.03,0xffd34d,-8,.6,1.25,.01),box(1,.6,.05,0xffffff,-8,.85,1.3,.02),box(.8,.1,.06,0xff3d4f,-8,.85,1.32,.01));
  fx.bulbs=[];[-1,1].forEach(s=>{for(let i=0;i<9;i++){const m=new THREE.Mesh(G('bb',()=>new THREE.SphereGeometry(.09,10,8)),new THREE.MeshBasicMaterial({color:0xffffff}));m.position.set(-10.7+i*.68,2.75-.4*Math.sin(i/8*Math.PI),3.2+s*1.9);h.losa.add(m);fx.bulbs.push(m)}h.losa.add(cyl(.04,.04,2.8,0x26355f,-10.8,1.4,3.2+s*1.9,8),cyl(.04,.04,2.8,0x26355f,-5.2,1.4,3.2+s*1.9,8))});
  g.cel.add(box(.5,.4,.45,0xb98a5c,5.7,.2,3.7,.03),box(.05,.42,.47,0xff3d4f,5.7,.2,3.7,.01));g.cel.children[0].rotation.y=.5;
  [0,1,2].forEach(i=>h.cel.add(box(.42,.36,.42,0xd9a066,5.7,.2+i*.37,3.7,.03),box(.1,.37,.43,0x23c08a,5.7,.2+i*.37,3.7,.01)));
  [[-6.4,-6.6],[-7.6,-5],[-5,-9],[-8.8,-4]].forEach((q,i)=>h.agua.add(bush(q[0]+.9,q[1]+.4,.8,0x3fb57f)));
  ['losa','cel','agua'].forEach(k=>{[g[k],h[k]].forEach(o=>scene.add(o))});
}
function worldState(){if(!ok)return;
  if(islaActiva!=='social'){if(taller)PROB.forEach(p=>{taller.antes[p.id].visible=!S.solved[p.id];taller.despues[p.id].visible=!!S.solved[p.id]});return}
  PROB.forEach(p=>{fx.b4[p.id].visible=!S.solved[p.id];fx.af[p.id].visible=!!S.solved[p.id]});const c=S.solved.agua?0xffffff:0xb07a3c;fx.wm.color.copy(C(c));fx.fm.color.copy(C(c))}
function stage(o){S.scene='stage';S.st=Object.assign({t0:tnow,dist:8,h:4.2,ang:0,speak:0},o);orbit=0;zoom=1;if(ok)rings.visible=false}
function put(room,seats,av){const R0=ROOM[room];cast().forEach((n,i)=>{const s=seats[i];n.position.set(R0[0]+s[0],.09,R0[1]+s[1]);n.userData.goto=null;n.userData.look=null;n.rotation.y=Math.atan2(-s[0],-s[1])});avatar.position.set(R0[0]+av[0],.06,R0[1]+av[1])}
const igual=(a,b)=>{const n=t=>t.toLowerCase().replace(/[^a-záéíóúñü0-9]+/g,' ').trim();a=n(a);b=n(b);return a===b||a.includes(b)||b.includes(a)};
function outro(x,done){gen++;S.badges[x[1]]=1;badges();sfx('warm');el({tag:'Lo que pasó',t:esc(fill(x[2])),p:S.note&&!igual(S.note,fill(x[2]))&&!S.acu?esc(S.note):'',eko:1,body:(S.acu?'<ul class="lst">'+S.acu.map(q=>'<li>'+esc(q[0])+' <b>'+esc(q[1])+'.</b>'+(q[2]?' '+esc(q[2]):'')+'</li>').join('')+'</ul>':'')+'<div class="row act"><button class="main" id="n">Seguir</button></div>'});S.acu=null;on('#n',()=>{clearB();const b=S.st&&S.st.room;const f=()=>{S.st=null;goHome();done()};b?cut(f):f()})}
const HINT=EKO.por_escena;
const mini=(tag,tt,body,read)=>{S.ctx='Problema: '+S.p.s+' Misión: '+S.p.mi+'. Escena: '+tag+'. '+tt;el({tag:(tag==='Acuerdo'?'Paso 3 de 3 · ':S.k===0?'Paso 1 de 3 · ':'')+tag,t:tt,body,read,eko:1,hint:HINT[tag]});document.body.classList.toggle('tall',tag==='Acuerdo');const s=document.createElement('button');s.className='chip';s.id='sk';s.textContent='Saltar';$('#sp').before(s)};
function play(x,done){closeChat();clearB();const k=x[1];({esc:pEsc,inv:pInv,dia:pDia,arg:pArg,reg:pReg})[k](x,done)}
function skip(x,done){on('#sk',()=>{clearB();if(x[1]==='reg')x=[x[0],x[1],'Saltaste el acuerdo: nadie firmó todavía.'];outro(x,done)})}
/* Escuchar: eliges a quién oír, solo dos */
function pEsc(x,done){const D=SC[S.p.id],N=cast();
  if(ok){const A=avatar.position,pts=N.map(n=>n.position).concat([A]),cx=pts.reduce((s,q)=>s+q.x,0)/4,cz=pts.reduce((s,q)=>s+q.z,0)/4;N.forEach((n,i)=>{n.userData.look=A});stage({look:new THREE.Vector3(cx,0,cz),dist:8.6,h:4.4,ang:bestAngle(pts,cx,cz,S.p.cam,8.6,4.4,N),skip:N,face:1})}
  let c=0;const heard=[];const hear=i=>{if(heard.includes(i)||c>=2)return;heard.push(i);c++;sfx('pop');S.clues[S.p.id]=(S.clues[S.p.id]||[]).concat(D.v[i]);if(ok){rm(bs[i]);N[i].userData.talk=tnow+2.6;bub(N[i],D.v[i])}Q.querySelectorAll('[data-v]')[i].setAttribute('aria-pressed',true);$('.cnt').textContent=c+' de 2';if(!ok)toast(D.v[i]);if(c===2)S.note='Te contaron: «'+heard.map(h=>D.v[h].replace(/\.$/,'')).join('» y «')+'».';if(c===2)later(()=>{bs.forEach(rm);outro(x,done)},2600)};
  mini('Escuchar','Tienes tiempo para dos personas. ¿A quiénes escuchas?','<div class="opts">'+S.p.c.map((n,i)=>'<button class="opt" data-v="'+i+'">'+n+'</button>').join('')+'</div><span class="cnt">0 de 2</span>');
  const bs=N.map((n,i)=>bub(n,'…',()=>hear(i)));on('[data-v]',b=>hear(+b.dataset.v));skip(x,done)}
/* Investigar: buscar tres pistas caminando */
function pInv(x,done){const D=SC[S.p.id];let c=0;
  const take=i=>{c++;sfx('clue');S.clues[S.p.id]=(S.clues[S.p.id]||[]).concat(D.c[i][0]);$('.cnt').textContent=c+' de 3 pistas';vista.push(i);verPista(i);$('#nx').textContent=c<3?'Buscar otra pista':'Ya vi las tres';if(c===3){S.note='Encontraste: '+D.c.map(q=>q[0].toLowerCase()).join(', ')+'.'}};
  const vista=[],verPista=i=>{const v=(D.pv||[])[i]||{};document.body.classList.add('tall');$('#pista').innerHTML='<div class="pista"><b>'+esc(D.c[i][0])+'</b>'+dibPista(v)+(v.dice?'<p>'+esc(v.dice)+'</p>':'')+'</div>';Q.scrollTop=0;S.ctx=base+' Pistas que ya vio: '+vista.map(j=>D.c[j][0]+': '+(((D.pv||[])[j]||{}).dice||'')).join(' ')};
  if(ok){const A=avatar.position;fx.items=D.c.map((q,i)=>{const g=new THREE.Group(),m=me(G('cl',()=>new THREE.OctahedronGeometry(.27,0)),mat(0xffc53d,{emissive:C(0xffa000),emissiveIntensity:.7,roughness:.25}),0,.95,0),l=new THREE.Mesh(G('cb',()=>new THREE.CylinderGeometry(.34,.34,2.4,20,1,true)),new THREE.MeshBasicMaterial({color:C(0xffd873),transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false}));l.position.y=1.2;g.add(m,l);g.position.set(q[1],0,q[2]);g.userData.i=i;scene.add(g);return g});
    stage({free:1,look:A,dist:9.5,h:6.4,ang:bestAngle([A],A.x,A.z,S.p.cam,9.5,6.4),skip:cast(),items:fx.items,grab:o=>{if(!o.visible)return;o.visible=false;walk=null;take(o.userData.i)}})}
  mini('Investigar','Busca tres pistas','<span class="cnt">0 de 3 pistas</span><div id="pista" aria-live="polite"><p>Toca una luz o camina hasta ella. Lee qué muestra cada pista.</p></div><div class="row act"><button class="main" id="nx">Ir a la más cercana</button></div>');const base=S.ctx;
  let ni=0;on('#nx',()=>{if(c>=3)return outro(x,done);if(!ok){if(ni<3)take(ni++);return}const A=avatar.position,l=fx.items.filter(o=>o.visible).sort((a,b)=>a.position.distanceTo(A)-b.position.distanceTo(A))[0];if(l)go(l.position.x,l.position.z,()=>S.st&&S.st.grab(l))});skip(x,done)}
/* una pista se puede leer: un plano con leyenda o una hoja con sus líneas */
function dibPista(v){
  if(v.plano){const L=v.leyenda||[],C={x:'#e9c7c7',v:'#bfe6cf','#':'#e2603f',E:'#ffd873',P:'#8fb4ff',L:'#bfe6cf',V:'#d9dde8','.':'#fff'},w=v.plano[0].length,h=v.plano.length;
    return '<div class="plano"><svg viewBox="0 0 '+w*30+' '+h*30+'" role="img" aria-label="'+esc(L.map(l=>l[1]).join(', '))+'">'+v.plano.map((f,y)=>[...f].map((k,x)=>'<rect x="'+(x*30+1)+'" y="'+(y*30+1)+'" width="28" height="28" rx="5" fill="'+(C[k]||'#fff')+'"/>'+(k==='#'?'<path d="M'+(x*30+8)+' '+(y*30+8)+'l14 14m0-14l-14 14" stroke="#fff" stroke-width="3"/>':k==='E'?'<path d="M'+(x*30+15)+' '+(y*30+23)+'v-15m-6 6l6-6 6 6" fill="none" stroke="#26355f" stroke-width="3"/>':k==='x'?'<path d="M'+(x*30+9)+' '+(y*30+15)+'h12" stroke="#a05252" stroke-width="3"/>':k==='v'?'<circle cx="'+(x*30+15)+'" cy="'+(y*30+15)+'" r="5" fill="#1c7a4c"/>':'')).join('')).join('')+'</svg><ul>'+L.map(l=>'<li><i style="background:'+(C[l[0]]||'#fff')+'"></i>'+esc(l[1])+'</li>').join('')+'</ul></div>'}
  if(v.hoja)return '<div class="hoja">'+v.hoja.map(t=>t[0]==='!'?'<mark>'+esc(t.slice(1))+'</mark>':t[0]==='-'?'<s>'+esc(t.slice(1))+'</s>':'<span>'+esc(t)+'</span>').join('')+'</div>';
  return ''}
/* Juntar a las partes: reunión con clima */
/* cada isla puede tener su propia forma de llevar la reunión */
const mvs=()=>ISLAS[islaActiva].MV||MV;
function pDia(x,done){const D=SC[S.p.id],N=cast();let lv=20,rd=0,used=[];
  const round=()=>{const w=D.m[rd],n=N[w[0]];if(ok){clearB();n.userData.talk=tnow+2.4;bub(n,w[1]);sfx('tense');emote(N[(w[0]+1)%3],'!')}
    mini('Reunión','«'+w[1]+'» ¿Qué haces?','<div class="mt" role="img" aria-label="Clima de la reunión"><i style="width:'+lv+'%"></i></div><div class="opts">'+mvs().map((m,i)=>used.includes(i)?'':'<button class="opt" data-m="'+i+'">'+m[0]+'</button>').join('')+'</div>');
    on('[data-m]',b=>{const m=mvs()[+b.dataset.m];used.push(+b.dataset.m);lv+=m[2];$('.mt i').style.width=lv+'%';Q.querySelectorAll('[data-m]').forEach(q=>q.disabled=true);sfx('warm');if(ok){S.st.speak=tnow+1;clearB();N[w[0]].userData.talk=tnow+1.8;bub(N[w[0]],m[1]);emote(N[(w[0]+2)%3],'♥')}rd++;later(()=>rd<2?round():end(),2200)});skip(x,done)};
  const end=()=>{S.note='En la reunión: '+used.map(u=>mvs()[u][0].toLowerCase()).join(' y ')+'. Los dos lados aceptaron seguir conversando.';if(ok){clearB();N.forEach((n,i)=>{n.userData.talk=tnow+1.6;later(()=>emote(n,'♥'),i*180)});confetti(ROOM.com[0],2.4,0)}outro(x,done)};
  if(!ok)return round();
  cut(()=>{put('com',[[-1,-1.9],[1.05,-1.9],[2.25,-.25]],[-2.2,.35]);const L=new THREE.Vector3(ROOM.com[0],0,ROOM.com[1]-.2);N.forEach(n=>n.userData.look=L);stage({room:1,look:L,dist:8,h:4.3,ang:.12,ty:1.05,mf:1.75});round()})}
/* Argumentar: elegir y ordenar razones frente al público */
function pArg(x,done){const D=SC[S.p.id],N=cast(),own=(S.clues[S.p.id]||[]).slice(-2),cards=[...new Set(D.z.concat(own))].slice(0,5),sel=[];
  const show=()=>{mini(islaActiva!=='social'?'Frente al equipo':'En la sala','Elige dos razones, en el orden en que las dirás.','<div class="opts">'+cards.map((c,i)=>'<button class="opt" data-c="'+i+'" aria-pressed="'+sel.includes(i)+'">'+(sel.includes(i)?'<b>'+(sel.indexOf(i)+1)+'.</b> ':'')+esc(c)+'</button>').join('')+'</div><div class="row act"><button class="main" id="go" '+(sel.length<2?'disabled':'')+'>Hablar</button></div>');
    on('[data-c]',b=>{const i=+b.dataset.c;sel.includes(i)?sel.splice(sel.indexOf(i),1):sel.length<2&&sel.push(i);sfx('pop');Q.querySelectorAll('[data-c]').forEach(q=>{const j=+q.dataset.c;q.setAttribute('aria-pressed',sel.includes(j));q.innerHTML=(sel.includes(j)?'<b>'+(sel.indexOf(j)+1)+'.</b> ':'')+esc(cards[j])});$('#go').disabled=sel.length<2});on('#go',speak);skip(x,done)};
  const speak=()=>{S.note='Dijiste: «'+sel.map(s=>cards[s]).join('» y «')+'».';el({tag:'En la sala',t:'Te están escuchando',eko:1});sel.forEach((s,j)=>later(()=>{if(!ok)return;clearB();S.st.speak=tnow+2;bub(avatar,cards[s]);sfx('pop');later(()=>{const n=N[j%3];emote(n,j?'!':'?');n.userData.talk=tnow+.8;emote(N[(j+1)%3],'♥')},900)},j*2400));later(()=>{if(ok){clearB();confetti(ROOM.sala[0],2.6,0)}outro(x,done)},5000)};
  if(!ok)return show();
  cut(()=>{put('sala',[[-2.5,1.1],[-1.5,1.1],[2.7,1.1]],[0,-.95]);const L=new THREE.Vector3(ROOM.sala[0],0,ROOM.sala[1]+.1);N.forEach(n=>n.userData.look=avatar.position);stage({room:1,look:L,dist:8.2,h:3.7,ang:.3,ty:1.2,mf:1.7});S.st.look=L;show()})}
/* Crear acuerdos: armar el documento y firmarlo */
function pReg(x,done){const D=SC[S.p.id],N=cast(),pk=[-1,-1,-1];let k=0;
  /* un tema a la vez: dos opciones con su botón para escucharlas; al final, el resumen y las firmas */
  const opt=(i,j)=>{const a=D.a[i],d=(a[2]||[])[j];return '<div class="acop"><button class="chip" data-a="'+i+'" data-j="'+j+'" aria-pressed="'+(pk[i]===j)+'"><strong>'+esc(a[1][j])+'</strong>'+(d?'<span>'+esc(d)+'</span>':'')+'</button><button class="spk" data-l="'+i+'-'+j+'" aria-label="Escuchar esta opción" title="Escuchar">'+VI+'</button></div>'};
  const migas=()=>'<div class="acmig" role="group" aria-label="Temas del acuerdo">'+D.a.map((a,i)=>'<button class="chip" data-t="'+i+'" aria-current="'+(i===k)+'"'+(pk[i]<0&&i!==k?' disabled':'')+'>'+(pk[i]>=0?'✓ ':'')+(i+1)+'</button>').join('')+'</div>';
  const show=()=>{const fin=k>=3,a=D.a[k];
    mini('Acuerdo',fin?'Revisen el acuerdo':'Lleguen a un acuerdo',migas()+(fin?'<p>Esto es lo que van a firmar. Toca un número para cambiar algo.</p><ol class="acres">'+D.a.map((a,i)=>'<li><small>'+esc(a[0])+'</small><b>'+esc(a[1][pk[i]])+'</b>'+((a[2]||[])[pk[i]]?'<span>'+esc(a[2][pk[i]])+'</span>':'')+'</li>').join('')+'</ol><div class="row act"><button class="main" id="go">Pedir firmas</button></div>'
      :'<p class="actema"><small>Tema '+(k+1)+' de 3</small>'+esc(a[0])+'</p><div class="acops">'+a[1].map((o,j)=>opt(k,j)).join('')+'</div>'),
      fin?'Esto van a firmar. '+D.a.map((a,i)=>a[0]+' '+a[1][pk[i]]+'.').join(' '):a[0]+' Opción uno: '+a[1][0]+'. '+((a[2]||[])[0]||'')+' Opción dos: '+a[1][1]+'. '+((a[2]||[])[1]||''));
    on('[data-a]',b=>{const i=+b.dataset.a;pk[i]=+b.dataset.j;sfx('pop');stopSay();if(ok){const n=N[(i+pk[i])%3];clearB();n.userData.talk=tnow+1;emote(n,pk[i]?'?':'!')}const f=pk.indexOf(-1);k=f<0?3:f;show()});
    on('[data-l]',b=>{const q=b.dataset.l.split('-').map(Number),a=D.a[q[0]];say(a[1][q[1]]+'. '+((a[2]||[])[q[1]]||''),b)});
    on('[data-t]',b=>{k=+b.dataset.t;stopSay();show()});on('#go',sign);skip(x,done)};
  const sign=()=>{S.acu=D.a.map((a,i)=>[a[0],a[1][pk[i]],(a[2]||[])[pk[i]]]);S.note='Acordaron tres cambios.';el({tag:'Acuerdo',t:'Están firmando el acuerdo',eko:1});if(ok){clearB();N.forEach((n,i)=>later(()=>{sfx('stamp');n.userData.talk=tnow+1;bub(n,'Firmo')},500+i*800))}later(()=>{if(ok){clearB();confetti(ROOM.com[0],2.4,0)}outro(x,done)},3400)};
  if(!ok)return show();
  cut(()=>{put('com',[[-1,-1.9],[1.05,-1.9],[2.25,-.25]],[-2.2,.35]);const L=new THREE.Vector3(ROOM.com[0],0,ROOM.com[1]-.2);N.forEach(n=>n.userData.look=L);stage({room:1,look:L,dist:8,h:4.3,ang:-.1,ty:1.05,mf:1.75});show()})}
/* final del problema: el barrio cambia a la vista */
function triumph(){const p=S.p,D=SC[p.id],pe=(S.pend||{})[p.id];S.solved[p.id]=1;delete S.pendientes[p.id];
  if(ok&&!pe){const N=cast(),at=islaActiva==='social'?{losa:[-8,3.2],cel:[6.4,3.6],agua:[-6.2,-6]}[p.id]:p.at;worldState();const antes=islaActiva==='social'?fx.b4:taller.antes,despues=islaActiva==='social'?fx.af:taller.despues;antes[p.id].visible=true;despues[p.id].visible=false;stage({look:new THREE.Vector3(at[0],0,at[1]),dist:11,h:6.4,ang:bestAngle([{x:at[0],z:at[1]}],at[0],at[1],p.cam,11,6.4,N),skip:N,ty:1});N.forEach(n=>n.userData.look=avatar.position);
    const fo=(S.foto||{})[p.id];if(fo)later(()=>cuadroSolucion(fo,at),700);
    later(()=>{worldState();confetti(at[0],2.5,at[1]);sfx('win');N.forEach((n,i)=>{n.userData.talk=tnow+3;later(()=>emote(n,'♥'),i*250)})},900)}
  const fin=pe?(pe==='fallo'?'Tu solución todavía no cumplió la meta del simulador.':'Saltaste una parte, así que el caso sigue abierto.')+' Puedes volver a jugarlo desde el mapa.':p.fin[S.path.id];el({tag:(pe?'Caso por terminar · ':'Caso resuelto · ')+D.w,t:fin,eko:1,body:'<ul class="lst">'+S.case.map(c=>'<li><b>'+c[0]+':</b> '+esc(c[1])+'</li>').join('')+'</ul><div class="row act"><button class="main" id="n">Seguir</button></div>',read:S.case.map(c=>c[0]+': '+c[1]).join('. ')});on('#n',()=>{quitaCuadro();clearB();feel()})}
/* la solución del jugador queda puesta en el mundo: un cuadro con la foto del simulador sobre el lugar del caso */
let cuadro=null;
function quitaCuadro(){if(!cuadro)return;scene.remove(cuadro);cuadro.material.map.dispose();cuadro.material.dispose();cuadro=null}
function cuadroSolucion(fo,at){if(!ok)return;quitaCuadro();const w=fo.c.width,h=fo.c.height,m=20,b=96,c=document.createElement('canvas');c.width=w+m*2;c.height=h+m*2+b;const g=c.getContext('2d');g.fillStyle='#fffaf0';g.fillRect(0,0,c.width,c.height);g.drawImage(fo.c,m,m,w,h);g.strokeStyle='rgba(16,42,67,.18)';g.lineWidth=3;g.strokeRect(m,m,w,h);g.fillStyle='#2f6bff';g.font='800 30px system-ui,sans-serif';g.fillText('TU SOLUCIÓN, APLICADA',m,h+m+38);g.fillStyle='#102a43';g.font='600 28px system-ui,sans-serif';let tt=fo.tt||'';while(tt.length>4&&g.measureText(tt).width>w)tt=tt.slice(0,-2);if(tt!==fo.tt)tt=tt.replace(/\s*\S*$/,'')+'…';g.fillText(tt,m,h+m+78);
  const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGB;tx.anisotropy=4;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false,transparent:true,opacity:0,toneMapped:false,fog:false}));sp.renderOrder=9;sp.frustumCulled=false;scene.add(sp);cuadro=sp;
  /* se coloca en la franja libre entre la barra de arriba y la tarjeta, a un costado del lugar del caso */
  const r=c.width/c.height,t0=performance.now(),D=6,v=new THREE.Vector3();let fr=0,ban=null;
  sp.onBeforeRender=()=>{if(!ban||++fr%20===0){const tp=$('#top'),q=$('#q'),a=tp?tp.getBoundingClientRect().bottom:0,b=q&&q.offsetHeight?q.getBoundingClientRect().top:innerHeight;ban=[a+8,Math.max(a+90,b-8)]}
    const k=Math.min(1,(performance.now()-t0)/(calm?1:700)),e=1-Math.pow(1-k,3),hp=Math.min(ban[1]-ban[0],innerHeight*.42,small()?300:380,(innerWidth-40)/r),wp=hp*r,cx=innerWidth<620?innerWidth/2:Math.min(innerWidth-wp/2-24,innerWidth*.74),cy=(ban[0]+ban[1])/2+(1-e)*30;
    v.set(cx/innerWidth*2-1,1-cy/innerHeight*2,.5).unproject(cam).sub(cam.position).normalize().multiplyScalar(D).add(cam.position);sp.position.copy(v);const wh=2*D*Math.tan(cam.fov*Math.PI/360)*hp/innerHeight;sp.scale.set(wh*r,wh,1);sp.material.opacity=e};
  sfx('win')}

