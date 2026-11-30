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
  const rueda=(p,x,yy,z,r)=>{const o=me(aro,oscuro,x,yy,z);o.scale.setScalar(r);p.add(o);y(p,r*.21,.08,crema,x,yy,z).rotation.x=Math.PI/2};
  const arbol=(x,z,t)=>{y(fijo,.12,1.25,0x916847,x,.64,z);s(fijo,.78,t?0x56b98a:0x61bd72,x,1.75,z);s(fijo,.55,0x83d695,x+.4,1.65,z);s(fijo,.5,0x91dca1,x-.4,1.75,z);obst.push([x,z,.3]);occ.push([x,z,.7,2.5])};
  const banco=(x,z)=>{b(fijo,1.15,.12,.45,0xc99569,x,.48,z);b(fijo,1.15,.5,.1,0xc99569,x,.78,z-.18);[-.45,.45].forEach(dx=>b(fijo,.09,.45,.35,oscuro,x+dx,.23,z))};
  const camino=p=>{fijo.add(ribbon(p,1.65,0xd4b895,.045),ribbon(p,1.25,crema,.06))};
  fijo.add(terrain(11.7,5.7,0x72c877,0x698b82));
  camino([[0,11],[0,8.8],[0,6.5],[0,3.7],[0,0],[0,-5]]);
  camino([[0,5.6],[-2,4.8],[-3.5,3.5],[-5,2]]);
  camino([[0,5.6],[2,4.8],[3.5,3.5],[5,2]]);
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
  [-3.25,3.25].forEach((x,i)=>{b(fijo,6.55,.24,3.95,i?0x087b79:0x0c7777,x,3.82,-7.12);const roof=hip(6.8,.72,4.2,i?0x16a89c:0x008d88);roof.position.set(x,3.93,-7.15);fijo.add(roof);b(fijo,6.72,.12,.33,crema,x,4,-5.12);for(let j=0;j<4;j++)b(fijo,.75,.07,1.15,0x246d73,x-1.3+j*.85,4.4,-7.2)});
  b(fijo,2.2,.82,.18,0xf9d46d,0,4.22,-5.02);y(fijo,.35,.09,teal,0,4.24,-4.89).rotation.x=Math.PI/2;b(fijo,.42,.12,.07,crema,0,4.24,-4.79);b(fijo,.12,.42,.07,crema,0,4.24,-4.78);
  // Muebles interiores, plantas y luz cálida sin luces nuevas.
  [-4.7,4.65].forEach((x,i)=>{b(fijo,1.65,.12,.65,0xffdfad,x,.82,-7.8);[-.65,.65].forEach(dx=>b(fijo,.08,.8,.08,0x315e60,x+dx,.42,-7.8));for(let j=0;j<3;j++){y(fijo,.11,.32,[coral,teal,oro][j],x-.5+j*.5,1.06,-7.8);b(fijo,.17,.05,.17,crema,x-.5+j*.5,1.25,-7.8)};s(fijo,.13,glow(0xffdb91),x,3.4,-7.8)});
  [-2.3,2.3].forEach(x=>{y(fijo,.26,.42,coral,x,.22,-6.45);s(fijo,.35,0x5aba77,x,.68,-6.45);s(fijo,.21,0xa7dc8a,x+.13,.9,-6.45)});
  for(let i=0;i<3;i++)b(fijo,4.0,.12,1.05-i*.2,0xe6c39e,0,.09+i*.12,-5.05-i*.18);
  const rampa=b(fijo,2.35,.16,2.5,0xf2d9b6,4.3,.18,-4.7);rampa.rotation.x=-.08;
  [-1,1].forEach(k=>{linea(fijo,[4.3+k*1.15,.28,-3.6],[4.3+k*1.15,.58,-5.7],.05,teal);[-3.7,-5.5].forEach(z=>linea(fijo,[4.3+k*1.15,.12,z],[4.3+k*1.15,.56,z],.04,teal))});
  // Campaña: estructura común y muebles visibles en ambos estados.
  [-6.3,-3.7].forEach(x=>[-.35,.65].forEach(z=>b(fijo,.09,2.25,.09,oscuro,x,1.15,z)));
  b(fijo,3,.2,1.5,teal,-5,2.35,.15);b(fijo,3.15,.09,1.6,crema,-5,2.49,.15);
  b(fijo,1.15,.1,.55,crema,-5,.8,.15);[-.45,.45].forEach(dx=>b(fijo,.07,.8,.07,oscuro,-5+dx,.4,.15));
  // Patio escolar con bebedero.
  b(fijo,2.5,.08,2,0xeecfa9,5,.06,.1);b(fijo,.8,.9,.6,teal,5,.5,.15);b(fijo,.92,.12,.72,crema,5,1,.15);
  linea(fijo,[4.9,1.05,.15],[4.9,1.35,.15],.045,oscuro);linea(fijo,[4.9,1.35,.15],[5.12,1.35,.15],.045,oscuro);
  // Módulo de atención con camilla y pizarra sin texto.
  b(fijo,2.1,1.3,.1,crema,0,2,-6.65);b(fijo,1.9,1.1,.05,0xd3e7db,0,2,-6.56);
  b(fijo,1.8,.16,.75,crema,0,.75,-5.05);b(fijo,1.3,.12,.65,0xb0dfd2,.15,.89,-5.05);b(fijo,.34,.18,.6,0xffffff,-.7,.96,-5.05);
  [-.72,.72].forEach(x=>[-.25,.25].forEach(z=>b(fijo,.08,.68,.08,oscuro,x,.38,-5.05+z)));
  // Ambulancia genérica en el borde, sin marcas ni logotipos.
  const amb=new THREE.Group();amb.position.set(-8,0,-4.4);
  b(amb,2.35,.8,1.05,crema,0,.8,0);b(amb,1.55,.75,1,crema,-.25,1.5,0);b(amb,.52,.43,.035,0xa4dbdc,.46,1.52,.52);b(amb,1.15,.1,.035,coral,-.38,1,.54);
  [-.75,.75].forEach(x=>[-.56,.56].forEach(z=>rueda(amb,x,.42,z,.3)));b(amb,.4,.12,.3,coral,-.3,1.94,0);amb.scale.setScalar(1.4);b(amb,.65,.36,.035,0x87c7cf,.95,1.4,.53);b(amb,.9,.08,.04,teal,-.3,.85,.56);b(amb,.15,.13,.12,oscuro,1.12,1.45,.62);s(amb,.09,glow(0xffd489),1.2,.78,.48);fijo.add(amb);obst.push([-8,-4.4,1.15]);occ.push([-8,-4.4,1.15,2]);
  // Invernadero y huerto, con plantas reconocibles.
  b(fijo,2.4,.12,1.7,0xd7ba98,8,.1,-4.5);[-1,1].forEach(dx=>[-1,1].forEach(dz=>b(fijo,.07,1.8,.07,teal,8+dx*1.1,.95,-4.5+dz*.75)));
  b(fijo,2.35,.08,1.6,0xb9e7d7,8,1.87,-4.5);[-.75,0,.75].forEach(dx=>{b(fijo,.5,.18,1.2,0x9b7150,8+dx,.3,-4.5);[-.35,0,.35].forEach(dz=>{s(fijo,.17,0x54b86f,8+dx,.53,-4.5+dz);s(fijo,.1,0xa7df86,8+dx+.08,.65,-4.5+dz)})});obst.push([8,-4.5,1.2]);
  // Bancas de espera, maceteros y bicicletas en el perímetro.
  [[-8,5.8],[8,5.8],[-7,-7],[7,-7]].forEach(q=>banco(...q));
  [[-9,0],[9,0],[-6,8.4],[6,8.4],[-9,-7],[9,-7]].forEach((q,i)=>arbol(q[0],q[1],i%2));
  [[-8,7.3],[8,7.3],[-5,-8.8],[5,-8.8]].forEach(([x,z])=>{y(fijo,.28,.32,coral,x,.18,z);s(fijo,.34,0x61be85,x,.53,z);s(fijo,.17,0xf6d678,x+.1,.77,z)});
  [-8.6,-7.5].forEach(x=>rueda(fijo,x,.5,4.55,.43));
  [[-8.6,.5,4.55],[-8.1,1.12,4.55],[-7.5,.5,4.55],[-8.35,.5,4.55],[-8.1,1.12,4.55]].forEach((q,i,a)=>{if(i<a.length-1)linea(fijo,q,a[i+1],.035,coral)});
  linea(fijo,[-8.35,.5,4.55],[-8.55,1.18,4.55],.035,coral);b(fijo,.35,.08,.14,oscuro,-8.55,1.22,4.55);
  // Mesas de educación y botiquín, sin escritura.
  b(fijo,1.3,.1,.7,0xd7aa7f,-8,.85,-1.5);[-.5,.5].forEach(dx=>b(fijo,.08,.8,.08,oscuro,-8+dx,.4,-1.5));
  [-.35,0,.35].forEach((dx,i)=>{y(fijo,.09,.25,[teal,coral,oro][i],-8+dx,1.03,-1.5);b(fijo,.12,.05,.12,crema,-8+dx,1.18,-1.5)});
  // Pequeños grupos vegetales dejan despejada la plaza y la entrada.
  [[-9,2],[-9,8],[9,2],[9,8],[-6,-9],[6,-9]].forEach(([x,z])=>{s(fijo,.38,0x55b77b,x,.32,z);s(fijo,.25,0x82d895,x+.28,.28,z+.12);s(fijo,.08,oro,x,.65,z)});
  // Jardines de entrada: hierbas, flores y bancos para acompañantes.
  [-1,1].forEach(lado=>{
    const x=lado*4.1,z=8.45;
    b(fijo,2.6,.17,1.05,0xd29677,x,.13,z);
    b(fijo,2.4,.09,.86,0x8c7255,x,.25,z);
    for(let i=0;i<5;i++){
      const xx=x-1+i*.5;
      linea(fijo,[xx,.3,z],[xx,.67+(i%2)*.12,z],.025,0x438d5d);
      s(fijo,.16,i%2?0x84d99b:0x5fbd77,xx,.54,z);
      s(fijo,.075,[coral,oro,crema][i%3],xx,.73+(i%2)*.12,z);
    }
    banco(lado*6.8,7.5);
  });
  // Mantas y cestas para una jornada comunitaria al aire libre.
  [[-7.8,-2.6],[7.8,-2.6]].forEach(([x,z],i)=>{
    b(fijo,1.25,.035,.8,i?0xf3c88d:0xa3ded0,x,.06,z);
    b(fijo,.46,.25,.32,0xc58d64,x,.2,z);
    b(fijo,.34,.07,.2,crema,x,.36,z);
  });
  // Plaza de piedra, juntas y anillos; no se levantan sobre la circulación.
  fijo.add(disc(2.45,0xcfae88,0,.15,.047),disc(2.25,0xf2ddba,0,.15,.052),disc(1.72,0xe4c49c,0,.15,.057),disc(1.58,0xf3dfbd,0,.15,.062));
  for(let i=0;i<32;i++){let a=i*Math.PI*2/32;let q=b(fijo,.31,.025,.14,i%2?0xf8e6c9:0xd7b692,2.03*Math.cos(a),.075,.15+2.03*Math.sin(a));q.rotation.y=-a}
  for(let i=0;i<7;i++)for(let j=0;j<3;j++)b(fijo,.42,.018,.26,(i+j)%2?0xf8e7c8:0xe4c5a0,-1.3+i*.44,.084,5.8+j*.3);
  // Islas de césped de dos tonos y bordes ajardinados.
  [[-8.9,6.8],[8.9,7],[-9,-2.5],[9,-2.5],[-4.4,9.3],[4.5,9.2]].forEach(([x,z],i)=>{const patch=s(fijo,1,i%2?0x42aa6a:0x99d978,x,.035,z);patch.scale.set(1.5,.045,.72)});
  // Jardín medicinal con bancal, regadera y panel de muestras.
  b(fijo,2.1,.24,.86,0xc57959,-8.15,.16,-2.4);b(fijo,1.9,.08,.68,0x755e43,-8.15,.31,-2.4);
  for(let i=0;i<6;i++){const x=-8.9+i*.3;s(fijo,.22,i%2?0x7dd36c:0x3da96a,x,.48,-2.4);s(fijo,.08,i%2?oro:coral,x,.68,-2.4)}
  // Estación de lavado y mesa de preparación.
  b(fijo,1.65,.78,.7,0x1da99c,8.35,.46,-1.8);b(fijo,1.75,.12,.8,crema,8.35,.9,-1.8);b(fijo,.55,.04,.38,0x75cdd2,8.35,1,-1.8);linea(fijo,[8.3,1,-2.1],[8.3,1.4,-2.1],.045,oscuro);linea(fijo,[8.3,1.4,-2.1],[8.48,1.4,-2.1],.045,oscuro);
  // Quiosco de prevención, expositor y cestas de suministros.
  b(fijo,1.5,.9,.75,0xe6a076,-8.8,.5,.1);b(fijo,1.7,.15,.95,teal,-8.8,1.05,.1);[-.65,.65].forEach(dx=>b(fijo,.09,1.25,.09,oscuro,-8.8+dx,1.65,.1));b(fijo,1.8,.17,1,coral,-8.8,2.3,.1);for(let i=0;i<4;i++)y(fijo,.09,.34,[oro,teal,crema,coral][i],-9.3+i*.33,1.28,.15);
  // Sala de espera exterior, sombrilla, libros y maceteros.
  b(fijo,2.4,.12,1.65,0xe9c99f,8.45,.07,4.4);banco(8.1,4.15);banco(8.9,4.9);y(fijo,.055,2.25,oscuro,9.15,1.12,4.1);const sombrilla=y(fijo,1,.14,teal,9.15,2.24,4.1);sombrilla.scale.z=.8;
  // Cartelera comunitaria gráfica y dos cajas de material.
  b(fijo,1.8,1.35,.12,0x087b79,-8.5,1.5,2.4);b(fijo,1.58,1.15,.08,0xffe4b8,-8.5,1.5,2.48);for(let i=0;i<5;i++){let q=b(fijo,.28,.3,.03,[coral,teal,oro][i%3],-9.1+i*.3,1.55+(i%2)*.22,2.55);q.rotation.z=(i%2-.5)*.25}[-8.8,-8.25].forEach(x=>b(fijo,.48,.35,.42,0xbf805c,x,.2,2.6));
  // Puesto de vacunación ficticio: nevera y bandeja de materiales.
  b(fijo,.85,.95,.7,crema,7.65,.53,-6.65);b(fijo,.9,.12,.75,coral,7.65,1.06,-6.65);b(fijo,1.1,.1,.65,0xe7b184,8.65,.85,-6.7);for(let i=0;i<4;i++)y(fijo,.08,.3,i%2?menta:crema,8.25+i*.25,1.05,-6.7);
  // Agua decorativa, flores, suelo y pequeñas piedras.
  [[-7.2,8.5],[7.4,8.8],[-9,-5.6],[9,2.5]].forEach(([x,z],i)=>{const q=disc(.5,0x6bcbd0,x,z,.07);q.scale.set(1.4,1,.55);fijo.add(q);b(fijo,.4,.015,.04,crema,x,.11,z)});
  [[-8.7,8.6],[8.6,8.6],[-9.7,-.8],[9.7,-.7],[-5.2,-9.2],[5.4,-9.2],[-3.3,9.5],[3.2,9.6]].forEach(([x,z],i)=>{for(let j=0;j<5;j++){let a=j*2.1;s(fijo,.18,0x65c676,x+Math.cos(a)*.26,.2,z+Math.sin(a)*.2);s(fijo,.075,[coral,oro,crema][(i+j)%3],x+Math.cos(a)*.27,.38,z+Math.sin(a)*.2)}});
  // Copas detalladas y flores: aportan volumen en varios planos.
  const follaje=G('salud-follaje',()=>new THREE.IcosahedronGeometry(1,2));
  [[-9,0],[9,0],[-6,8.4],[6,8.4],[-9,-7],[9,-7]].forEach(([x,z],i)=>{for(let j=0;j<16;j++){const a=j*2.4, r=.22+(j%4)*.13;const o=me(follaje,[0x299c69,0x45b977,0x82d58b,0x4ab383][(i+j)%4],x+Math.cos(a)*r,1.55+(j%5)*.21,z+Math.sin(a)*r);o.scale.setScalar(.24+(j%3)*.06);fijo.add(o)}});
  // Faroles, bicicletas de visita y señalización sin texto.
  [[-7.2,6.6],[7.2,6.6],[-8.8,-3.8],[8.8,-3.8]].forEach(([x,z])=>{y(fijo,.07,2.1,oscuro,x,1.05,z);s(fijo,.18,glow(0xffdf8f),x,2.22,z);y(fijo,.2,.07,teal,x,2.4,z)});
  [-.6,.6].forEach(dx=>rueda(fijo,7.8+dx,.5,7.4,.48));linea(fijo,[7.2,.5,7.4],[7.75,1.12,7.4],.04,teal);linea(fijo,[7.75,1.12,7.4],[8.4,.5,7.4],.04,teal);linea(fijo,[8.4,.5,7.4],[7.55,.5,7.4],.04,teal);linea(fijo,[7.55,.5,7.4],[7.75,1.12,7.4],.04,teal);
  g.add(saludHornear(fijo));
  ['campana','recreo','turno'].forEach(k=>{antes[k]=new THREE.Group();despues[k]=new THREE.Group();despues[k].visible=false;g.add(antes[k],despues[k])});
  // Fila desordenada frente a sillas vacías; después, señalizadores alineados.
  const silla=(p,x,z,ang)=>{const q=new THREE.Group();b(q,.5,.09,.48,coral,0,.42,0);b(q,.5,.45,.07,coral,0,.7,-.2);[-.2,.2].forEach(dx=>[-.18,.18].forEach(dz=>b(q,.05,.4,.05,oscuro,dx,.2,dz)));q.position.set(x,0,z);q.rotation.y=ang;p.add(q)};
  silla(antes.campana,-6.1,.95,.35);silla(antes.campana,-4.1,.85,-.4);
  [[-5.8,1.1],[-4.8,1.45],[-4.2,.95]].forEach(([x,z],i)=>{y(antes.campana,.13,.08,oro,x,.08,z);b(antes.campana,.18,.04,.45,coral,x,.14,z).rotation.y=i*.7});
  [-5.7,-5,-4.3].forEach(x=>{y(despues.campana,.12,.06,menta,x,.09,1.05);b(despues.campana,.1,.03,.38,teal,x,.14,1.05)});
  for(let i=0;i<7;i++){const x=-6.25+i*.42;s(despues.campana,.08,glow(i%2?0xffdd8d:0xffaaa0),x,2.3,1);const flag=b(despues.campana,.22,.22,.025,i%2?coral:oro,x,2.08,1);flag.rotation.z=Math.PI/4}
  // Agua y sombra solo aparecen al resolver el recreo.
  [4,6].forEach(x=>[-.6,1].forEach(z=>b(despues.recreo,.07,2.15,.07,oscuro,x,1.1,z)));
  b(despues.recreo,2.4,.14,1.95,menta,5,2.25,.2);b(despues.recreo,2.5,.07,2.05,crema,5,2.36,.2);
  b(antes.recreo,.65,.03,.45,0xb9ad97,5,1.08,.15);b(despues.recreo,.65,.03,.45,0x76cce1,5,1.08,.15);s(despues.recreo,.09,0x76cce1,5.13,1.18,.15);
  [[-.65,2.25],[.3,2.15],[-.2,1.78],[.65,1.8]].forEach(([x,yy],i)=>{const q=b(antes.turno,.42,.18,.03,[coral,oro,menta][i%3],x,yy,-6.51);q.rotation.z=(i%2?1:-1)*.28});
  [-.65,0,.65].forEach(x=>[1.8,2.12,2.4].forEach((yy,i)=>b(despues.turno,.4,.12,.03,[menta,crema,teal][i],x,yy,-6.5)));
  s(antes.turno,.11,coral,1,2.65,-6.45);s(despues.turno,.11,glow(0x83ef9e),1,2.65,-6.45);
  Object.values(antes).concat(Object.values(despues)).forEach(q=>{const baked=bake(q);q.clear();q.add(baked)});
  // Cometas flotantes y guirnalda: movimientos suaves, sin luces nuevas.
  const cometas=new THREE.Group();[[7,4.2,3.2,coral],[-7,4.6,2.3,oro]].forEach(([x,yy,z,c])=>{const q=b(cometas,.55,.55,.04,c,x,yy,z);q.rotation.z=Math.PI/4;linea(cometas,[x,yy-.35,z],[x+.15,yy-1.05,z],.018,crema);s(cometas,.07,menta,x+.15,yy-.85,z)});g.add(cometas);
  const latido=s(g,.09,glow(0xbaf2db),-5,2.55,.2);
  const saludMoviles=[];
  [[-9.4,2.7,coral],[9.5,3.1,oro],[-7.7,3.1,teal],[7.8,3.5,coral]].forEach(([x,h,c],i)=>{const o=s(g,.15,glow(c),x,h,-3.4+i*2.4);saludMoviles.push(o)});
  function saludAnim(t,dt){if(typeof calm!=='undefined'&&calm)return;cometas.position.y=.07*Math.sin(t*.8);cometas.rotation.y=.025*Math.sin(t*.55);latido.scale.setScalar(.85+.15*(1+Math.sin(t*2))*.5);saludMoviles.forEach((o,i)=>{o.position.y=(i%2?3.1:2.7)+.09*Math.sin(t*.8+i);o.scale.setScalar(.85+.15*Math.sin(t*1.2+i))})}
  return {g,at,obst,occ,npc,pistas,antes,despues,anim:saludAnim};
}
