/* VOCA: taller creativo y galerÃ­a. Three.js r128, script clÃ¡sico. */
function construirArte(){
  const g=new THREE.Group(), fijo=new THREE.Group(), antes={}, despues={};
  const at={panaderia:[-5,2],cartel:[5,2],mural:[0,-5]};
  const npc={panaderia:[[-6.8,2,Math.PI/2],[-5,3.8,Math.PI],[-3.2,2,-Math.PI/2]],cartel:[[3.2,2,Math.PI/2],[5,3.8,Math.PI],[6.8,2,-Math.PI/2]],mural:[[-1.8,-5,Math.PI/2],[0,-3.2,Math.PI],[1.8,-5,-Math.PI/2]]};
  const pistas={panaderia:[[-7.2,4.2],[-5,5.3],[-2.8,4.2]],cartel:[[2.8,4.2],[5,5.3],[7.2,4.2]],mural:[[-2.2,-2.8],[0,-1.7],[2.2,-2.8]]};
  const obst=[[-5,.3,.7],[5,.3,.55],[0,-5.9,.6],[-7.5,-6.5,.7],[7.5,-6.5,.7],[-9,-3,.7],[9,-3,.7],[-9,.3,.55],[9,.3,.55],[-9,6.2,.6],[9,6.2,.6],[-5.9,8.5,.5],[5.9,8.5,.5],[-5,-8,1.1],[-2.6,-8,1.1],[0,-8,1.1],[2.6,-8,1.1],[5,-8,1.1]];
  const occ=[[-5,.3,.7,2.4],[5,.3,.55,2.4],[0,-5.65,.6,2.6],[-7.5,-6.5,.7,2.2],[7.5,-6.5,.7,2.3],[-9,-3,.7,2.4],[9,-3,.7,2.4],[-9,.3,.55,2.2],[9,.3,.55,2.2]];
  const pink=0xe72983, yellow=0xffd13c, lime=0xb7df35, ink=0x29334c, white=0xfff5e6, blue=0x4ec8d4, coral=0xf87957, stone=0xe6d7ca;
  const cube=G('arte-cubo',()=>new THREE.BoxGeometry(1,1,1));
  const cylgeo=G('arte-cilindro',()=>new THREE.CylinderGeometry(1,1,1,16));
  const sphere=G('arte-esfera',()=>new THREE.IcosahedronGeometry(1,2));
  const torus=G('arte-aro',()=>new THREE.TorusGeometry(1,.035,6,48));
  const cone=G('arte-cono',()=>new THREE.ConeGeometry(1,1,16));
  function P(p,geo,c,x,y,z,sx,sy,sz){const o=me(geo,c,x,y,z);o.scale.set(sx,sy,sz);p.add(o);return o}
  const B=(p,w,h,d,c,x,y,z)=>P(p,cube,c,x,y,z,w,h,d);
  const D=(p,r,h,c,x,y,z)=>P(p,cylgeo,c,x,y,z,r,h,r);
  const S=(p,r,c,x,y,z)=>P(p,sphere,c,x,y,z,r,r,r);
  const A=(p,r,c,x,y,z)=>P(p,torus,c,x,y,z,r,r,r);
  function rod(p,a,b,r,c){const v=new THREE.Vector3().subVectors(new THREE.Vector3(...b),new THREE.Vector3(...a));const o=D(p,r,v.length(),c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o}
  function bakeArte(group){group.updateMatrixWorld(true);const inv=group.matrixWorld.clone().invert(), lists=[[],[]],counts=[0,0];group.traverse(o=>{if(!o.isMesh)return;const e=o.material.userData.glow?1:0,geo=o.geometry,idx=geo.index,n=idx?idx.count:geo.attributes.position.count;lists[e].push({o,geo,idx,n,m:new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld)});counts[e]+=n});const out=new THREE.Group();for(let e=0;e<2;e++){if(!counts[e])continue;const pp=new Float32Array(counts[e]*3),nn=new Float32Array(counts[e]*3),cc=new Float32Array(counts[e]*3);let d=0;lists[e].forEach(q=>{const a=q.geo.attributes.position.array,b=q.geo.attributes.normal.array,vc=q.geo.attributes.color,ca=vc&&vc.array,ix=q.idx&&q.idx.array,m=q.m.elements,nm=new THREE.Matrix3().getNormalMatrix(q.m).elements,col=q.o.material.color,neg=q.m.determinant()<0;for(let k=0;k<q.n;k++){const j=neg?(k%3===1?k+1:k%3===2?k-1:k):k,v=(ix?ix[j]:j)*3,x=a[v],y=a[v+1],z=a[v+2],nx=b[v],ny=b[v+1],nz=b[v+2];pp[d]=m[0]*x+m[4]*y+m[8]*z+m[12];pp[d+1]=m[1]*x+m[5]*y+m[9]*z+m[13];pp[d+2]=m[2]*x+m[6]*y+m[10]*z+m[14];nn[d]=nm[0]*nx+nm[3]*ny+nm[6]*nz;nn[d+1]=nm[1]*nx+nm[4]*ny+nm[7]*nz;nn[d+2]=nm[2]*nx+nm[5]*ny+nm[8]*nz;cc[d]=ca?ca[v]:col.r;cc[d+1]=ca?ca[v+1]:col.g;cc[d+2]=ca?ca[v+2]:col.b;d+=3}});const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pp,3));geo.setAttribute('normal',new THREE.BufferAttribute(nn,3));geo.setAttribute('color',new THREE.BufferAttribute(cc,3));const m=e?new THREE.MeshBasicMaterial({vertexColors:true}):new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8});const mesh=new THREE.Mesh(geo,m);mesh.castShadow=mesh.receiveShadow=!e;out.add(mesh)}return out}
  function disc(p,r,h,c,x,y,z){return D(p,r,h,c,x,y,z)}
  function canvas(p,x,y,z,w,h){B(p,w,h,.10,ink,x,y,z);B(p,w-.12,h-.12,.04,white,x,y,z+.07);const s=S(p,.25, pink,x-w*.23,y+h*.12,z+.12);s.scale.set(.25,.2125,.03);const q=B(p,w*.35,h*.26,.04,blue,x+w*.18,y-h*.13,z+.13);q.rotation.z=.35;B(p,w*.34,.1,.04,yellow,x+w*.12,y+h*.29,z+.14)}
  function wheel(p,x,y,z,r){const o=D(p,r,.13,ink,x,y,z);o.rotation.x=Math.PI/2;const q=D(p,r*.54,.15,white,x,y,z+.08);q.rotation.x=Math.PI/2}
  fijo.add(terrain(11.0,6.8,0x75c858,0x897895));
  // Dos caminos ribeteados y una plaza circular de piedra.
  const path=pts=>{fijo.add(ribbon(pts,1.85,0xc66e96,.055),ribbon(pts,1.6,white,.067),ribbon(pts,1.37,stone,.079))};
  path([[0,10.9],[0,8],[0,5],[0,2],[0,-1],[0,-4.8]]);path([[-6.5,1],[-4.5,1.2],[-2.4,1.5],[0,1.5],[2.5,1.5],[4.5,1.2],[6.5,1]]);
  disc(fijo,3.55,.08,0xbc7290,0,.07,1);disc(fijo,3.38,.08,white,0,.12,1);disc(fijo,3.18,.08,stone,0,.17,1);
  [1.15,2.1,2.95].forEach((r,i)=>{const o=A(fijo,r,i===1?pink:0xbca9a2,0,.225,1);o.rotation.x=Math.PI/2});
  for(let i=0;i<96;i++){const a=i*Math.PI*2/96,r=3.04;const q=B(fijo,.13,.025,.22,i%4?0xd2bfb5:yellow,Math.cos(a)*r,.23,1+Math.sin(a)*r);q.rotation.y=-a}
  // Teselas pulidas en dos coronas de la plaza.
  for(let i=0;i<150;i++){const a=i*Math.PI*2/(i<80?40:70),r=i<40?1.65:i<80?2.55:2.78;const tile=S(fijo,.075,[pink,yellow,lime,blue][i%4],Math.cos(a)*r,.24,1+Math.sin(a)*r);tile.scale.y=.012}
  // Fachada de dos cuerpos con esquinas curvas, grandes ventanas iluminadas y escalones.
  B(fijo,13,.2,3.5,0xc894a7,0,.1,-7.25);
  B(fijo,7.6,4.35,3.35,pink,-2.55,2.27,-7.25);B(fijo,5.25,3.65,3.35,0xc91d71,3.88,1.92,-7.25);
  [-6.35,1.25].forEach(x=>{const c=D(fijo,.3,4.35,pink,x,2.27,-5.62)});
  B(fijo,7.9,.2,3.6,white,-2.55,4.55,-7.25);B(fijo,5.4,.2,3.6,yellow,3.88,3.85,-7.25);
  B(fijo,7.8,.16,.22,yellow,-2.55,4.72,-5.5);B(fijo,5.35,.16,.22,white,3.88,4.02,-5.5);
  [-5.25,-3.35,-1.45,2.1,4.1,5.8].forEach((x,i)=>{const h=i<3?2.65:2.2,y=i<3?2.45:2.1;B(fijo,1.53,h,.13,ink,x,y,-5.48);B(fijo,1.37,h-.18,.08,glow(i%2?0xffdf91:0xffefbc),x,y,-5.38);B(fijo,.075,h,.12,white,x,y,-5.31);B(fijo,1.48,.075,.12,white,x,y-.12,-5.31);B(fijo,1.65,.12,.25,white,x,y-h/2-.07,-5.25)});
  // Toldos rayados, cubierta y lucernarios.
  [[-4.3,3.75],[3.95,3.35]].forEach(([x,y],j)=>{for(let i=0;i<8;i++){const q=B(fijo,.44,.1,1.0,i%2?white:yellow,x-1.54+i*.44,y,-5.05);q.rotation.x=-.18}B(fijo,3.55,.15,.13,j?pink:lime,x,y-.1,-4.55)});
  B(fijo,2.3,.18,1.1,ink,-3.1,4.72,-7.25);for(let i=0;i<4;i++)B(fijo,.48,.045,.9,blue,-3.87+i*.51,4.83,-7.25);
  B(fijo,1.8,.18,.9,ink,4.1,4.02,-7.2);for(let i=0;i<3;i++)B(fijo,.48,.04,.7,blue,3.55+i*.55,4.13,-7.2);
  for(let i=0;i<3;i++)B(fijo,4.5+i*.45,.13,.38,white,0,.12+i*.13,-5.25-i*.3);
  // Pincel inclinado y gota como silueta visible sobre el techo.
  const brush=new THREE.Group();brush.position.set(-.4,4.72,-7.05);brush.rotation.z=-.65;
  D(brush,.18,2.45,yellow,0,1.23,0);D(brush,.22,.35,white,0,2.48,0);const tip=P(brush,cone,pink,0,2.98,0,.38,.75,.38);brush.scale.setScalar(1.05);fijo.add(brush);
  const drop=new THREE.Group();drop.position.set(2.05,4.45,-7);const ds=S(drop,.62,blue,0,.57,0);ds.scale.set(1,1.15,.7);P(drop,cone,blue,0,1.27,0,.6,1.15,.42);S(drop,.13,white,-.2,.75,.41);fijo.add(drop);
  // Los tres problemas comparten una base y cambian mediante grupos independientes.
  B(fijo,2.6,1.65,1.1,white,-5,.88,.05);B(fijo,2.8,.2,1.3,yellow,-5,1.8,.05);B(fijo,.7,1.15,.08,blue,-5.75,.68,.64);B(fijo,1.1,.7,.08,blue,-4.55,1,.64);
  B(fijo,.14,2.25,.14,ink,5,1.17,.05);D(fijo,.32,.12,ink,5,.08,.05);
  B(fijo,3.7,2.3,.24,0xc7bec1,0,1.25,-5.36);[-1.9,1.9].forEach(x=>B(fijo,.15,2.5,.3,white,x,1.35,-5.36));
  ['panaderia','cartel','mural'].forEach(k=>{antes[k]=new THREE.Group();despues[k]=new THREE.Group();g.add(antes[k],despues[k]);despues[k].visible=false});
  [-5.65,-4.35].forEach(x=>{B(antes.panaderia,1.14,.47,.1,0xc6b5a9,x,1.48,.7);const q=D(antes.panaderia,.18,.05,white,x,1.48,.78);q.rotation.x=Math.PI/2});
  B(despues.panaderia,2.42,.62,.1,pink,-5,1.49,.72);let q=D(despues.panaderia,.24,.08,yellow,-5.65,1.49,.8);q.rotation.x=Math.PI/2;B(despues.panaderia,.75,.16,.06,white,-4.7,1.51,.8);B(despues.panaderia,.34,.23,.06,blue,-4.1,1.51,.8);
  function arrow(p,x,y,z,c,dir){B(p,.95,.16,.08,c,x,y,z);const a=B(p,.4,.16,.08,c,x+dir*.4,y+.12,z);a.rotation.z=-dir*.7;const b=B(p,.4,.16,.08,c,x+dir*.4,y-.12,z);b.rotation.z=dir*.7}
  B(antes.cartel,1.9,1,.12,white,5,1.9,.15);arrow(antes.cartel,5,2.15,.24,pink,1);arrow(antes.cartel,5,1.65,.25,blue,-1);
  B(despues.cartel,1.9,1,.12,lime,5,1.9,.15);arrow(despues.cartel,5,1.9,.24,ink,1);S(despues.cartel,.18,glow(0xffea8c),5,2.58,.18);
  [-1.4,1.4].forEach(x=>B(antes.mural,.09,2.15,.1,ink,x,1.2,-5.16));[.55,1.2,1.85].forEach(y=>B(antes.mural,3,.08,.1,ink,0,y,-5.15));for(let i=0;i<5;i++)D(antes.mural,.16,.28,[pink,white,blue,yellow,lime][i],-1+i*.5,.2,-4.93);
  canvas(despues.mural,0,1.28,-5.16,3.45,2.08);const sun=S(despues.mural,.42,yellow,1.05,1.68,-4.98);sun.scale.z=.1;
  // Diez escenas perifÃ©ricas, con siluetas distintas y circulaciÃ³n central libre.
  // Prensa de serigrafÃ­a.
  B(fijo,1.8,.16,1.15,ink,-7.5,1,-6.5);[-8.2,-6.8].forEach(x=>B(fijo,.12,.9,.12,ink,x,.5,-6.5));B(fijo,1.45,.1,.9,white,-7.5,1.1,-6.5);const frame=B(fijo,1.5,.12,.9,pink,-7.5,1.55,-6.5);frame.rotation.x=-.4;B(fijo,1.15,.05,.6,lime,-7.5,1.6,-6.45);for(let i=0;i<3;i++)D(fijo,.13,.28,[pink,yellow,blue][i],-8+i*.38,1.3,-6.15);
  // Cabina fotogrÃ¡fica.
  B(fijo,1.7,2.35,1.25,blue,7.5,1.22,-6.5);B(fijo,1.4,1.75,.08,ink,7.5,1.18,-5.83);B(fijo,1.55,.18,.14,yellow,7.5,2.28,-5.74);q=D(fijo,.45,.12,white,7.5,1.4,-5.72);q.rotation.x=Math.PI/2;q=D(fijo,.27,.14,ink,7.5,1.4,-5.63);q.rotation.x=Math.PI/2;S(fijo,.1,glow(0xffedb0),8,2,-5.68);
  // Muro de muestras.
  B(fijo,1.9,2.15,.18,yellow,-9,1.14,-3);for(let i=0;i<6;i++)canvas(fijo,-9.62+(i%3)*.62,.7+Math.floor(i/3)*.9,-2.86,.5,.68);
  // Mesa de dibujo.
  B(fijo,1.7,.14,1.2,white,9,1,-3);[-9.6,-8.4].forEach(v=>B(fijo,.1,.9,.1,ink,-v,.5,-3));const board=B(fijo,1.35,.1,.85,stone,9,1.26,-3);board.rotation.x=-.35;B(fijo,.8,.04,.56,white,9,1.34,-2.94);rod(fijo,[8.6,1.4,-2.8],[9.35,1.43,-3.15],.035,pink);
  // Tendederos de afiches, separados de la zona de encuentro.
  [-9,9].forEach((x,j)=>{[-.55,1.15].forEach(z=>rod(fijo,[x,.06,z],[x,2.25,z],.06,ink));rod(fijo,[x,2.16,-.55],[x,2.16,1.15],.035,ink);for(let i=0;i<3;i++){const z=-.3+i*.55;B(fijo,.06,.82,.46,[white,pink,yellow][(i+j)%3],x,1.68,z);B(fijo,.08,.18,.26,[blue,lime,pink][i],x+(j?-.04:.04),1.72,z)}});
  // Escultura geomÃ©trica y carrito de pinturas, bajos en primer plano.
  B(fijo,1.25,.18,1.05,white,-9,.13,6.2);const sculpture=S(fijo,.58,pink,-9,.78,6.2);sculpture.scale.set(.58,.55,.46);P(fijo,cone,yellow,-9,1.25,6.2,.38,.6,.38);
  B(fijo,1.2,.58,.8,pink,9,.52,6.2);B(fijo,1.35,.12,.95,white,9,.88,6.2);[8.55,9.45].forEach(x=>wheel(fijo,x,.22,6.65,.18));for(let i=0;i<4;i++)D(fijo,.13,.25,[pink,yellow,blue,lime][i],8.55+i*.3,1.07,6.2);
  // Bote volcado con charco y una bandeja de pintura en las esquinas delanteras.
  const can=D(fijo,.35,.72,blue,-5.9,.42,8.5);can.rotation.z=1.05;const puddle=D(fijo,.7,.045,pink,-5.5,.06,8.3);puddle.scale.z=.6;B(fijo,.52,.1,.65,white,5.9,.15,8.5);B(fijo,.42,.035,.52,yellow,5.9,.22,8.5);rod(fijo,[5.55,.26,8.5],[6.22,.47,8.5],.045,ink);D(fijo,.15,.35,pink,6.28,.48,8.5).rotation.z=1.2;
  // Detalle de adoquines con ritmo irregular, geometrÃ­a compartida.
  for(let i=0;i<440;i++){const a=i*2.39996,r=3.45+((i*37)%100)/100*6.2,x=Math.cos(a)*r,z=1+Math.sin(a)*r;if(Math.hypot(x,z)>10.9||Math.hypot(x,z-7)<1.65||Math.abs(x)<1.15)continue;const o=B(fijo,.15+(i%3)*.04,.018,.12,i%7?0xa3d06c:0xc5d978,x,.035,z);o.rotation.y=a}
  // Seis movimientos independientes, cada uno unido para limitar llamadas.
  const moves=[];function moving(x,y,z,build){const root=new THREE.Group(),parts=new THREE.Group();root.position.set(x,y,z);build(parts);root.add(bakeArte(parts));g.add(root);moves.push(root)}
  moving(8.9,2.05,-.1,p=>{const o=A(p,.57,pink,0,0,0);for(let i=0;i<8;i++){const a=i*Math.PI/4;const b=B(p,.34,.34,.08,[pink,coral,yellow,lime,blue,white,0x8880df,0xdd68b9][i],Math.sin(a)*.4,Math.cos(a)*.4,0);b.rotation.z=-a}S(p,.12,white,0,0,.1)});
  moving(-9,2.2,.25,p=>{B(p,.12,.65,.12,yellow,0,0,0);P(p,cone,pink,0,.46,0,.18,.3,.18)});
  moving(9,1.3,6.2,p=>{B(p,.08,.65,.08,ink,0,0,0);P(p,cone,yellow,0,.44,0,.15,.28,.15)});
  moving(-7.5,1.65,-6.5,p=>{B(p,.9,.08,.12,blue,0,0,0);D(p,.08,.17,white,.45,0,0)});
  moving(-9,.85,6.2,p=>{const b=S(p,.25,lime,0,0,0);b.scale.set(1,1,.8)});
  moving(7.5,2.53,-6.5,p=>{const a=A(p,.22,yellow,0,0,0);S(p,.12,glow(0xffe5a1),0,0,.03)});
  g.add(bakeArte(fijo));Object.keys(antes).forEach(k=>{const a=bakeArte(antes[k]),d=bakeArte(despues[k]);antes[k].clear();despues[k].clear();antes[k].add(a);despues[k].add(d)});
  function anim(t,dt){if(typeof calm!=='undefined'&&calm)return;moves[0].rotation.z=t*.28;moves[1].rotation.z=.12*Math.sin(t*1.1);moves[2].rotation.z=.15*Math.sin(t*1.3);moves[3].rotation.z=.08*Math.sin(t*.9);moves[4].rotation.y=t*.22;moves[5].rotation.z=.1*Math.sin(t*1.4)}
  return {g,at,obst,occ,npc,pistas,antes,despues,anim};
}

