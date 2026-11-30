/* VOCA Â· IngenierÃ­a civil: isla local, script clÃ¡sico Three.js r128. */
function construirIngenieria(){
  const g=new THREE.Group(), fijo=new THREE.Group(), antes={}, despues={};
  const at={puente:[-5,2],rampa:[0,-4],cancha:[5,2]};
  const obst=[[-9,-4.4,.65],[8.7,-4.3,.85],[-8.9,-1.6,.55],[8.8,-.9,.65],[-9,2.4,.48],[9,2.3,.55],[-8,7.1,.6],[8,7.1,.6],[-6.2,8.7,.4],[6.3,8.6,.4],[8,5.1,.3],[-5,-8,1.1],[-3.2,-8,.8],[3.2,-8,.8],[5,-8,1.1]];
  const occ=[[-9,-4.4,.65,6.2],[8.7,-4.3,.85,2.3],[-8.9,-1.6,.55,2.1],[8.8,-.9,.65,2.4]];
  const npc={puente:[[-6.9,2,Math.PI/2],[-5,3.9,Math.PI],[-3.1,2,-Math.PI/2]],rampa:[[-1.9,-4,Math.PI/2],[0,-2.1,Math.PI],[1.9,-4,-Math.PI/2]],cancha:[[3.1,2,Math.PI/2],[5,3.9,Math.PI],[6.9,2,-Math.PI/2]]};
  const pistas={puente:[[-7.5,4.4],[-5.8,-1.2],[-2.8,4.8]],rampa:[[-3.2,-4.7],[0,-7.2],[3.2,-4.7]],cancha:[[2.8,4.8],[5.8,-1.2],[7.5,4.4]]};
  const naranja=0xf47836, amarillo=0xffcf4b, cielo=0x68c9e2, oscuro=0x354f5c, crema=0xfff1d9, gris=0xb8b6aa, madera=0xc58d5a, verde=0x57b876;
  const cajaGeo=G('ingenieria-caja',()=>new THREE.BoxGeometry(1,1,1));
  const cilindroGeo=G('ingenieria-cilindro',()=>new THREE.CylinderGeometry(1,1,1,10));
  const esferaGeo=G('ingenieria-esfera',()=>new THREE.IcosahedronGeometry(1,1));
  const B=(p,w,h,d,c,x,y,z)=>{const o=me(cajaGeo,c,x,y,z);o.scale.set(w,h,d);p.add(o);return o};
  const Y=(p,r,h,c,x,y,z)=>{const o=me(cilindroGeo,c,x,y,z);o.scale.set(r,h,r);p.add(o);return o};
  const S=(p,r,c,x,y,z)=>{const o=me(esferaGeo,c,x,y,z);o.scale.setScalar(r);p.add(o);return o};
  const P=(p,a,b,r,c)=>{const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],len=Math.hypot(dx,dy,dz);const o=Y(p,r,len,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx/len,dy/len,dz/len));return o};
  // FusiÃ³n lineal: dos materiales, respetando los colores de terreno y emisivos.
  function ingenieriaFusion(grupo){
    grupo.updateMatrixWorld(true);const inv=grupo.matrixWorld.clone().invert(),parts=[[],[]],count=[0,0];
    grupo.traverse(o=>{if(!o.isMesh)return;const e=o.material.userData.glow?1:0,geo=o.geometry,idx=geo.index,n=idx?idx.count:geo.attributes.position.count;parts[e].push({o,geo,idx,n,m:new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld)});count[e]+=n});
    const out=new THREE.Group();for(let e=0;e<2;e++){if(!count[e])continue;const pos=new Float32Array(count[e]*3),nor=new Float32Array(count[e]*3),col=new Float32Array(count[e]*3);let d=0;
      parts[e].forEach(q=>{const pa=q.geo.attributes.position,na=q.geo.attributes.normal,ca=q.geo.attributes.color,ix=q.idx&&q.idx.array,m=q.m.elements,nm=new THREE.Matrix3().getNormalMatrix(q.m).elements,c=q.o.material.color,neg=q.m.determinant()<0;
        for(let k=0;k<q.n;k++){const kk=neg?(k%3===1?k+1:k%3===2?k-1:k):k,j=ix?ix[kk]:kk,x=pa.getX(j),y=pa.getY(j),z=pa.getZ(j),nx=na.getX(j),ny=na.getY(j),nz=na.getZ(j);pos[d]=m[0]*x+m[4]*y+m[8]*z+m[12];pos[d+1]=m[1]*x+m[5]*y+m[9]*z+m[13];pos[d+2]=m[2]*x+m[6]*y+m[10]*z+m[14];nor[d]=nm[0]*nx+nm[3]*ny+nm[6]*nz;nor[d+1]=nm[1]*nx+nm[4]*ny+nm[7]*nz;nor[d+2]=nm[2]*nx+nm[5]*ny+nm[8]*nz;col[d]=ca?ca.getX(j):c.r;col[d+1]=ca?ca.getY(j):c.g;col[d+2]=ca?ca.getZ(j):c.b;d+=3}});
      const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.BufferAttribute(nor,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));const material=e?new THREE.MeshBasicMaterial({vertexColors:true}):new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8});const mesh=new THREE.Mesh(geo,material);mesh.castShadow=mesh.receiveShadow=!e;out.add(mesh)}return out;
  }
  // Topograf?a, plaza de piedra y recorridos con doble borde.
  fijo.add(terrain(10.95,6.5,0x5cba70,0x6f7c80));
  const plaza=me(G('ingenieria-plaza',()=>new THREE.CircleGeometry(3.35,210,0,Math.PI*2)),0xc7bba5,0,.055,1.8);plaza.rotation.x=-Math.PI/2;fijo.add(plaza);
  const aroGeo=G('ingenieria-aro',()=>new THREE.TorusGeometry(1,.025,6,100));
  [1.45,2.35,3.25].forEach((r,i)=>{const o=me(aroGeo,i===1?naranja:0x7c8c8c,0,.08,1.8);o.rotation.x=Math.PI/2;o.scale.setScalar(r);fijo.add(o)});
  function camino(q){fijo.add(ribbon(q,1.75,0x687f84,.045),ribbon(q,1.53,0xe5cfaa,.06),ribbon(q,1.25,0xc8c1ae,.075))}
  camino([[0,10.8],[0,8],[0,5],[0,2],[0,-2],[0,-4.8]]);camino([[0,3],[-2,2.6],[-5,2]]);camino([[0,3],[2,2.6],[5,2]]);
  // Pavimento continuo subdividido: las juntas forman una trama de obra.
  const losaGeo=G('ingenieria-losetas',()=>{const q=new THREE.PlaneGeometry(5.3,4.2,145,145),a=q.attributes.position,c=[];for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),v=((Math.floor((x+3)*3)+Math.floor((y+3)*3))%2)?0.88:0.96;c.push(v,v*.97,v*.9)}q.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return q});
  const losa=me(losaGeo,0xc9c6b7,0,.08,1.5);losa.rotation.x=-Math.PI/2;fijo.add(losa);
  // Dos vol?menes de hormig?n, fachada acristalada y cubierta t?cnica.
  B(fijo,12.8,.25,3.5,0x7c8c8b,0,.14,-7.25);
  B(fijo,8.2,4.45,3.35,0xb8c7c3,-2.2,2.32,-7.25);B(fijo,4.4,3.7,3.35,0x24718b,4.05,1.95,-7.25);
  B(fijo,8.4,.2,3.55,0xf07831,-2.2,4.65,-7.25);B(fijo,4.6,.2,3.55,0xf8a038,4.05,3.88,-7.25);
  [-5.85,-3.7,-1.5,.7,2.8,5.0].forEach((x,i)=>{const h=i<4?2.45:2.05,y=i<4?2.35:2.05;B(fijo,1.87,h,.1,oscuro,x,y,-5.53);B(fijo,1.68,h-.2,.08,glow(i%2?0xffd18a:0x9be5ed),x,y,-5.45);B(fijo,.065,h-.15,.08,crema,x,y,-5.38);B(fijo,1.7,.065,.08,crema,x,y+.2,-5.37);B(fijo,1.9,.12,.65,i%2?amarillo:naranja,x,y+h/2+.22,-5.28)});
  [-6.3,1.95,6.3].forEach(x=>B(fijo,.22,3.8,.25,0xe7dfcf,x,1.95,-5.46));
  B(fijo,12.8,.2,.35,0x315e71,0,3.75,-5.42);B(fijo,7.8,.08,.16,glow(0xffb75e),-2.2,4.41,-5.32);
  for(let i=0;i<4;i++)B(fijo,4.5-i*.3,.13,.4,0xd1c5ad,0,.12+i*.13,-4.65-i*.3);
  for(let i=0;i<9;i++)B(fijo,.45,.15,.5,i%2?0x548698:0xe4a449,-5.2+i*.65,4.82,-7.6);
  // Casco tridimensional sobre comp?s abierto; cilindro semiesf?rico compartido.
  const cascoGeo=G('ingenieria-casco',()=>new THREE.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI/2));const casco=me(cascoGeo,amarillo,-2.3,4.82,-7.1);casco.scale.set(1.25,1.05,.85);fijo.add(casco);
  B(fijo,2.85,.12,1.9,0xf39826,-2.3,4.87,-7.05);B(fijo,.16,.8,.12,0xffd95a,-2.3,5.35,-6.27);
  P(fijo,[1.15,6.05,-6.8],[.25,4.9,-6.8],.09,0xffd05b);P(fijo,[1.15,6.05,-6.8],[2.05,4.9,-6.8],.09,0xffd05b);Y(fijo,.16,.16,oscuro,1.15,6.05,-6.8).rotation.x=Math.PI/2;
  // Gr?a, fuste triangulado y pluma giratoria.
  B(fijo,1.1,.18,1.1,gris,-9,.12,-4.4);
  [-.3,.3].forEach(dx=>[-.3,.3].forEach(dz=>P(fijo,[-9+dx,.2,-4.4+dz],[-9+dx,5.8,-4.4+dz],.055,amarillo)));
  for(let y=.4;y<5.8;y+=.55){P(fijo,[-9.3,y,-4.08],[-8.7,y+.53,-4.08],.027,amarillo);P(fijo,[-9.3,y,-4.72],[-8.7,y+.53,-4.72],.027,amarillo);P(fijo,[-9.3,y,-4.08],[-8.7,y,-4.08],.03,amarillo)}
  const craneParts=new THREE.Group();B(craneParts,5.1,.16,.22,amarillo,1.55,0,0);B(craneParts,1,.42,.7,oscuro,-.65,-.2,0);for(let x=0;x<3.7;x+=.55)P(craneParts,[x,.06,0],[x+.55,.55,0],.03,amarillo);P(craneParts,[0,.58,0],[3.8,.06,0],.035,amarillo);P(craneParts,[3.3,0,0],[3.3,-1.25,0],.025,oscuro);B(craneParts,.75,.22,.6,gris,3.3,-1.37,0);const grua=ingenieriaFusion(craneParts);grua.position.set(-9,5.95,-4.4);g.add(grua);
  // Excavadora con orugas y pala.
  B(fijo,2,.36,1.1,oscuro,8.7,.3,-4.3);[-4.8,-3.8].forEach(z=>{B(fijo,2,.32,.22,oscuro,8.7,.22,z);for(let i=0;i<5;i++)Y(fijo,.13,.23,gris,7.95+i*.36,.24,z).rotation.x=Math.PI/2});B(fijo,1.45,.48,.95,naranja,8.7,.72,-4.3);B(fijo,.75,.85,.83,amarillo,9.05,1.34,-4.3);B(fijo,.59,.52,.04,glow(0x95dfea),9.05,1.38,-3.87);P(fijo,[8.1,.95,-4.3],[7.35,1.95,-4.3],.13,amarillo);P(fijo,[7.35,1.95,-4.3],[6.8,.9,-4.3],.12,amarillo);B(fijo,.6,.24,.7,gris,6.65,.75,-4.3);
  // Andamio y torre de agua.
  [-9.4,-8.4].forEach(x=>[-2.1,-1.2].forEach(z=>P(fijo,[x,.1,z],[x,2.4,z],.045,oscuro)));[.8,1.7,2.35].forEach(y=>{B(fijo,1.15,.08,1,madera,-8.9,y,-1.65);P(fijo,[-9.4,y,-1.1],[-8.4,y+.55,-1.1],.035,naranja)});
  [8.35,9.25].forEach(x=>[-1.3,-.5].forEach(z=>P(fijo,[x,.1,z],[x,1.65,z],.06,oscuro)));Y(fijo,.65,1.05,0x438ba3,8.8,1.9,-.9);Y(fijo,.7,.12,amarillo,8.8,2.45,-.9);
  // Mezcladora animada, mesa de maqueta, teodolito, tuber?as y vigas.
  B(fijo,1.1,.18,.65,oscuro,-9,.3,2.4);[-9.35,-8.65].forEach(x=>Y(fijo,.17,.16,oscuro,x,.18,2.75).rotation.x=Math.PI/2);P(fijo,[-9.4,.35,2.4],[-9,1.1,2.4],.05,gris);P(fijo,[-8.6,.35,2.4],[-9,1.1,2.4],.05,gris);
  const drumParts=new THREE.Group();Y(drumParts,.48,.9,naranja,0,0,0);B(drumParts,.95,.12,.12,crema,0,0,0);const tambor=ingenieriaFusion(drumParts);tambor.position.set(-9,1.05,2.4);tambor.rotation.z=-.55;g.add(tambor);
  B(fijo,1.6,.14,1.05,madera,9,.8,2.3);[-.65,.65].forEach(dx=>[-.4,.4].forEach(dz=>B(fijo,.1,.8,.1,oscuro,9+dx,.4,2.3+dz)));for(let i=0;i<6;i++)B(fijo,.22,.25+(i%3)*.15,.25,[0xd1c8b4,0x478ba3,0xf18c3d][i%3],8.5+(i%3)*.45,1+(i%3)*.075,2.05+Math.floor(i/3)*.42);
  [[-8.35,6.75],[-7.65,6.75],[-8,7.5]].forEach(([x,z])=>P(fijo,[x,.08,z],[-8,1.15,7.05],.04,amarillo));Y(fijo,.19,.13,oscuro,-8,1.2,7.05);B(fijo,.6,.27,.28,amarillo,-8,1.42,7.05);Y(fijo,.13,.15,oscuro,-7.68,1.42,7.05).rotation.z=Math.PI/2;
  for(let i=0;i<4;i++)Y(fijo,.19,1.15,i%2?0x8aa5ab:0xc9d0c8,7.4+i*.37,.23,7.1).rotation.x=Math.PI/2;
  for(let i=0;i<4;i++)B(fijo,1.25,.12,.22,0x628398,6.3,.14+i*.13,8.6);
  for(let i=0;i<3;i++){B(fijo,.65,.09,.3,oscuro,-6.2+i*.25,.09+i*.12,8.7);B(fijo,.55,.08,.23,naranja,-6.2+i*.25,.18+i*.12,8.7)}
  // Agua del puente y se?ales de seguridad.
  fijo.add(ribbon([[-9,.4],[-7.2,.8],[-5,1],[-3,1.3]],1.2,0x45bdd3,.07));
  [[-9.5,4.7],[9.5,4.7],[6.6,6.9],[-7.4,8.5]].forEach(([x,z])=>{B(fijo,.38,.06,.38,oscuro,x,.08,z);const o=me(G('ingenieria-cono',()=>new THREE.ConeGeometry(.18,.48,12)),naranja,x,.35,z);fijo.add(o);Y(fijo,.125,.06,crema,x,.34,z)});
  B(fijo,1.35,.16,.1,amarillo,8,.8,5.1);[-.55,.55].forEach(dx=>P(fijo,[8+dx,.1,5.1],[8+dx,.85,5.1],.05,oscuro));
  g.add(ingenieriaFusion(fijo));
  ['puente','rampa','cancha'].forEach(k=>{antes[k]=new THREE.Group();despues[k]=new THREE.Group();despues[k].visible=false;g.add(antes[k],despues[k])});
  // Los tres cambios son conjuntos completos y visibles al alternar.
  function ingenieriaEstado(dest,fn){const p=new THREE.Group();fn(p);dest.add(ingenieriaFusion(p))}
  ingenieriaEstado(antes.puente,p=>{[-5.6,-4.4].forEach(x=>B(p,.13,.2,2.3,oscuro,x,.28,1));for(let i=0;i<7;i++){if(i===3||i===5)continue;const b=B(p,1.35,.1,.25,madera,-5,.42,.05+i*.32);if(i===2)b.rotation.y=.22}[-5.8,-4.2].forEach(x=>{P(p,[x,.08,.1],[x,1.2,.1],.045,oscuro);P(p,[x,.08,2],[x,1.2,2],.045,oscuro);P(p,[x,1,.1],[x,1,2],.045,naranja)});B(p,1.8,.14,.06,amarillo,-5,1.02,2.03)});
  ingenieriaEstado(despues.puente,p=>{B(p,1.5,.18,2.4,madera,-5,.4,1);for(let i=0;i<9;i++)B(p,1.48,.025,.025,crema,-5,.51,-.02+i*.25);[-5.8,-4.2].forEach(x=>{[0,1,2].forEach(z=>P(p,[x,.45,z],[x,1.35,z],.045,oscuro));P(p,[x,1.25,0],[x,1.25,2],.055,cielo);[0,2].forEach(z=>S(p,.1,glow(0xffe7a1),x,1.4,z))})});
  ingenieriaEstado(antes.rampa,p=>{for(let i=0;i<5;i++)B(p,2.1,.12,.33,gris,0,.12+i*.07,-4.8+i*.33);B(p,2.3,.12,.6,crema,0,.46,-3.2);const rueda=G('ingenieria-rueda-silla',()=>new THREE.TorusGeometry(.25,.045,6,16));[-.22,.22].forEach(x=>{const o=me(rueda,oscuro,.85+x,.29,-5.55);o.rotation.y=Math.PI/2;p.add(o)});B(p,.5,.08,.48,cielo,.85,.54,-5.55);B(p,.5,.48,.07,cielo,.85,.8,-5.77);P(p,[.6,.15,-5.22],[1.1,.15,-5.22],.03,oscuro);[-1.2,1.2].forEach(x=>P(p,[x,.1,-5.1],[x,.85,-3.5],.045,naranja))});
  ingenieriaEstado(despues.rampa,p=>{const r=B(p,2,.12,2.3,0xd2d1c3,0,.31,-4);r.rotation.x=-.12;[-1.1,1.1].forEach(x=>{P(p,[x,.7,-5],[x,.95,-3],.055,cielo);[-5,-4,-3].forEach((z,i)=>P(p,[x,.18+i*.12,z],[x,.7+i*.12,z],.04,oscuro))});B(p,2.1,.12,.5,crema,0,.45,-2.8)});
  function ingenieriaCancha(p,seca){B(p,2.8,.1,2.25,seca?0xe6a36b:0x8da69d,5,.12,2);[-1.2,1.2].forEach(dx=>B(p,.045,.018,2.05,crema,5+dx,.19,2));[-.96,.96].forEach(dz=>B(p,2.4,.018,.045,crema,5,.19,2+dz));B(p,.04,.02,2,crema,5,.2,2);if(seca){[-1.3,1.3].forEach(dx=>{B(p,.14,.04,2.3,oscuro,5+dx,.2,2);for(let j=0;j<9;j++)B(p,.12,.02,.035,gris,5+dx,.23,1.08+j*.23)})}else{[[-.6,-.4],[.55,.45],[.1,-.6]].forEach(([x,z],i)=>{const o=Y(p,.32+i*.06,.025,cielo,5+x,.205,2+z);o.scale.z=.55})}}
  ingenieriaEstado(antes.cancha,p=>ingenieriaCancha(p,false));ingenieriaEstado(despues.cancha,p=>ingenieriaCancha(p,true));
  const baliza=S(g,.12,glow(0xffc850),-9,6.2,-4.4), agua=S(g,.11,glow(0xb8f4f5),-6.8,.14,.65);
  const indicador=S(g,.11,glow(0xffbc51),8.8,2.55,-.9), reflejo=S(g,.09,glow(0xcaf6f6),-7.8,.14,.6);
  function ingenieriaAnim(t,dt){if(typeof calm!=='undefined'&&calm)return;grua.rotation.y=.18*Math.sin(t*.27);tambor.rotation.y=t*.8;baliza.scale.setScalar(.85+.15*Math.sin(t*1.8));agua.scale.setScalar(.8+.2*Math.sin(t*1.3));indicador.position.y=2.55+.08*Math.sin(t*1.5);indicador.scale.setScalar(.9+.1*Math.sin(t*2.1));reflejo.scale.setScalar(.85+.15*Math.sin(t*1.7+1))}
  return {g,at,obst,occ,npc,pistas,antes,despues,anim:ingenieriaAnim};
}

