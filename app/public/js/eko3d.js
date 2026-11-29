/* ---------- Eko ---------- */
function robot(){
  const g=new THREE.Group(),b=new THREE.Group(),wh=mat(0xf6f9ff,{roughness:.28,metalness:.08}),dk=mat(0x101a3d,{roughness:.14,metalness:.3}),vi=mat(0x7448ff,{roughness:.35});
  const add=(m,s)=>{if(s)m.scale.set(...s);b.add(m);return m};
  add(me(G('e1',()=>new THREE.SphereGeometry(.3,32,24)),wh,0,.2,0),[1.12,.92,.95]);
  add(me(G('e2',()=>new THREE.SphereGeometry(.26,32,24)),dk,0,.2,.075),[1.06,.78,.9]);
  add(me(G('e3',()=>new THREE.SphereGeometry(.21,28,20)),wh,0,-.22,0),[1,.82,.9]);
  const t=add(tor(.17,.028,vi,0,-.08,0));t.rotation.x=Math.PI/2;
  [-1,1].forEach(s=>{const e=add(cyl(.09,.11,.08,vi,s*.35,.2,0,20));e.rotation.z=Math.PI/2;add(me(G('e5',()=>new THREE.SphereGeometry(.085,18,14)),wh,s*.33,-.2,.08),[.8,1.15,.8])});
  add(cyl(.012,.012,.16,0x101a3d,0,.54,0,8));add(me(G('e6',()=>new THREE.SphereGeometry(.045,14,10)),glow(0xffc53d),0,.63,0));
  add(me(G('e7',()=>new THREE.SphereGeometry(.05,14,10)),glow(0x19c8e6),0,-.2,.17));
  const eyes=[-1,1].map(s=>{const m=me(G('e8',()=>new THREE.SphereGeometry(.05,16,12)),new THREE.MeshBasicMaterial({color:C(0x6df3ff)}),s*.1,.22,.298);m.scale.set(.9,1.35,.35);m.castShadow=false;b.add(m);return m});
  const mo=me(G('e9',()=>new THREE.TorusGeometry(.05,.012,8,18,Math.PI)),new THREE.MeshBasicMaterial({color:C(0x6df3ff)}),0,.12,.3);mo.rotation.z=Math.PI;b.add(mo);
  const fl=new THREE.Mesh(new THREE.ConeGeometry(.12,.42,20,1,true),new THREE.MeshBasicMaterial({color:C(0x52e5ff),transparent:true,opacity:.4,depthWrite:false,side:THREE.DoubleSide}));fl.rotation.x=Math.PI;fl.position.y=-.58;b.add(fl);
  g.add(b);g.userData={b,eyes,mo,fl};g.scale.setScalar(.95);return g;
}
const EI='<svg viewBox="0 0 64 64" aria-hidden="true"><line x1="32" y1="12" x2="32" y2="5" stroke="#101a3d" stroke-width="2.5"/><circle cx="32" cy="5" r="3.5" fill="#ffc53d"/><rect x="5" y="22" width="9" height="16" rx="4.5" fill="#7448ff"/><rect x="50" y="22" width="9" height="16" rx="4.5" fill="#7448ff"/><rect x="10" y="11" width="44" height="36" rx="18" fill="#fff" stroke="#c7d4f5" stroke-width="2"/><rect x="15" y="17" width="34" height="23" rx="11.5" fill="#101a3d"/><ellipse cx="25" cy="27" rx="3.4" ry="4.8" fill="#6df3ff"/><ellipse cx="39" cy="27" rx="3.4" ry="4.8" fill="#6df3ff"/><path d="M28 34q4 3.5 8 0" stroke="#6df3ff" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M22 51h20l-4 8h-12z" fill="#e7eeff"/></svg>';
const VI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.3a8 8 0 0 1 0 11.4"/></svg>';
