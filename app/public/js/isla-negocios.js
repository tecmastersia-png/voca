/* Mercado de Administración: geometría local para Three.js r128. */
function construirNegocios(){
  const g=new THREE.Group(), fijo=new THREE.Group();
  const at={feria:[-5,2],pedidos:[5,2],socios:[0,-5]};
  const npc={feria:[[-6.82,2.43,1.34],[-3.65,3.6,-2.44],[-3.08,2.08,-1.61]],pedidos:[[6.7,1.4,-1.23],[5.13,3.74,-3.07],[2.89,1.92,1.53]],socios:[[-.93,-6.8,.48],[-1.53,-4.18,2.06],[-.19,-3.22,3.04]]};
  const pistas={feria:[[-3.17,.64],[-7.93,.96],[-5.82,-.73]],pedidos:[[2.18,.2],[2.54,4.21],[7.09,3.55]],socios:[[-.66,-1.66],[1.1,-1.65],[1.62,-6.54]]};
  const obst=[[-5,-.1,.45],[5,-.35,.4],[-8.8,-4.8,.4],[8.8,-4.8,.4],[-8.8,5.8,.35],[8.8,5.8,.35],[-8.4,-1.5,.6],[8.4,-1.5,.6]];
  const occ=obst.map(q=>[q[0],q[1],q[2],2.5]);
  const antes={},despues={};
  const ink=0x383448, cream=0xfff4db, purple=0x8c55b6, green=0x39a96b, yellow=0xf6c344, wood=0xc68c60, blue=0x91d6d0;
  const unit=G('negocios-box',()=>new THREE.BoxGeometry(1,1,1));
  const ball=G('negocios-ball',()=>new THREE.IcosahedronGeometry(1,1));
  const cylinder=G('negocios-cylinder',()=>new THREE.CylinderGeometry(1,1,1,12));
  const ring=G('negocios-ring',()=>new THREE.TorusGeometry(1,.09,6,18));
  function B(p,w,h,d,c,x,y,z){const o=me(unit,c,x,y,z);o.scale.set(w,h,d);p.add(o);return o}
  function S(p,r,c,x,y,z){const o=me(ball,c,x,y,z);o.scale.setScalar(r);p.add(o);return o}
  function Y(p,r,h,c,x,y,z){const o=me(cylinder,c,x,y,z);o.scale.set(r,h,r);p.add(o);return o}
  function T(p,r,c,x,y,z){const o=me(ring,c,x,y,z);o.scale.setScalar(r);p.add(o);return o}
  function line(p,a,b,r,c){const v=new THREE.Vector3().subVectors(new THREE.Vector3(...b),new THREE.Vector3(...a));const o=Y(p,r,v.length(),c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o}
  function hornear(root){
    root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),parts=[[],[]],sizes=[0,0];
    root.traverse(o=>{if(!o.isMesh)return;const e=o.material.userData.glow?1:0,geo=o.geometry,idx=geo.index,n=idx?idx.count:geo.attributes.position.count;parts[e].push({o,geo,idx,n,m:new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld)});sizes[e]+=n});
    const result=new THREE.Group();
    for(let e=0;e<2;e++){if(!sizes[e])continue;const P=new Float32Array(sizes[e]*3),N=new Float32Array(sizes[e]*3),K=new Float32Array(sizes[e]*3);let d=0;
      parts[e].forEach(q=>{const p=q.geo.attributes.position,n=q.geo.attributes.normal,vc=q.geo.attributes.color,ix=q.idx&&q.idx.array,m=q.m.elements,nm=new THREE.Matrix3().getNormalMatrix(q.m).elements,c=q.o.material.color,neg=q.m.determinant()<0;for(let k=0;k<q.n;k++){const j=neg?(k%3===1?k+1:k%3===2?k-1:k):k,i=ix?ix[j]:j,x=p.getX(i),y=p.getY(i),z=p.getZ(i),nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i);P[d]=m[0]*x+m[4]*y+m[8]*z+m[12];P[d+1]=m[1]*x+m[5]*y+m[9]*z+m[13];P[d+2]=m[2]*x+m[6]*y+m[10]*z+m[14];N[d]=nm[0]*nx+nm[3]*ny+nm[6]*nz;N[d+1]=nm[1]*nx+nm[4]*ny+nm[7]*nz;N[d+2]=nm[2]*nx+nm[5]*ny+nm[8]*nz;K[d]=vc?vc.getX(i):c.r;K[d+1]=vc?vc.getY(i):c.g;K[d+2]=vc?vc.getZ(i):c.b;d+=3}});
      const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));geo.setAttribute('normal',new THREE.BufferAttribute(N,3));geo.setAttribute('color',new THREE.BufferAttribute(K,3));const m=e?new THREE.MeshBasicMaterial({vertexColors:true}):new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8});const o=new THREE.Mesh(geo,m);o.castShadow=o.receiveShadow=!e;result.add(o)}return result;
  }
  fijo.add(terrain(11.5,6.8,0x69c55d,0x8886a1));
  function camino(points){fijo.add(ribbon(points,1.75,0xd5ac71,.055),ribbon(points,1.38,0xffe9b7,.07))}
  camino([[0,11],[0,8],[0,5],[0,2],[0,-2],[0,-5]]);
  camino([[0,4],[-2,3.5],[-5,2]]);camino([[0,4],[2,3.5],[5,2]]);
  // Plaza circular y fuente baja, con el acceso de entrada libre.
  const plaza=Y(fijo,2.25,.075,0xf1d5a4,0,.06,0);plaza.scale.z=.88;
  Y(fijo,.78,.14,cream,0,.16,0);Y(fijo,.62,.1,0x68cbd1,0,.25,0);Y(fijo,.19,.4,cream,0,.45,0);Y(fijo,.36,.08,cream,0,.67,0);S(fijo,.11,0xa5eae2,0,.8,0);
  // Oficina al fondo: porche abierto, ventanas y cubierta escalonada.
  B(fijo,9.6,.18,3.5,0xdfc4a0,0,.1,-7.35);
  B(fijo,9.2,3.55,.25,cream,0,1.9,-8.85);
  [-4.55,4.55].forEach(x=>B(fijo,.22,3.55,3.2,cream,x,1.9,-7.3));
  [-4.45,-2.5,2.5,4.45].forEach(x=>{B(fijo,.2,3.5,.22,purple,x,1.87,-5.75);B(fijo,.37,.15,.37,yellow,x,3.58,-5.75)});
  B(fijo,9.65,.25,3.65,purple,0,3.72,-7.3);B(fijo,9.85,.12,3.8,cream,0,3.87,-7.3);
  B(fijo,6.6,.44,2.55,green,0,4.12,-7.5);B(fijo,6.75,.1,2.7,yellow,0,4.39,-7.5);
  [-3.35,3.35].forEach(x=>{B(fijo,1.65,1.5,.08,purple,x,2.05,-8.67);B(fijo,1.43,1.28,.09,blue,x,2.05,-8.59);B(fijo,.06,1.28,.1,cream,x,2.05,-8.53);B(fijo,1.43,.06,.1,cream,x,2.05,-8.53)});
  // Mesa de planificación y gráfico de barras sin etiquetas.
  B(fijo,1.65,.1,.6,wood,-3.1,.9,-6.8);[-3.7,-2.5].forEach(x=>B(fijo,.08,.85,.08,ink,x,.46,-6.8));
  B(fijo,1.6,1.05,.1,green,3,2,-8.6);for(let i=0;i<4;i++)B(fijo,.22,.2+i*.15,.08,[yellow,purple,cream,0x80d7a0][i],2.48+i*.34,1.65+(.2+i*.15)/2,-8.49);
  // Almacén lateral, estantes y mercancía.
  B(fijo,2.7,.14,1.5,0xe8d1a5,7.4,.1,-6.2);B(fijo,2.5,2.35,.14,cream,7.4,1.25,-6.85);B(fijo,2.7,.17,1.55,purple,7.4,2.52,-6.2);
  [6.35,8.45].forEach(x=>B(fijo,.12,2.4,.12,green,x,1.25,-5.6));
  for(let j=0;j<3;j++){B(fijo,1.9,.09,.55,wood,7.4,.4+j*.62,-6.55);for(let i=0;i<3;i++)B(fijo,.43,.36,.38,[yellow,green,purple][(i+j)%3],6.8+i*.6,.62+j*.62,-6.48)}
  function puesto(p,x,z,theme,angle=0){const a=new THREE.Group();a.position.set(x,0,z);a.rotation.y=angle;B(a,2.15,.14,1.15,wood,0,.9,0);[-.9,.9].forEach(X=>[-.43,.43].forEach(Z=>B(a,.09,1.95,.09,ink,X,1.06,Z)));B(a,2.35,.12,1.35,cream,0,2.08,0);for(let i=0;i<6;i++)B(a,.39,.09,1.35,i%2?cream:theme,-.975+i*.39,2.16,0);for(let i=0;i<4;i++){S(a,.14,[yellow,green,purple,0xf08d7a][i],-.68+i*.44,1.08,.04);B(a,.22,.12,.22,cream,-.68+i*.44,1.01,.04)}p.add(a);return a}
  function caja(p,x,y,z,c){B(p,.48,.42,.44,c,x,y,z);B(p,.07,.43,.45,cream,x,y,z);B(p,.49,.04,.45,cream,x,y+.22,z)}
  function wheel(p,x,z){const o=Y(p,.29,.16,ink,x,.32,z);o.rotation.x=Math.PI/2;const q=Y(p,.15,.18,cream,x,.32,z);q.rotation.x=Math.PI/2}
  function van(p,x,z){const a=new THREE.Group();a.position.set(x,0,z);B(a,2.25,.85,1.12,yellow,0,.8,0);B(a,.85,.65,1.04,yellow,.68,1.5,0);B(a,.72,.4,.04,blue,.69,1.52,.54);B(a,1.18,.58,.06,cream,-.48,1.35,.57);B(a,.46,.07,.06,green,-.48,1.35,.62);[-.7,.72].forEach(X=>[-.59,.59].forEach(Z=>wheel(a,X,Z)));B(a,.09,.13,.8,ink,1.14,.65,0);p.add(a)}
  function person(p,x,z,c){const h=new THREE.Group();Y(h,.19,.65,c,0,.64,0);S(h,.22,0xc58a65,0,1.15,0);Y(h,.22,.1,ink,0,1.33,0);[-.12,.12].forEach(dx=>B(h,.1,.35,.12,ink,dx,.18,0));h.scale.setScalar(1.6);h.position.set(x,0,z);p.add(h)}
  // Estados independientes: cambios visibles al resolver cada problema.
  ['feria','pedidos','socios'].forEach(k=>{antes[k]=new THREE.Group();despues[k]=new THREE.Group();g.add(antes[k],despues[k]);despues[k].visible=false});
  puesto(antes.feria,-5,-.1,purple,.27);puesto(antes.feria,-6.8,4.5,yellow,-.55);caja(antes.feria,-5.5,.24,1.05,purple);caja(antes.feria,-4.9,.24,1.05,yellow);caja(antes.feria,-4.35,.24,1.05,green);
  puesto(despues.feria,-5,-.1,purple,0);puesto(despues.feria,-7.45,4.7,yellow,0);person(despues.feria,-6.2,3.55,green);person(despues.feria,-4.3,1.3,0xf09370);
  // Mesa con paquetes desordenados frente a clasificación y vehículo preparado.
  function mesa(p){B(p,1.8,.12,.8,wood,5,.85,-.35);[4.25,5.75].forEach(x=>B(p,.09,.8,.09,ink,x,.43,-.35))}
  mesa(antes.pedidos);mesa(despues.pedidos);[[4.45,1.13,-.35,purple],[5,1.13,-.35,yellow],[5.45,1.13,-.35,green],[4.8,1.56,-.35,green]].forEach(q=>caja(antes.pedidos,...q));
  [[4.45,1.13,-.35,yellow],[5,1.13,-.35,green],[5.55,1.13,-.35,purple]].forEach(q=>caja(despues.pedidos,...q));van(despues.pedidos,7.6,5.4);
  // Local con paneles enfrentados que se abren y luces al resolver.
  B(antes.socios,3.6,2.25,.12,0xc9bca6,0,1.3,-8.55);for(let i=0;i<6;i++)B(antes.socios,3.5,.035,.04,cream,0,.42+i*.32,-8.45);
  const left=B(antes.socios,1,.66,.1,purple,-.75,2.6,-8.15),right=B(antes.socios,1,.66,.1,yellow,.75,2.6,-8.15);left.rotation.y=-.55;right.rotation.y=.55;
  B(despues.socios,3.6,2.25,.1,0x5a836f,0,1.3,-8.55);B(despues.socios,2.6,.7,.55,wood,0,.5,-8.1);for(let i=0;i<4;i++)S(despues.socios,.13,glow(0xffe29a),-1.35+i*.9,2.62,-8.2);
  // Banderines geométricos y luz de faroles sin añadir luces a la escena.
  // Decorative roof fascia, paving joints, and display details.
  for(let i=0;i<9;i++)B(fijo,.83,.1,.14,i%2?cream:yellow,-4+i,3.9,-5.44);
  for(let i=0;i<7;i++){B(fijo,.045,.012,1.3,0xe3bf88,-3+i,.083,-5.1);}
  [-3.35,3.35].forEach(x=>{B(fijo,1.85,.11,.24,green,x,1.25,-8.48);for(let j=0;j<4;j++)S(fijo,.1,j%2?yellow:purple,x-.6+j*.4,1.36,-8.31)});
  for(let i=0;i<5;i++){B(fijo,.32,.08,.48,cream,6.72+i*.34,.22,-5.43);B(fijo,.2,.12,.28,[purple,green,yellow][i%3],6.72+i*.34,.32,-5.43)}
  // Two market stalls and work scenes.
  puesto(fijo,-8.4,-1.5,green,.12);puesto(fijo,8.4,-1.5,yellow,-.12);
  [[-9.1,-3.6],[9.1,-3.6]].forEach(([x,z],i)=>{caja(fijo,x,.23,z,i?green:purple);caja(fijo,x+.48,.23,z,yellow);B(fijo,.9,.08,.5,wood,x+.2,.52,z)});
  B(fijo,1.8,.1,.75,wood,-3.1,.96,-6.55);[-3.75,-2.45].forEach(x=>B(fijo,.08,.9,.08,ink,x,.49,-6.55));
  for(let i=0;i<3;i++){B(fijo,.34,.025,.4,cream,-3.65+i*.5,1.03,-6.55);B(fijo,.22,.012,.04,[purple,green,yellow][i],-3.65+i*.5,1.05,-6.55)}
  [[-4.6,6.5],[4.6,6.5],[-7.1,7.5],[7.1,7.5],[-2.6,-2.7],[2.6,-2.7]].forEach(([x,z],i)=>{B(fijo,1.25,.16,.52,cream,x,.12,z);B(fijo,1.1,.08,.4,wood,x,.23,z);for(let j=0;j<3;j++){S(fijo,.17,green,x-.34+j*.34,.36,z);S(fijo,.065,[yellow,purple,0xff9e80][(i+j)%3],x-.34+j*.34,.52,z)}});
  for(let i=0;i<10;i++){const a=i*Math.PI/5;const x=Math.cos(a)*3.05,z=7+Math.sin(a)*1.9;B(fijo,.4,.025,.26,i%2?cream:yellow,x,.085,z).rotation.y=-a}
  line(fijo,[-4.4,3.35,-5.6],[4.4,3.35,-5.6],.018,ink);
  const flag=G('negocios-flag',()=>{const s=new THREE.Shape();s.moveTo(-.22,0);s.lineTo(.22,0);s.lineTo(0,-.34);s.closePath();return new THREE.ShapeGeometry(s)});
  for(let i=0;i<14;i++)fijo.add(me(flag,[yellow,purple,green,cream][i%4],-4.1+i*.63,3.33,-5.58));
  // Jardines periféricos, bancos, árboles y bicicletas de carga.
  [[-8.8,-4.8],[8.8,-4.8],[-8.8,5.8],[8.8,5.8],[-6.3,8.3],[6.3,8.3]].forEach(([x,z],i)=>{Y(fijo,.14,1.5,wood,x,.75,z);S(fijo,.65,i%2?0x56b95d:0x329e68,x,1.8,z);S(fijo,.43,0x88d77b,x+.32,2.12,z)});
  [[-9,1],[9,1],[-4,8.3],[4,8.3]].forEach(([x,z])=>{B(fijo,1.3,.12,.45,wood,x,.48,z);[-.5,.5].forEach(dx=>B(fijo,.09,.45,.4,ink,x+dx,.23,z));B(fijo,1.3,.35,.08,wood,x,.76,z-.2)});
  [[-9,3.4],[9,3.4],[-7.3,-7.5],[7.3,-8.2],[-3,9.8],[3,9.8]].forEach(([x,z],i)=>{S(fijo,.38,green,x,.3,z);S(fijo,.26,0x9cdb7d,x+.25,.3,z+.1);S(fijo,.07,i%2?yellow:purple,x,.57,z)});
  function bici(x,z){[-.7,.7].forEach(dx=>{const o=T(fijo,.43,ink,x+dx,.48,z);});line(fijo,[x-.7,.48,z],[x,.52,z],.035,purple);line(fijo,[x,.52,z],[x+.55,1,z],.035,purple);line(fijo,[x+.55,1,z],[x+.7,.48,z],.035,purple);line(fijo,[x-.7,.48,z],[x-.23,1,z],.035,purple);line(fijo,[x-.23,1,z],[x,.52,z],.035,purple);B(fijo,.7,.42,.5,yellow,x-.75,1.03,z)}
  bici(-8.5,-2.8);bici(8.5,-2.8);
  [[-10,0],[10,0],[-6,7.2],[6,7.2]].forEach(([x,z])=>{Y(fijo,.045,1.9,ink,x,1,z);S(fijo,.16,glow(0xffe6a2),x,2,z)});
  // Consolidar para mantener el presupuesto de llamadas de dibujo.
  g.add(hornear(fijo));
  ['feria','pedidos','socios'].forEach(k=>{[antes[k],despues[k]].forEach(p=>{const m=hornear(p);p.clear();p.add(m)})});
  const gota=S(g,.1,0xb6f2e7,0,1.05,0);
  function anim(t,dt){if(typeof calm!=='undefined'&&calm)return;gota.position.y=1.05+.1*Math.sin(t*2);gota.scale.setScalar(.85+.15*Math.sin(t*2));}
  return {g,at,obst,occ,npc,pistas,antes,despues,anim};
}

