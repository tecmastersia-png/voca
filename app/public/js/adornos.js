/* ---------- adornos comunes de las islas: llenan lo vacío sin estorbar caminos, personajes ni pistas ---------- */
function adornar(M,clave){
  let s=clave.length*7919+clave.charCodeAt(0);const r=()=>(s=(s*16807)%2147483647)/2147483647;
  const no=[[0,7,2.1],[0,0,1.6]];Object.values(M.at).forEach(a=>no.push([a[0],a[1],3.1]));
  Object.values(M.npc).flat().forEach(a=>no.push([a[0],a[1],1.1]));Object.values(M.pistas).flat().forEach(a=>no.push([a[0],a[1],1.1]));
  M.obst.forEach(o=>no.push([o[0],o[1],o[2]+.7]));for(let z=11;z>-5;z-=.7)no.push([0,z,1.35]);
  Object.values(M.at).forEach(a=>{for(let t=0;t<=1;t+=.1)no.push([a[0]*t,3.2+(a[1]-3.2)*t,1.15])});
  /* no poner nada donde ya hay una pieza alta */
  const caja=new THREE.Box3(),v=new THREE.Vector3(),ocupa=new Set();M.g.updateMatrixWorld(true);
  M.g.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let i=0;i<p.count;i+=3){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);if(v.y>.16&&v.y<6)ocupa.add(Math.round(v.x*2)+','+Math.round(v.z*2))}});
  const libre=(x,z,m)=>{if(Math.hypot(x,z)>10.5-m*.5)return false;for(const q of no)if(Math.hypot(x-q[0],z-q[1])<q[2]+m*.35)return false;const n=Math.ceil(m*2);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++)if(ocupa.has((Math.round(x*2)+i)+','+(Math.round(z*2)+j)))return false;return true};
  const busca=(m,z0,z1)=>{for(let k=0;k<60;k++){const a=r()*6.283,d=Math.sqrt(r())*10.4,x=Math.cos(a)*d,z=Math.sin(a)*d;if((z0===undefined||z>z0)&&(z1===undefined||z<z1)&&libre(x,z,m)){no.push([x,z,m]);return [x,z]}}return null};
  const A=AREAS.find(a=>ISLAS[clave]&&a[0]===ISLAS[clave].area)||AREAS[0],c=A[1],n0=occ.length,g=new THREE.Group();
  const put=(m,f,k,z0,z1)=>{for(let i=0;i<k;i++){const q=busca(m,z0,z1);if(q)f(q[0],q[1])}};
  put(1.1,(x,z)=>{if(Object.values(M.at).some(a=>Math.abs(x-a[0])<2.4&&z>a[1]&&z<a[1]+6))return;g.add(tree(x,z,.7+r()*.35,1+Math.floor(r()*2.99)%3))},9,-11,6);
  put(.8,(x,z)=>{for(let i=0;i<9;i++){const a=r()*6.283,d=.12+r()*.5,h=.16+r()*.16;g.add(cyl(.016,.02,h,0x3f9a55,x+Math.cos(a)*d,h/2,z+Math.sin(a)*d,5),sph(.075,[c,0xffffff,0xffd34d,0xff8fb4][Math.floor(r()*4)],x+Math.cos(a)*d,h+.04,z+Math.sin(a)*d,8))}},12);
  put(.7,(x,z)=>g.add(bush(x,z,.75+r()*.4)),10);
  put(.5,(x,z)=>{for(let i=0;i<3;i++){const o=sph(.13+r()*.13,[0xd9d3e6,0xc4bdd6][i%2],x+(r()-.5)*.5,.07,z+(r()-.5)*.5,8);o.scale.y=.65;g.add(o)}},8);
  put(.6,(x,z)=>{g.add(cyl(.05,.07,2.1,0x26355f,x,1.05,z,8),cyl(.2,.26,.12,0x26355f,x,.06,z,10));const b=me(G('ad-luz',()=>new THREE.SphereGeometry(.2,12,9)),glow(0xffe6a3),x,2.2,z);g.add(b,cyl(.06,.24,.14,c,x,2.42,z,10))},6);
  put(1.2,(x,z)=>{const t=1.2+r()*.5;g.add(disc(t*.62,0xbfe8ff,x,z,.05),disc(t*.5,0x6fc7f2,x,z,.07));for(let i=0;i<7;i++){const a=i/7*6.283;const o=sph(.12,0xe5dff0,x+Math.cos(a)*t*.64,.07,z+Math.sin(a)*t*.64,7);o.scale.y=.6;g.add(o)}},1,0);
  /* banderines entre dos postes, al fondo y a los lados */
  [[-9.6,2.2,-7.2,5.6],[9.6,2.2,7.2,5.6]].forEach(q=>{if(!libre(q[0],q[1],.4)||!libre(q[2],q[3],.4))return;[[q[0],q[1]],[q[2],q[3]]].forEach(p=>g.add(cyl(.05,.06,2.6,0xffffff,p[0],1.3,p[1],8),sph(.1,c,p[0],2.66,p[1],8)));for(let i=1;i<10;i++){const t=i/10,o=me(G('ad-ban',()=>{const k=new THREE.BufferGeometry();k.setAttribute('position',new THREE.Float32BufferAttribute([-.13,0,0,.13,0,0,0,-.28,0, .13,0,0,-.13,0,0,0,-.28,0],3));k.computeVertexNormals();return k}),[c,0xffc53d,0xffffff,0x2f6bff][i%4],q[0]+(q[2]-q[0])*t,2.55-.42*Math.sin(t*Math.PI),q[1]+(q[3]-q[1])*t);o.rotation.y=Math.atan2(q[2]-q[0],q[3]-q[1])+Math.PI/2;g.add(o)}});
  M.occ.push(...occ.slice(n0));occ.length=n0;const b=bake(g);M.g.add(b);tapar(M);
  /* pasto */
  const N=small()?260:420,hg=G('ad-pasto',()=>new THREE.ConeGeometry(.035,.3,4)),I=new THREE.InstancedMesh(hg,mat(0x4fae57),N),m4=new THREE.Matrix4(),qq=new THREE.Quaternion(),ej=new THREE.Vector3(0,0,1);let k=0;
  for(let t=0;t<N*6&&k<N;t++){const a=r()*6.283,d=Math.sqrt(r())*10.4,x=Math.cos(a)*d,z=Math.sin(a)*d;if(Math.abs(x)<1.1&&z>-5)continue;if(!libre(x,z,.1))continue;qq.setFromAxisAngle(ej,(r()-.5)*.5);m4.compose(new THREE.Vector3(x,.14,z),qq,new THREE.Vector3(1,.6+r()*.9,1));I.setMatrixAt(k++,m4)}
  I.count=k;I.frustumCulled=false;M.g.add(I);return M}
/* lo alto de la isla, en celdas de un metro: así la cámara busca un ángulo sin objetos delante */
function tapar(M){
  const alto=new Map(),A=new THREE.Vector3(),B=new THREE.Vector3(),D=new THREE.Vector3();M.g.updateMatrixWorld(true);
  M.g.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const p=o.geometry.attributes.position,x=o.geometry.index,n=x?x.count:p.count,v=i=>x?x.getX(i):i;
    for(let i=0;i<n;i+=3){A.fromBufferAttribute(p,v(i)).applyMatrix4(o.matrixWorld);B.fromBufferAttribute(p,v(i+1)).applyMatrix4(o.matrixWorld);D.fromBufferAttribute(p,v(i+2)).applyMatrix4(o.matrixWorld);
      const my=Math.max(A.y,B.y,D.y);if(my<1||my>9)continue;const k=Math.min(8,Math.max(1,Math.ceil(Math.max(Math.abs(A.x-B.x),Math.abs(A.z-B.z),Math.abs(A.x-D.x),Math.abs(A.z-D.z))/.8)));
      for(let a=0;a<=k;a++)for(let b=0;b<=k-a;b++){const u=a/k,w=b/k,t=1-u-w,y=A.y*t+B.y*u+D.y*w;if(y<1)continue;const q=Math.round(A.x*t+B.x*u+D.x*w)+','+Math.round(A.z*t+B.z*u+D.z*w);if(y>(alto.get(q)||0))alto.set(q,y)}}});
  const P=Object.values(M.at);alto.forEach((y,q)=>{const [x,z]=q.split(',').map(Number);if(P.some(a=>Math.hypot(a[0]-x,a[1]-z)<1.8)||y<1.6)return;M.occ.push([x,z,.55,y])})}
