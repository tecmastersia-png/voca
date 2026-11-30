/* VOCA: escuela de cocina y mercado gastronÃƒÂ³mico. Three.js r128. */
function construirServicios(){
  const g=new THREE.Group(), fijo=new THREE.Group();
  const at={cocina:[-5,1],sobras:[5,1],carta:[0,-5]};
  const obst=[[-5,-1,.85],[5,-1,.85],[0,-7.6,1],[-4.6,-7.8,1],[-2.4,-7.8,1],[2.4,-7.8,1],[4.6,-7.8,1],[-8.6,-5,.8],[8.6,-5,.8],[-9,-2.5,.7],[9,-2.5,.7],[-9,2.8,.65],[9,3.8,.65],[-7,6.4,.7],[7,6.5,.7],[-5,8.7,.55],[5.4,8.8,.55]];
  const occ=[[-5,-1,.85,1.5],[5,-1,.85,1.2],[0,-7.6,1,3.8],[-8.6,-5,.8,2.3],[8.6,-5,.8,2.3],[-9,-2.5,.7,2.1],[9,-2.5,.7,2.2]];
  const npc={cocina:[[-6.95,1.31,Math.atan2(1.95,-.31)],[-3.17,1.13,Math.atan2(-1.83,-.13)],[-5.31,3.03,Math.atan2(.31,-2.03)]],sobras:[[6.1,2.79,Math.atan2(-1.1,-1.79)],[4.04,2.58,Math.atan2(.96,-1.58)],[3.31,.9,Math.atan2(1.69,.1)]],carta:[[1.96,-5.29,Math.atan2(-1.96,.29)],[-1.13,-3.56,Math.atan2(1.13,-1.44)],[1.33,-3.84,Math.atan2(-1.33,-1.16)]]};
  const pistas={cocina:[[-6.15,-1.93],[-8.03,-.16],[-3.24,3.28]],sobras:[[8.7,.7],[3.25,-.67],[4.44,-2.7]],carta:[[3.45,-4.38],[-2.72,-3.72],[.5,-2.19]]};
  const antes={},despues={}, terra=0xc45436, cream=0xffe9c6, green=0x43854d, wood=0x8b573b, dark=0x303d31, gold=0xf3b63e, red=0xe34e35;
  const box=G('servicios-cubo',()=>new THREE.BoxGeometry(1,1,1)), cyl=G('servicios-cilindro',()=>new THREE.CylinderGeometry(1,1,1,16)), sphere=G('servicios-esfera',()=>new THREE.IcosahedronGeometry(1,4)), cone=G('servicios-cono',()=>new THREE.ConeGeometry(1,1,12)), torus=G('servicios-aro',()=>new THREE.TorusGeometry(1,.035,8,48));
  function piece(p,geo,c,x,y,z,sx,sy,sz){const o=me(geo,c,x,y,z);o.scale.set(sx,sy,sz);p.add(o);return o}
  const B=(p,c,x,y,z,w,h,d)=>piece(p,box,c,x,y,z,w,h,d), D=(p,c,x,y,z,r,h)=>piece(p,cyl,c,x,y,z,r,h,r), S=(p,c,x,y,z,r)=>piece(p,sphere,c,x,y,z,r,r,r), K=(p,c,x,y,z,r,h)=>piece(p,cone,c,x,y,z,r,h,r);
  function ring(p,c,x,y,z,r){const o=piece(p,torus,c,x,y,z,r,r,.5);o.rotation.x=Math.PI/2;return o}
  function rod(p,c,a,b,r){const v=new THREE.Vector3(...b).sub(new THREE.Vector3(...a)),o=D(p,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,v.length());o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o}
  
  function unir(grupo){grupo.updateMatrixWorld(true);const inv=grupo.matrixWorld.clone().invert(),partes=[[],[]],tot=[0,0];grupo.traverse(o=>{if(!o.isMesh)return;const e=o.material.userData.glow?1:0,geo=o.geometry,n=geo.index?geo.index.count:geo.attributes.position.count;partes[e].push([o,geo,n,new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld)]);tot[e]+=n});const out=new THREE.Group();for(let e=0;e<2;e++){if(!tot[e])continue;const P=new Float32Array(tot[e]*3),N=new Float32Array(tot[e]*3),C=new Float32Array(tot[e]*3);let k=0;partes[e].forEach(([o,geo,n,m])=>{const p=geo.attributes.position,no=geo.attributes.normal,vc=geo.attributes.color,ix=geo.index,a=m.elements,nm=new THREE.Matrix3().getNormalMatrix(m).elements,c=o.material.color,neg=m.determinant()<0;for(let i=0;i<n;i++){const j=neg?(i%3===1?i+1:i%3===2?i-1:i):i,v=ix?ix.getX(j):j,x=p.getX(v),y=p.getY(v),z=p.getZ(v),nx=no.getX(v),ny=no.getY(v),nz=no.getZ(v);P[k]=a[0]*x+a[4]*y+a[8]*z+a[12];P[k+1]=a[1]*x+a[5]*y+a[9]*z+a[13];P[k+2]=a[2]*x+a[6]*y+a[10]*z+a[14];N[k]=nm[0]*nx+nm[3]*ny+nm[6]*nz;N[k+1]=nm[1]*nx+nm[4]*ny+nm[7]*nz;N[k+2]=nm[2]*nx+nm[5]*ny+nm[8]*nz;C[k]=vc?vc.getX(v):c.r;C[k+1]=vc?vc.getY(v):c.g;C[k+2]=vc?vc.getZ(v):c.b;k+=3}});const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));geo.setAttribute('normal',new THREE.BufferAttribute(N,3));geo.setAttribute('color',new THREE.BufferAttribute(C,3));const mesh=new THREE.Mesh(geo,e?new THREE.MeshBasicMaterial({vertexColors:true}):new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8}));mesh.castShadow=mesh.receiveShadow=!e;out.add(mesh)}return out}
  fijo.add(terrain(10.95,5.8,0x70bd62,0x97785d));
  function camino(p){fijo.add(ribbon(p,1.95,0x9d6b4c,.065),ribbon(p,1.7,cream,.075),ribbon(p,1.48,0xd9bd93,.085))}
  camino([[0,10.8],[0,8],[0,5],[0,2],[0,-2],[0,-5.3]]);camino([[0,3.8],[-2,3.2],[-3.7,2],[-5,1]]);camino([[0,3.8],[2,3.3],[3.7,2],[5,1]]);
  D(fijo,0x9e7857,0,.035,2.1,3.25,.10);D(fijo,0xe9d1a9,0,.095,2.1,3.08,.06);ring(fijo,terra,0,.135,2.1,2.55);ring(fijo,0xb6926c,0,.14,2.1,1.8);ring(fijo,cream,0,.145,2.1,1.1);
  for(let i=0;i<48;i++){let a=i*Math.PI/24;const p=B(fijo,i%2?0xc9a47c:0xe9d2ad,Math.cos(a)*2.85,.14,2.1+Math.sin(a)*2.85,.35,.04,.19);p.rotation.y=-a}
  
  B(fijo,terra,-1.8,2.28,-8.82,8.8,4.45,.35);B(fijo,0xe1804e,4.15,1.85,-8.82,4.2,3.6,.35);
  B(fijo,terra,-6.1,2.3,-7.15,.35,4.45,3.5);B(fijo,terra,6.1,1.85,-7.15,.35,3.6,3.5);
  B(fijo,0xf3d4a5,0,.12,-7.15,12.5,.24,3.7);B(fijo,0x9c4933,-1.8,4.48,-7.15,8.95,.25,3.9);B(fijo,0xa64b30,4.15,3.72,-7.15,4.3,.25,3.9);
  B(fijo,cream,-1.8,4.64,-7.15,9.15,.12,4);B(fijo,cream,4.15,3.88,-7.15,4.5,.12,4);
  for(let i=0;i<12;i++)B(fijo,0xf2a478,-5.65+i*.72,4.67,-7.2,.045,.08,3.3);
  [-5.5,-3.6,-1.7,.2,2.1,4,5.5].forEach((x,i)=>{B(fijo,0x703b2d,x,2.15,-8.58,1.52,2.8,.1);B(fijo,glow(i%2?0xffd783:0xffe6a9),x,2.2,-8.48,1.35,2.55,.05);B(fijo,cream,x,2.2,-8.4,.075,2.6,.07);B(fijo,cream,x,2.22,-8.4,1.4,.075,.07);B(fijo,green,x,.9,-8.26,1.3,.12,.3);for(let j=0;j<3;j++)D(fijo,[red,green,gold][(i+j)%3],x-.4+j*.4,1.12,-8.2,.12,.3)});
  [-5.95,-3.95,-1.95,.05,2.05,4.05,6.05].forEach(x=>{B(fijo,cream,x,2.08,-5.48,.2,4.05,.22);B(fijo,0x823d2c,x,.3,-5.45,.38,.32,.4)});
  B(fijo,terra,0,4.15,-5.5,12.3,.26,.4);B(fijo,cream,0,4.31,-5.49,12.4,.1,.45);
  [-4.7,-2.6,2.8,4.9].forEach(x=>{B(fijo,green,x,3.25,-5.14,1.85,.12,.95);for(let j=0;j<5;j++)B(fijo,j%2?cream:green,x-.74+j*.37,3.19,-4.68,.37,.16,.08)});
  for(let i=0;i<3;i++)B(fijo,[0xb18868,0xd1ad85,0xf1d8ad][i],0,.13+i*.13,-5.08+i*.28,5.2-i*.25,.18,.5);
  
  B(fijo,cream,-1.4,5.13,-6.35,1.7,.8,.7);B(fijo,0xd8bfa0,-1.4,4.78,-6.34,1.85,.15,.8);
  [[-2.1,5.68],[-1.65,5.95],[-1.15,5.97],[-.7,5.68]].forEach(q=>{const o=S(fijo,cream,q[0],q[1],-6.34,.55);o.scale.z=.7});
  const spoon=rod(fijo,0xffd67e,[.15,4.88,-6.15],[1.45,6.15,-6.15],.11);const bowl=S(fijo,0xffd67e,1.58,6.3,-6.15,.35);bowl.scale.set(.7,1,.3);
  // Cocina central y huerto son las bases de los tres cambios de estado.
  B(fijo,terra,-5,.56,-1,1.65,1.05,1.25);B(fijo,cream,-5,1.12,-1,1.8,.14,1.35);B(fijo,dark,-5.35,1.22,-1,.65,.08,.7);
  B(fijo,wood,5,.25,-1,1.6,.45,1.2);B(fijo,0x5b3e2f,5,.51,-1,1.45,.1,1.05);
  B(fijo,green,0,1.2,-7.52,1.4,2.2,.35);B(fijo,cream,0,2.35,-7.5,1.55,.12,.45);
  
  // Horno de barro.
  B(fijo,wood,-8.6,.27,-5,1.45,.5,1.3);const oven=S(fijo,terra,-8.6,1.05,-5,.85);oven.scale.set(1,1,.85);B(fijo,dark,-8.6,.93,-4.25,.78,.72,.09);B(fijo,glow(0xffa32e),-8.6,.68,-4.18,.55,.18,.06);K(fijo,glow(0xff7b22),-8.6,.92,-4.14,.22,.56);D(fijo,terra,-9.02,1.95,-5.1,.15,.55);
  // Carretilla de comida.
  B(fijo,red,8.6,.8,-5,1.5,.95,1.1);B(fijo,cream,8.6,1.3,-5,1.65,.12,1.2);[-.56,.56].forEach(dx=>{const w=D(fijo,dark,8.6+dx,.32,-4.39,.32,.15);w.rotation.x=Math.PI/2;const hub=D(fijo,cream,8.6+dx,.32,-4.29,.14,.04);hub.rotation.x=Math.PI/2});[-.6,.6].forEach(dx=>B(fijo,wood,8.6+dx,1.85,-5,.08,1.1,.08));B(fijo,green,8.6,2.4,-5,1.8,.15,1.3);for(let i=0;i<5;i++)B(fijo,i%2?cream:green,7.88+i*.36,2.31,-4.32,.36,.18,.08);
  // Refrigerador abierto con estantes y alimentos.
  B(fijo,cream,-9,1.12,-2.5,1.25,2.2,1);B(fijo,glow(0xffe6a6),-9,1.27,-1.96,1.03,1.8,.05);for(let j=0;j<3;j++){B(fijo,green,-9,.6+j*.53,-1.84,1,.07,.32);for(let i=0;i<3;i++)D(fijo,[red,gold,green][i],-9.3+i*.3,.78+j*.53,-1.77,.1,.28)}B(fijo,cream,-9.72,1.12,-1.92,.16,2.2,.9);
  // Barra y ollas.
  B(fijo,green,9,.55,-2.5,1.55,1.05,1);B(fijo,cream,9,1.1,-2.5,1.7,.13,1.1);[-.4,.35].forEach(dx=>{D(fijo,dark,9+dx,1.3,-2.5,.3,.3);D(fijo,cream,9+dx,1.48,-2.5,.32,.07)});
  // Puesto de frutas.
  B(fijo,wood,-9,.55,2.8,1.5,1,.95);B(fijo,cream,-9,1.08,2.8,1.65,.12,1.1);[-.6,.6].forEach(dx=>B(fijo,wood,-9+dx,1.65,2.8,.08,1.15,.08));B(fijo,terra,-9,2.23,2.8,1.7,.16,1.1);for(let i=0;i<9;i++)S(fijo,[red,gold,green][i%3],-9.52+(i%5)*.26,1.25+Math.floor(i/5)*.22,2.8,.16);
  // Balanza y sacos.
  B(fijo,wood,9,.45,3.8,1.4,.8,1);D(fijo,green,9,1.02,3.8,.28,.3);D(fijo,gold,9,1.2,3.8,.4,.08);[-.5,.5].forEach(dx=>{const s=S(fijo,0xd3aa72,9+dx,.4,4.08,.35);s.scale.set(.8,1.3,.75)});
  // Huerto con surcos.
  B(fijo,wood,-7,.18,6.4,1.6,.3,1.2);B(fijo,0x69452e,-7,.36,6.4,1.45,.1,1.05);for(let j=0;j<3;j++){B(fijo,0xa26c43,-7,.43,6.05+j*.35,1.3,.09,.12);for(let i=0;i<4;i++)S(fijo,i%2?green:0x90b94c,-7.52+i*.34,.56,6.05+j*.35,.12)}
  
  B(fijo,dark,7,.62,6.5,1.45,.23,.9);[-.55,.55].forEach(dx=>B(fijo,wood,7+dx,.32,6.5,.12,.62,.12));for(let i=0;i<6;i++)B(fijo,cream,6.45+i*.22,.76,6.5,.055,.04,.8);[-.35,.05,.4].forEach(dx=>D(fijo,red,7+dx,.82,6.5,.13,.08));
  // Mesa servida, baja en el primer plano.
  D(fijo,wood,-5,.68,8.7,.64,.13);D(fijo,wood,-5,.35,8.7,.08,.65);D(fijo,cream,-5,.77,8.7,.33,.04);S(fijo,red,-5,.85,8.7,.14);D(fijo,green,-4.6,.87,8.7,.1,.25);
  // Compostera de madera.
  B(fijo,wood,5.4,.48,8.8,1.2,.85,.95);for(let j=0;j<3;j++)B(fijo,0xc6975e,5.4,.24+j*.25,9.29,1.13,.16,.07);B(fijo,0x58703f,5.4,.94,8.8,1.05,.1,.82);for(let i=0;i<5;i++)S(fijo,i%2?green:gold,5.02+i*.19,1.04,8.8,.1);
  S(fijo,red,-9.05,1.5,2.8,.16);
  // Adoquines y juntas dan escala al suelo sin estorbar los encuentros.
  for(let i=0;i<80;i++){const a=i*2.399,r=3.4+(i%5)*.32,x=Math.cos(a)*r,z=2.1+Math.sin(a)*r;if(Math.hypot(x,z-7)>1.7){const o=B(fijo,i%3?0xd5ba93:cream,x,.07,z,.22,.035,.14);o.rotation.y=a}}
  g.add(unir(fijo));
  ['cocina','sobras','carta'].forEach(k=>{antes[k]=new THREE.Group();despues[k]=new THREE.Group();despues[k].visible=false;g.add(antes[k],despues[k])});
  const estado=(dest,fn)=>{const p=new THREE.Group();fn(p);dest.add(unir(p))};
  estado(antes.cocina,p=>{for(let i=0;i<7;i++)D(p,cream,-4.72,1.28+i*.09,-1,.29,.07);[-5.5,-5.25,-5.7].forEach((x,i)=>S(p,0x9a9f90,x,1.53+i*.25,-1,.23));B(p,red,-5,1.85,-.3,1.15,.12,.09)});
  estado(despues.cocina,p=>{[-5.45,-5,-4.55].forEach((x,i)=>{D(p,cream,x,1.25,-.94,.25,.06);S(p,[red,green,gold][i],x,1.34,-.94,.13)});B(p,green,-5,1.85,-.3,1.15,.12,.09)});
  estado(antes.sobras,p=>{[-.4,.4].forEach(dx=>{B(p,0x7e8264,5+dx,.86,-1,.58,.6,.6);for(let i=0;i<4;i++)S(p,[red,gold,green][i%3],5+dx+(i%2)*.2-.1,1.24+Math.floor(i/2)*.2,-1,.16)});B(p,red,5,1.7,-.35,1.1,.12,.08)});
  estado(despues.sobras,p=>{for(let i=0;i<5;i++){rod(p,green,[4.45+i*.27,.55,-1],[4.45+i*.27,.98,-1],.03);S(p,[red,gold,green][i%3],4.45+i*.27,1.02,-1,.15)}B(p,green,5,1.7,-.35,1.1,.12,.08)});
  estado(antes.carta,p=>{B(p,dark,0,1.45,-7.27,1.25,1.4,.09);const a=B(p,red,0,1.45,-7.19,1.2,.13,.07);a.rotation.z=.7;const b=B(p,red,0,1.45,-7.17,1.2,.13,.07);b.rotation.z=-.7});
  estado(despues.carta,p=>{B(p,cream,0,1.45,-7.27,1.25,1.4,.09);D(p,green,0,1.45,-7.18,.43,.08).rotation.x=Math.PI/2;S(p,red,0,1.45,-7.1,.2);[-.42,.42].forEach(x=>D(p,gold,x,1.1,-7.15,.1,.14))});
  
  const moves=[];for(let i=0;i<6;i++){const p=new THREE.Group();if(i<3){S(p,cream,0,0,0,.13+i*.025)}else if(i===3){K(p,glow(0xffb432),0,0,0,.16,.45)}else if(i===4){S(p,cream,0,0,0,.15)}else{S(p,gold,0,0,0,.13)}const q=unir(p);q.position.set(...[[-5.5,1.8,-1],[-5.3,2,-1],[-5.6,2.2,-1],[-8.6,.96,-4.1],[9,1.7,-2.5],[8.7,1.55,-5]][i]);g.add(q);moves.push(q)}
  function anim(t,dt){if(typeof calm!=='undefined'&&calm)return;moves.forEach((o,i)=>{o.position.y=([1.8,2,2.2,.96,1.7,1.55][i])+.09*Math.sin(t*(1+i*.13)+i);o.rotation.z=.12*Math.sin(t*1.1+i);if(i<3)o.visible=antes.cocina.visible})}
  return {g,at,obst,occ,npc,pistas,antes,despues,anim};
}
