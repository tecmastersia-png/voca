/* VOCA: plaza de emprendimientos. Script global para Three.js r128. */
function construirNegocios(){
  const g=new THREE.Group(), fijo=new THREE.Group();
  const at={feria:[-5,2],pedidos:[5,2],socios:[0,-5]};
  const npc={feria:[[-6.82,2.43,1.34],[-3.65,3.6,-2.44],[-3.08,2.08,-1.61]],pedidos:[[6.7,1.4,-1.23],[5.13,3.74,-3.07],[2.89,1.92,1.53]],socios:[[-.93,-6.8,.48],[-1.53,-4.18,2.06],[-.19,-3.22,3.04]]};
  const pistas={feria:[[-3.17,.64],[-7.93,.96],[-5.82,-.73]],pedidos:[[2.18,.2],[2.54,4.21],[7.09,3.55]],socios:[[-.66,-1.66],[1.1,-1.65],[1.62,-6.54]]};
  const obst=[[-8.8,-5,.7],[8.8,-5,.7],[-9,-2,.65],[9,-2,.65],[-9,1.4,.65],[9,1.5,.65],[-8,4.8,.65],[8,5.6,.65],[-6.5,7.5,.6],[6.6,8,.6],[-5,-.15,.48],[5,-.3,.48],[0,-5.8,.55],[-5,-8,1.1],[-3.2,-8,.8],[3.2,-8,.8],[5,-8,1.1]];
  const occ=obst.map(q=>[q[0],q[1],q[2],2.1]);
  const antes={},despues={}, ink=0x302449, purple=0x7737b5, dark=0x4b237e, coral=0xf36b64, gold=0xfac54f, cream=0xffefcf, teal=0x46b5ad, stone=0xd8c7b6, wood=0xb87a54;
  const box=G('negocios-box',()=>new THREE.BoxGeometry(1,1,1));
  const ball=G('negocios-ball',()=>new THREE.IcosahedronGeometry(1,1));
  const cyl=G('negocios-cylinder',()=>new THREE.CylinderGeometry(1,1,1,16));
  const ring=G('negocios-ring',()=>new THREE.TorusGeometry(1,.035,8,96));
  const arch=G('negocios-arch',()=>new THREE.CylinderGeometry(1,1,1,32,1,false,0,Math.PI));
  function P(p,geo,c,x,y,z,a,b,d){const o=me(geo,c,x,y,z);o.scale.set(a,b,d);p.add(o);return o}
  const B=(p,w,h,d,c,x,y,z)=>P(p,box,c,x,y,z,w,h,d);
  const Y=(p,r,h,c,x,y,z)=>P(p,cyl,c,x,y,z,r,h,r);
  const S=(p,r,c,x,y,z)=>P(p,ball,c,x,y,z,r,r,r);
  const T=(p,r,c,x,y,z)=>P(p,ring,c,x,y,z,r,r,r);
  function line(p,a,b,r,c){const v=new THREE.Vector3().subVectors(new THREE.Vector3(...b),new THREE.Vector3(...a));const o=Y(p,r,v.length(),c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o}
  function unir(root){root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),parts=[[],[]],sizes=[0,0];root.traverse(o=>{if(!o.isMesh)return;const e=o.material.userData.glow?1:0,geo=o.geometry,idx=geo.index,n=idx?idx.count:geo.attributes.position.count;parts[e].push({o,geo,idx,n,m:new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld)});sizes[e]+=n});const result=new THREE.Group();for(let e=0;e<2;e++){if(!sizes[e])continue;const P0=new Float32Array(sizes[e]*3),N=new Float32Array(sizes[e]*3),K=new Float32Array(sizes[e]*3);let d=0;parts[e].forEach(q=>{const p=q.geo.attributes.position,n=q.geo.attributes.normal,vc=q.geo.attributes.color,ix=q.idx&&q.idx.array,m=q.m.elements,nm=new THREE.Matrix3().getNormalMatrix(q.m).elements,c=q.o.material.color,neg=q.m.determinant()<0;for(let k=0;k<q.n;k++){const j=neg?(k%3===1?k+1:k%3===2?k-1:k):k,i=ix?ix[j]:j,x=p.getX(i),y=p.getY(i),z=p.getZ(i),nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i);P0[d]=m[0]*x+m[4]*y+m[8]*z+m[12];P0[d+1]=m[1]*x+m[5]*y+m[9]*z+m[13];P0[d+2]=m[2]*x+m[6]*y+m[10]*z+m[14];N[d]=nm[0]*nx+nm[3]*ny+nm[6]*nz;N[d+1]=nm[1]*nx+nm[4]*ny+nm[7]*nz;N[d+2]=nm[2]*nx+nm[5]*ny+nm[8]*nz;K[d]=vc?vc.getX(i):c.r;K[d+1]=vc?vc.getY(i):c.g;K[d+2]=vc?vc.getZ(i):c.b;d+=3}});const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P0,3));geo.setAttribute('normal',new THREE.BufferAttribute(N,3));geo.setAttribute('color',new THREE.BufferAttribute(K,3));const m=e?new THREE.MeshBasicMaterial({vertexColors:true}):new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8});const o=new THREE.Mesh(geo,m);o.castShadow=o.receiveShadow=!e;result.add(o)}return result}
  fijo.add(terrain(10.98,6.8,0x65c35b,0x806c99));
  // Plaza de piedra, aros concéntricos y senderos de doble borde.
  function camino(a){fijo.add(ribbon(a,1.75,0xa77a6d,.055),ribbon(a,1.53,cream,.065),ribbon(a,1.28,stone,.075))}
  camino([[0,10.8],[0,8],[0,5],[0,2],[0,-2],[0,-5.4]]);camino([[-8,4],[-5,3],[-2,2],[0,1]]);camino([[0,1],[2,2],[5,3],[8,4]]);
  Y(fijo,3.25,.08,0x9e7d80,0,.06,.1);Y(fijo,3.07,.09,stone,0,.09,.1);
  [.75,1.05,1.65,2.28,2.9].forEach((r,i)=>{const o=T(fijo,r,i%2?cream:gold,0,.15,.1);o.rotation.x=Math.PI/2});
  for(let j=0;j<15;j++)for(let i=0;i<23;i++){const x=(i-11)*.265,z=(j-7)*.265;if(x*x+z*z<8.1){const o=S(fijo,.12,(i+j)%3?0xe6d5c4:0xcbb5ad,x,.145,z+.1);o.scale.y=.16}}
  // Dos volúmenes saturados, ventanales enmarcados y techo curvo.
  B(fijo,12.6,.22,3.5,dark,0,.14,-7.25);B(fijo,8.1,4.35,3.35,purple,-2.2,2.3,-7.25);B(fijo,4.5,3.65,3.35,coral,4.05,1.95,-7.25);
  B(fijo,8.2,.18,3.5,gold,-2.2,4.55,-7.25);B(fijo,4.6,.22,3.5,dark,4.05,3.87,-7.25);
  const curved=P(fijo,arch,0x9850cc,-2.2,4.58,-7.25,.28,4.1,1.72);curved.rotation.z=Math.PI/2;
  [-5.55,-3.65,-1.75,.15,2.4,4.15,5.75].forEach((x,i)=>{const h=i<4?2.8:2.35,y=i<4?2.25:2.05;B(fijo,1.55,h,.12,dark,x,y,-5.53);B(fijo,1.34,h-.22,.08,glow(i%2?0xffd79b:0xffb9a0),x,y,-5.45);B(fijo,.07,h-.2,.08,cream,x,y,-5.38);B(fijo,1.37,.08,.08,cream,x,y,-5.37);B(fijo,1.68,.13,.25,gold,x,y-h/2-.03,-5.37);for(let k=0;k<3;k++)B(fijo,.28,.34,.06,[coral,purple,teal][(i+k)%3],x-.42+k*.42,y-.65,-5.32)});
  [-4.55,3.85].forEach((x,i)=>{B(fijo,2.6,.12,1.05,i?gold:coral,x,3.35,-5.24);for(let k=0;k<6;k++)B(fijo,.43,.08,1.05,k%2?cream:(i?gold:coral),x-1.075+k*.43,3.42,-5.24)});
  for(let i=0;i<3;i++)B(fijo,5.4-i*.3,.14,.45,0xe8d2bc,0,.12+i*.14,-4.65-i*.36);
  B(fijo,2.7,.25,.7,dark,-2.1,4.85,-6.4);for(let i=0;i<4;i++){let h=.55+i*.46;B(fijo,.48,h,.48,[coral,gold,teal,0xffdc82][i],-3.05+i*.63,4.98+h/2,-6.32);B(fijo,.52,.08,.52,cream,-3.05+i*.63,5.02+h,-6.32)}
  for(let i=0;i<8;i++)B(fijo,.34,.09,.9,i%2?coral:gold,2.55+i*.47,4.04,-7.2);
  function group(x,z){const p=new THREE.Group();p.position.set(x,0,z);fijo.add(p);return p}
  function paquete(p,x,y,z,c,s=1){B(p,.52*s,.46*s,.44*s,c,x,y,z);B(p,.08*s,.47*s,.45*s,cream,x,y,z);B(p,.53*s,.045*s,.45*s,cream,x,y+.24*s,z)}
  function mesa(p,w=1.8){B(p,w,.13,.85,wood,0,.82,0);[-w*.4,w*.4].forEach(x=>[-.31,.31].forEach(z=>B(p,.1,.8,.1,ink,x,.4,z)))}
  function rueda(p,x,y,z,r){const o=T(p,r,ink,x,y,z);o.scale.multiplyScalar(1);Y(p,r*.18,.08,gold,x,y,z).rotation.x=Math.PI/2}
  function toldo(p,c){[-.82,.82].forEach(x=>[-.34,.34].forEach(z=>B(p,.09,1.9,.09,ink,x,.98,z)));B(p,2,.12,1.05,c,0,1.95,0);for(let i=0;i<6;i++)B(p,.333,.08,1.06,i%2?cream:c,-.833+i*.333,2.03,0)}
  // 1 kiosco; 2 almacén; 3 feria; 4 triciclo; 5 pizarra; 6 vitrina.
  {const p=group(-8.8,-5);B(p,1.7,1,.8,coral,0,.55,0);toldo(p,purple);B(p,1.35,.14,.93,gold,0,1.08,.1);for(let i=0;i<3;i++)S(p,.15,[gold,teal,cream][i],-.45+i*.45,1.27,.1)}
  {const p=group(8.8,-5);B(p,1.6,2.1,.18,dark,0,1.1,-.35);[-.7,.7].forEach(x=>B(p,.1,2.1,.7,purple,x,1.1,0));for(let j=0;j<3;j++){B(p,1.5,.09,.7,wood,0,.38+j*.65,0);for(let i=0;i<3;i++)paquete(p,-.48+i*.48,.64+j*.65,0,[gold,coral,teal][(i+j)%3],.7)}}
  {const p=group(-9,-2);mesa(p);toldo(p,coral);for(let i=0;i<3;i++){Y(p,.14,.25,[gold,teal,purple][i],-.5+i*.5,1.03,.05);S(p,.13,cream,-.5+i*.5,1.22,.05)}}
  {const p=group(9,-2);B(p,1.45,.38,.85,coral,-.25,.65,0);paquete(p,-.4,1.08,0,gold,1.15);[-.7,.55].forEach(x=>rueda(p,x,.36,.48,.34));rueda(p,.8,.36,-.4,.34);line(p,[.6,.4,0],[1.1,1.2,0],.05,ink);line(p,[.85,1.2,-.3],[.85,1.2,.3],.045,ink)}
  {const p=group(-9,1.4);mesa(p,1.65);B(p,1.65,1.2,.12,cream,0,1.72,-.32);B(p,1.42,.98,.06,dark,0,1.72,-.24);for(let i=0;i<3;i++){B(p,.22,.22+i*.18,.05,[coral,gold,teal][i],-.43+i*.4,1.45+(.22+i*.18)/2,-.19)}B(p,.5,.03,.3,cream,.25,.91,.08)}
  {const p=group(9,1.5);B(p,1.55,.25,.75,dark,0,.2,0);B(p,1.45,1.7,.12,purple,0,1.15,-.3);B(p,1.3,1.35,.05,glow(0xffd791),0,1.2,-.22);for(let j=0;j<2;j++){B(p,1.35,.08,.7,gold,0,.75+j*.65,0);for(let i=0;i<3;i++)paquete(p,-.4+i*.4,1+j*.65,0,[coral,teal,cream][i],.55)}B(p,1.55,.14,.8,purple,0,2.05,0)}
  // Cuatro escenas bajas en primer plano.
  {const p=group(-8,4.8);mesa(p,1.5);B(p,.75,.38,.52,purple,0,1.07,0);B(p,.55,.15,.04,glow(0xffdc88),0,1.16,.28);for(let i=0;i<3;i++)B(p,.08,.06,.05,gold,-.23+i*.2,1.02,.29)}
  {const p=group(8,5.6);B(p,.9,1.1,.7,coral,0,.57,0);B(p,1.1,.12,.85,purple,0,1.17,0);B(p,.63,.13,.05,ink,0,.91,.38);paquete(p,.07,1.38,0,gold,.7)}
  {const p=group(-6.5,7.5);B(p,.85,.12,.65,dark,0,.12,0);Y(p,.12,.95,gold,0,.6,0);B(p,1.3,.1,.12,purple,0,1.05,0);[-.52,.52].forEach(x=>{line(p,[x,1,0],[x,.72,0],.025,ink);Y(p,.32,.07,coral,x,.7,0)})}
  {const p=group(6.6,8);mesa(p,1.55);paquete(p,-.4,1.09,0,coral,.85);paquete(p,.3,1.09,0,gold,.85);B(p,.35,.06,.3,cream,0,.92,.25)}
  // Problemas: siluetas grandes, antes y después independientes.
  ['feria','pedidos','socios'].forEach(k=>{antes[k]=new THREE.Group();despues[k]=new THREE.Group();g.add(antes[k],despues[k]);despues[k].visible=false});
  function feria(p,ok){const a=new THREE.Group();a.position.set(-5,0,-.15);p.add(a);mesa(a,1.65);toldo(a,ok?teal:purple);for(let i=0;i<3;i++)paquete(a,-.5+i*.5,ok?1.08:.3,ok?0:.75,[gold,coral,teal][i],.85);if(ok)for(let i=0;i<3;i++)S(a,.13,glow(0xffdd91),-.55+i*.55,1.7,.45)}
  function pedidos(p,ok){const a=new THREE.Group();a.position.set(5,0,-.3);p.add(a);mesa(a);for(let i=0;i<3;i++){const q=paquete(a,-.55+i*.55,1.08,0,[coral,gold,teal][i],.9)}if(!ok){paquete(a,-.15,1.53,.05,purple,.9);paquete(a,.45,.25,.75,gold,.9)}else{B(a,1.65,.12,.6,teal,0,1.7,-.25);for(let i=0;i<3;i++)S(a,.13,glow(0xffe29b),-.5+i*.5,1.48,-.2)}}
  function socios(p,ok){const a=new THREE.Group();a.position.set(0,0,-5.4);p.add(a);B(a,2.9,2.3,.12,ok?teal:dark,0,1.4,.35);if(ok){B(a,2.45,.1,.12,cream,0,.75,.43);for(let i=0;i<4;i++)B(a,.35,.3+i*.32,.1,[coral,gold,purple,cream][i],-.9+i*.6,.94+i*.16,.45)}else{for(let i=0;i<6;i++)B(a,2.7,.07,.08,stone,0,.45+i*.35,.44);B(a,1.4,.12,.1,coral,0,2.65,.45)}}
  feria(antes.feria,false);feria(despues.feria,true);pedidos(antes.pedidos,false);pedidos(despues.pedidos,true);socios(antes.socios,false);socios(despues.socios,true);
  g.add(unir(fijo));['feria','pedidos','socios'].forEach(k=>[antes[k],despues[k]].forEach(p=>{const m=unir(p);p.clear();p.add(m)}));
  // Seis movimientos pequeños, en piezas separadas para no rehacer la geometría.
  const mov=[];for(let i=0;i<6;i++){const p=new THREE.Group();const s=S(p,.13,glow([gold,coral,teal][i%3]),0,0,0);const m=unir(p);m.position.set([-8.8,8.8,-9,9,-8,8][i],[2.25,2.25,2.25,1.55,1.4,1.7][i],[-5,-5,-2,1.5,4.8,5.6][i]);g.add(m);mov.push(m)}
  function anim(t,dt){if(typeof calm!=='undefined'&&calm)return;for(let i=0;i<mov.length;i++){mov[i].position.y=[2.25,2.25,2.25,1.55,1.4,1.7][i]+.08*Math.sin(t*(1+i*.12)+i);mov[i].rotation.y=.2*Math.sin(t*.8+i)}}
  return {g,at,obst,occ,npc,pistas,antes,despues,anim};
}


