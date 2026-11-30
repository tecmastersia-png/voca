/* Isla de DiseÃ±o GrÃ¡fico: taller y galerÃ­a al aire libre. */
function construirArte(){
  const g=new THREE.Group(), fijo=new THREE.Group(), antes={}, despues={};
  const at={panaderia:[-5,2],cartel:[5,2],mural:[0,-5]};
  const obst=[[-5,.65,.7],[5,.65,.45],[0,-6.5,.65],[-7,-6.5,.65],[7,-6.5,.65],[-9,-1,.45],[9,-1,.45],[-9,6,.4],[9,6,.4]];
  const occ=[[-5,.65,.7,2.6],[5,.65,.45,2.8],[0,-6.5,.65,3],[-7,-6.5,.65,3],[7,-6.5,.65,3]];
  const npc={panaderia:[[-6.8,2,Math.PI/2],[-5,3.8,Math.PI],[-3.2,2,-Math.PI/2]],cartel:[[3.2,2,Math.PI/2],[5,3.8,Math.PI],[6.8,2,-Math.PI/2]],mural:[[-1.8,-5,Math.PI/2],[0,-3.2,Math.PI],[1.8,-5,-Math.PI/2]]};
  const pistas={panaderia:[[-7.2,4.2],[-5,5.3],[-2.8,4.2]],cartel:[[2.8,4.2],[5,5.3],[7.2,4.2]],mural:[[-2.2,-2.8],[0,-1.7],[2.2,-2.8]]};
  const blanco=0xfffbef, tinta=0x27344c, rosa=0xee3d95, amarillo=0xffcf42, azul=0x54cbe1, lima=0xa9db45, gris=0xb9c1c2;
  const geo=G('arte-cubo',()=>new THREE.BoxGeometry(1,1,1));
  // Copia lineal a buffers tipados, evitando miles de objetos temporales.
  function arteHornear(grupo){
    grupo.updateMatrixWorld(true);const inv=grupo.matrixWorld.clone().invert(), piezas=[[],[]],total=[0,0];
    grupo.traverse(o=>{if(!o.isMesh)return;const e=o.material.userData.glow?1:0,geo=o.geometry,idx=geo.index,n=idx?idx.count:geo.attributes.position.count; piezas[e].push({o,geo,idx,n,m:new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld)});total[e]+=n});
    const out=new THREE.Group();
    for(let e=0;e<2;e++){if(!total[e])continue;const p=new Float32Array(total[e]*3),n=new Float32Array(total[e]*3),c=new Float32Array(total[e]*3);let d=0;
      piezas[e].forEach(q=>{const a=q.geo.attributes.position.array,b=q.geo.attributes.normal.array,vc=q.geo.attributes.color,ca=vc&&vc.array,ix=q.idx&&q.idx.array,m=q.m.elements,nm=new THREE.Matrix3().getNormalMatrix(q.m).elements,col=q.o.material.color,neg=q.m.determinant()<0;
        for(let k=0;k<q.n;k++){const j=neg?(k%3===1?k+1:k%3===2?k-1:k):k,v=(ix?ix[j]:j)*3,x=a[v],y=a[v+1],z=a[v+2],nx=b[v],ny=b[v+1],nz=b[v+2];p[d]=m[0]*x+m[4]*y+m[8]*z+m[12];p[d+1]=m[1]*x+m[5]*y+m[9]*z+m[13];p[d+2]=m[2]*x+m[6]*y+m[10]*z+m[14];n[d]=nm[0]*nx+nm[3]*ny+nm[6]*nz;n[d+1]=nm[1]*nx+nm[4]*ny+nm[7]*nz;n[d+2]=nm[2]*nx+nm[5]*ny+nm[8]*nz;c[d]=ca?ca[v]:col.r;c[d+1]=ca?ca[v+1]:col.g;c[d+2]=ca?ca[v+2]:col.b;d+=3}});
      const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.BufferAttribute(p,3));b.setAttribute('normal',new THREE.BufferAttribute(n,3));b.setAttribute('color',new THREE.BufferAttribute(c,3));const material=e?new THREE.MeshBasicMaterial({vertexColors:true}):new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8});const o=new THREE.Mesh(b,material);o.castShadow=o.receiveShadow=!e;out.add(o)}return out;
  }
  const B=(p,w,h,d,c,x,y,z)=>{const o=me(geo,c,x,y,z);o.scale.set(w,h,d);p.add(o);return o};
  const D=(p,r,h,c,x,y,z)=>{const o=cyl(r,r,h,c,x,y,z,12);p.add(o);return o};
  const S=(p,r,c,x,y,z)=>{const o=me(G('arte-esfera',()=>new THREE.IcosahedronGeometry(1,1)),c,x,y,z);o.scale.setScalar(r);p.add(o);return o};
  const palo=(p,a,b,r,c)=>{const v=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const o=D(p,r,v.length(),c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o};
  const panel=(p,x,y,z,w,h,c)=>B(p,w,h,.08,c,x,y,z);
  const circulo=(p,x,y,z,r,c)=>{const o=D(p,r,.04,c,x,y,z);o.rotation.x=Math.PI/2;return o};
  const composicion=(p,x,y,z,s)=>{panel(p,x,y,z,1.2*s,.9*s,blanco);circulo(p,x-.22*s,y+.08*s,z+.06,.24*s,rosa);const q=panel(p,x+.23*s,y-.1*s,z+.07,.38*s,.34*s,azul);q.rotation.z=.35;panel(p,x+.14*s,y+.29*s,z+.08,.42*s,.07*s,amarillo)};
  fijo.add(terrain(11.7,6.8,0x70c65c,0x747d9c));
  const camino=p=>{fijo.add(ribbon(p,1.65,0xe4a0bf,.065),ribbon(p,1.25,0xffefd6,.08))};
  camino([[0,11],[0,8],[0,5.6],[0,2],[0,-1],[0,-5]]);
  camino([[0,5.8],[-2,5.1],[-3.8,3.5],[-5,2]]);camino([[0,5.8],[2,5.1],[3.8,3.5],[5,2]]);
  // El edificio abre sus mesas hacia la plaza; una cubierta liviana marca su perfil.
  B(fijo,13,.18,3.8,0xe8dfd2,0,.1,-7.25);
  B(fijo,13,3.7,.22,blanco,0,1.95,-9);
  B(fijo,13.4,.28,4.1,blanco,0,4,-7.1);
  B(fijo,13.5,.18,.3,rosa,0,4.16,-5.12);
  [-6.3,0,6.3].forEach(x=>{B(fijo,.22,3.9,.22,azul,x,2,-5.25);B(fijo,.48,.16,.48,amarillo,x,3.92,-5.25)});
  for(let i=0;i<7;i++){const x=-5.55+i*1.85;panel(fijo,x,2.65,-8.84,1.35,1.4,i%2?0xe3f7f3:0xc2edf1);B(fijo,.06,1.4,.07,blanco,x,2.65,-8.77);B(fijo,1.35,.06,.07,blanco,x,2.65,-8.77)}
  B(fijo,4.3,.13,1.1,amarillo,-3.65,1,-7.3);[-5.4,-1.9].forEach(x=>B(fijo,.12,.9,.12,tinta,x,.53,-7.3));
  // Prensa de serigrafÃ­a con marco, bisagra y tinta.
  B(fijo,2,.18,1.15,azul,-3.7,1.15,-7.1);const marco=B(fijo,1.45,.12,.9,rosa,-3.7,1.5,-7.25);marco.rotation.x=-.32;
  B(fijo,1.16,.04,.66,0xf9d9e9,-3.7,1.58,-7.15);[-4.5,-2.9].forEach(x=>B(fijo,.1,.45,.1,tinta,x,1.35,-7.65));
  for(let i=0;i<4;i++)D(fijo,.13,.26,[rosa,amarillo,azul,lima][i],-5.2+i*.37,1.25,-6.7);
  // Estantes, papeles, cortadora y muestras en la pared.
  B(fijo,4,.12,.75,azul,3.3,.95,-7.5);[1.5,5.1].forEach(x=>B(fijo,.1,.85,.1,tinta,x,.5,-7.5));
  for(let i=0;i<6;i++){B(fijo,.55,.035,.65,[blanco,amarillo,rosa,azul][i%4],2.1+i*.35,1.05+i*.04,-7.4)}
  B(fijo,1.1,.15,.7,tinta,4.35,1.14,-7.4);B(fijo,.8,.06,.5,blanco,4.35,1.25,-7.35);
  [-5.4,-3.4,2,4].forEach((x,i)=>composicion(fijo,x,2.6,-8.68,1.05));
  // Rueda cromÃ¡tica de gran tamaÃ±o, visible sobre la galerÃ­a.
  const rueda=new THREE.Group();rueda.position.set(0,3,-5.08);const cols=[rosa,0xf67a4f,amarillo,lima,0x39bf91,azul,0x777bda,0xc65ac5];
  for(let i=0;i<8;i++){const a=i*Math.PI/4;const q=B(rueda,.27,.75,.08,cols[i],Math.sin(a)*.46,Math.cos(a)*.46,0);q.rotation.z=-a}circulo(rueda,0,0,.08,.23,blanco);fijo.add(rueda);
  // PanaderÃ­a: volumen comÃºn, sus dos identidades cambian por estado.
  B(fijo,2.4,1.8,1,blanco,-5,.96,.2);B(fijo,2.65,.15,1.2,amarillo,-5,1.9,.2);
  B(fijo,.65,1.12,.08,0xa8e2e6,-5.68,.65,.75);B(fijo,1.1,.65,.08,0xa8e2e6,-4.65,1,.75);
  for(let i=0;i<5;i++)B(fijo,.51,.12,.9,i%2?blanco:rosa,-6.02+i*.51,2,.65);
  // SeÃ±al de ruta: soporte fijo, paneles variables.
  B(fijo,.14,2.5,.14,tinta,5,1.3,.65);D(fijo,.32,.12,azul,5,.1,.65);
  // Muro y sus montantes, compartidos por ambas versiones.
  B(fijo,3.8,2.4,.22,gris,0,1.3,-6.5);[-1.95,1.95].forEach(x=>B(fijo,.16,2.65,.25,blanco,x,1.4,-6.5));
  ['panaderia','cartel','mural'].forEach(k=>{antes[k]=new THREE.Group();despues[k]=new THREE.Group();g.add(antes[k],despues[k]);despues[k].visible=false});
  // Dos rÃ³tulos parecidos y un gesto de confusiÃ³n, sin texto.
  [-5.63,-4.37].forEach(x=>{panel(antes.panaderia,x,1.55,.79,1,.35,0xdabda5);circulo(antes.panaderia,x,1.55,.85,.12,0xcba88e)});
  circulo(antes.panaderia,-5,2.5,.72,.12,amarillo);B(antes.panaderia,.08,.22,.08,amarillo,-5,2.7,.72);
  panel(despues.panaderia,-5,1.55,.8,2.2,.48,rosa);circulo(despues.panaderia,-5.55,1.55,.87,.18,amarillo);panel(despues.panaderia,-4.75,1.55,.87,.55,.2,blanco);panel(despues.panaderia,-4.15,1.55,.87,.25,.25,azul);
  const flecha=(p,x,y,z,c,direccion)=>{B(p,.75,.12,.06,c,x,y,z);const o=B(p,.31,.12,.06,c,x+direccion*.31,y+.1,z);o.rotation.z=-direccion*.7;const q=B(p,.31,.12,.06,c,x+direccion*.31,y-.1,z);q.rotation.z=direccion*.7};
  panel(antes.cartel,5,2.05,.76,1.6,.8,0xe4ddce);flecha(antes.cartel,5,2.2,.83,rosa,1);flecha(antes.cartel,5,1.9,.84,azul,-1);
  panel(despues.cartel,5,2.05,.76,1.6,.8,0x4abf8d);flecha(despues.cartel,5,2.05,.83,blanco,1);circulo(despues.cartel,5,2.64,.76,.14,glow(0xffe88a));
  [-1.5,1.5].forEach(x=>{B(antes.mural,.09,2.3,.09,tinta,x,1.15,-6.25);});[.55,1.15,1.8].forEach(y=>B(antes.mural,3.2,.08,.12,tinta,0,y,-6.25));
  [-.8,-.4,0,.4,.8].forEach((x,i)=>D(antes.mural,.14,.25,[gris,blanco,rosa,azul,amarillo][i],x,.17,-6.02));
  panel(despues.mural,0,1.3,-6.35,3.55,2.15,blanco);circulo(despues.mural,-.85,1.65,-6.28,.52,rosa);circulo(despues.mural,.68,1.05,-6.27,.58,azul);const forma=panel(despues.mural,.7,1.8,-6.2,.8,.65,amarillo);forma.rotation.z=.45;panel(despues.mural,-.65,.68,-6.19,1.1,.2,lima);
  // Caballetes, carteles tendidos, esculturas y cabina fotogrÃ¡fica.
  [[-8,-4],[8,-4],[-8,3.5],[8,3.5]].forEach(([x,z],i)=>{palo(fijo,[x-.45,.05,z],[x,1.9,z],.045,tinta);palo(fijo,[x+.45,.05,z],[x,1.9,z],.045,tinta);palo(fijo,[x,1.5,z],[x,0,z-.6],.04,tinta);composicion(fijo,x,1.2,z+.09,.75)});
  [[-8.2,6],[8.2,6]].forEach(([x,z],i)=>{B(fijo,1.4,.15,1,blanco,x,.13,z);D(fijo,.3,1.1,i?rosa:azul,x,.72,z);const s=S(fijo,.48,i?amarillo:lima,x,1.5,z);s.scale.y=1.3});
  [-1,1].forEach(side=>{const x=side*8.9;palo(fijo,[x,0,-1],[x,2.7,-1],.06,azul);palo(fijo,[x,0,2],[x,2.7,2],.06,azul);palo(fijo,[x,2.6,-1],[x,2.6,2],.025,tinta);for(let i=0;i<3;i++){const z=-.6+i*.95;const p=B(fijo,.05,.76,.65,[rosa,amarillo,blanco][i],x,2.1,z);B(fijo,.06,.12,.38,[blanco,azul,rosa][i],x+side*.04,2.15,z)}});
  B(fijo,1.8,2.5,1.2,azul,7.5,1.3,-6.5);B(fijo,1.5,1.9,.08,tinta,7.5,1.28,-5.85);B(fijo,1.3,.15,.12,amarillo,7.5,2.42,-5.78);circulo(fijo,7.5,1.6,-5.76,.33,0xc8f3f1);circulo(fijo,7.5,1.6,-5.7,.19,tinta);
  // Carrito de pinturas y piezas dispersas en la periferia.
  B(fijo,1,.55,.65,rosa,-7,.55,-6.5);B(fijo,1.15,.12,.8,blanco,-7,.88,-6.5);[-7.37,-6.63].forEach(x=>[-6.8,-6.2].forEach(z=>S(fijo,.12,tinta,x,.15,z)));for(let i=0;i<4;i++)D(fijo,.11,.23,cols[i*2],-7.4+i*.26,1.06,-6.5);
  [[-9,-7],[9,-7],[-10,0],[10,0],[-9,7],[9,7],[-5,9.7],[5,9.7]].forEach(([x,z],i)=>{D(fijo,.15,1.15,0x946543,x,.57,z);S(fijo,.67,i%2?0x42af76:0x87cf63,x,1.65,z);S(fijo,.42,i%2?0x86d46f:0xa8dc77,x+.4,1.8,z);S(fijo,.35,0x5cbb6d,x-.4,1.65,z)});
  [[-6,8], [6,8],[-9,-2.7],[9,-2.7]].forEach(([x,z])=>{fijo.add(bench(x,z,0));S(fijo,.32,0x4bb777,x+1,.3,z)});
  [[-7,5.5],[7,5.5],[-3,9],[3,9],[-9,-5],[9,-5]].forEach(([x,z],i)=>{S(fijo,.35,0x50b96e,x,.25,z);S(fijo,.12,cols[i],x,.55,z)});
  // Muestras de papel y macizos bajos dan ritmo al césped sin cerrar la plaza.
  [[-7.1,7.4],[7.1,7.4],[-8,-5.1],[8,-5.1]].forEach(([x,z],i)=>{const o=B(fijo,1.45,.025,.8,blanco,x,.07,z);o.rotation.y=i*.35;const q=B(fijo,.46,.035,.32,cols[i*2],x,.09,z);q.rotation.y=.35+i*.35;D(fijo,.16,.035,cols[(i*2+2)%8],x+.4,.1,z+.15)});
  for(let i=0;i<36;i++){const a=i*2.4,r=8.5+(i%3)*.48,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.hypot(x,z-7)<1.8)continue;const q=B(fijo,.06,.13,.06,i%4?0x76c65d:amarillo,x,.1,z);q.rotation.z=(i%3-1)*.25}
  // Retrato ficticio de una clienta que duda ante los rótulos similares.
  D(antes.panaderia,.14,.6,0x34455d,-4.05,.36,.35);D(antes.panaderia,.2,.7,azul,-4.05,1,.35);S(antes.panaderia,.22,0xc99472,-4.05,1.52,.35);S(antes.panaderia,.23,tinta,-4.05,1.69,.31);palo(antes.panaderia,[-4.05,1.25,.35],[-4.35,1.53,.35],.065,0xc99472);
  // Un solo bloque fijo y estados independientes reducen llamadas de dibujo.
  g.add(arteHornear(fijo));Object.keys(antes).forEach(k=>{const a=arteHornear(antes[k]),d=arteHornear(despues[k]);antes[k].clear();despues[k].clear();antes[k].add(a);despues[k].add(d)});
  const movil=new THREE.Group();movil.position.set(-7,1.25,-6.5);const pincel=B(movil,.06,.65,.06,amarillo,0,0,0);pincel.rotation.z=.2;g.add(movil);
  function anim(t,dt){if(typeof calm!=='undefined'&&calm)return;movil.rotation.z=.12*Math.sin(t*1.2)}
  return {g,at,obst,occ,npc,pistas,antes,despues,anim};
}

