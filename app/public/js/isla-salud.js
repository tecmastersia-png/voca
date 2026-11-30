/* VOCA: centro de salud de barrio. Script clásico, sin recursos externos. */
function construirSalud(){
  const g=new THREE.Group(), fijo=new THREE.Group();
  const at={campana:[-5,2],recreo:[5,2],turno:[0,-5]};
  const npc={campana:[[-6.85,1.24,1.18],[-5,4,Math.PI],[-3.15,1.24,-1.18]],recreo:[[3.15,1.24,1.18],[5,4,Math.PI],[6.85,1.24,-1.18]],turno:[[-1.85,-5.76,1.18],[0,-3,Math.PI],[1.85,-5.76,-1.18]]};
  const pistas={campana:[[-8,3.6],[-5,5.4],[-7.5,-.3]],recreo:[[8,3.6],[5,5.4],[7.5,-.3]],turno:[[-3,-3.3],[0,-8.4],[3,-3.3]]};
  const obst=[],occ=[],antes={},despues={};
  const crema=0xfff2dc,teal=0x31ac9f,menta=0x8ed9bc,coral=0xef806e,oscuro=0x34575b,oro=0xf4c966;
  const cube=G('salud-cubo',()=>new THREE.BoxGeometry(1,1,1));
  const esfera=G('salud-esfera',()=>new THREE.IcosahedronGeometry(1,1));
  const cilindro=G('salud-cilindro',()=>new THREE.CylinderGeometry(1,1,1,10));
  const aro=G('salud-aro',()=>new THREE.TorusGeometry(1,.10,5,16));
  const b=(p,w,h,d,c,x,y,z)=>{const o=me(cube,c,x,y,z);o.scale.set(w,h,d);p.add(o);return o};
  const s=(p,r,c,x,y,z)=>{const o=me(esfera,c,x,y,z);o.scale.setScalar(r);p.add(o);return o};
  const y=(p,r,h,c,x,yy,z)=>{const o=me(cilindro,c,x,yy,z);o.scale.set(r,h,r);p.add(o);return o};
  const linea=(p,a,q,r,c)=>{const v=new THREE.Vector3(q[0]-a[0],q[1]-a[1],q[2]-a[2]),o=y(p,r,v.length(),c,(a[0]+q[0])/2,(a[1]+q[1])/2,(a[2]+q[2])/2);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o};
  function saludHornear(grupo){
    grupo.updateMatrixWorld(true);const inv=grupo.matrixWorld.clone().invert(),listas=[[],[]],total=[0,0];
    grupo.traverse(o=>{if(!o.isMesh)return;const e=o.material.userData.glow?1:0,geo=o.geometry,idx=geo.index,n=idx?idx.count:geo.attributes.position.count;listas[e].push({o,geo,idx,n,m:new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld)});total[e]+=n});
    const out=new THREE.Group();
    for(let e=0;e<2;e++){if(!total[e])continue;const P=new Float32Array(total[e]*3),N=new Float32Array(total[e]*3),K=new Float32Array(total[e]*3);let d=0;
      listas[e].forEach(q=>{const a=q.geo.attributes.position.array,n=q.geo.attributes.normal.array,vc=q.geo.attributes.color,ca=vc&&vc.array,ix=q.idx&&q.idx.array,m=q.m.elements,nm=new THREE.Matrix3().getNormalMatrix(q.m).elements,c=q.o.material.color,neg=q.m.determinant()<0;
        for(let k=0;k<q.n;k++){const j=neg?(k%3===1?k+1:k%3===2?k-1:k):k,v=(ix?ix[j]:j)*3,x=a[v],y=a[v+1],z=a[v+2],nx=n[v],ny=n[v+1],nz=n[v+2];
          P[d]=m[0]*x+m[4]*y+m[8]*z+m[12];P[d+1]=m[1]*x+m[5]*y+m[9]*z+m[13];P[d+2]=m[2]*x+m[6]*y+m[10]*z+m[14];N[d]=nm[0]*nx+nm[3]*ny+nm[6]*nz;N[d+1]=nm[1]*nx+nm[4]*ny+nm[7]*nz;N[d+2]=nm[2]*nx+nm[5]*ny+nm[8]*nz;K[d]=ca?ca[v]:c.r;K[d+1]=ca?ca[v+1]:c.g;K[d+2]=ca?ca[v+2]:c.b;d+=3;
        }});
      const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));geo.setAttribute('normal',new THREE.BufferAttribute(N,3));geo.setAttribute('color',new THREE.BufferAttribute(K,3));const material=e?new THREE.MeshBasicMaterial({vertexColors:true}):new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8});const mesh=new THREE.Mesh(geo,material);mesh.castShadow=mesh.receiveShadow=!e;out.add(mesh);
    }return out;
  }
  const rueda=(p,x,yy,z,r)=>{const o=me(aro,oscuro,x,yy,z);o.scale.setScalar(r);p.add(o);const q=y(p,r*.3,.09,crema,x,yy,z);q.rotation.x=Math.PI/2};
  const camino=p=>fijo.add(ribbon(p,1.85,0xa98969,.05),ribbon(p,1.58,0xf9e6c7,.065),ribbon(p,1.30,0xd4b895,.08));
  fijo.add(terrain(10.95,5.7,0x72c877,0x698b82));
  camino([[0,10.8],[0,8],[0,5],[0,2],[0,-1],[0,-5]]);
  camino([[0,4.8],[-2,4.2],[-3.5,3],[-5,2]]);
  camino([[0,4.8],[2,4.2],[3.5,3],[5,2]]);
  [2.7,2.45,1.75,1.55].forEach((r,i)=>fijo.add(disc(r,[0xa8896b,0xf0ddc1,0xc0a283,0xf5e6cc][i],0,.2,.09+i*.035)));
  for(let i=0;i<32;i++){const a=i*Math.PI/16;let q=b(fijo,.35,.025,.12,i%2?crema:0xc8a88b,2.1*Math.cos(a),.24,.2+2.1*Math.sin(a));q.rotation.y=-a}
  // Dos tonos de césped, discretos y al nivel del suelo.
  [[-7,5],[7,-2],[-7,-2],[6,5]].forEach(([x,z],i)=>{let q=s(fijo,1,i%2?0x51b873:0x8ad68a,x,.01,z);q.scale.set(2,.02,1.3)});
  // Dos pabellones curvos y abiertos en torno a la atención comunitaria.
  b(fijo,13.4,.23,4.0,0xd6b895,0,.12,-7.15);
  b(fijo,12.9,3.05,.26,0x148c87,0,1.75,-8.95);
  [-6.35,6.35].forEach(x=>b(fijo,.25,3.1,3.8,0x087c79,x,1.75,-7.1));
  [-6.15,-3.15,0,3.15,6.15].forEach(x=>{y(fijo,.14,3.35,0xffe5be,x,1.88,-5.32);y(fijo,.24,.18,coral,x,3.61,-5.32)});
  // Frente fragmentado y ventanas: interior legible desde la cámara.
  [-4.8,4.8].forEach(x=>{b(fijo,2.35,1.65,.10,0x276a70,x,2.05,-8.76);b(fijo,2.12,1.42,.12,glow(0xb7e8d7),x,2.05,-8.68);[-.7,0,.7].forEach(dx=>b(fijo,.07,1.48,.12,crema,x+dx,2.05,-8.6));b(fijo,2.2,.07,.12,crema,x,2.05,-8.6)});
  b(fijo,2.25,2.4,.12,0x175e68,0,1.4,-8.74);[-.53,.53].forEach(x=>{b(fijo,.96,2.15,.08,0x81d4ca,x,1.45,-8.65);b(fijo,.04,2.12,.12,crema,x,1.45,-8.57)});
  [-4.2,4.2].forEach((x,i)=>{b(fijo,3.0,.72,.7,i?0xf17e65:0xf3bb58,x,2.8,-5.54);b(fijo,3.2,.12,.96,crema,x,3.2,-5.45);for(let j=0;j<6;j++)b(fijo,.48,.08,.84,j%2?crema:(i?coral:teal),x-1.25+j*.5,3.28,-5.42)});
  // Cornisa ondulada de dos alturas y pabellones con cubierta a cuatro aguas.
  [-3.25,3.25].forEach((x,i)=>{const h=i?3.48:3.82;b(fijo,6.55,.24,3.95,i?0x087b79:0x0c7777,x,h,-7.12);const roof=hip(6.8,.72,4.2,i?0x16a89c:0x008d88);roof.position.set(x,h+.11,-7.15);fijo.add(roof);b(fijo,6.72,.12,.33,crema,x,h+.18,-5.12);for(let j=0;j<4;j++)b(fijo,.75,.07,1.15,0x246d73,x-1.3+j*.85,h+.58,-7.2)});
  // Muebles interiores, plantas y luz cálida sin luces nuevas.
  [-4.7,4.65].forEach((x,i)=>{b(fijo,1.65,.12,.65,0xffdfad,x,.82,-7.8);[-.65,.65].forEach(dx=>b(fijo,.08,.8,.08,0x315e60,x+dx,.42,-7.8));for(let j=0;j<3;j++){y(fijo,.11,.32,[coral,teal,oro][j],x-.5+j*.5,1.06,-7.8);b(fijo,.17,.05,.17,crema,x-.5+j*.5,1.25,-7.8)};s(fijo,.13,glow(0xffdb91),x,3.4,-7.8)});
  [-2.3,2.3].forEach(x=>{y(fijo,.26,.42,coral,x,.22,-6.45);s(fijo,.35,0x5aba77,x,.68,-6.45);s(fijo,.21,0xa7dc8a,x+.13,.9,-6.45)});
  for(let i=0;i<3;i++)b(fijo,4.0,.12,1.05-i*.2,0xe6c39e,0,.09+i*.12,-5.05-i*.18);
  const rampa=b(fijo,2.35,.16,2.5,0xf2d9b6,4.3,.18,-4.7);rampa.rotation.x=-.08;
  [-1,1].forEach(k=>{linea(fijo,[4.3+k*1.15,.28,-3.6],[4.3+k*1.15,.58,-5.7],.05,teal);[-3.7,-5.5].forEach(z=>linea(fijo,[4.3+k*1.15,.12,z],[4.3+k*1.15,.56,z],.04,teal))});
  // Corazón tridimensional con trazo de pulso, sin emblema de cruz.
  const forma=G('salud-corazon',()=>{const q=new THREE.Shape();q.moveTo(0,-.9);q.bezierCurveTo(-.35,-.6,-1.12,-.15,-1.12,.48);q.bezierCurveTo(-1.12,1.22,-.25,1.35,0,.78);q.bezierCurveTo(.25,1.35,1.12,1.22,1.12,.48);q.bezierCurveTo(1.12,-.15,.35,-.6,0,-.9);return new THREE.ExtrudeGeometry(q,{depth:.24,bevelEnabled:true,bevelSize:.12,bevelThickness:.1,bevelSegments:3,curveSegments:16})});
  const cor=me(forma,coral,0,5,-5.6);fijo.add(cor);
  const pulso=[[-.82,5,-5.22],[-.42,5,-5.22],[-.22,5.35,-5.22],[0,4.7,-5.22],[.2,5.16,-5.22],[.4,5,-5.22],[.82,5,-5.22]];for(let i=0;i<pulso.length-1;i++)linea(fijo,pulso[i],pulso[i+1],.045,crema);
  // Elementos de la campaña y el patio, comunes a ambos estados.
  [-6.25,-3.75].forEach(x=>[-.35,.65].forEach(z=>b(fijo,.09,2.2,.09,oscuro,x,1.1,z)));
  b(fijo,2.9,.18,1.4,teal,-5,2.25,.15);b(fijo,3,.08,1.5,crema,-5,2.38,.15);
  b(fijo,1.2,.12,.65,crema,-5,.8,.1);[-.45,.45].forEach(dx=>b(fijo,.08,.8,.08,oscuro,-5+dx,.4,.1));
  b(fijo,.9,.9,.7,teal,5,.5,.15);b(fijo,1,.12,.8,crema,5,1,.15);linea(fijo,[4.9,1.05,.05],[4.9,1.4,.05],.05,oscuro);linea(fijo,[4.9,1.4,.05],[5.2,1.4,.05],.05,oscuro);
  b(fijo,2.3,1.5,.12,oscuro,0,2,-6.7);b(fijo,2.1,1.3,.07,crema,0,2,-6.6);
  const caja=(x,z,r,h)=>{obst.push([x,z,r]);occ.push([x,z,r,h])};
  // Ambulancia: volumen blanco, cabina y ruedas con centro visible.
  const amb=new THREE.Group();amb.position.set(-8.5,0,-4.3);fijo.add(amb);
  b(amb,3.2,.95,1.35,crema,0,.85,0);b(amb,1.9,1,1.3,crema,-.45,1.7,0);b(amb,.9,.65,.06,0x72cbd0,.92,1.65,.69);b(amb,1.7,.15,.06,coral,-.5,1.05,.7);b(amb,.6,.18,.35,coral,-.55,2.28,0);[-1.05,1.05].forEach(x=>[-.7,.7].forEach(z=>rueda(amb,x,.45,z,.45)));caja(-8.5,-4.3,1.25,2.4);
  // Consultorio móvil, con techo de lona y suministros.
  b(fijo,2.1,1.35,1.1,0xf4ba8f,8.4,.8,-4.4);b(fijo,2.3,.18,1.35,teal,8.4,1.55,-4.4);[-.85,.85].forEach(dx=>b(fijo,.09,1,.09,oscuro,8.4+dx,2.05,-4.4));b(fijo,2.45,.17,1.4,coral,8.4,2.55,-4.4);for(let i=0;i<4;i++)y(fijo,.12,.38,i%2?crema:menta,7.8+i*.4,1.82,-4.2);caja(8.4,-4.4,1.05,2.6);
  // Botiquín abierto: asa, bisagra y frascos visibles.
  b(fijo,1.8,1.35,.75,coral,-9, .8,-.9);b(fijo,1.5,1.05,.08,crema,-9,.8,-.48);b(fijo,1.5,.12,.12,teal,-9,.77,-.4);for(let i=0;i<3;i++)y(fijo,.13,.38,[teal,oro,coral][i],-9.48+i*.48,1,-.34);linea(fijo,[-9.45,1.5,-.9],[-9.45,1.85,-.9],.07,oscuro);linea(fijo,[-9.45,1.85,-.9],[-8.55,1.85,-.9],.07,oscuro);linea(fijo,[-8.55,1.85,-.9],[-8.55,1.5,-.9],.07,oscuro);caja(-9,-.9,.8,1.9);
  // Lavamanos con grifo y jabón.
  b(fijo,1.6,.9,.8,teal,9,.5,-1);b(fijo,1.8,.12,1,crema,9,1,-1);b(fijo,.85,.05,.55,0x74cdd1,9,1.08,-.9);linea(fijo,[9,1.05,-1.35],[9,1.55,-1.35],.06,oscuro);linea(fijo,[9,1.55,-1.35],[9.3,1.55,-1.15],.06,oscuro);y(fijo,.13,.4,coral,9.55,1.28,-1.1);caja(9,-1,.75,1.6);
  // Huerto medicinal elevado; hojas gruesas, sin árboles ni flores añadidos.
  b(fijo,2.3,.35,1.1,0xc77f5f,-9,.25,2);b(fijo,2.05,.1,.9,0x73583e,-9,.48,2);const hoja=G('salud-hoja',()=>new THREE.IcosahedronGeometry(1,6));for(let i=0;i<6;i++){let x=-9.8+i*.32;let q=me(hoja,i%2?0x75cc77:0x39a86b,x,.66,2);q.scale.set(.22,.32,.2);fijo.add(q)}caja(-9,2,.75,1);
  // Balanza de salud con plataforma y dial.
  b(fijo,1.15,.17,.85,crema,9,.15,2);b(fijo,.23,1.6,.24,teal,9,.98,1.75);b(fijo,.9,.7,.22,crema,9,1.85,1.75);let dial=y(fijo,.29,.05,oscuro,9,1.85,1.9);dial.rotation.x=Math.PI/2;linea(fijo,[9,1.85,1.95],[9.14,2.02,1.95],.025,coral);caja(9,2,.55,2.2);
  // Camilla baja con colchón y ruedas.
  b(fijo,2.2,.14,.85,oscuro,-6.3,.62,7.3);b(fijo,2,.2,.8,menta,-6.3,.8,7.3);b(fijo,.45,.18,.76,crema,-7.02,.98,7.3);[-7.1,-5.5].forEach(x=>[-.3,.3].forEach(z=>{b(fijo,.08,.55,.08,oscuro,x,.32,7.3+z);rueda(fijo,x,.12,7.3+z,.13)}));caja(-6.3,7.3,.65,1.05);
  // Silla de ruedas con respaldo, aros y reposapiés.
  [-.55,.55].forEach(dx=>rueda(fijo,6.9+dx,.48,6.9,.48));b(fijo,.9,.12,.7,teal,6.9,.65,6.9);b(fijo,.9,.65,.12,coral,6.9,1,6.55);linea(fijo,[6.5,.58,7.1],[6.45,.25,7.5],.05,oscuro);linea(fijo,[7.3,.58,7.1],[7.35,.25,7.5],.05,oscuro);caja(6.9,6.9,.6,1.4);
  // Bicicleta de visita con cuadro triangular.
  [-.75,.75].forEach(dx=>rueda(fijo,-8+dx,.5,4.6,.48));[[-8.75,.5,4.6],[-8,1.15,4.6],[-7.25,.5,4.6],[-8.25,.5,4.6],[-8,1.15,4.6]].forEach((q,i,a)=>{if(i<a.length-1)linea(fijo,q,a[i+1],.045,coral)});linea(fijo,[-8.25,.5,4.6],[-8.5,1.2,4.6],.045,oscuro);b(fijo,.4,.08,.18,oscuro,-8.5,1.24,4.6);caja(-8,4.6,.55,1.3);
  // Banca y parasol bajo, junto a dispensador de agua.
  b(fijo,1.7,.13,.55,0xc18d65,8,.5,4.6);b(fijo,1.7,.45,.1,0xc18d65,8,.8,4.35);[-.65,.65].forEach(dx=>b(fijo,.08,.5,.3,oscuro,8+dx,.25,4.6));b(fijo,1.8,.1,.95,menta,8,1.4,4.55);[-.75,.75].forEach(dx=>b(fijo,.06,1.3,.06,oscuro,8+dx,.7,4.55));caja(8,4.6,.55,1.5);
  b(fijo,.75,1.15,.65,teal,5.4,.65,8.6);b(fijo,.56,.48,.54,0x9ce1e0,5.4,1.32,8.6);b(fijo,.17,.1,.15,coral,5.4,.95,8.96);caja(5.4,8.6,.4,1.56);
  // Detalle facetado en objetos reales: frascos y cojines, sin discos flotantes.
  for(let i=0;i<26;i++){const q=me(hoja,[0xb9e8d1,0xffdbb0,0x8fd6c5][i%3],-5.9+(i%8)*.25,1.08+Math.floor(i/8)*.13,-7.7);q.scale.set(.09,.12,.09);fijo.add(q)}
  g.add(saludHornear(fijo));
  ['campana','recreo','turno'].forEach(k=>{antes[k]=new THREE.Group();despues[k]=new THREE.Group();despues[k].visible=false;g.add(antes[k],despues[k])});
  // Campaña: mesa desabastecida frente a materiales organizados.
  [-5.65,-5,-4.35].forEach((x,i)=>{let q=b(antes.campana,.4,.18,.3,0xb8a691,x,.98,.1);q.rotation.z=(i-1)*.3;y(despues.campana,.16,.55,[coral,menta,oro][i],x,1.13,.1);b(despues.campana,.22,.09,.22,crema,x,1.45,.1)});
  // Recreo: fuente vacía frente a agua y cubierta protectora.
  b(antes.recreo,.75,.05,.55,0xb7a68c,5,1.08,.15);b(despues.recreo,.75,.05,.55,0x5fc5de,5,1.08,.15);[4,6].forEach(x=>[-.5,.8].forEach(z=>b(despues.recreo,.07,2.1,.07,oscuro,x,1.1,z)));b(despues.recreo,2.3,.14,1.65,menta,5,2.18,.15);
  // Turnos: fichas dispersas frente a filas ordenadas y señal luminosa.
  [[-.7,2.3],[.3,2.2],[-.2,1.7],[.7,1.8]].forEach(([x,h],i)=>{let q=b(antes.turno,.52,.25,.04,i%2?oro:coral,x,h,-6.5);q.rotation.z=(i%2?1:-1)*.35});[-.7,0,.7].forEach(x=>[1.65,2,2.35].forEach((h,i)=>b(despues.turno,.5,.22,.04,[teal,menta,coral][i],x,h,-6.5)));s(antes.turno,.18,coral,1,2.6,-6.45);s(despues.turno,.18,glow(0x83ef9e),1,2.6,-6.45);
  Object.values(antes).concat(Object.values(despues)).forEach(q=>{const baked=saludHornear(q);q.clear();q.add(baked)});
  // Seis movimientos pequeños, todos vinculados a objetos reconocibles.
  const mov=[];for(let i=0;i<6;i++){let q=new THREE.Group();g.add(q);mov.push(q)}
  const baliza=s(mov[0],.13,glow(0xffd188),-9.05,2.38,-4.3);s(mov[1],.1,glow(0x8ae7e2),9.3,1.35,-1.15);
  let aguja=b(mov[2],.04,.3,.05,coral,9,1.98,1.97);let gota=s(mov[3],.1,0x5fc5de,5.4,.8,8.98);
  let hojaMov=s(mov[4],.17,0x8ee39b,-9,.98,2);hojaMov.scale.set(.6,1.3,.6);
  let latido=s(mov[5],.1,glow(0xffe9d4),0,5,-5.15);
  function saludAnim(t,dt){if(typeof calm!=='undefined'&&calm)return;baliza.scale.setScalar(.13*(.9+.1*Math.sin(t*2)));mov[1].position.y=.06*Math.sin(t*1.4);aguja.rotation.z=.08*Math.sin(t);gota.position.y=.08*Math.sin(t*1.8);hojaMov.rotation.z=.15*Math.sin(t*.8);latido.scale.setScalar(.1*(.85+.15*(1+Math.sin(t*2))*.5))}
  return {g,at,obst,occ,npc,pistas,antes,despues,anim:saludAnim};
}

