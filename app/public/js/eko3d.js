/* ---------- Eko ---------- */
function robot(){
  const g=new THREE.Group(),b=new THREE.Group(),wh=mat(0xf6f9ff,{roughness:.28,metalness:.08}),dk=mat(0x101a3d,{roughness:.14,metalness:.3}),vi=mat(0x7448ff,{roughness:.35});
  const fixed=new THREE.Group();
  const tor=(r,t,c,x,y,z,a)=>me(G(['et',r,t,a],()=>new THREE.TorusGeometry(r,t,4,12,a||Math.PI*2)),c,x,y,z);
  const add=(m,s)=>{if(s)m.scale.set(...s);fixed.add(m);return m};
  add(me(G('e1',()=>new THREE.SphereGeometry(.3,16,12)),wh,0,.2,0),[1.12,.92,.95]);
  add(me(G('e2',()=>new THREE.SphereGeometry(.26,16,12)),dk,0,.2,.075),[1.06,.78,.9]);
  add(me(G('e3',()=>new THREE.SphereGeometry(.21,14,10)),wh,0,-.22,0),[1,.82,.9]);
  const t=add(tor(.17,.028,vi,0,-.08,0));t.rotation.x=Math.PI/2;
  [-1,1].forEach(s=>{const e=add(cyl(.09,.11,.08,vi,s*.35,.2,0,20));e.rotation.z=Math.PI/2;add(me(G('e5',()=>new THREE.SphereGeometry(.085,10,7)),wh,s*.33,-.2,.08),[.8,1.15,.8])});
  add(cyl(.012,.012,.16,0x101a3d,0,.54,0,8));const beacon=me(G('e6',()=>new THREE.SphereGeometry(.045,8,6)),glow(0xffc53d),0,.63,0);b.add(beacon);
  add(me(G('e7',()=>new THREE.SphereGeometry(.05,8,6)),glow(0x19c8e6),0,-.2,.17));
  const eyes=[-1,1].map(s=>{const m=me(G('e8',()=>new THREE.SphereGeometry(.05,10,8)),new THREE.MeshBasicMaterial({color:C(0x6df3ff)}),s*.1,.22,.298);m.scale.set(.9,1.35,.35);m.castShadow=false;b.add(m);return m});
  const mo=me(G('e9',()=>new THREE.TorusGeometry(.05,.012,4,12,Math.PI)),new THREE.MeshBasicMaterial({color:C(0x6df3ff)}),0,.12,.3);mo.rotation.z=Math.PI;b.add(mo);const mouthOpen=tor(.038,.01,0x6df3ff,0,.12,.305);mouthOpen.material=glow(0x6df3ff);mouthOpen.visible=false;b.add(mouthOpen);
  const fl=new THREE.Mesh(new THREE.ConeGeometry(.12,.42,20,1,true),new THREE.MeshBasicMaterial({color:C(0x52e5ff),transparent:true,opacity:.4,depthWrite:false,side:THREE.DoubleSide}));fl.rotation.x=Math.PI;fl.position.y=-.58;b.add(fl);
  // Aros y paneles dan escala al acabado sin depender de texturas o entorno.
  const brow=box(.16,.013,.014,0x87e8ef,0,.335,.25,.004);b.add(brow);
  [-1,1].forEach(s=>{const ring=add(tor(.075,.008,0xc4d6ef,s*.396,.2,0));ring.rotation.y=Math.PI/2;const mark=add(box(.06,.016,.015,0x9ab2d4,s*.11,-.285,.159,.004));mark.rotation.z=s*.15});
  const rim=add(tor(.12,.015,0x99c9dd,0,-.38,0));rim.rotation.x=Math.PI/2;
  b.add(bake(fixed,.45));fl.material.opacity=.22;
  const u={b,eyes,mo,fl,expression:null,setExpression(name){u.expression=name}};
  const driver=beacon;driver.onBeforeRender=function(){const t=typeof tnow==='number'?tnow:0,quiet=typeof calm!=='undefined'&&calm,talking=typeof speaking!=='undefined'&&speaking,thinking=typeof busy!=='undefined'&&!!busy,happy=typeof S!=='undefined'&&(S.scene==='suit'||S.scene==='res');const state=u.expression||(talking?'hablando':thinking?'pensando':happy?'feliz':'atento');
    const blink=!quiet&&t%3.6<.10;eyes.forEach((e,i)=>{e.rotation.z=state==='feliz'?(i?-.35:.35):state==='pensando'?(i?.13:-.13):0;e.scale.y=blink?.12:state==='feliz'?.65:state==='pensando'?(i?.55:1.05):1.35;e.position.y=state==='pensando'?(i?.23:.25):.22});
    mo.rotation.z=state==='pensando'?0:Math.PI;mo.scale.set(state==='feliz'?1.4:state==='pensando'?.65:1,state==='hablando'?(quiet?.85:.55+.8*Math.abs(Math.sin(t*9))):state==='pensando'?.35:1,1);
    mo.visible=state!=='hablando';mouthOpen.visible=state==='hablando';mouthOpen.scale.y=quiet?.9:.7+.3*Math.abs(Math.sin(t*9));mouthOpen.updateMatrixWorld(true);brow.visible=state==='pensando';fl.scale.y=quiet?.85:.9+.07*Math.sin(t*2.5);beacon.scale.setScalar(quiet?1:1+.12*Math.sin(t*2));eyes.forEach(e=>e.updateMatrixWorld(true));mo.updateMatrixWorld(true);fl.updateMatrixWorld(true);beacon.updateMatrixWorld(true);};
  g.add(b);g.userData=u;g.scale.setScalar(.95);return g;
}
const EI='<svg viewBox="0 0 64 64" aria-hidden="true"><line x1="32" y1="12" x2="32" y2="5" stroke="#101a3d" stroke-width="2.5"/><circle cx="32" cy="5" r="3.5" fill="#ffc53d"/><rect x="5" y="22" width="9" height="16" rx="4.5" fill="#7448ff"/><rect x="50" y="22" width="9" height="16" rx="4.5" fill="#7448ff"/><rect x="10" y="11" width="44" height="36" rx="18" fill="#fff" stroke="#c7d4f5" stroke-width="2"/><rect x="15" y="17" width="34" height="23" rx="11.5" fill="#101a3d"/><ellipse cx="25" cy="27" rx="3.4" ry="4.8" fill="#6df3ff"/><ellipse cx="39" cy="27" rx="3.4" ry="4.8" fill="#6df3ff"/><path d="M28 34q4 3.5 8 0" stroke="#6df3ff" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M22 51h20l-4 8h-12z" fill="#e7eeff"/></svg>';
const VI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.3a8 8 0 0 1 0 11.4"/></svg>';
