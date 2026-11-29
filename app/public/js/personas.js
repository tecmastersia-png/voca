/* ---------- personas ---------- */
function headGeo(){return G('hd',()=>{const g=new THREE.SphereGeometry(.34,32,24),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(y<0){const t=-y/.34;x*=1-.2*t*t;z*=1-.1*t}p.setXYZ(i,x*.97,y*1.12,z*.96)}g.computeVertexNormals();return g})}
function person(o){
  const g=new THREE.Group(),u={},sk=o.skin,dress=o.suit,pants=dress==='terno'?0x1a2650:dress==='campo'?0x6d6a4c:o.pants||0x2b3c6e;
  let top=o.top;if(dress==='terno')top=0x1a2650;if(dress==='blazer')top=0x5a43c8;if(dress==='campo')top=0x9fd0e8;const AT={sal:0xffffff,ing:0xff9d3d,tec:0x2a3c78,neg:0x31477e,art:0xff5f8f,ind:0x3f6f98,ser:0xffffff}[dress];if(AT!==undefined)top=AT;
  const part=(x,y,z,f)=>{const s=new THREE.Group();f(s);const b=bake(s,.68);b.position.set(x,y,z);g.add(b);return b};
  const leg=s=>part(.13*s,.86,0,q=>{q.add(me(cap(.135,.1,.52),pants,0,-.34,0));q.add(me(cap(.1,.085,.1),pants,0,-.68,0));const sh=dress==='terno'?0x2a1a14:dress==='campo'?0x7a5230:0xffffff;const f=sph(.13,sh,0,-.78,.06,16);f.scale.set(.82,.62,1.5);q.add(f,box(.2,.05,.38,dress==='blazer'||!dress?0x2563ff:0x15100e,0,-.84,.07,.02))});
  if(!o.chair){u.lL=leg(-1);u.lR=leg(1)}
  u.body=part(0,0,0,q=>{
    const to=me(G('torso',()=>new THREE.LatheGeometry([[.001,.78],[.2,.8],[.235,.9],[.225,1.02],[.25,1.18],[.285,1.32],[.265,1.43],[.17,1.5],[.095,1.53],[.08,1.6]].map(v=>new THREE.Vector2(v[0],v[1])),28)),top,0,0,0);to.scale.z=.76;q.add(to);
    q.add(me(cap(.085,.09,.1),sk,0,1.57,0));const hp=sph(.225,pants,0,.83,0,18);hp.scale.set(1,.55,.8);q.add(hp);
    const f=.2;
    if(!dress){const hd=tor(.15,.06,top,0,1.5,-.03);hd.rotation.x=1.35;q.add(hd,box(.28,.14,.05,o.top2||0xffffff,0,1.0,f-.02,.03));[-.05,.05].forEach(x=>q.add(cyl(.01,.01,.17,0xffffff,x,1.36,f+.0,6)))}
    if(dress==='terno'||dress==='blazer'){q.add(box(.13,.5,.04,0xffffff,0,1.22,f-.005,.015));[-1,1].forEach(s=>{const l=box(.1,.42,.035,top,s*.085,1.27,f+.015,.01);l.rotation.z=s*.24;q.add(l)});
      if(dress==='terno'){const k=box(.06,.05,.04,0xc0264f,0,1.41,f+.02,.015);q.add(k,box(.065,.34,.03,0xc0264f,0,1.22,f+.022,.02));q.add(box(.1,.05,.02,0xffffff,.16,1.3,f+.005,.01))}else q.add(box(.13,.2,.03,0xff8a5c,0,1.33,f+.0,.01));
      [.98,.88].forEach(y=>q.add(sph(.018,0xffd34d,.03,y,f+.005,8)))}
    if(dress==='campo'){[-1,1].forEach(s=>{q.add(box(.17,.56,.09,0xc9a45c,s*.135,1.15,f-.04,.03),box(.11,.1,.05,0xb28c45,s*.14,1.02,f+.02,.015),box(.1,.08,.05,0xb28c45,s*.14,1.25,f+.01,.015))});q.add(box(.4,.5,.2,0x3f6f58,0,1.15,-.27,.07),box(.28,.18,.1,0x2f5846,0,1.02,-.4,.04))}
    if(dress==='sal'){const s=tor(.15,.02,0x23b59a,0,1.4,f-.1);s.rotation.x=1.1;q.add(s,sph(.05,0x23b59a,.08,1.17,f+.02,12),box(.13,.12,.03,0xdfeaf8,-.13,1.2,f,.01));const ct=me(G('coat',()=>new THREE.CylinderGeometry(.25,.33,.5,26,1,true)),mat(0xffffff,{side:2}),0,.68,0);ct.scale.z=.8;q.add(ct)}
    if(dress==='ing'||dress==='ind'){const b=me(G('belt',()=>new THREE.CylinderGeometry(.292,.292,.07,28)),0xe9ff6a,0,1.22,0);b.scale.z=.78;q.add(b);[-1,1].forEach(s=>q.add(box(.06,.4,.03,0xe9ff6a,s*.14,1.28,f-.005,.01)))}
    if(dress==='tec')q.add(box(.46,.32,.03,0x9cc3ff,.02,1.06,f+.26,.02),me(rbox(.4,.26,.02,.01),glow(0x7fe0ff),.02,1.06,f+.245));
    if(dress==='neg')q.add(box(.1,.4,.03,0xffffff,0,1.26,f,.01),box(.34,.26,.1,0x8a5a36,.46,.72,.08,.04));
    if(dress==='art')q.add(box(.36,.5,.04,0x7448ff,0,1.06,f-.01,.03),cyl(.02,.02,.55,0xffc53d,.36,.95,.22,8),sph(.04,0x19c8e6,.36,1.24,.22,10));
    if(dress==='ser')q.add(box(.38,.6,.04,0xff6d4a,0,1.0,f-.01,.03));
    if(o.acc==='chalina'){const t=tor(.13,.06,0xffb545,0,1.53,0);t.rotation.x=1.5;q.add(t,box(.1,.32,.05,0xffb545,.09,1.35,f+.02,.02))}
    if(o.chair){[-1,1].forEach(s=>{const w=tor(.36,.045,0x1d2a55,s*.36,.4,-.04);w.rotation.y=Math.PI/2;q.add(w);for(let k=0;k<6;k++){const r=cyl(.01,.01,.7,0xc7d2f0,s*.36,.4,-.04,6);r.rotation.x=k*Math.PI/6;q.add(r)}const l=me(cap(.12,.1,.36),pants,s*.12,.68,.24);l.rotation.x=-1.45;const n=me(cap(.095,.085,.34),pants,s*.12,.42,.48);const sh=sph(.12,0xffffff,s*.12,.2,.55,14);sh.scale.set(.85,.6,1.5);q.add(l,n,sh)});q.add(box(.6,.1,.52,0x7448ff,0,.56,.02,.04),box(.6,.56,.09,0x7448ff,0,.86,-.27,.04),box(.46,.04,.22,0x1d2a55,0,.12,.55,.015))}
  });
  const arm=s=>part(.285*s,1.38,0,q=>{q.add(me(cap(.1,.08,.24),top,0,-.14,0));const fo=me(cap(.08,.065,.22),dress==='campo'?sk:top,.02*s,-.42,.04);fo.rotation.x=-.2;q.add(fo);const h=sph(.075,sk,.02*s,-.6,.08,14);h.scale.set(.85,1.15,.7);q.add(h);const t=sph(.03,sk,-.035*s,-.57,.12,8);q.add(t);if(dress==='terno'||dress==='blazer')q.add(cyl(.068,.068,.04,0xffffff,.02*s,-.53,.065,12))});
  u.aL=arm(-1);u.aR=arm(1);u.aL.rotation.z=-.13;u.aR.rotation.z=.13;
  u.head=part(0,1.95,0,q=>{
    q.add(me(headGeo(),sk,0,0,0));[-1,1].forEach(s=>{const e=sph(.075,sk,s*.325,-.02,0,12);e.scale.set(.5,1,.8);q.add(e)});
    const no=sph(.045,sk,0,-.06,.335,10);no.scale.set(.9,.8,.8);q.add(no);
    [-1,1].forEach(s=>{const w=sph(.078,0xffffff,s*.125,.025,.268,16);w.scale.set(.92,1.12,.6);const ir=sph(.05,o.eye||0x4b2d16,s*.12,.02,.308,14);ir.scale.z=.45;const pu=sph(.027,0x0a0a12,s*.118,.02,.329,10);pu.scale.z=.35;q.add(w,ir,pu,me(G('hl',()=>new THREE.SphereGeometry(.013,8,6)),glow(0xffffff),s*.105,.045,.336));
      const b=me(cap(.02,.016,.1),o.hairC,s*.13,.165,.292);b.rotation.z=Math.PI/2+s*.14;q.add(b)});
    const mo=tor(.07,.013,0x7d3532,0,-.14,.302,Math.PI);mo.rotation.z=Math.PI;mo.rotation.x=.15;q.add(mo);
    const hc=o.hairC;const cp=(r,t,y,z,rx)=>{const m=me(G(['cp',r,t],()=>new THREE.SphereGeometry(r,30,18,0,Math.PI*2,0,t)),mat(hc),0,y,z);m.rotation.x=rx;return m};
    if(o.hair!=='sin'){q.add(cp(.372,Math.PI*.54,.045,-.02,-.36));
      if(o.hair==='corto'||o.hair==='mono'||o.hair==='largo'){for(let i=0;i<7;i++){const m=me(cap(.085,.05,.13),hc,-.21+i*.07,.265-.05*Math.abs(i-3)*.5,.215-.02*Math.abs(i-3));m.rotation.set(-.9,0,(i-2)*.16);q.add(m)}}
      if(o.hair==='rizos')for(let i=0;i<46;i++){const a=i*2.4,y=1-i/46*1.02,r=Math.sqrt(Math.max(0,1-y*y))*.37;const z=Math.sin(a)*r-.05;if(y<.28&&z>.1)continue;q.add(me(G('cu',()=>new THREE.IcosahedronGeometry(.1,1)),hc,Math.cos(a)*r,.07+y*.36,z))}
      if(o.hair==='largo'){for(let i=0;i<13;i++){const a=Math.PI*(1.0+i/12)+0,x=Math.cos(a)*.31,z=Math.sin(a)*.27;const m=me(cap(.095,.05,.56),hc,x,-.17,z-.02);q.add(m)}}
      if(o.hair==='trenzas')[-1,1].forEach(s=>{for(let i=0;i<6;i++){const b=sph(.078-.005*i,hc,s*(.31+.012*i),-.06-.115*i,.05+.015*i,12);b.scale.y=.85;q.add(b)}q.add(tor(.05,.022,0xff5f8f,s*.375,-.66,.12))});
      if(o.hair==='mono'){q.add(sph(.16,hc,0,.43,-.14,16));const t=tor(.1,.03,0xff5f8f,0,.35,-.11);t.rotation.x=1.2;q.add(t)}}
    if(dress==='ing'||dress==='ind'){const k=dress==='ing'?0xffd23d:0xff8a3d,m=me(G('hel',()=>new THREE.SphereGeometry(.43,28,14,0,6.284,0,1.5)),k,0,.1,0),b=cyl(.5,.5,.035,k,0,.13,.04,30);q.add(m,b,box(.09,.1,.8,0xffffff,0,.49,0,.03))}
    if(dress==='art'){const b=cyl(.36,.4,.12,0xc21f52,.05,.36,-.03,26);b.rotation.z=-.2;q.add(b,sph(.04,0xc21f52,.1,.46,-.03,8))}
    if(dress==='ser')q.add(cyl(.3,.31,.18,0xffffff,0,.36,-.03,26),sph(.32,0xffffff,0,.52,-.03,20));
    if(dress==='tec'){const h=tor(.39,.03,0x19c8e6,0,.04,0,Math.PI);q.add(h,cyl(.1,.1,.08,0x15204a,.37,0,0,16));q.children[q.children.length-1].rotation.z=Math.PI/2}
    if(o.acc==='lentes'){[-1,1].forEach(s=>{q.add(tor(.1,.016,0x15204a,s*.125,.02,.335));const ar=box(.02,.02,.32,0x15204a,s*.3,.04,.17,.008);q.add(ar)});q.add(box(.06,.018,.02,0x15204a,0,.04,.345,.006))}
    if(o.acc==='gorra'){const m=cp(.392,Math.PI*.48,.07,-.01,-.12);m.material=mat(0xff4f7f);const v=box(.42,.035,.28,0xff4f7f,0,.14,.42,.016);v.rotation.x=.14;q.add(m,v,sph(.03,0xffffff,0,.46,-.02,8))}
    if(o.acc==='audífonos'){const t=tor(.39,.03,0x15204a,0,.04,0,Math.PI);q.add(t);[-1,1].forEach(s=>{const c=cyl(.11,.11,.09,0x7448ff,s*.37,0,0,20);c.rotation.z=Math.PI/2;q.add(c)})}
  });
  g.userData=u;return g;
}
