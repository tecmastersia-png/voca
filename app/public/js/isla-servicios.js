/* Patio gastronómico de Servicios. Geometría local para Three.js r128. */
function construirServicios(){
  const g=new THREE.Group(), fijo=new THREE.Group();
  const at={cocina:[-5,1],sobras:[5,1],carta:[0,-5]};
  const obst=[[-5,-1,.85],[5,-1,.85],[0,-7.6,1],[-8,-5,.8],[8,-5,.8],[-8,4,.5],[8,4,.5]];
  const occ=[[-5,-1,.85,1.5],[5,-1,.85,1.2],[0,-7.6,1,3.8],[-8,-5,.8,2.5],[8,-5,.8,2.5]];
  const npc={cocina:[[-6.95,1.31,Math.atan2(1.95,-.31)],[-3.17,1.13,Math.atan2(-1.83,-.13)],[-5.31,3.03,Math.atan2(.31,-2.03)]],sobras:[[6.1,2.79,Math.atan2(-1.1,-1.79)],[4.04,2.58,Math.atan2(.96,-1.58)],[3.31,.9,Math.atan2(1.69,.1)]],carta:[[1.96,-5.29,Math.atan2(-1.96,.29)],[-1.13,-3.56,Math.atan2(1.13,-1.44)],[1.33,-3.84,Math.atan2(-1.33,-1.16)]]};
  const pistas={cocina:[[-6.15,-1.93],[-8.03,-.16],[-3.24,3.28]],sobras:[[8.7,.7],[3.25,-.67],[4.44,-2.7]],carta:[[3.45,-4.38],[-2.72,-3.72],[.5,-2.19]]};
  const antes={},despues={},coral=0xe96e57,terra=0xbd694b,cream=0xffefd4,green=0x4da965,wood=0x986346,dark=0x394c40,gold=0xf5bd54;
  const B=(p,w,h,d,c,x,y,z)=>{const o=me(G('servicios-cubo',()=>new THREE.BoxGeometry(1,1,1)),c,x,y,z);o.scale.set(w,h,d);p.add(o);return o};
  const Y=(p,a,b,h,c,x,y,z,n=10)=>{const o=me(G(['servicios-cil',a,b,h,n],()=>new THREE.CylinderGeometry(a,b,h,n)),c,x,y,z);p.add(o);return o};
  const S=(p,r,c,x,y,z)=>{const o=me(G('servicios-esfera',()=>new THREE.IcosahedronGeometry(1,1)),c,x,y,z);o.scale.setScalar(r);p.add(o);return o};
  const barra=(p,a,b,r,c)=>{const v=new THREE.Vector3().subVectors(new THREE.Vector3(...b),new THREE.Vector3(...a)),o=Y(p,r,r,v.length(),c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,6);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o};
  const mesa=(p,x,z)=>{Y(p,.55,.55,.09,wood,x,.78,z,12);Y(p,.07,.11,.72,dark,x,.4,z,8);Y(p,.28,.28,.07,dark,x,.06,z,10);Y(p,.24,.24,.035,cream,x,.84,z,12);S(p,.1,coral,x,.9,z)};
  const planta=(p,x,z)=>{Y(p,.2,.15,.35,terra,x,.18,z,8);S(p,.26,green,x,.52,z);S(p,.13,0x8dd46d,x+.16,.66,z)};
  const arbol=(x,z,s)=>{const ant=occ.length,o=tree(x,z,s,0);occ.length=ant;o.traverse(q=>{if(q.isMesh&&q.geometry.type==='IcosahedronGeometry')q.geometry=G('servicios-copa',()=>new THREE.IcosahedronGeometry(1,1))});fijo.add(o)};
  g.add(terrain(11.75,5.8,0x63be63,0x9d806b));
  const camino=p=>fijo.add(ribbon(p,1.55,0xc58e6b,.055),ribbon(p,1.19,0xffe1b5,.07));
  camino([[0,11],[0,8],[0,5],[0,2],[0,-2],[0,-5]]);camino([[0,4],[-2,3.5],[-3.7,2],[-5,1]]);camino([[0,4],[2,3.5],[3.7,2],[5,1]]);
  // Restaurante escuela: nave abierta, alero, cubierta y estaciones de cocina.
  B(fijo,12,.18,3.6,0xe3bd96,0,.1,-7.1);B(fijo,12,3,.18,cream,0,1.62,-8.9);
  [-5.9,5.9].forEach(x=>B(fijo,.23,3,3.5,cream,x,1.6,-7.1));
  [-5.8,-2.9,0,2.9,5.8].forEach(x=>{B(fijo,.19,3,.22,terra,x,1.6,-5.35);B(fijo,.35,.16,.35,gold,x,3.08,-5.35)});
  B(fijo,12.4,.28,.4,coral,0,3.15,-5.35);const techo=hip(12.7,1.12,4.4,terra);techo.position.set(0,3.25,-7.1);fijo.add(techo);B(fijo,12.6,.12,4.25,cream,0,3.24,-7.1);
  for(let i=0;i<14;i++)B(fijo,.045,.08,3.9,0xd98967,-5.85+i*.9,3.34,-7.1);
  // Vitrinas, ollas y estantes visibles desde el patio.
  [-4.3,4.3].forEach(x=>{B(fijo,2.1,1,.6,0xb06d50,x,.65,-7.8);B(fijo,2.2,.12,.7,cream,x,1.2,-7.8);for(let i=0;i<3;i++){Y(fijo,.16,.18,.23,[coral,gold,green][i],x-.6+i*.6,1.38,-7.8,10);Y(fijo,.19,.19,.04,cream,x-.6+i*.6,1.52,-7.8,10)}});
  B(fijo,2.2,1.1,.16,0x668b6a,0,1.85,-8.75);for(let i=0;i<4;i++)Y(fijo,.15,.15,.08,cream,-.75+i*.5,1.8,-8.62,12);
  // Cocina abierta y parrilla, con horno de barro en el extremo.
  B(fijo,2.5,.95,1.2,terra,-5,.52,-1);B(fijo,2.6,.12,1.3,cream,-5,1.05,-1);B(fijo,1.05,.12,.72,dark,-5.5,1.14,-1);
  for(let i=0;i<5;i++)B(fijo,.045,.03,.7,0xc7c6ab,-5.88+i*.19,1.22,-1);
  [-5.75,-5.35].forEach(x=>Y(fijo,.12,.12,.06,coral,x,1.25,-1,8));
  B(fijo,1.6,.65,1.4,terra,-8,.38,-5);const horno=S(fijo,.8,terra,-8,1.05,-5);horno.scale.set(1,.8,.85);B(fijo,.7,.5,.04,dark,-8,.95,-4.3);B(fijo,.24,.65,.24,terra,-8.4,1.9,-5.2);
  // Mercado, food truck y cestas de fruta.
  B(fijo,2.1,1.1,1.3,coral,8,.8,-5);B(fijo,1.1,.85,1.15,cream,8.5,1.75,-5);B(fijo,.75,.48,.04,0x8accc2,8.5,1.8,-4.4);B(fijo,2.25,.13,1.5,cream,8,2.25,-5);
  [7.3,8.7].forEach(x=>{const w=Y(fijo,.29,.29,.14,dark,x,.35,-4.28,12);w.rotation.x=Math.PI/2});
  [[-8,4],[8,4]].forEach(([x,z],j)=>{B(fijo,1.7,.8,.9,wood,x,.5,z);B(fijo,1.85,.12,1.05,cream,x,.94,z);[-.75,.75].forEach(dx=>B(fijo,.08,1.25,.08,wood,x+dx,1.6,z));for(let i=0;i<5;i++)B(fijo,.37,.1,1.1,i%2?cream:coral,x-.74+i*.37,2.2,z);for(let i=0;i<6;i++)S(fijo,.13,[coral,gold,green][(i+j)%3],x-.6+i*.24,1.12,z)});
  // Barriles, bancas, macetas y vegetación periférica.
  [[-8.7,-2.8],[-7.9,-2.8],[8.6,-2.8]].forEach(([x,z])=>{Y(fijo,.32,.25,.75,wood,x,.4,z,10);[.2,.6].forEach(y=>Y(fijo,.33,.33,.04,dark,x,y,z,10))});
  [[-9,-6,.75],[9,-6,.75],[-9,1,.7],[9,-2,.7],[-6.5,8.7,.65],[6.5,8.7,.65]].forEach(q=>arbol(...q));
  [[-8,7],[8,7],[-4,9.5],[4,9.5],[-9,-3],[9,-3]].forEach((q,i)=>fijo.add(bush(q[0],q[1],.7+i%2*.2)));
  fijo.add(bench(-7,7.1,Math.PI/2),bench(7,7.1,-Math.PI/2));[[-7,-3.2],[7,-3.2],[-2.7,-6],[2.7,-6],[-3.1,6],[3.1,6]].forEach(q=>planta(fijo,...q));
  // Dos rincones de degustaci?n rodean la entrada sin cerrar la plaza.
  [[-4.6,6.3],[4.6,6.3],[-7,5.8],[7,5.8]].forEach(([x,z],i)=>{
    mesa(fijo,x,z);obst.push([x,z,.55]);
    [-.73,.73].forEach(dx=>{Y(fijo,.22,.22,.1,coral,x+dx,.45,z,8);Y(fijo,.05,.09,.42,wood,x+dx,.23,z,8)});
    Y(fijo,.035,.035,1.9,wood,x,1.55,z,8);
    const sombrilla=Y(fijo,0,.92,.38,i%2?coral:0xf1ae6c,x,2.56,z,12);
    for(let j=0;j<6;j++){const a=j*Math.PI/3;barra(fijo,[x,2.76,z],[x+Math.cos(a)*.9,2.39,z+Math.sin(a)*.9],.015,cream)}
  });
  [[-6.3,8],[6.3,8],[-8.8,5.6],[8.8,5.6]].forEach(([x,z])=>{B(fijo,.9,.18,.55,terra,x,.12,z);for(let j=0;j<3;j++){S(fijo,.16,green,x-.27+j*.27,.33,z);S(fijo,.07,[gold,coral,cream][j],x-.27+j*.27,.49,z)}});
  for(let i=0;i<20;i++){const x=(i%2?-1:1)*(2.3+(i%5)*1.15),z=4.3+Math.floor(i/10)*4.4;const q=Y(fijo,.14,.14,.018,0xf4d6af,x,.08,z,8);q.scale.z=.7}
  // Utensilios y vegetales dan escala al trabajo de cocina.
  [-4.95,-4.65,-4.35].forEach((x,i)=>{barra(fijo,[x,1.25,-1.5],[x,1.67,-1.5],.025,wood);S(fijo,.09,i%2?cream:0xc3c9b9,x,1.7,-1.5)});
  for(let i=0;i<5;i++){S(fijo,.12,[coral,gold,green][i%3],7.35+i*.3,2.4,-5);}
  [[-9,-6],[9,-6],[-9,1],[9,-2],[-6.5,8.7],[6.5,8.7]].forEach(q=>obst.push([q[0],q[1],.35]));
  // Cables y guirnaldas sin emitir luz adicional.
  barra(fijo,[-5.6,3.15,-5.15],[5.6,3.15,-5.15],.025,dark);
  for(let i=0;i<14;i++){const x=-5.2+i*.8;barra(fijo,[x,3.15,-5.15],[x,2.97,-5.15],.014,dark);S(fijo,.085,glow(i%2?0xffd174:0xfff0bb),x,2.93,-5.15)}
  // Huerto y compost: elementos fijos, complementados por el estado final.
  B(fijo,2,.25,1.1,wood,5,.18,-1);B(fijo,1.8,.1,.9,0x6b4e39,5,.35,-1);
  for(let i=0;i<6;i++)S(fijo,.16,0x76bd62,4.3+i*.28,.47,-1);
  g.add(bake(fijo));
  ['cocina','sobras','carta'].forEach(k=>{antes[k]=new THREE.Group();despues[k]=new THREE.Group();despues[k].visible=false;g.add(antes[k],despues[k])});
  const estado=(p,fn)=>{const t=new THREE.Group();fn(t);p.add(bake(t))};
  estado(antes.cocina,p=>{for(let i=0;i<6;i++)Y(p,.29,.29,.06,cream,-4.55,1.18+i*.065,-1,12);[[-5.5,1.55],[-5.38,1.88],[-5.58,2.23]].forEach(q=>S(p,.22,0xaeb6a7,q[0],q[1],-1))});
  estado(despues.cocina,p=>{for(let i=0;i<3;i++){Y(p,.25,.25,.05,cream,-4.7+i*.38,1.15,-1,12);S(p,.09,i%2?green:coral,-4.7+i*.38,1.22,-1)}});
  estado(antes.sobras,p=>{[-.45,.4].forEach(dx=>{B(p,.65,.65,.65,0x758268,5+dx,.72,-1);for(let i=0;i<4;i++)S(p,.14,[coral,gold,green][i%3],5+dx+(i%2)*.2-.1,1.12+Math.floor(i/2)*.16,-1)})});
  estado(despues.sobras,p=>{for(let i=0;i<6;i++){const x=4.3+i*.28;barra(p,[x,.42,-1],[x,.8,-1],.025,green);S(p,.12,[coral,gold,cream][i%3],x,.83,-1)}B(p,.5,.4,.5,wood,5.8,.58,-1);S(p,.22,0x567c45,5.8,.84,-1)});
  estado(antes.carta,p=>{B(p,1.1,1.25,.12,wood,0,1.2,-7.5);B(p,.9,1,.04,dark,0,1.2,-7.4);const a=B(p,1,.05,.05,coral,0,1.2,-7.36);a.rotation.z=.65;const b=B(p,1,.05,.05,coral,0,1.2,-7.35);b.rotation.z=-.65});
  estado(despues.carta,p=>{mesa(p,-1.35,-7.15);mesa(p,1.35,-7.15);[-1.8,-.8,.8,1.8].forEach((x,i)=>{Y(p,.18,.22,.5,[coral,green,gold,0x77a8a2][i],x,.52,-7.7,8);S(p,.16,0xd7a275,x,.94,-7.7)});for(let i=0;i<6;i++)S(p,.1,glow(0xffe2a1),-2+i*.8,2.4,-7.4)});
  const vapor=[];for(let i=0;i<3;i++){const o=S(g,.13,0xe3e9d7,-5.6+i*.25,1.5+i*.2,-1);vapor.push(o)}
  function anim(t,dt){if(typeof calm!=='undefined'&&calm)return;vapor.forEach((o,i)=>{o.visible=antes.cocina.visible;o.position.y=1.5+i*.2+.12*Math.sin(t*1.3+i);o.scale.setScalar(.12+.02*Math.sin(t+i))})}
  return {g,at,obst,occ,npc,pistas,antes,despues,anim};
}
