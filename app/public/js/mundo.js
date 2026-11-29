/* ---------- mundo ---------- */
let socialMundo, socialNpcs, socialObst, socialOcc, taller=null;
function build(){
  R=new THREE.WebGLRenderer({canvas:$('#gl'),antialias:true,powerPreference:'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio||1,small()?1.6:2));R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.86;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
  scene=new THREE.Scene();scene.fog=new THREE.Fog(C(0xbcc6ff),100,250);cam=new THREE.PerspectiveCamera(38,1,.3,900);clock=new THREE.Clock();
  const sky=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 d;void main(){float h=d.y;vec3 a=vec3(.22,.43,.98),b=vec3(.62,.70,1.),c=vec3(1.,.84,.76),e=vec3(.60,.58,.96);vec3 k=h>0.?mix(mix(c,b,smoothstep(0.,.22,h)),a,smoothstep(.16,.8,h)):mix(c,e,smoothstep(0.,-.5,h));float s=max(.02,dot(normalize(d),normalize(vec3(.5,.34,-.75))));k+=vec3(1.,.8,.5)*(pow(s,300.)*.9+pow(s,14.)*.22);gl_FragColor=vec4(k,1.);}'});
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(300,32,20),sky));
  /* Sin luz de entorno (PMREM): con este cielo no aportaba en computadora y quemaba los colores en algunos celulares. */
  scene.add(new THREE.HemisphereLight(0xdfe7ff,0x8f7fd0,.3));
  sun=new THREE.DirectionalLight(0xffdcae,2.0);sun.castShadow=true;sun.shadow.mapSize.setScalar(small()?1024:2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:60});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;scene.add(sun,sun.target);
  const rim=new THREE.DirectionalLight(0x8fa8ff,.5);rim.position.set(-8,6,-10);scene.add(rim);

  const w=new THREE.Group();
  w.add(terrain(13.4,11,0x4fb957,0x7a5cd0));
  const stone=0xe9e3f4;
  w.add(disc(3.1,stone,0,1.2,.04),disc(2.5,0xf6f2fc,0,1.2,.055));
  for(let i=0;i<20;i++){const a=i/20*6.283,b=box(.5,.05,.28,i%2?0xd5c9ef:0xe5dcf6,Math.cos(a)*2.8,.075,1.2+Math.sin(a)*2.8,.02);b.rotation.y=-a+Math.PI/2;w.add(b)}
  [[[0,12],[.2,9],[0,6],[0,3]],[[0,-.5],[0,-3],[0,-5.6]],[[-2.2,2],[-3.6,3.2],[-5,4]],[[2.2,2],[3.8,3.4],[5.4,4.2]],[[-1.8,0],[-3,-1.8],[-4.6,-3.4],[-6.6,-5.4]],[[1.8,0],[4,-2],[6.6,-3.2]]].forEach(p=>w.add(ribbon(p,1.5,stone,.05),ribbon(p,1.15,0xf6f2fc,.062)));
  /* fuente */
  w.add(cyl(1,1.08,.34,0xd9d0ee,0,.2,1.2,36),cyl(.28,.36,.8,0xd9d0ee,0,.55,1.2,20),cyl(.55,.3,.14,0xf3eefb,0,.98,1.2,24));obst.push([0,1.2,1.35]);
  /* palacio */
  const pj=new THREE.Group();[0,1,2,3].forEach(i=>pj.add(box(8-i*.5,.2,4.2-i*.4,i%2?0xf1ecfa:0xe4dcf3,0,.1+i*.2,-.15*i,.03)));
  pj.add(box(6.2,3.2,2.4,0xf4effb,0,2.35,-.9,.06));[-2.7,-1.62,-.54,.54,1.62,2.7].forEach(x=>{pj.add(box(.52,.14,.52,0xffffff,x,.86,.75,.03),cyl(.19,.23,2.5,0xffffff,x,2.15,.75,18),box(.52,.16,.52,0xffffff,x,3.47,.75,.03));for(let k=0;k<8;k++){const a=k*.785;pj.add(cyl(.022,.026,2.45,0xe3daf2,x+Math.cos(a)*.2,2.15,.75+Math.sin(a)*.2,5))}});
  pj.add(box(6.7,.42,2.6,0xffffff,0,3.76,0,.05),box(6.9,.14,2.8,0x7448ff,0,4.02,0,.04));
  const ped=me(G('ped',()=>{const s=new THREE.Shape();s.moveTo(-3.4,0);s.lineTo(3.4,0);s.lineTo(0,1.25);s.closePath();return new THREE.ExtrudeGeometry(s,{depth:2.5,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:1})}),0x8a63ff,0,4.1,-1.25);pj.add(ped);
  pj.add(tor(.3,.05,0xffd34d,0,4.55,1.34),sph(.12,0xffd34d,0,4.55,1.34,14));
  pj.add(cyl(1.1,1.2,.7,0xf4effb,0,5.15,-.9,28),me(G('dome',()=>new THREE.SphereGeometry(1.15,30,18,0,6.284,0,1.571)),0x7448ff,0,5.5,-.9),cyl(.04,.04,1.2,0x26355f,0,7.1,-.9,8));
  pj.add(box(1.1,1.9,.1,0x5a3bd1,0,1.8,.33,.05),box(.02,1.8,.12,0xffd34d,0,1.8,.35,.005));[-2.1,2.1].forEach(x=>pj.add(win(.7,1.1,x,2.2,.32)));
  [-1,1].forEach(s=>{pj.add(box(1,.5,1,0xe4dcf3,s*3.7,.5,1.5,.05));const bb=bush(s*3.7,1.5,1.1);bb.position.y=.7;pj.add(bb)});
  pj.position.set(0,0,-8);w.add(pj);obst.push([0,-8,3.6],[-2.6,-8,2.4],[2.6,-8,2.4]);
  /* losa */
  w.add(box(6,.08,4.2,0x2c9c86,-8,.06,3.2,.03),box(5.6,.09,3.8,0x3bb79c,-8,.065,3.2,.02));
  [-1,1].forEach(s=>{const x=-8+s*2.75;w.add(cyl(.05,.06,2.1,0xff7a3d,x,1.05,3.2,10),box(.06,.8,1.2,0xffffff,x-s*.18,2.15,3.2,.02));const r=tor(.22,.025,0xff5a3d,x-s*.42,1.9,3.2);r.rotation.x=Math.PI/2;w.add(r)});
  w.add(box(.5,.8,.45,0x1d2544,-9.6,.5,4.7,.05),cyl(.16,.16,.05,0x7448ff,-9.6,.68,4.94,20),cyl(.1,.1,.05,0x7448ff,-9.6,.36,4.94,20));w.children.slice(-2).forEach(m=>m.rotation.x=Math.PI/2);w.add(bench(-8,.7,0),bench(-5.8,6.2,Math.PI));obst.push([-9.6,4.7,.6]);
  /* tienda */
  const st=new THREE.Group();st.add(box(3.4,.16,2.8,0xd8d3e6,0,.08,0,.04),box(3.2,2.5,2.6,0xffe3c2,0,1.35,0,.08),box(3.4,.26,2.8,0xff6d4a,0,2.68,0,.06),box(2,1.15,.08,0xffffff,-.4,1.05,1.3,.03));
  st.add(me(rbox(1.84,1,.05,.02),glow(0xcdeaff),-.4,1.05,1.34),box(.6,1.5,.1,0x8a4f2f,1.1,.85,1.32,.03),sph(.035,0xffd34d,.9,.85,1.4,8));
  for(let i=0;i<9;i++){const a=box(.36,.06,.95,i%2?0xffffff:0xff6d4a,-1.44+i*.36,1.98,1.66,.02);a.rotation.x=.34;st.add(a);st.add(sph(.18,i%2?0xffffff:0xff6d4a,-1.44+i*.36,1.8,2.08,10));st.children[st.children.length-1].scale.set(1,.5,.3)}
  st.add(box(.62,1.05,.1,0x26355f,0,3.35,.9,.1),me(rbox(.5,.82,.06,.04),glow(0x8fe0ff),0,3.37,.96),box(.1,.5,.1,0x26355f,0,2.95,.9,.02));
  [-1,-.5,0].forEach((x,i)=>st.add(box(.2,.38,.04,[0x15204a,0x7448ff,0xff5f8f][i],x,.85,1.42,.03)));
  [[-1.4,.2,1.95],[-1,.2,2.05],[-1.25,.56,1.98]].forEach(q=>st.add(box(.4,.36,.4,0xd9a066,...q,.03),box(.08,.37,.41,0xf1d6a8,...q,.01)));
  st.position.set(8,0,2.6);st.rotation.y=-1.0;w.add(st);obst.push([8,2.6,2.3]);
  /* quebrada y taller */
  w.add(ribbon([[-1.5,-12.6],[-3.6,-10.4],[-6.2,-8.2],[-8.2,-5.2],[-10.2,-2.6],[-13.2,-1.4]],2.1,0xb99a78,.03,1));
  const tl=new THREE.Group();tl.add(box(3.2,1.8,2.2,0xb4c3d6,0,.95,0,.05),box(3.3,.1,2.3,0x5a7896,0,.2,0,.03));[-1,0,1].forEach(i=>{const r=me(G('saw',()=>{const s=new THREE.Shape();s.moveTo(-.52,0);s.lineTo(.52,0);s.lineTo(.52,.75);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:2.2,bevelEnabled:false});g.translate(0,0,-1.1);return g}),0x5a7896,i*1.04,1.84,0);tl.add(r)});
  tl.add(cyl(.2,.26,2.6,0xa65a44,1.2,2.2,-.6,16),cyl(.23,.23,.12,0xffffff,1.2,3.35,-.6,16),box(1,1.1,.08,0x35506c,-.6,.7,1.1,.03),win(.6,.5,.85,1.1,1.11));
  const pi=cyl(.16,.16,1.5,0x7a8ea6,1.9,.35,.4,14);pi.rotation.z=Math.PI/2;tl.add(pi,tor(.18,.04,0x5a7896,2.6,.35,.4));tl.children[tl.children.length-1].rotation.y=Math.PI/2;[[-1.5,.3,1.5],[-1.1,.3,1.7]].forEach(q=>tl.add(cyl(.2,.2,.55,0xff9d3d,...q,16)));
  tl.position.set(-10,0,-5.8);tl.rotation.y=.75;w.add(tl);obst.push([-10,-5.8,2]);
  [[-5.6,-9.4],[-7.1,-6.4],[-9.1,-2.7],[-6.9,-8.9],[-11.2,-3.2],[-4.4,-8.6]].forEach((q,i)=>{const r=me(G(['rk',i],()=>new THREE.IcosahedronGeometry(.3,0)),0xa9a3bd,q[0],.08,q[1]);r.scale.set(1+.3*(i%2),.7,1);r.rotation.set(i,i*2,0);w.add(r)});
  /* puente */
  const br=new THREE.Group();for(let i=0;i<11;i++){const b=box(.22,.07,1.3,i%2?0xb97b4a:0xc98c58,-1.15+i*.23,.3+.22*Math.sin(i/10*Math.PI),0,.02);br.add(b)}[-.62,.62].forEach(z=>{[-1.1,0,1.1].forEach(x=>br.add(cyl(.04,.04,.62,0x8a5a36,x,.6+(x?0:.2),z,8)));const r=box(2.5,.06,.06,0x8a5a36,0,.95,z,.02);br.add(r)});br.position.set(-7.4,0,-6.2);br.rotation.y=.95-Math.PI/2+1.2;w.add(br);
  /* casas */
  w.add(house(5.6,-7,-.35,2.6,2.2,2.5,0xffd9b0,0xe2603f,0x2f6bff),house(8.7,-4.4,-.8,2.3,2,2.9,0xcfe0ff,0x4b63d6,0xffb545),house(10.3,-1.2,-1.3,2.1,1.9,2.3,0xffd0dd,0xd9407a,0x23b59a),house(-11.1,.2,1.5,2,1.9,2.3,0xd8f0dd,0x2c9c86,0xff6d4a),house(9.6,6.4,-2.2,2.3,2,2.4,0xfff0c9,0xf2a128,0x7448ff),house(-9.4,7.8,2.5,2.2,2,2.5,0xe0d6ff,0x7448ff,0xff5f8f));
  [[-6.2,8.6,1,0],[6.2,8.2,1.1,1],[7.6,9.4,.9,0],[-5.4,10.6,.95,2],[11.4,3.4,1,0],[-5.1,.9,.85,2],[4.6,-.5,.9,2],[-11.6,5.2,1,1],[2.6,-11.2,1.15,1],[-1.2,-11.3,1,0],[7.6,-9,1.1,0],[11.3,-4.6,.95,1],[-8.6,-8.4,1.1,1],[-12,-2.6,.85,0],[3.9,-4.6,.9,0],[-3.6,-6.2,.9,0],[12,1,.8,2],[-7.8,10,.8,1],[5,11,.75,0]].forEach(t=>{w.add(tree(...t));obst.push([t[0],t[1],.5])});
  [[-2.1,5.2],[2.1,5.2],[-5.4,1.9],[5.8,1.6],[1.6,9.2],[-1.6,9.2]].forEach(l=>w.add(lamp(...l)));
  [[-2.9,3.8],[2.9,3.8],[-3.3,-.6],[3.3,-.6],[1.5,-5.4],[-1.5,-5.4],[6.2,6.6],[-6.6,7.2],[-10.8,2.6],[10.2,3.9],[4.4,10.2],[-4.8,10.8],[7,-1.6]].forEach((b,i)=>w.add(bush(b[0],b[1],.8+.3*(i%3)/2)));
  w.add(bench(-2.2,-1.1,.7),bench(2.2,-1.1,-.7),bench(2.7,3.9,-2.5));
  const bl=G('bl',()=>{const g=new THREE.ConeGeometry(.028,.2,4);g.translate(0,.1,0);return g});
  for(let i=0;i<(small()?380:800);i++){const a=rnd()*6.283,r=Math.sqrt(rnd())*12.6,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.hypot(x,z-1.2)<3.3||(Math.abs(x)<1)||(x<-4.9&&x>-11.1&&z>1&&z<5.5)||obst.some(o=>Math.hypot(x-o[0],z-o[1])<o[2]*.9))continue;const m=me(bl,i%9===0?0xffe08a:i%13===0?0xff9dc0:i%2?0x63bf63:0x8bdc80,x,0,z);m.rotation.set((rnd()-.5)*.5,rnd()*6,(rnd()-.5)*.5);m.scale.setScalar(.7+rnd()*.9);w.add(m)}
  w.traverse(o=>{if(o.geometry===bl)o.castShadow=false});
  world=bake(w);scene.add(world);

  /* líneas de la losa */
  const cv=document.createElement('canvas');cv.width=560;cv.height=380;const x=cv.getContext('2d');x.strokeStyle='#fff';x.lineWidth=8;x.strokeRect(14,14,532,352);x.beginPath();x.moveTo(280,14);x.lineTo(280,366);x.stroke();x.beginPath();x.arc(280,190,62,0,7);x.stroke();[14,546].forEach((a,i)=>{x.beginPath();x.arc(a,190,120,i?Math.PI/2:-Math.PI/2,i?Math.PI*1.5:Math.PI/2);x.stroke()});x.fillStyle='#ffd34d';x.beginPath();x.arc(280,190,30,0,7);x.fill();
  const ct=new THREE.CanvasTexture(cv);ct.encoding=THREE.sRGBEncoding;const cm=new THREE.Mesh(new THREE.PlaneGeometry(5.4,3.6),new THREE.MeshStandardMaterial({map:ct,transparent:true,roughness:.8}));cm.rotation.x=-Math.PI/2;cm.position.set(-8,.125,3.2);cm.receiveShadow=true;scene.add(cm);
  /* agua */
  const wc=document.createElement('canvas');wc.width=wc.height=128;const y=wc.getContext('2d');y.fillStyle='#4fb8e8';y.fillRect(0,0,128,128);for(let i=0;i<46;i++){y.fillStyle=i%3?'rgba(255,255,255,.22)':'rgba(30,110,190,.2)';y.fillRect(rnd()*128,rnd()*128,4+rnd()*8,18+rnd()*34)}
  const wt=new THREE.CanvasTexture(wc);wt.wrapS=wt.wrapT=THREE.RepeatWrapping;wt.encoding=THREE.sRGBEncoding;const wm=fx.wm=new THREE.MeshStandardMaterial({map:wt,roughness:.12,metalness:.1,transparent:true,opacity:.9});
  riv=ribbon([[-1.5,-12.7],[-3.6,-10.4],[-6.2,-8.2],[-8.2,-5.2],[-10.2,-2.6],[-13.4,-1.4]],1.5,wm,.075,1);scene.add(riv);water.push(wt);
  const fm=fx.fm=wm.clone();fm.map=wt;fm.side=THREE.DoubleSide;const fall=new THREE.Mesh(new THREE.PlaneGeometry(1.6,9,1,1),fm);fall.position.set(-13.7,-4.4,-1.35);fall.rotation.y=-Math.PI/2;scene.add(fall);
  const po=new THREE.Mesh(new THREE.CircleGeometry(.88,30),wm.clone());po.rotation.x=-Math.PI/2;po.position.set(0,.36,1.2);scene.add(po);
  for(let i=0;i<5;i++){const s=new THREE.Mesh(G('sm',()=>new THREE.SphereGeometry(.24,12,9)),new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.5,roughness:1}));s.userData.o=i/5;scene.add(s);smoke.push(s)}

  [-3.4,-1.7,0,1.7,3.4].forEach(q=>{oc(q,-8.6,1.5,6);oc(q,-7.2,1.1,4.4)});oc(8,2.6,2.2,3.9);oc(-10,-5.8,2.1,3.6);[-1,1].forEach(s=>oc(-8+s*2.7,3.2,.75,2.7));oc(0,1.2,.7,1.2);
  [-1,1].forEach(s=>oc(s*3.7,-6.5,.75,1.8));
  const nearOcc=occ.length;
  /* islas vecinas */
  AREAS.forEach((a,i)=>{const g=new THREE.Group();g.add(terrain(5.4,6,a[2],a[1]));land(g,a);for(let k=0;k<9;k++){const t=k*.7+i;g.add(k%3?tree(Math.cos(t)*4.3,Math.sin(t)*4.3,.75,k%2):bush(Math.cos(t)*4.1,Math.sin(t)*4.1,1))}const b=bake(g),an=(i+.5)/7*Math.PI*1.72+.45;b.position.set(Math.sin(an)*31,(i%3-1)*2.4+1,Math.cos(an)*31-2);b.rotation.y=an+Math.PI;b.userData={y:b.position.y,n:a[0]};b.traverse(o=>o.castShadow=false);scene.add(b);a.g=b});
  occ.length=nearOcc;rooms();
  /* mar de nubes */
  const pg=new THREE.IcosahedronGeometry(1,2),N=150;puffs=new THREE.InstancedMesh(pg,new THREE.MeshStandardMaterial({color:C(0xf3f2ff),roughness:1,envMapIntensity:.9}),N);const M4=new THREE.Matrix4();for(let i=0;i<N;i++){const a=rnd()*6.283,r=18+rnd()*95,s=2.4+rnd()*5;M4.compose(new THREE.Vector3(Math.cos(a)*r,-15-rnd()*5,Math.sin(a)*r),new THREE.Quaternion(),new THREE.Vector3(s*1.6,s*.6,s*1.2));puffs.setMatrixAt(i,M4)}scene.add(puffs);
  for(let i=0;i<9;i++){const c=new THREE.Group();for(let k=0;k<5;k++){const m=me(pg,mat(0xffffff,{roughness:1}),k*1.1-2.2,(k%2)*.45,(k%3)*.4);m.scale.set(1.2,.75,1);c.add(m)}const b=bake(c,1);b.traverse(o=>o.castShadow=false);const a=i*.75;b.position.set(Math.sin(a)*52,8+(i%4)*4,Math.cos(a)*52);scene.add(b);(build.cl=build.cl||[]).push(b)}

  socialMundo=new THREE.Group();scene.add(socialMundo);[world,cm,riv,fall,po,...smoke,...Object.values(fx.b4),...Object.values(fx.af)].forEach(o=>socialMundo.add(o));
  /* personajes del caso */
  const P=(k,x,z,r,o)=>{const p=person(Object.assign({skin:0xc98a60,hair:'corto',hairC:0x1d1411,acc:'nada',top:0x2f6bff},o));p.position.set(x,.09,z);p.rotation.y=r;socialMundo.add(p);(npcs[k]=npcs[k]||[]).push(p);obst.push([x,z,.5])};
  P('losa',-7.3,3.6,.9,{skin:0x8a4f2f,hair:'trenzas',top:0xffb545});P('losa',-6.1,2.3,.5,{skin:0xe0ac85,hair:'mono',top:0xff5f8f,hairC:0x4a2a18});P('losa',-6.4,5.2,1.6,{skin:0xb9784f,hair:'corto',top:0x23b59a,acc:'lentes'});
  P('cel',6.2,5.6,-2.6,{skin:0xf0c6a0,hair:'largo',top:0x7448ff,hairC:0x3a1f14});P('cel',5.3,2.5,-.6,{skin:0x9a5f3c,hair:'corto',top:0xff6d4a});P('cel',3.2,3.1,.9,{skin:0x6b3f29,hair:'rizos',top:0x2c9c86,acc:'gorra'});
  P('agua',-6.1,-4.4,.5,{skin:0xb9784f,hair:'trenzas',top:0x23b59a});P('agua',-6.7,-2.4,1.2,{skin:0xe0ac85,hair:'corto',top:0x5a7896,acc:'gorra'});P('agua',-3.2,-4.4,-.5,{skin:0x8a4f2f,hair:'mono',top:0xffb545,acc:'lentes'});
  Object.keys(npcs).forEach(k=>npcs[k].forEach(n=>{n.userData.home=[n.position.x,n.position.z,n.rotation.y]}));
  socialNpcs=npcs;socialObst=obst;socialOcc=occ;ISLAS.social.personajes=npcs;
  rings=tor(.55,.05,new THREE.MeshBasicMaterial({color:C(0xffc53d)}),0,.1,0);rings.rotation.x=Math.PI/2;rings.visible=false;scene.add(rings);
  PROB.forEach((p,i)=>{const g=new THREE.Group(),c=[0x2563ff,0xff6d4a,0x12b5a0][i];const r=tor(.8,.07,new THREE.MeshBasicMaterial({color:C(c)}),0,.12,0);r.rotation.x=Math.PI/2;const bm=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,3.6,32,1,true),new THREE.MeshBasicMaterial({color:C(c),transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false}));bm.position.y=1.8;const d=me(new THREE.OctahedronGeometry(.3,0),mat(c,{roughness:.2,metalness:.2,emissive:C(c),emissiveIntensity:.35}),0,3.1,0);g.add(r,bm,d);g.position.set(p.at[0],0,p.at[1]);g.userData={d,bm};scene.add(g);marks.push(g)});
  eko=robot();scene.add(eko);dressUp();avatar.position.set(0,.06,7);
  size();addEventListener('resize',size);
  const el=$('#gl');let dn=null,mv=0;el.addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY];mv=0;try{el.setPointerCapture(e.pointerId)}catch(_){}});el.addEventListener('pointermove',e=>{if(!dn)return;const dx=e.clientX-dn[0];mv+=Math.abs(dx)+Math.abs(e.clientY-dn[1]);dn=[e.clientX,e.clientY];orbit-=dx*.006});el.addEventListener('pointerup',e=>{if(dn&&mv<8)tap(e);dn=null});el.addEventListener('wheel',e=>{zoom=Math.max(.7,Math.min(1.5,zoom+e.deltaY*.0008))},{passive:true});
  addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('button,input'))return;keys[e.key.toLowerCase()]=1});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);
}

const GENTE={
  mototaxi:[{skin:0x8a4f2f,hair:'trenzas',hairC:0x1d1411,acc:'nada',top:0xff8a3d},{skin:0xb9784f,hair:'corto',hairC:0x8d8d98,acc:'lentes',top:0x2c6f8f},{skin:0xe0ac85,hair:'largo',hairC:0x5b3620,acc:'nada',top:0xff5f8f}],
  bus:[{skin:0xb9784f,hair:'corto',hairC:0x1d1411,acc:'gorra',top:0xffb545},{skin:0xe0ac85,hair:'mono',hairC:0x1d1411,acc:'lentes',top:0x7448ff},{skin:0x5a3220,hair:'rizos',hairC:0x1d1411,acc:'nada',top:0x23b59a}],
  carga:[{skin:0xe0ac85,hair:'mono',hairC:0x5b3620,acc:'audífonos',top:0x2f6bff},{skin:0x8a4f2f,hair:'corto',hairC:0x1d1411,acc:'nada',top:0x2c9c86},{skin:0xf4cfae,hair:'sin',hairC:0x8d8d98,acc:'lentes',top:0xc98b3a}]};
function cambiarMundo(id){
  if(!ok)return;
  socialMundo.visible=id==='social';
  if(taller && id!=='industria'){
    scene.remove(taller.g);Object.values(npcs).flat().forEach(n=>{scene.remove(n);soltar(n)});
    // Las mallas horneadas son propias; las geometr?as y materiales de las piezas proceden de cach?s compartidas.
    taller.g.traverse(o=>{if(!o.isMesh)return;if(!Object.values(gc).includes(o.geometry))o.geometry.dispose();if(!Object.values(mc).includes(o.material))o.material.dispose()});
    taller=null;ISLAS.industria.personajes=null;
  }
  if(id==='social'){npcs=socialNpcs;obst=socialObst;occ=socialOcc}
  else {
    if(!taller){
      taller=construirTaller();scene.add(taller.g);npcs={};
      Object.entries(taller.npc).forEach(([k,lista])=>{npcs[k]=lista.map(([x,z,r],i)=>{const n=person(GENTE[k][i]);n.position.set(x,.09,z);n.rotation.y=r;n.userData.home=[x,z,r];scene.add(n);return n})});
      ISLAS.industria.personajes=npcs;
      Object.keys(taller.at).forEach(k=>ISLAS.industria.POS[k]={at:taller.at[k],cam:0,pistas:taller.pistas[k]});posicionesIsla('industria');
    }
    obst=taller.obst;occ=taller.occ;
  }
  marks.forEach((m,i)=>m.position.set(PROB[i].at[0],0,PROB[i].at[1]));
}
function dressUp(){if(!ok)return;const p=avatar?avatar.position.clone():new THREE.Vector3(0,.06,7),r=avatar?avatar.rotation.y:0;if(avatar){scene.remove(avatar);soltar(avatar)}avatar=person(S);avatar.position.copy(p);avatar.rotation.y=r;scene.add(avatar)}
function tap(e){if(!ok)return;const r=new THREE.Raycaster();r.setFromCamera(new THREE.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cam);if(r.intersectObject(eko,true).length&&!$('#eko').hidden)return openChat();
  if(S.st&&S.st.free){const h=(S.st.items||[]).find(o=>o.visible&&r.intersectObject(o,true).length);if(h)return go(h.position.x,h.position.z,()=>S.st&&S.st.grab(h));const t0=-r.ray.origin.y/r.ray.direction.y;if(t0>0){const q=r.ray.at(t0,new THREE.Vector3());go(q.x,q.z)}return}
  if(S.scene!=='isle')return;for(let i=0;i<3;i++)if(r.intersectObject(marks[i],true).length)return pickProb(PROB[i]);
  const t=-r.ray.origin.y/r.ray.direction.y;if(t>0){const q=r.ray.at(t,new THREE.Vector3());go(q.x,q.z)}}
let wsafe=0;
function go(x,z,cb){const d=Math.hypot(x,z),m=11.6;if(d>m){x*=m/d;z*=m/d}walk={x,z,cb,n:0};clearTimeout(wsafe);const w=walk;wsafe=setTimeout(()=>{if(walk===w){avatar.position.x=x;avatar.position.z=z;walk=null;if(cb)cb()}},7000)}
function size(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;frameView()}
let vo=[0,0];
function frameView(){const w=innerWidth,h=innerHeight,side=document.body.classList.contains('side'),talk=document.body.classList.contains('talk');const tx=small()?0:side?220:talk?185:0,qh=Q.offsetHeight||0,ty=small()?(talk?h*.06:Math.min(h*.24,qh*.46)):side?0:Math.min(h*.24,qh*.5);vo[0]+=(tx-vo[0])*.15;vo[1]+=(ty-vo[1])*.15;cam.setViewOffset(w,h,vo[0],vo[1],w,h);cam.updateProjectionMatrix()}
const cp={};
/* distancia libre desde el punto mirado hasta la cámara */
function clearTo(tx,ty,tz,cx,cy,cz,skip){let best=1;const dx=cx-tx,dz=cz-tz,a=dx*dx+dz*dz;if(a<.01)return 1;
  const test=(x,z,q,h)=>{const ex=tx-x,ez=tz-z,b=2*(ex*dx+ez*dz),c=ex*ex+ez*ez-q*q;if(c<0)return;const D=b*b-4*a*c;if(D<0)return;const s=(-b-Math.sqrt(D))/(2*a),e=(-b+Math.sqrt(D))/(2*a);if(e<0||s>1)return;const k=Math.max(0,s);if(Math.min(ty+(cy-ty)*k,ty+(cy-ty)*Math.min(1,e))<h&&k<best)best=k};
  occ.forEach(o=>test(o[0],o[1],o[2],o[3]));Object.keys(npcs).forEach(k=>npcs[k].forEach(n=>{if(!skip||!skip.includes(n))test(n.position.x,n.position.z,.42,2.35)}));return best}
function bestAngle(pts,tx,tz,want,d,h,skip){let bs=-9,ba=want;for(let i=0;i<36;i++){const a=want+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/18,cx=tx+Math.sin(a)*d,cz=tz+Math.cos(a)*d;let m=1;pts.forEach(q=>m=Math.min(m,clearTo(q.x,1.3,q.z,cx,h,cz,skip)));if(Math.hypot(cx,cz)>21)m-=.15;let sc=m-.1*Math.abs(a-want)/Math.PI;
    /* que el avatar y los personajes no se tapen entre sí */
    for(let u=0;u<pts.length;u++)for(let v=u+1;v<pts.length;v++){const p1=Math.atan2(pts[u].x-cx,pts[u].z-cz),p2=Math.atan2(pts[v].x-cx,pts[v].z-cz);if(Math.abs(Math.atan2(Math.sin(p1-p2),Math.cos(p1-p2)))<.1)sc-=.22}
    if(sc>bs){bs=sc;ba=a}}bestAngle.s=bs;return ba}
/* Modo ligero: si el equipo no llega a unos 30 cuadros por segundo, baja sombras y resolución. */
let nivel=0,cuadros=0,suma=0,nf=0;
function calidad(d){nf++;if(nivel===1)R.shadowMap.needsUpdate=nf%3===0;
  if(nivel>1||d>.4||document.hidden)return;suma+=d;if(++cuadros<70)return;const m=suma/cuadros;cuadros=suma=0;
  if(nf<100||m<.034)return;nivel++;
  if(nivel===1){R.setPixelRatio(Math.min(devicePixelRatio||1,1.15));R.shadowMap.autoUpdate=false;sun.shadow.mapSize.setScalar(512);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
  else{R.setPixelRatio(.85);sun.castShadow=false}
  R.setSize(innerWidth,innerHeight,false)}
let camH=3.7;
function bestView(pts,tx,tz,want,d,hs,skip){let b=-9,a=want;hs.forEach((h,i)=>{const q=bestAngle(pts,tx,tz,want,d,h,skip),s=bestAngle.s-i*.04;if(s>b){b=s;a=q;camH=h}});return a}
function frame(){
  requestAnimationFrame(frame);const dd=clock.getDelta(),dt=Math.min(.05,dd),t=clock.elapsedTime,far=cam.aspect<.8?1.5:1,A=avatar.position;let mvg=false;
  if(S.scene==='isle'||S.scene==='site'||S.scene==='stage'){let kx=0,kz=0;if(S.scene==='isle'||(S.st&&S.st.free)){kx=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0);kz=(keys.arrowdown||keys.s?1:0)-(keys.arrowup||keys.w?1:0)}
    if(kx||kz){walk=null;mv(kx*Math.cos(orbit)+kz*Math.sin(orbit),-kx*Math.sin(orbit)+kz*Math.cos(orbit),dt);mvg=true}
    else if(walk){const dx=walk.x-A.x,dz=walk.z-A.z,d=Math.hypot(dx,dz);if(d<.15){const cb=walk.cb;walk=null;if(cb)cb()}else{mv(dx/d,dz/d,Math.min(dt,d/3.6));mvg=true}}
    else if((S.scene==='site'||(S.st&&S.st.face))&&S.p){const n=npcs[S.p.id][S.client].position;turn(Math.atan2(n.x-A.x,n.z-A.z),dt)}}
  const u=avatar.userData,s=mvg?Math.sin(t*11)*.6:0;if(u.lL){u.lL.rotation.x=s;u.lR.rotation.x=-s}u.aL.rotation.x=-s*.8;u.aR.rotation.x=s*.8;u.aL.rotation.z=-.13-(calm?0:Math.sin(t*1.8)*.02);u.head.rotation.y=calm?0:Math.sin(t*.8)*.1;u.head.rotation.z=calm?0:Math.sin(t*1.3)*.025;A.y=.06+(mvg?Math.abs(Math.sin(t*11))*.04:0);
  if(S.scene==='avatar'||S.scene==='suit')avatar.rotation.y+=((calm?0:Math.sin(t*.7)*.22)+S.face-(orbit)*1.4-avatar.rotation.y)*.12;
  Object.keys(npcs).forEach((k,i)=>npcs[k].forEach((n,j)=>{const a=n.userData;a.head.rotation.y=calm?0:Math.sin(t*.9+i+j*2)*.3;if(k==='losa'&&j<2&&!calm&&!S.st){a.aL.rotation.x=Math.sin(t*4+j)*.9;a.aR.rotation.x=-Math.sin(t*4+j)*.9;n.position.y=.12+Math.abs(Math.sin(t*4+j))*.09}else{a.aR.rotation.x=calm?0:Math.sin(t*1.4+j)*.12-.1}}));
  const vis=S.scene!=='suit';Object.keys(npcs).forEach(k=>npcs[k].forEach(n=>n.visible=vis));
  /* Eko */
  const side=new THREE.Vector3().subVectors(cam.position,A).setY(0).normalize(),rt=new THREE.Vector3(side.z,0,-side.x),tk=document.body.classList.contains('talk');
  const ep=A.clone().addScaledVector(rt,S.scene==='map'?0:.95).addScaledVector(side,tk?.7:.15);ep.y=1.95+(calm?0:Math.sin(t*2.1)*.1);eko.position.lerp(ep,calm?1:1-Math.pow(.004,dt));
  eko.visible=!gates.length;const la=Math.atan2(cam.position.x-eko.position.x,cam.position.z-eko.position.z);eko.rotation.y+=(Math.atan2(Math.sin(la-eko.rotation.y),Math.cos(la-eko.rotation.y)))*.1;eko.userData.b.rotation.z=calm?0:Math.sin(t*1.3)*.07;const bl=(t%3.6)<.13?.12:1.35;eko.userData.eyes.forEach(e=>e.scale.y=bl);eko.userData.mo.scale.y=speaking?.5+Math.abs(Math.sin(t*13))*1.1:1;eko.userData.fl.scale.y=.85+Math.sin(t*17)*.15;
  marks.forEach((m,i)=>{const p=PROB[i];m.visible=S.scene==='isle'||S.scene==='map';if(!calm){m.userData.d.rotation.y=t*1.4;m.userData.d.position.y=3.1+Math.sin(t*2+i)*.15}m.userData.bm.material.opacity=S.solved[p.id]?.06:.16+.06*Math.sin(t*2.4+i)});
  if(rings.visible&&!calm)rings.scale.setScalar(1+.08*Math.sin(t*4));
  if(taller && islaActiva==='industria')taller.anim(t,dt);
  if(!calm){water.forEach(w=>w.offset.y-=dt*.5);smoke.forEach(m=>{const k=(t*.16+m.userData.o)%1;m.position.set(-9.55+k*.9,3.5+k*2.2,-7.1-k*.5);m.scale.setScalar(.5+k*1.6);m.material.opacity=.5*(1-k)});AREAS.forEach((a,i)=>a.g.position.y=a.g.userData.y+Math.sin(t*.5+i)*.25);build.cl.forEach((c,i)=>c.position.x+=Math.sin(t*.05+i)*.008)}
  let gx,gy,gz,tx,ty,tz;
  if(S.scene==='avatar'&&gates.length){const d=(small()?16.5:10.5)*zoom;[tx,ty,tz]=[0,1.95,9.3];[gx,gy,gz]=[0,2.5,9.3+d]}
  else if(S.scene==='avatar'){[tx,ty,tz]=[A.x,1.18,A.z];[gx,gy,gz]=[A.x,1.75,A.z+5.1*(far>1?1.3:1)*zoom]}
  else if(S.scene==='suit'){const f=S.face,d=4.7*(far>1?1.3:1)*zoom;[tx,ty,tz]=[A.x,1.18,A.z];[gx,gy,gz]=[A.x+Math.sin(f)*d,1.75,A.z+Math.cos(f)*d]}
  else if(S.scene==='map'){const f=far>1?1.75:1;[tx,ty,tz]=[0,1,0];[gx,gy,gz]=[Math.sin(orbit)*66*f*zoom,36*f*zoom,Math.cos(orbit)*66*f*zoom]}
  else if(S.scene==='isle'){const f=far>1?1.75:1;[tx,ty,tz]=[A.x*.35,.5,A.z*.3-1];[gx,gy,gz]=[tx+Math.sin(orbit)*23*f*zoom,14*f*zoom,tz+Math.cos(orbit)*23*f*zoom]}
  else if(S.scene==='stage'&&S.st){const s=S.st,f=far>1?(s.mf||1.35):1,L=s.free?A:s.look;tx=L.x;ty=s.ty||1.1;tz=L.z;let d=s.dist*f*zoom*(1+.25*Math.max(0,1-(t-s.t0)/2.2));const a=s.ang+(s.room?Math.max(-.6,Math.min(.6,orbit)):orbit);if(!s.room){const k=clearTo(tx,ty+.3,tz,tx+Math.sin(a)*d,s.h*f,tz+Math.cos(a)*d,s.skip);d=Math.max(5,d*Math.min(1,k+.02))}[gx,gy,gz]=[tx+Math.sin(a)*d,s.h*f,tz+Math.cos(a)*d]}
  else{const n=S.p?npcs[S.p.id][S.client]:null,np=n?n.position:A,f=far>1?1.35:1;tx=(A.x+np.x)/2;ty=1;tz=(A.z+np.z)/2;let d=7.6*f*zoom;const ex=tx+Math.sin(orbit)*d,ez=tz+Math.cos(orbit)*d,sk=n?[n]:[],k=Math.min(clearTo(tx,1.4,tz,ex,camH*f,ez,sk),clearTo(A.x,1.5,A.z,ex,camH*f,ez,sk),clearTo(np.x,1.5,np.z,ex,camH*f,ez,sk));d=Math.max(5,d*Math.min(1,k+.02));[gx,gy,gz]=[tx+Math.sin(orbit)*d,camH*f+(1-k)*3.2,tz+Math.cos(orbit)*d]}
  tnow=t;const k=calm||snap?1:1-Math.pow(.03,dt);snap=false;cp.p.lerp(new THREE.Vector3(gx,gy,gz),k);cp.t.lerp(new THREE.Vector3(tx,ty,tz),k);cam.position.copy(cp.p);cam.lookAt(cp.t);
  const sc=S.scene==='isle'||S.scene==='map'?new THREE.Vector3(0,0,0):S.st?S.st.look:A;sun.position.set(sc.x+11,19,sc.z+9);sun.target.position.copy(sc);const big=sc!==A?15:9;if(sun.shadow.camera.right!==big){Object.assign(sun.shadow.camera,{left:-big,right:big,top:big,bottom:-big});sun.shadow.camera.updateProjectionMatrix()}
  calidad(dd);actors(dt,t);brillo(t);frameView();pins();R.render(scene,cam);
}
function turn(a,dt){const d=Math.atan2(Math.sin(a-avatar.rotation.y),Math.cos(a-avatar.rotation.y));avatar.rotation.y+=d*Math.min(1,dt*9)}
function mv(x,z,dt){const A=avatar.position;A.x+=x*3.6*dt;A.z+=z*3.6*dt;obst.forEach(o=>{const dx=A.x-o[0],dz=A.z-o[1],d=Math.hypot(dx,dz),r=o[2]+.25;if(d<r&&d>.001){A.x=o[0]+dx/d*r+(-dz/d)*.03;A.z=o[1]+dz/d*r+(dx/d)*.03}});const d=Math.hypot(A.x,A.z);if(d>11.9){A.x*=11.9/d;A.z*=11.9/d}turn(Math.atan2(x,z),dt)}
const PB=[];
function mkPins(){PROB.forEach((p,i)=>{const b=document.createElement('button');b.className='pin p';b.onclick=()=>S.scene==='isle'?pickProb(PROB[i]):isle();$('#pins').append(b);PB.push([b,()=>new THREE.Vector3(PROB[i].at[0],4,PROB[i].at[1]),()=>S.scene==='isle'&&(!small()),()=>{b.textContent=(S.solved[p.id]?'✓ ':'')+p.n;b.classList.toggle('done',!!S.solved[p.id])}])});
  const z=document.createElement('button');z.className='pin p';z.textContent='Sociales y comunicación';z.onclick=()=>elegirIsla('social');$('#pins').append(z);PB.push([z,()=>new THREE.Vector3(0,8.4,-4),()=>S.scene==='map',()=>{}]);
  AREAS.forEach(a=>{const b=document.createElement('button');b.className='pin';b.textContent=a[0];b.onclick=()=>a[0]==='Industria'?elegirIsla('industria'):toast('La isla '+a[0]+' todavía no tiene misiones.');$('#pins').append(b);PB.push([b,()=>a.g.position.clone().add(new THREE.Vector3(0,6,0)),()=>S.scene==='map'&&!small(),()=>{}])})}
function pins(){BB.forEach(b=>{const v=b.o.position?b.o.position.clone():b.o.clone();v.y+=b.dy;v.project(cam);const hw=b.el.offsetWidth/2+8;b.el.style.visibility=v.z>1?'hidden':'';b.el.style.left=Math.max(hw,Math.min(innerWidth-hw,(v.x*.5+.5)*innerWidth))+'px';b.el.style.top=Math.max((small()?98:50)+b.el.offsetHeight,Math.min(Q.getBoundingClientRect().top>200?Q.getBoundingClientRect().top-12:innerHeight,(-v.y*.5+.5)*innerHeight))+'px'});PB.forEach(p=>{if(!p[2]()){p[0].hidden=true;return}const v=p[1]().project(cam);const off=v.z>1||Math.abs(v.x)>.98||v.y>.86||v.y<-.95;p[0].hidden=off;if(off)return;p[3]();const hw=p[0].offsetWidth/2+8;p[0].style.left=Math.max(hw,Math.min(innerWidth-hw,(v.x*.5+.5)*innerWidth))+'px';p[0].style.top=Math.max(112,(-v.y*.5+.5)*innerHeight)+'px'})}
