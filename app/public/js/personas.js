/* ---------- personas ---------- */
function headGeo(){return G('hd',()=>{const g=new THREE.SphereGeometry(.31,26,20),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(y<0){const t=-y/.31;x*=1-.2*t*t;z*=1-.1*t}p.setXYZ(i,x*.97,y*1.12,z*.96)}g.computeVertexNormals();return g})}
// Las geometrias fusionadas se comparten entre avatares; los materiales aportan los colores.
const personPieces = new Map();let personMat;
const PERSON_COLOR = {skin:0xf71385, top:0x0de573, pants:0x193deb, hair:0xe37b19, eye:0x91d92b, top2:0xb22ce9};
function person(o){
  // Los colores variables se aplican al material de cada pieza compartida.
  const cap=(a,b,h)=>G(['pcap',a,b,h],()=>{const p=[],n=4;for(let i=0;i<=n;i++){const t=-Math.PI/2+i/n*Math.PI/2;p.push(new THREE.Vector2(Math.max(.0001,Math.cos(t)*b),-h/2+Math.sin(t)*b))}for(let i=0;i<=n;i++){const t=i/n*Math.PI/2;p.push(new THREE.Vector2(Math.max(.0001,Math.cos(t)*a),h/2+Math.sin(t)*a))}return new THREE.LatheGeometry(p,6)});
  const box=(w,h,d,c,x,y,z)=>me(rbox(w,h,d,Math.min(w,h,d)*.3),c,x,y,z);
  const sph=(r,c,x,y,z,n)=>me(G(['ps',r,n],()=>new THREE.SphereGeometry(r,Math.max(9,Math.min(n||14,16)),Math.max(7,Math.min(Math.round((n||14)*.7),11)))),c,x,y,z);
  const tor=(a,b,c,x,y,z,arc)=>me(G(['pt',a,b,arc],()=>new THREE.TorusGeometry(a,b,7,22,arc||Math.PI*2)),c,x,y,z);
  const cyl=(a,b,h,c,x,y,z,n)=>me(G(['pc',a,b,h,n],()=>new THREE.CylinderGeometry(a,b,h,Math.min(n||16,22))),c,x,y,z);
  const dress=o.suit, colors={skin:o.skin, hair:o.hairC, eye:o.eye||0x4b2d16, top2:o.top2||0xffffff,
    pants:dress==='terno'?0x1a2650:dress==='campo'?0x6d6a4c:o.pants||0x2b3c6e,
    top:({terno:0x1a2650,blazer:0x5a43c8,campo:0x9fd0e8,sal:0xffffff,ing:0xff9d3d,tec:0x2a3c78,neg:0x31477e,art:0xff5f8f,ind:0x3f6f98,ser:0xffffff})[dress]??o.top};
  const sk=PERSON_COLOR.skin, top=PERSON_COLOR.top, pants=PERSON_COLOR.pants;
  const g=new THREE.Group(),u={};
  const palette={};Object.keys(PERSON_COLOR).forEach(k=>palette[mat(PERSON_COLOR[k]).color.getHex()]=k);
  function piece(key, build){
    let entry=personPieces.get(key);
    if(!entry){
      const src=new THREE.Group();build(src);src.updateMatrixWorld(true);
      const bins=new Map();
      src.traverse(m=>{if(!m.isMesh)return;const color=m.material.color.getHex(),slot=palette[color]||'c'+color+'g'+(m.material.userData.glow?1:0);
        let bin=bins.get(slot);if(!bin){bin={p:[],n:[],material:m.material,slot};bins.set(slot,bin)}
        const geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();geo.applyMatrix4(m.matrixWorld);
        const pos=geo.attributes.position,norm=geo.attributes.normal,neg=m.matrixWorld.determinant()<0;
        for(let i=0;i<pos.count;i++){const j=neg?(i%3===1?i+1:i%3===2?i-1:i):i;bin.p.push(pos.getX(j),pos.getY(j),pos.getZ(j));bin.n.push(norm.getX(j),norm.getY(j),norm.getZ(j))}geo.dispose();
      });
      const P=[],N=[],slots=[];
      bins.forEach(b=>{slots.push({slot:b.slot,n:b.p.length/3,color:b.material.color});for(const v of b.p)P.push(v);for(const v of b.n)N.push(v)});
      entry={pos:new THREE.Float32BufferAttribute(P,3),nor:new THREE.Float32BufferAttribute(N,3),slots};personPieces.set(key,entry);
    }
    /* posiciones compartidas; cada persona solo aporta sus colores y se dibuja con un material */
    const K=new Float32Array(entry.pos.count*3);let at=0;
    entry.slots.forEach(b=>{const c=PERSON_COLOR[b.slot]!==undefined?C(colors[b.slot]):b.color;for(let i=0;i<b.n;i++){K[at++]=c.r;K[at++]=c.g;K[at++]=c.b}});
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',entry.pos);geo.setAttribute('normal',entry.nor);geo.setAttribute('color',new THREE.BufferAttribute(K,3));
    personMat=personMat||new THREE.MeshStandardMaterial({vertexColors:true,roughness:.78,side:THREE.DoubleSide});personMat.dispose=()=>{};
    const mesh=new THREE.Mesh(geo,personMat);mesh.castShadow=mesh.receiveShadow=true;return mesh;
  }
  const part=(key,x,y,z,f)=>{const m=piece(key,f);m.position.set(x,y,z);g.add(m);return m};
  const leg=s=>part('leg:'+s+':'+(dress||''),.13*s,.86,0,q=>{q.add(me(cap(.135,.1,.52),pants,0,-.34,0));q.add(me(cap(.1,.085,.1),pants,0,-.68,0));const sh=dress==='terno'?0x2a1a14:dress==='campo'?0x7a5230:0xffffff;const f=sph(.13,sh,0,-.78,.06,16);f.scale.set(.82,.62,1.5);q.add(f,box(.2,.05,.38,dress==='blazer'||!dress?0x2563ff:0x15100e,0,-.84,.07,.02),box(.12,.014,.014,0xd5dff2,0,-.75,.22,.004),box(.1,.014,.014,0xd5dff2,0,-.72,.2,.004))});
  if(!o.chair){u.lL=leg(-1);u.lR=leg(1)}
  u.body=part('body:'+(dress||'')+':'+(o.acc==='chalina')+':'+!!o.chair,0,0,0,q=>{
    const to=me(G('torso',()=>new THREE.LatheGeometry([[.001,.78],[.2,.8],[.235,.9],[.225,1.02],[.25,1.18],[.285,1.32],[.265,1.43],[.17,1.5],[.095,1.53],[.08,1.6]].map(v=>new THREE.Vector2(v[0],v[1])),16)),top,0,0,0);to.scale.z=.76;q.add(to);
    q.add(me(cap(.085,.09,.16),sk,0,1.58,0));const hp=sph(.225,pants,0,.83,0,18);hp.scale.set(1,.55,.8);q.add(hp);
    const f=.2;
    if(!dress){[-1,1].forEach(s=>{const seam=box(.012,.33,.012,0xd1e1f5,s*.21,1.06,.17,.003);seam.rotation.z=s*.08;q.add(seam)});q.add(box(.25,.012,.012,0xd1e1f5,0,.91,.18,.003));[-1,1].forEach(s=>{const lapel=box(.06,.22,.018,0xd1e1f5,s*.09,1.39,.19);lapel.rotation.z=s*.45;q.add(lapel,box(.09,.015,.015,0xd1e1f5,s*.14,1.02,.205))});const fold=box(.10,.009,.01,0x93aeda,-.13,1.06,.192,.003);fold.rotation.z=-.25;q.add(fold);const hd=tor(.15,.06,top,0,1.5,-.03);hd.rotation.x=1.35;q.add(hd,box(.28,.14,.05,PERSON_COLOR.top2,0,1.0,f-.02,.03));[-.05,.05].forEach(x=>q.add(cyl(.01,.01,.17,0xffffff,x,1.36,f+.0,6)))}
    if(dress==='terno'||dress==='blazer'){[-1,1].forEach(s=>q.add(box(.09,.012,.012,0xd9dcec,s*.16,1.05,.205,.003)));q.add(box(.13,.5,.04,0xffffff,0,1.22,f-.005,.015));[-1,1].forEach(s=>{const l=box(.1,.42,.035,top,s*.085,1.27,f+.015,.01);l.rotation.z=s*.24;q.add(l)});
      if(dress==='terno'){const k=box(.06,.05,.04,0xc0264f,0,1.41,f+.02,.015);q.add(k,box(.065,.34,.03,0xc0264f,0,1.22,f+.022,.02));q.add(box(.1,.05,.02,0xffffff,.16,1.3,f+.005,.01))}else q.add(box(.13,.2,.03,0xff8a5c,0,1.33,f+.0,.01));
      [.98,.88].forEach(y=>q.add(sph(.018,0xffd34d,.03,y,f+.005,8)))}
    if(dress==='campo'){[-1,1].forEach(s=>{q.add(box(.11,.012,.012,0xe2c781,s*.14,1.08,.225,.003));q.add(box(.17,.56,.09,0xc9a45c,s*.135,1.15,f-.04,.03),box(.11,.1,.05,0xb28c45,s*.14,1.02,f+.02,.015),box(.1,.08,.05,0xb28c45,s*.14,1.25,f+.01,.015))});q.add(box(.4,.5,.2,0x3f6f58,0,1.15,-.27,.07),box(.28,.18,.1,0x2f5846,0,1.02,-.4,.04))}
    if(dress==='sal'){const s=tor(.15,.02,0x23b59a,0,1.4,f-.1);s.rotation.x=1.1;q.add(s,sph(.05,0x23b59a,.08,1.17,f+.02,12),box(.13,.12,.03,0xdfeaf8,-.13,1.2,f,.01));const ct=me(G('coat',()=>new THREE.CylinderGeometry(.25,.33,.5,12,1,true)),mat(0xffffff,{side:2}),0,.68,0);ct.scale.z=.8;q.add(ct)}
    if(dress==='ing'||dress==='ind'){const b=me(G('belt',()=>new THREE.CylinderGeometry(.292,.292,.07,12)),0xe9ff6a,0,1.22,0);b.scale.z=.78;q.add(b);[-1,1].forEach(s=>q.add(box(.06,.4,.03,0xe9ff6a,s*.14,1.28,f-.005,.01)))}
    if(dress==='tec')q.add(box(.46,.32,.03,0x9cc3ff,.02,1.06,f+.26,.02),me(rbox(.4,.26,.02,.01),glow(0x7fe0ff),.02,1.06,f+.245));
    if(dress==='neg')q.add(box(.1,.4,.03,0xffffff,0,1.26,f,.01));
    if(dress==='art')q.add(box(.36,.5,.04,0x7448ff,0,1.06,f-.01,.03));
    if(dress==='ser')q.add(box(.36,.55,.045,0xff6d4a,0,1.02,.17,.03),box(.2,.12,.02,0xf9b079,0,.97,.215,.01),box(.3,.014,.015,0xffd2a1,0,.76,.213,.004));
    if(o.acc==='chalina'){const t=tor(.13,.06,0xffb545,0,1.53,0);t.rotation.x=1.5;q.add(t,box(.1,.32,.05,0xffb545,.09,1.35,f+.02,.02))}
    if(o.chair){[-1,1].forEach(s=>{const w=tor(.36,.045,0x1d2a55,s*.36,.4,-.04);w.rotation.y=Math.PI/2;q.add(w);for(let k=0;k<6;k++){const r=cyl(.01,.01,.7,0xc7d2f0,s*.36,.4,-.04,6);r.rotation.x=k*Math.PI/6;q.add(r)}const l=me(cap(.12,.1,.36),pants,s*.12,.68,.24);l.rotation.x=-1.45;const n=me(cap(.095,.085,.34),pants,s*.12,.42,.48);const sh=sph(.12,0xffffff,s*.12,.2,.55,14);sh.scale.set(.85,.6,1.5);q.add(l,n,sh)});q.add(cyl(.035,.035,.72,0xa8bad0,-.28,.37,.12,8),cyl(.035,.035,.72,0xa8bad0,.28,.37,.12,8));[-1,1].forEach(s=>{const cast=tor(.075,.023,0x1d2a55,s*.28,.13,.43);cast.rotation.y=Math.PI/2;q.add(cast)});q.add(box(.6,.1,.52,0x7448ff,0,.56,.02,.04),box(.6,.56,.09,0x7448ff,0,.86,-.27,.04),box(.46,.04,.22,0x1d2a55,0,.12,.55,.015))}
  });
  const arm=s=>part('arm:'+s+':'+(dress||''),.285*s,1.38,0,q=>{q.add(me(cap(.1,.08,.24),top,0,-.14,0));const fo=me(cap(.08,.065,.22),dress==='campo'?sk:top,.02*s,-.42,.04);fo.rotation.x=-.2;q.add(fo);const h=sph(.075,sk,.02*s,-.6,.08,14);h.scale.set(.85,1.15,.7);q.add(h);const t=sph(.035,sk,-.045*s,-.57,.11,8);t.scale.set(.8,1.25,.8);q.add(t);if(s===1&&dress==='neg')q.add(box(.25,.28,.08,0x8a5a36,.015,-.58,.14));if(s===1&&dress==='art')q.add(cyl(.02,.02,.48,0xffc53d,.015,-.47,.13,8),sph(.04,0x19c8e6,.015,-.22,.13,8));const cuff=tor(.068,.009,top,.02*s,-.51,.04);cuff.rotation.x=Math.PI/2;q.add(cuff);if(dress==='terno'||dress==='blazer')q.add(cyl(.068,.068,.04,0xffffff,.02*s,-.53,.065,12))});
  u.aL=arm(-1);u.aR=arm(1);u.aL.rotation.z=-.18;u.aR.rotation.z=.18;if(u.lL){u.lL.rotation.z=.035;u.lR.rotation.z=.035;u.lR.position.y-=.018}
  u.head=part('head:'+(o.hair||'')+':'+(dress||'')+':'+(o.acc||''),0,1.92,0,q=>{
    q.add(me(headGeo(),sk,0,0,0));[-1,1].forEach(s=>{const e=sph(.075,sk,s*.292,-.02,0,12);e.scale.set(.5,1,.8);q.add(e)});
    const no=sph(.04,sk,0,-.055,.3,14);no.scale.set(.85,.75,.62);q.add(no);
    [-1,1].forEach(s=>{const w=sph(.068,0xffffff,s*.112,.025,.258,16);w.scale.set(.92,1.12,.6);const ir=sph(.044,PERSON_COLOR.eye,s*.108,.02,.291,14);ir.scale.z=.45;const pu=sph(.024,0x0a0a12,s*.106,.02,.306,10);pu.scale.z=.35;q.add(w,ir,pu,me(G('hl',()=>new THREE.SphereGeometry(.013,8,6)),glow(0xffffff),s*.096,.045,.314));
      const b=me(cap(.02,.016,.1),PERSON_COLOR.hair,s*.115,.155,.269);b.rotation.z=Math.PI/2-s*.055;q.add(b)});

    const hc=PERSON_COLOR.hair;const cp=(r,t,y,z,rx)=>{const m=me(G(['cp',r,t],()=>new THREE.SphereGeometry(r,14,8,0,Math.PI*2,0,t)),mat(hc),0,y,z);m.rotation.x=rx;return m};
    const bajo=['ing','ind','ser','art'].includes(dress)||o.acc==='gorra';if(o.hair!=='sin'){q.add(cp(.335,Math.PI*.54,.045,-.02,-.36));
      if(!bajo&&['corto','mono','largo','trenzas'].includes(o.hair)){const back=sph(.29,hc,0,.12,-.14,8);back.scale.set(1.12,1.08,.78);q.add(back);const parting=box(.018,.11,.012,sk,-.055,.34,.235);parting.rotation.z=-.55;parting.rotation.x=.7;q.add(parting);[-.20,-.11,-.02,.09,.18].forEach((x,i)=>{const m=me(cap(.064,.035,.13+(i%2)*.07),hc,x,.275-(i%3)*.02,.245);m.rotation.set(-.65,0,-.55+i*.12);q.add(m)})}
      if(o.hair==='rizos'&&!bajo)for(let i=0;i<30;i++){const a=i*2.4,y=1-i/30*1.02,r=Math.sqrt(Math.max(0,1-y*y))*.37;const z=Math.sin(a)*r-.05;if(y<.28&&z>.1)continue;q.add(me(G('cu',()=>new THREE.IcosahedronGeometry(.1,1)),hc,Math.cos(a)*r,.07+y*.36,z))}
      if(o.hair==='largo'){for(let i=0;i<9;i++){const a=Math.PI*(1.0+i/8)+0,x=Math.cos(a)*.31,z=Math.sin(a)*.27;const m=me(cap(.095,.05,.56),hc,x,-.17,z-.02);q.add(m)}}
      if(o.hair==='trenzas')[-1,1].forEach(s=>{for(let i=0;i<8;i++){const b=sph(.065-.003*i,hc,s*(.29+.009*i)+(i%2? .018:-.018),-.055-.075*i,.06+.009*i,10);b.scale.set(.9,1.25,.8);q.add(b)}q.add(tor(.043,.014,0xffb545,s*.36,-.65,.12))});
      if(o.hair==='mono'&&!bajo){q.add(sph(.16,hc,0,.43,-.14,16));const t=tor(.1,.03,0xff5f8f,0,.35,-.11);t.rotation.x=1.2;q.add(t)}}
    if(dress==='ing'||dress==='ind'){const k=dress==='ing'?0xffd23d:0xff8a3d,m=me(G('hel',()=>new THREE.SphereGeometry(.38,16,10,0,6.284,0,1.5)),k,0,.1,0),b=cyl(.5,.5,.035,k,0,.13,.04,30);q.add(m,b,box(.09,.1,.8,0xffffff,0,.49,0,.03))}
    if(dress==='art'){const b=cyl(.36,.4,.12,0xc21f52,.05,.36,-.03,26);b.rotation.z=-.2;q.add(b,sph(.04,0xc21f52,.1,.46,-.03,8))}
    if(dress==='ser')q.add(cyl(.3,.31,.18,0xffffff,0,.36,-.03,26),sph(.32,0xffffff,0,.52,-.03,20));
    if(dress==='tec'){const h=tor(.39,.03,0x19c8e6,0,.04,0,Math.PI);q.add(h,cyl(.1,.1,.08,0x15204a,.37,0,0,16));q.children[q.children.length-1].rotation.z=Math.PI/2}
    if(o.acc==='lentes'){[-1,1].forEach(s=>{q.add(tor(.1,.016,0x15204a,s*.125,.02,.335));const ar=box(.02,.02,.32,0x15204a,s*.3,.04,.17,.008);q.add(ar)});q.add(box(.06,.018,.02,0x15204a,0,.04,.345,.006))}
    if(o.acc==='gorra'){const m=cp(.392,Math.PI*.48,.07,-.01,-.12);m.material=mat(0xff4f7f);const v=box(.42,.035,.28,0xff4f7f,0,.27,.30,.016);v.rotation.x=.14;q.add(m,v,sph(.03,0xffffff,0,.46,-.02,8))}
    if(o.acc==='audífonos'){const t=tor(.39,.03,0x15204a,0,.04,0,Math.PI);q.add(t);[-1,1].forEach(s=>{const c=cyl(.11,.11,.09,0x7448ff,s*.37,0,0,20);c.rotation.z=Math.PI/2;q.add(c)})}
  });
  // Una sola malla intercambia la boca y otra reune los dos parpados.
  const mouthGeometry={};
  for(const kind of ['neutra','sonrisa','sorpresa','hablando']){
    const m=piece('mouth:'+kind,q=>{
      if(kind==='neutra'||kind==='sonrisa'){const smile=tor(kind==='sonrisa'?.083:.073,.014,0x733431,0,-.12,.317,Math.PI);smile.rotation.z=Math.PI;q.add(smile);}
      else {const m=sph(kind==='hablando'?.046:.038,0x733431,0,-.145,.315,8);m.scale.set(1,kind==='hablando'?.75:1.2,.2);q.add(m)}
    });mouthGeometry[kind]={geometry:m.geometry,material:m.material};
  }
  const mouth=new THREE.Mesh(mouthGeometry.neutra.geometry,mouthGeometry.neutra.material);u.head.add(mouth);
  const lids=piece('lids',q=>[-1,1].forEach(s=>{const lid=sph(.072,sk,s*.112,.025,.315,8);lid.scale.set(.95,1.05,.18);q.add(lid)}));lids.visible=false;u.head.add(lids);
  u.expression='neutra';u.setExpression=function(name){u.expression=name};
  const seed=Math.random()*4.2;
  u.head.onBeforeRender=function(){const t=typeof tnow==='number'?tnow:0,quiet=typeof calm!=='undefined'&&calm,talking=(typeof u.talk==='number'&&u.talk>t)||(typeof avatar!=='undefined'&&avatar===g&&typeof S!=='undefined'&&S.st&&S.st.speak>t),bubble=typeof BB!=='undefined'?BB.find(b=>b.o===g&&b.el&&b.el.classList.contains('em')):null,expr=talking?'hablando':bubble?(bubble.el.textContent==='\u2665'?'sonrisa':'sorpresa'):u.expression,choice=mouthGeometry[expr]||mouthGeometry.neutra;
    mouth.geometry=choice.geometry;mouth.material=choice.material;lids.visible=!quiet&&((t+seed)%4.2)<.10;
    mouth.scale.y=talking&&!quiet?.7+.45*Math.abs(Math.sin(t*10)):1;mouth.updateMatrixWorld(true);
  };
  if(!o.chair){u.body.position.y=-.1;u.head.position.y-=.1;u.aL.position.y-=.1;u.aR.position.y-=.1;u.lL.position.y=.76;u.lR.position.y=.742;u.lL.scale.y=u.lR.scale.y=.86}
  g.userData=u;return g;
}
