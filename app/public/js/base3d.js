/* ================= 3D BASE ================= */
let ok=true,R,scene,cam,clock,sun,avatar,eko,world,orbit=0,zoom=1,walk=null,keys={},npcs={},marks=[],rings,smoke=[],water=[],obst=[],puffs,occ=[],riv,fx={},snap=false,tnow=0;
const C=h=>new THREE.Color(h).convertSRGBToLinear(),mc={};
const mat=(h,o)=>{const k=h+JSON.stringify(o||0);return mc[k]||(mc[k]=new THREE.MeshStandardMaterial(Object.assign({color:C(h),roughness:.78,metalness:0,envMapIntensity:.75},o||{})))};
const glow=h=>{const k='g'+h;if(!mc[k]){mc[k]=new THREE.MeshBasicMaterial({color:C(h)});mc[k].userData.glow=1}return mc[k]};
const gc={};const oc=(x,z,q,h)=>occ.push([x,z,q,h]);const G=(k,f)=>gc[k]||(gc[k]=f());
function me(g,m,x,y,z){const o=new THREE.Mesh(g,typeof m==='number'?mat(m):m);o.position.set(x||0,y||0,z||0);o.castShadow=o.receiveShadow=true;return o}
function rbox(w,h,d,r){return G(['r',w,h,d,r],()=>{const b=Math.min(r,w/2-.001,h/2-.001,d/2-.001),s=new THREE.Shape(),W=w/2-b,H=h/2-b;s.moveTo(-W,-H);s.lineTo(W,-H);s.lineTo(W,H);s.lineTo(-W,H);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:Math.max(.002,d-2*b),bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:2});g.translate(0,0,-(d-2*b)/2);return g})}
const box=(w,h,d,c,x,y,z,r)=>me(rbox(w,h,d,r==null?Math.min(w,h,d)*.16:r),c,x,y,z);
const cyl=(a,b,h,c,x,y,z,n)=>me(G(['c',a,b,h,n],()=>new THREE.CylinderGeometry(a,b,h,n||20)),c,x,y,z);
const sph=(r,c,x,y,z,n)=>me(G(['s',r,n],()=>new THREE.SphereGeometry(r,n||22,Math.round((n||22)*.7))),c,x,y,z);
const tor=(R0,r,c,x,y,z,a)=>me(G(['t',R0,r,a],()=>new THREE.TorusGeometry(R0,r,10,36,a||Math.PI*2)),c,x,y,z);
function cap(a,b,h){return G(['k',a,b,h],()=>{const p=[],n=7;for(let i=0;i<=n;i++){const t=-Math.PI/2+i/n*Math.PI/2;p.push(new THREE.Vector2(Math.cos(t)*b,-h/2+Math.sin(t)*b))}for(let i=0;i<=n;i++){const t=i/n*Math.PI/2;p.push(new THREE.Vector2(Math.max(.0001,Math.cos(t)*a),h/2+Math.sin(t)*a))}return new THREE.LatheGeometry(p,18)})}
/* une todo lo estático en una sola malla con color por vértice */
function bake(g,rough){
  g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),P=[[],[]],N=[[],[]],K=[[],[]];
  g.traverse(o=>{if(!o.isMesh||o.userData.keep)return;const e=o.material.userData.glow?1:0;let geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
    if(o.userData.flat)geo.computeVertexNormals();const m=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld);geo.applyMatrix4(m);
    const p=geo.attributes.position,n=geo.attributes.normal,c=o.material.color,vc=geo.attributes.color,neg=m.determinant()<0;
    for(let i=0;i<p.count;i++){const j=neg?(i%3===1?i+1:i%3===2?i-1:i):i;P[e].push(p.getX(j),p.getY(j),p.getZ(j));N[e].push(n.getX(j),n.getY(j),n.getZ(j));vc?K[e].push(vc.getX(j),vc.getY(j),vc.getZ(j)):K[e].push(c.r,c.g,c.b)}});
  const out=new THREE.Group();g.traverse(o=>{if(o.userData.keep&&o.parent)out.userData.k=(out.userData.k||[]).concat(o)});
  [0,1].forEach(e=>{if(!P[e].length)return;const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(P[e],3));b.setAttribute('normal',new THREE.Float32BufferAttribute(N[e],3));b.setAttribute('color',new THREE.Float32BufferAttribute(K[e],3));
    const m=e?new THREE.MeshBasicMaterial({vertexColors:true}):new THREE.MeshStandardMaterial({vertexColors:true,roughness:rough||.8,envMapIntensity:.7});const o=new THREE.Mesh(b,m);o.castShadow=!e;o.receiveShadow=!e;out.add(o)});
  return out;
}
function soltar(o){o.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}})}
const rnd=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();

function terrain(r,depth,grass,rock){
  const seg=84,rows=[],g=C(grass),g2=C(grass).lerp(C(0x2c9a6a),.28),k=C(rock),dk=C(rock).lerp(C(0x1b1450),.55);
  const rad=a=>r*(1+.035*Math.sin(3*a+1)+.03*Math.sin(5*a)+.015*Math.sin(11*a));
  for(let i=0;i<=12;i++)rows.push(a=>{const t=i/12,R0=rad(a)*t;return[Math.cos(a)*R0,t>.97?-.12:.018*Math.sin(R0*2.1+a*3)*(t>.1?1:0),Math.sin(a)*R0,0]});
  rows.push(a=>{const R0=rad(a)*1.015;return[Math.cos(a)*R0,-.42,Math.sin(a)*R0,1]});
  for(let i=1;i<=9;i++)rows.push(a=>{const t=i/9,n=1+.1*Math.sin(a*7+i*2.3)+.07*Math.sin(a*13-i*1.7),R0=rad(a)*Math.pow(1-t,.62)*.97*(i<9?n:0);return[Math.cos(a)*R0,-.42-depth*Math.pow(t,1.15)-.25*Math.sin(a*9+i),Math.sin(a)*R0,2+t]});
  const P=[],K=[],put=v=>{P.push(v[0],v[1],v[2]);let c;if(v[3]===0)c=g.clone().lerp(g2,.5+.5*Math.sin(v[0]*1.7)*Math.cos(v[2]*1.3));else if(v[3]===1)c=g2.clone().multiplyScalar(.85);else{const t=v[3]-2;c=k.clone().lerp(dk,t);c.multiplyScalar(.9+.16*Math.sin(v[1]*3.1))}K.push(c.r,c.g,c.b)};
  for(let i=0;i<rows.length-1;i++)for(let j=0;j<seg;j++){const a=j/seg*Math.PI*2,b=(j+1)/seg*Math.PI*2,A=rows[i](a),B=rows[i](b),D=rows[i+1](a),E=rows[i+1](b);put(A);put(B);put(D);put(B);put(E);put(D)}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(K,3));geo.computeVertexNormals();
  return me(geo,new THREE.MeshStandardMaterial({vertexColors:true}));
}
function ribbon(p,w,c,y,m){const cv=new THREE.CatmullRomCurve3(p.map(q=>new THREE.Vector3(q[0],y,q[1]))),n=p.length*10,V=[],U=[],I=[];
  for(let i=0;i<=n;i++){const t=i/n,q=cv.getPointAt(t),d=cv.getTangentAt(t),s=new THREE.Vector3(-d.z,0,d.x).normalize().multiplyScalar(w/2*(m?1+.12*Math.sin(t*19):1));V.push(q.x+s.x,y,q.z+s.z,q.x-s.x,y,q.z-s.z);U.push(0,t*n/4,1,t*n/4);if(i<n){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();
  const nn=g.attributes.normal;if(nn.getY(0)<0){for(let i=0;i<I.length;i+=3){const x=I[i];I[i]=I[i+1];I[i+1]=x}g.setIndex(I);g.computeVertexNormals()}
  const o=me(g,c);o.castShadow=false;return o}
function disc(r,c,x,z,y){const o=cyl(r,r,.06,c,x,y||.03,z,44);o.castShadow=false;return o}
function tree(x,z,s,t){const g=new THREE.Group(),cs=t===1?[0x2e9d6f,0x3fb57f,0x63cd92]:t===2?[0xe07aa6,0xf29bbd,0xffc0d6]:[0x4fae4e,0x74c85f,0x9ade79];
  const tr=cyl(.07,.15,1.1,0x7d5840,0,.55,0,9);g.add(tr);const b=cyl(.035,.06,.5,0x7d5840,.16,1,.02,7);b.rotation.z=-.7;g.add(b);
  [[0,1.75,0,.72,0],[.46,1.5,.12,.46,1],[-.45,1.48,-.1,.48,0],[.06,1.45,.46,.44,1],[-.08,1.5,-.46,.46,0],[.1,2.2,.06,.46,2],[-.26,2,.22,.36,2]].forEach((q,i)=>{const ge=G(['lf',i],()=>{const y=new THREE.IcosahedronGeometry(1,2),p=y.attributes.position;for(let k=0;k<p.count;k++){const f=1+.1*Math.sin(p.getX(k)*7+i)*Math.cos(p.getY(k)*6)+.06*Math.sin(p.getZ(k)*11);p.setXYZ(k,p.getX(k)*f,p.getY(k)*f,p.getZ(k)*f)}y.computeVertexNormals();return y});const m=me(ge,cs[q[4]],q[0],q[1],q[2]);m.scale.setScalar(q[3]);g.add(m)});
  g.position.set(x,0,z);g.scale.setScalar(s);g.rotation.y=x*3+z;oc(x,z,1.02*s,2.7*s);return g}
function bush(x,z,s,c){const g=new THREE.Group();[[0,.2,0,.32],[.26,.15,.05,.22],[-.24,.16,.06,.23],[.04,.14,.24,.2]].forEach((q,i)=>g.add(sph(q[3],i%2?0x5fbf6c:(c||0x43a862),q[0],q[1],q[2],10)));for(let i=0;i<5;i++)g.add(sph(.045,[0xff7aa8,0xffd34d,0xffffff][i%3],Math.cos(i*1.3)*.28,.28+.06*(i%2),Math.sin(i*1.3)*.25,6));g.position.set(x,0,z);g.scale.setScalar(s||1);return g}
function lamp(x,z){const g=new THREE.Group();g.add(cyl(.12,.16,.14,0x26355f,0,.07,0),cyl(.035,.05,2,0x26355f,0,1.05,0,10),cyl(.16,.06,.1,0x26355f,0,2.05,0,10),me(G('lp',()=>new THREE.SphereGeometry(.15,14,10)),glow(0xffe6a3),0,2.2,0),cyl(.02,.18,.1,0x26355f,0,2.37,0,10));g.position.set(x,0,z);oc(x,z,.26,2.5);return g}
function bench(x,z,r){const g=new THREE.Group();[0,1,2].forEach(i=>g.add(box(1.1,.05,.11,0xb97b4a,0,.36,-.13+i*.13,.02)));g.add(box(1.1,.11,.04,0xb97b4a,0,.55,-.22,.02),box(1.1,.11,.04,0xb97b4a,0,.7,-.24,.02),box(.07,.36,.36,0x26355f,-.45,.18,0,.02),box(.07,.36,.36,0x26355f,.45,.18,0,.02));g.position.set(x,0,z);g.rotation.y=r||0;return g}
function win(w,h,x,y,z,ry){const g=new THREE.Group();g.add(box(w+.14,h+.14,.07,0xffffff,0,0,0,.02),me(rbox(w,h,.05,.01),glow(0xbfe3ff),0,0,.03),box(.035,h,.03,0xffffff,0,0,.06,.005),box(w,.035,.03,0xffffff,0,0,.06,.005),box(w+.24,.06,.16,0xffffff,0,-h/2-.1,.06,.02));g.position.set(x,y,z);g.rotation.y=ry||0;return g}
function hip(w,h,d,c){const g=G(['hp',w,h,d],()=>{const W=w/2,D=d/2,l=w*.22,a=[[-W,0,D],[W,0,D],[W,0,-D],[-W,0,-D],[-l,h,0],[l,h,0]],f=[[0,1,5],[0,5,4],[1,2,5],[2,3,4],[2,4,5],[3,0,4],[0,3,2],[0,2,1]],P=[];f.forEach(t=>t.forEach(i=>P.push(...a[i])));const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(P,3));b.computeVertexNormals();return b});return me(g,c)}
function house(x,z,ry,w,d,h,wall,roof,door){const g=new THREE.Group();g.add(box(w+.16,.18,d+.16,0xd8d3e6,0,.09,0,.04),box(w,h,d,wall,0,h/2+.1,0,.06),box(w+.02,.12,d+.02,0xffffff,0,h*.52,0,.02));
  const r=hip(w+.5,.95,d+.5,roof);r.position.y=h+.1;g.add(r,box(w+.5,.1,d+.5,0xffffff,0,h+.08,0,.03),box(.26,.6,.26,0xb9664c,w*.22,h+.75,-.1,.03));
  g.add(box(.56,1.02,.08,0xffffff,-w*.22,.62,d/2+.02,.02),box(.46,.94,.08,door,-w*.22,.58,d/2+.05,.03),sph(.03,0xffd34d,-w*.22+.16,.58,d/2+.1,8),box(.8,.07,.34,roof,-w*.22,1.22,d/2+.16,.02),box(.8,.08,.36,0xd8d3e6,-w*.22,.05,d/2+.22,.02));
  g.add(win(.46,.5,w*.22,.72,d/2+.02),win(.42,.46,-w*.22,h*.76,d/2+.02),win(.42,.46,w*.22,h*.76,d/2+.02),win(.4,.46,w/2+.02,h*.76,0,Math.PI/2),win(.4,.46,-w/2-.02,h*.76,0,-Math.PI/2));
  [-.16,0,.16].forEach((q,i)=>g.add(sph(.09,[0xff7aa8,0xffd34d,0xff7aa8][i],w*.22+q,.42,d/2+.16,8)));g.add(box(.6,.12,.16,0xb97b4a,w*.22,.34,d/2+.13,.02));
  g.position.set(x,0,z);g.rotation.y=ry;obst.push([x,z,Math.max(w,d)*.62]);oc(x,z,Math.max(w,d)*.7,h+1.1);return g}
