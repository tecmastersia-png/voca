/* VOCA · Ingeniería civil: isla local, script clásico Three.js r128. */
function construirIngenieria(){
  const g=new THREE.Group(), fijo=new THREE.Group(), antes={}, despues={};
  const at={puente:[-5,2],rampa:[0,-4],cancha:[5,2]};
  const obst=[[-8.8,-4.5,.7],[8.5,-4.8,.65],[-9,5.8,.45],[9,5.8,.45],[-5,-8.4,1],[5,-8.5,.8]];
  const occ=[[-8.8,-4.5,.7,4.5],[8.5,-4.8,.7,3],[-5,-8.4,1,4.3],[5,-8.5,.8,3.5]];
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
  // Fusión lineal: dos materiales, respetando los colores de terreno y emisivos.
  function ingenieriaFusion(grupo){
    grupo.updateMatrixWorld(true);const inv=grupo.matrixWorld.clone().invert(),parts=[[],[]],count=[0,0];
    grupo.traverse(o=>{if(!o.isMesh)return;const e=o.material.userData.glow?1:0,geo=o.geometry,idx=geo.index,n=idx?idx.count:geo.attributes.position.count;parts[e].push({o,geo,idx,n,m:new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld)});count[e]+=n});
    const out=new THREE.Group();for(let e=0;e<2;e++){if(!count[e])continue;const pos=new Float32Array(count[e]*3),nor=new Float32Array(count[e]*3),col=new Float32Array(count[e]*3);let d=0;
      parts[e].forEach(q=>{const pa=q.geo.attributes.position,na=q.geo.attributes.normal,ca=q.geo.attributes.color,ix=q.idx&&q.idx.array,m=q.m.elements,nm=new THREE.Matrix3().getNormalMatrix(q.m).elements,c=q.o.material.color,neg=q.m.determinant()<0;
        for(let k=0;k<q.n;k++){const kk=neg?(k%3===1?k+1:k%3===2?k-1:k):k,j=ix?ix[kk]:kk,x=pa.getX(j),y=pa.getY(j),z=pa.getZ(j),nx=na.getX(j),ny=na.getY(j),nz=na.getZ(j);pos[d]=m[0]*x+m[4]*y+m[8]*z+m[12];pos[d+1]=m[1]*x+m[5]*y+m[9]*z+m[13];pos[d+2]=m[2]*x+m[6]*y+m[10]*z+m[14];nor[d]=nm[0]*nx+nm[3]*ny+nm[6]*nz;nor[d+1]=nm[1]*nx+nm[4]*ny+nm[7]*nz;nor[d+2]=nm[2]*nx+nm[5]*ny+nm[8]*nz;col[d]=ca?ca.getX(j):c.r;col[d+1]=ca?ca.getY(j):c.g;col[d+2]=ca?ca.getZ(j):c.b;d+=3}});
      const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.BufferAttribute(nor,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));const material=e?new THREE.MeshBasicMaterial({vertexColors:true}):new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8});const mesh=new THREE.Mesh(geo,material);mesh.castShadow=mesh.receiveShadow=!e;out.add(mesh)}return out;
  }
  fijo.add(terrain(11.75,6.5,0x6bc879,0x777c84));
  const camino=p=>{fijo.add(ribbon(p,1.55,0xc5a681,.045));fijo.add(ribbon(p,1.16,0xf8e5c1,.065))};
  camino([[0,11],[0,8.8],[0,6.1],[0,3.8],[0,0],[0,-4]]);camino([[0,5],[-2,4.8],[-3.8,3.4],[-5,2]]);camino([[0,5],[2,4.8],[3.8,3.4],[5,2]]);
  // Edificio abierto: estructura de obra, ventanas, andamio y terraza.
  B(fijo,9.3,.17,3.8,0xd9c9ad,0,.12,-7.2);B(fijo,9,3.8,.22,crema,0,2,-8.9);
  B(fijo,9.4,.2,4,0xd4d4c8,0,4.05,-7.1);B(fijo,9.5,.13,4.05,naranja,0,4.2,-7.1);
  [-4.4,4.4].forEach(x=>{B(fijo,.22,3.9,3.7,0xe8ded0,x,2.05,-7.05);B(fijo,.3,3.8,.3,gris,x,2,-5.25)});
  [-2.9,0,2.9].forEach(x=>{B(fijo,2.3,1.5,.07,oscuro,x,2.5,-8.75);B(fijo,2.08,1.28,.08,0x99dce3,x,2.5,-8.69);B(fijo,.07,1.3,.09,crema,x,2.5,-8.63);B(fijo,2.1,.06,.09,crema,x,2.5,-8.63)});
  B(fijo,9.1,.3,.35,amarillo,0,3.65,-5.25);B(fijo,3.8,.12,2.2,0xc6b9a4,0,.25,-6.2);
  // Mesa de planos: lámina técnica gráfica sin letras.
  B(fijo,2,.12,1.15,madera,-2.5,.95,-6.35);[-3.25,-1.75].forEach(x=>[-6.7,-6].forEach(z=>B(fijo,.09,.87,.09,oscuro,x,.5,z)));
  B(fijo,1.7,.025,.9,0xe4f7f2,-2.5,1.03,-6.35);for(let i=0;i<5;i++)B(fijo,1.25,.01,.018,cielo,-2.5,1.05,-6.69+i*.15);for(let i=0;i<4;i++)B(fijo,.018,.01,.65,cielo,-3.05+i*.35,1.05,-6.35);
  // Andamios en fachada lateral, diagonales y plataformas.
  [-4.2,-3.2].forEach(x=>[-5.35,-6.25].forEach(z=>P(fijo,[x,.1,z],[x,3.5,z],.035,oscuro)));
  [1,2.1,3.2].forEach(y=>{B(fijo,1.2,.08,1.05,madera,-3.7,y,-5.8);P(fijo,[-4.2,y,-5.3],[-3.2,y+.85,-5.3],.025,oscuro)});
  // Grúa torre: base, entramado, pluma, contrapeso y carga suspendida.
  B(fijo,1.2,.18,1.2,gris,-8.8,.12,-4.5);for(const x of [-9.12,-8.48])for(const z of [-4.82,-4.18])P(fijo,[x,.2,z],[x,6.3,z],.055,amarillo);
  for(let y=.5;y<6.2;y+=.65){P(fijo,[-9.12,y,-4.15],[-8.48,y+.6,-4.15],.025,amarillo);P(fijo,[-9.12,y,-4.84],[-8.48,y+.6,-4.84],.025,amarillo);P(fijo,[-9.12,y,-4.15],[-8.48,y,-4.15],.035,amarillo)}
  B(fijo,6.6,.18,.25,amarillo,-6.4,6.35,-4.5);B(fijo,1,.42,.7,gris,-9.8,6.18,-4.5);for(let x=-8.8;x< -3.2;x+=.6)P(fijo,[x,6.35,-4.5],[x+.6,6.85,-4.5],.025,amarillo);P(fijo,[-8.8,6.85,-4.5],[-3.2,6.35,-4.5],.035,amarillo);
  P(fijo,[-4.1,6.3,-4.5],[-4.1,4.65,-4.5],.018,oscuro);B(fijo,.75,.22,.65,gris,-4.1,4.48,-4.5);
  // Caseta y estantería de materiales ordenados.
  B(fijo,2.1,1.8,1.6,0xf4dfbf,7.8,.95,-6.2);B(fijo,2.3,.16,1.8,cielo,7.8,1.94,-6.2);B(fijo,.65,1.2,.05,oscuro,7.25,.72,-5.37);B(fijo,.62,.6,.06,0x9cdae1,8.2,1.2,-5.36);
  for(let i=0;i<4;i++)for(let j=0;j<2;j++)B(fijo,.48,.24,.7,i%2?0xbdb7a9:0xd5c3a8,6.2+i*.5,.18+j*.25,-8.2);
  // Excavadora genérica con orugas y brazo articulado.
  B(fijo,2.1,.35,1.25,oscuro,8.2,.34,-3.3);[-3.82,-2.78].forEach(z=>{B(fijo,2.15,.36,.25,oscuro,8.2,.28,z);for(let i=0;i<5;i++)Y(fijo,.14,.27,gris,7.45+i*.36,.28,z).rotation.x=Math.PI/2});
  B(fijo,1.5,.45,1.05,amarillo,8.2,.72,-3.3);B(fijo,.75,.85,.85,naranja,8.55,1.33,-3.3);B(fijo,.58,.5,.035,cielo,8.55,1.4,-2.86);
  P(fijo,[7.65,.95,-3.3],[6.65,2,-3.3],.13,amarillo);P(fijo,[6.65,2,-3.3],[6.05,.9,-3.3],.12,amarillo);B(fijo,.65,.23,.7,gris,5.86,.75,-3.3);
  // Mezcladora, con tambor inclinado y rueda.
  B(fijo,1.15,.18,.7,oscuro,-7.8,.32,-7);[-8.2,-7.4].forEach(x=>Y(fijo,.18,.16,oscuro,x,.18,-6.6).rotation.x=Math.PI/2);
  const tambor=Y(fijo,.48,.9,naranja,-7.8,1,-7);tambor.rotation.z=-.55;P(fijo,[-8.2,.4,-7],[-7.8,1,-7],.055,gris);P(fijo,[-7.4,.4,-7],[-7.8,1,-7],.055,gris);
  // Riachuelo visible bajo el puente.
  fijo.add(ribbon([[-9,-.4],[-7.3,.2],[-5,1],[-3,1.4],[-1.5,1.5]],1.15,0x59c7de,.08));
  // Teodolito sobre trípode y tubos apilados.
  [[-7.6,-1.9],[-8.2,-1.5],[-7.8,-1.15]].forEach(([x,z])=>P(fijo,[x,.08,z],[-7.85,1.15,-1.55],.035,amarillo));Y(fijo,.18,.14,oscuro,-7.85,1.2,-1.55);B(fijo,.55,.25,.25,amarillo,-7.85,1.42,-1.55);
  for(let i=0;i<4;i++)Y(fijo,.2,1.15,0x9ca9a4,7.5+i*.42,.23,-7.8).rotation.x=Math.PI/2;
  // Vegetación y mobiliario en los márgenes.
  [[-9,6],[-9.8,1],[-9.4,-7],[9.4,6],[9.7,.2],[9.4,-7],[-5.7,9.4],[5.7,9.4]].forEach(([x,z],i)=>{Y(fijo,.12,1,0x86664d,x,.5,z);S(fijo,.65,i%2?0x45a968:0x67c777,x,1.45,z);S(fijo,.46,0x89d787,x+.35,1.8,z+.1);S(fijo,.4,0x55b974,x-.4,1.5,z)});
  [[-8.8,7.5],[8.8,7.5],[-6.8,-8.6],[6.7,-8.8],[-9,3.7],[9,3.7]].forEach(([x,z],i)=>{S(fijo,.35,verde,x,.28,z);S(fijo,.23,0x88d78b,x+.27,.3,z+.1);S(fijo,.08,i%2?amarillo:crema,x,.6,z)});
  fijo.add(bench(-4.1,8.8,0),bench(4.1,8.8,0));
  // Conos, pilas de tablones y detalles de trabajo periféricos.
  [[-8.1,3.9],[8.3,3.9],[-6,-6.7],[6,-6.6]].forEach(([x,z])=>{B(fijo,.35,.05,.35,oscuro,x,.06,z);const o=me(G('ingenieria-cono',()=>new THREE.ConeGeometry(.16,.45,8)),naranja,x,.3,z);fijo.add(o);Y(fijo,.115,.06,crema,x,.27,z)});
  for(let i=0;i<4;i++)B(fijo,1.3,.1,.18,madera,-6.2,.14+i*.11,-8.7);
  // Taller de proyecto abierto: paneles de planos, muestras y estructura.
  B(fijo,2.25,1.45,.08,0x416b79,2.35,2.3,-8.53);
  B(fijo,2.04,1.25,.035,0xc1e9e8,2.35,2.3,-8.46);
  for(let i=0;i<6;i++)B(fijo,1.72,.025,.02,0x76b5c6,2.35,1.85+i*.18,-8.42);
  for(let i=0;i<5;i++)B(fijo,.025,.95,.02,0x76b5c6,1.65+i*.35,2.3,-8.42);
  B(fijo,1.6,.8,.03,crema,-.25,2.2,-8.47);
  for(let i=0;i<4;i++)B(fijo,1.25,.025,.02,cielo,-.25,1.96+i*.16,-8.43);
  [-2.8,0,2.8].forEach(x=>{B(fijo,.12,3.4,.14,0xc8c9bd,x,1.8,-8.4);B(fijo,.28,.12,.3,naranja,x,3.55,-8.35)});
  B(fijo,1.45,.1,.55,amarillo,2.8,.9,-6.3);[-.55,.55].forEach(dx=>B(fijo,.08,.8,.08,oscuro,2.8+dx,.5,-6.3));
  for(let i=0;i<4;i++)B(fijo,.25,.18,.3,[gris,naranja,cielo,amarillo][i],2.27+i*.35,1.05,-6.3);
  // Bancos de materiales, jardineras y mojones dejan despejada la plaza.
  [[-7.2,7.35],[7.2,7.35]].forEach(([x,z],i)=>{B(fijo,1.3,.22,.7,0xb79a7a,x,.15,z);B(fijo,1.15,.12,.55,0x63955f,x,.32,z);for(let j=0;j<5;j++){S(fijo,.14,0x5ebd77,x-.45+j*.22,.44,z);S(fijo,.055,j%2?amarillo:crema,x-.45+j*.22,.57,z)}});
  [[-6.8,-2.8],[6.9,-1.2]].forEach(([x,z],i)=>{B(fijo,1.05,.14,.7,madera,x,.16,z);for(let j=0;j<3;j++)B(fijo,.9,.1,.15,i?gris:0xd2b28a,x,.28+j*.11,z)});
  // Juntas y franjas de seguridad acompa?an la entrada al edificio.
  for(let i=0;i<7;i++){B(fijo,.55,.012,.025,0xd6bd9a,0,.085,5.8-i*.67);B(fijo,.18,.025,.32,i%2?oscuro:amarillo,-1.25+i*.4,.22,-5.05)}
  // Una carretilla y rollos de planos junto a la zona de trabajo.
  B(fijo,.8,.25,.55,naranja,6.2,.55,-6.3);P(fijo,[5.8,.45,-6.3],[6.65,.2,-6.3],.045,oscuro);Y(fijo,.18,.12,oscuro,6.62,.2,-6.3).rotation.x=Math.PI/2;
  for(let i=0;i<3;i++)Y(fijo,.11,.8,crema,-1.8,.22,-7.4+i*.24).rotation.z=Math.PI/2;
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
  const baliza=S(g,.11,glow(0xffdf87),-8.8,6.95,-4.5),agua=S(g,.09,glow(0xc3f4f3),-6.8,.15,.35);
  function ingenieriaAnim(t,dt){if(typeof calm!=='undefined'&&calm)return;baliza.scale.setScalar(.85+.15*Math.sin(t*1.8));agua.scale.setScalar(.8+.2*Math.sin(t*1.3))}
  return {g,at,obst,occ,npc,pistas,antes,despues,anim:ingenieriaAnim};
}
