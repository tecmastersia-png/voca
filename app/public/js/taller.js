/* Isla de Mecatrónica Automotriz: geometría local, sin dependencias externas. */
function arbolTaller(...args){const n=occ.length;const arbol=tree(...args);occ.length=n;arbol.traverse(o=>{if(o.isMesh&&o.geometry.type==='IcosahedronGeometry')o.geometry=G('taller-copa',()=>new THREE.IcosahedronGeometry(1,1))});return arbol}
function construirTaller(){
  const g=new THREE.Group(), fijo=new THREE.Group();
  const at={mototaxi:[-5,3],bus:[0,-5],carga:[5,3]};
  const obst=[[-5,1.7,1.35],[0,-7.4,1.7],[5,1.5,.65],[-4,-4.8,1.8],[3,-5.5,.75],[-7,-5.4,.65],[-8,0,.25],[8,0,.25],[-7.5,6.5,.3],[7.5,6.5,.3]];
  const occ=[[-5,1.7,1.35,2.7],[0,-7.4,1.7,2.7],[5,1.5,.7,2.1],[-4,-4.8,1.8,3.2],[3,-5.5,.8,1.8],[-7,-5.4,.7,2.1],[-8,0,.3,2.4],[8,0,.3,2.4]];
  const npc={mototaxi:[[-6.8,3.7,1.2],[-5,5,3.14],[-3.2,3.8,-1.2]],bus:[[-2,-4.7,1.4],[0,-3,3.14],[2,-4.5,-1.3]],carga:[[3.2,3.9,1.2],[5,5,3.14],[6.8,3.9,-1.2]]};
  const pistas={mototaxi:[[-7,4.9],[-3.4,5.4],[-6.8,1.8]],bus:[[-2.2,-2.8],[1.9,-2.5],[2,-6.8]],carga:[[3,5.6],[6.8,5.2],[7,1.8]]};
  const antes={},despues={};
  const ink=0x30465a, cream=0xfff3d9, teal=0x36b5a2, coral=0xf27d62, yellow=0xf5bf55;
  const B=(p,w,h,d,c,x,y,z,r)=>{
    // Los detalles finos usan una sola geometr?a compartida; las formas principales mantienen bisel.
    let o;if(Math.min(w,h,d)<.06 && w*h*d<.015){o=me(G('taller-detalle',()=>new THREE.BoxGeometry(1,1,1)),c,x,y,z);o.scale.set(w,h,d)}else {o=me(rbox(1,1,1,.12),c,x,y,z);o.scale.set(w,h,d)}
    p.add(o);return o;
  };
  const Y=(p,a,b,h,c,x,y,z,n)=>{const o=cyl(a,b,h,c,x,y,z,n||12);p.add(o);return o};
  const S=(p,r,c,x,y,z)=>{const o=sph(r,c,x,y,z,10);p.add(o);return o};
  const T=(r,t,c,x,y,z)=>me(G(['taller-aro',r,t],()=>new THREE.TorusGeometry(r,t,6,20)),c,x,y,z);
  const wheel=(p,x,y,z,r)=>{
    const tire=Y(p,r,r,.2,ink,x,y,z,24);tire.rotation.x=Math.PI/2;
    const side=z<0?-1:1, face=z+side*.105;
    const rim=Y(p,r*.67,r*.67,.025,0xc2d4d1,x,y,face,20);rim.rotation.x=Math.PI/2;
    const inset=Y(p,r*.49,r*.49,.03,0x536d78,x,y,face+side*.02,20);inset.rotation.x=Math.PI/2;
    const ring=T(r*.57,r*.055,cream,x,y,face+side*.04);p.add(ring);
    for(let i=0;i<5;i++){const a=i*Math.PI*2/5,o=B(p,r*.53,.035,.035,0xe4ece4,x+Math.cos(a)*r*.25,y+Math.sin(a)*r*.25,face+side*.04,.012);o.rotation.z=a}
    const hub=S(p,r*.12,yellow,x,y,face+side*.065);
  };
  const pipe=(p,a,b,r,c)=>{const v=new THREE.Vector3().subVectors(new THREE.Vector3(...b),new THREE.Vector3(...a));const o=Y(p,r,r,v.length(),c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,8);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o};
  const curve=(p,points,r,color,segments=24)=>{
    const path=new THREE.CatmullRomCurve3(points.map(q=>new THREE.Vector3(...q)));
    const o=me(new THREE.TubeGeometry(path,segments,r,8,false),color);p.add(o);return o;
  };
  // Uni?n lineal para el bloque grande: evita clonar y desindexar cada pieza.
  // Los estados peque?os y el veh?culo m?vil usan el bake compartido de base3d.
  function hornear(grupo){
    grupo.updateMatrixWorld(true);
    const inv=grupo.matrixWorld.clone().invert(), piezas=[[],[]],totales=[0,0];
    grupo.traverse(o=>{if(!o.isMesh)return;const e=o.material.userData.glow?1:0;
      const geo=o.geometry, idx=geo.index, n=idx?idx.count:geo.attributes.position.count;
      piezas[e].push({o,geo,idx,n,m:new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld)});totales[e]+=n;
    });
    const resultado=new THREE.Group();
    for(let e=0;e<2;e++){
      if(!totales[e])continue;
      const posiciones=new Float32Array(totales[e]*3),normales=new Float32Array(totales[e]*3),colores=new Float32Array(totales[e]*3);let dst=0;
      piezas[e].forEach(q=>{
        const p=q.geo.attributes.position,n=q.geo.attributes.normal,vc=q.geo.attributes.color;
        const a=p.array,b=n.array,ca=vc&&vc.array, ix=q.idx&&q.idx.array, m=q.m.elements;
        const nm=new THREE.Matrix3().getNormalMatrix(q.m).elements,c=q.o.material.color,neg=q.m.determinant()<0;
        for(let k=0;k<q.n;k++){
          const j=neg?(k%3===1?k+1:k%3===2?k-1:k):k, v=(ix?ix[j]:j)*3,x=a[v],y=a[v+1],z=a[v+2],nx=b[v],ny=b[v+1],nz=b[v+2];
          posiciones[dst]=m[0]*x+m[4]*y+m[8]*z+m[12];posiciones[dst+1]=m[1]*x+m[5]*y+m[9]*z+m[13];posiciones[dst+2]=m[2]*x+m[6]*y+m[10]*z+m[14];
          normales[dst]=nm[0]*nx+nm[3]*ny+nm[6]*nz;normales[dst+1]=nm[1]*nx+nm[4]*ny+nm[7]*nz;normales[dst+2]=nm[2]*nx+nm[5]*ny+nm[8]*nz;
          colores[dst]=ca?ca[v]:c.r;colores[dst+1]=ca?ca[v+1]:c.g;colores[dst+2]=ca?ca[v+2]:c.b;dst+=3;
        }
      });
      const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(posiciones,3));geo.setAttribute('normal',new THREE.BufferAttribute(normales,3));geo.setAttribute('color',new THREE.BufferAttribute(colores,3));
      const material=e?new THREE.MeshBasicMaterial({vertexColors:true}):new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8});
      const o=new THREE.Mesh(geo,material);o.castShadow=o.receiveShadow=!e;resultado.add(o);
    }
    return resultado;
  }
  // Suelo flotante y una explanada compacta: el resto de la isla sigue verde.
  fijo.add(terrain(11.75,7.2,0x55bd59,0x657b94));
  B(fijo,12.4,.08,4.5,0xe8d7b5,-.4,.045,-5.35,.04);
  const camino=p=>fijo.add(ribbon(p,1.55,0xc7a982,.06),ribbon(p,1.16,0xffefd1,.075));
  camino([[0,11],[0,8.7],[0,6.2],[0,3.8],[0,.5],[0,-3.1],[0,-5]]);
  camino([[0,4.5],[-2,4.3],[-3.6,3.5],[-5,3]]);
  camino([[0,4.5],[2,4.3],[3.7,3.5],[5,3]]);
  // Circuito cerrado: asfalto, interior verde y bordillos alternados.
  const oval=(rx,rz,innerX,innerZ,y,col)=>{
    const v=[],n=72;
    for(let i=0;i<n;i++){const a=i*Math.PI*2/n,b=(i+1)*Math.PI*2/n;
      const q=(r,t,k)=>[Math.cos(t)*r,y,7+Math.sin(t)*k];
      v.push(...q(rx,a,rz),...q(innerX,a,innerZ),...q(rx,b,rz),...q(rx,b,rz),...q(innerX,a,innerZ),...q(innerX,b,innerZ));}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.computeVertexNormals();
    const o=me(geo,col);o.material=mat(col,{side:THREE.DoubleSide});fijo.add(o);
  };
  oval(6.6,2.35,5.35,1.22,.09,0x536e76);
  for(let i=0;i<56;i++){const a=i*Math.PI*2/56;
    [ [6.48,2.24],[5.42,1.3] ].forEach(([rx,rz])=>{const o=B(fijo,.42,.045,.16,i%2?cream:coral,Math.cos(a)*rx,.12,7+Math.sin(a)*rz,.01);o.rotation.y=-Math.atan2(rz*Math.cos(a),-rx*Math.sin(a));});
    if(i%4===0){const o=B(fijo,.38,.016,.055,cream,Math.cos(a)*5.9,.12,7+Math.sin(a)*1.75,.004);o.rotation.y=-Math.atan2(1.75*Math.cos(a),-5.9*Math.sin(a));}
  }
  // Pavimento con marcas de servicio, juntas y peque?as huellas de uso.
  for(let i=0;i<9;i++){
    B(fijo,.045,.012,4.6,0xd6c7a9,-6.5+i*1.4,.055,-5.2,.005);
    B(fijo,.55,.014,.025,0xc8bb9f,-6.1+i*1.28,.057,-3.15-(i%3)*.22,.005);
  }
  [-6.25,-1.75].forEach(x=>{for(let i=0;i<5;i++)B(fijo,.42,.018,.16,i%2?ink:yellow,x,.205,-3.25-i*.27,.015)});
  for(let i=0;i<8;i++)B(fijo,.12,.018,.38,0xd2bfa3,-2+i*.58,.09,7.9,.01);
  // Interior bajo el techo, abierto hacia el patio.
  B(fijo,12,.16,5.1,0xd0d8c7,-1,.11,-5.25,.04);
  B(fijo,5.5,1.15,.22,cream,-4.15,.68,-7.75,.05);
  B(fijo,3.5,1.15,.22,cream,3.15,.68,-7.75,.05);
  B(fijo,11.9,.12,.3,coral,-1,1.3,-7.75,.04);
  [-6.8,4.8].forEach(x=>{B(fijo,.24,2.7,.25,teal,x,1.4,-7.65,.04);B(fijo,.44,.12,.42,yellow,x,2.78,-7.65,.03)});
  // Elevador de dos columnas y vehículo eléctrico con capó abierto.
  [-5.5,-2.5].forEach(x=>{B(fijo,.28,2.8,.35,teal,x,1.45,-4.8,.06);B(fijo,.5,.16,.6,ink,x,.13,-4.8,.04)});
  const alza=new THREE.Group();alza.position.set(-4,0,-4.8);
  B(alza,3,.12,.22,ink,0,.88,0,.03);B(alza,2.25,.42,1.05,0x7dbce0,0,1.28,0,.12);
  B(alza,1.05,.42,.88,0xb8e5e5,-.25,1.67,0,.1);B(alza,.86,.25,.9,ink,.67,1.53,0,.06);
  const capo=B(alza,.94,.1,1,0x7dbce0,.88,1.87,0,.035);capo.rotation.z=-.65;
  B(alza,.55,.13,.52,0x425e6d,.7,1.68,0,.03);[-.7,.7].forEach(x=>[-.53,.53].forEach(z=>wheel(alza,x,1.07,z,.29)));
  // Chasis seccionado: celdas visibles, motor y suspensi?n de resortes.
  B(alza,1.25,.1,.8,0x263e4b,-.35,1.52,0,.03);
  for(let i=0;i<6;i++)for(let j=0;j<2;j++){
    const x=-.83+i*.2,z=-.19+j*.38;
    B(alza,.16,.08,.3,i%2?0x49c4b2:0x74d8c4,x,1.6,z,.02);
    B(alza,.1,.018,.025,cream,x,1.65,z,.005);
  }
  // Corte lateral transparente como lectura clara de los m?dulos desde la c?mara de juego.
  B(alza,1.24,.24,.035,0x304e59,-.34,1.38,.545,.018);
  for(let i=0;i<6;i++){
    B(alza,.16,.16,.04,i%2?0x49c4b2:0x74d8c4,-.84+i*.2,1.38,.57,.018);
    B(alza,.085,.018,.012,cream,-.84+i*.2,1.4,.598,.004);
  }
  B(alza,.45,.25,.52,0x668890,.7,1.68,0,.04);
  for(let i=0;i<5;i++)B(alza,.035,.04,.48,0xd6e9df,.53+i*.085,1.82,0,.008);
  [-.72,.72].forEach(x=>[-.53,.53].forEach(z=>{
    pipe(alza,[x,1.03,z],[x+.12,1.42,z],.035,0xc9d6cf);
    for(let i=0;i<4;i++){const q=T(.085,.014,yellow,x+.035+i*.02,1.15+i*.06,z);q.rotation.x=Math.PI/2;alza.add(q)}
  }));
  B(alza,.6,.08,.95,0xa5ded7,-.42,1.93,0,.025);
  [-.43,.43].forEach(z=>{B(alza,.8,.08,.035,cream,-.48,1.8,z,.01);B(alza,.05,.36,.035,cream,-.76,1.75,z,.01)});
  [-.45,.45].forEach(z=>{B(alza,.08,.1,.22,glow(0xffe6a0),1.11,1.3,z,.02);B(alza,.06,.1,.19,coral,-1.12,1.3,z,.015)});
  [-5.5,-2.5].forEach(x=>{B(fijo,.38,.12,.55,yellow,x,2.72,-4.8,.025);for(let i=0;i<5;i++)B(fijo,.12,.13,.04,i%2?ink:yellow,x,.35+i*.23,-4.59,.01)});
  alza.scale.setScalar(1.35);
  const coche=bake(alza);alza.clear();alza.add(coche);g.add(alza);
  // Banco de diagnóstico y herramientas visibles como siluetas, no letras.
  B(fijo,1.65,.12,.75,0xc89162,3,.88,-5.5,.04);
  [-.65,.65].forEach(x=>[-.25,.25].forEach(z=>B(fijo,.09,.82,.09,ink,3+x,.46,-5.5+z,.02)));
  B(fijo,1.12,.78,.1,ink,3,1.5,-5.75,.05);
  B(fijo,.98,.62,.025,0x91d9e4,3,1.5,-5.68,.02);
  B(fijo,1.15,1.15,.12,0xf1ba78,-7,1.43,-5.4,.04);
  [-.35,0,.35].forEach((x,i)=>{B(fijo,.06,.48,.06,ink,-7+x,1.45,-5.3,.02);Y(fijo,.1,.1,.05,i===1?coral:0xc6d2d2,-7+x,1.72,-5.27,8)});
  // Osciloscopio con pantalla de trazo, mandos y brazo articulado.
  B(fijo,.76,.48,.35,0xe4e8d9,3.08,1.19,-5.48,.045);
  B(fijo,.47,.29,.025,0x345461,3.01,1.21,-5.28,.018);
  for(let i=0;i<5;i++)B(fijo,.13,.013,.012,0x84edc9,2.83+i*.09,1.18+Math.sin(i*1.7)*.07,-5.258,.004);
  [1.1,1.23,1.34].forEach(y=>S(fijo,.035,yellow,3.35,y,-5.25));
  pipe(fijo,[3.65,.95,-5.55],[3.64,1.46,-5.55],.035,ink);
  pipe(fijo,[3.64,1.46,-5.55],[3.34,1.68,-5.5],.035,ink);
  [ [3.64,1.46,-5.55],[3.34,1.68,-5.5] ].forEach(q=>S(fijo,.07,coral,...q));
  B(fijo,.35,.09,.24,cream,3.26,1.67,-5.46,.025);
  // Tablero con herramientas reconocibles y armario de repuestos.
  [-.4,-.2,0,.2,.4].forEach((x,i)=>{
    pipe(fijo,[-7+x,1.15,-5.26],[-7+x,1.62+(i%2)*.15,-5.26],.025,i%2?0x657b7c:ink);
    const ring=T(.08,.018,i%2?coral:0xc9d8d3,-7+x,1.7+(i%2)*.15,-5.25);fijo.add(ring);
  });
  B(fijo,1.05,1.45,.46,0xc8ded0,4.15,.84,-7.34,.05);
  [0.35,.73,1.11,1.49].forEach(y=>{B(fijo,1.03,.055,.48,cream,4.15,y,-7.33,.015);for(let i=0;i<3;i++){B(fijo,.22,.18,.22,[teal,coral,yellow][i],3.84+i*.3,y+.12,-7.27,.03);B(fijo,.1,.025,.015,cream,3.84+i*.3,y+.12,-7.145,.005)}});
  // Bus escolar ficticio, estacionado junto a su zona de diagnóstico.
  const bus=new THREE.Group();bus.position.set(0,0,-7.4);
  B(bus,2.5,.85,1.25,yellow,0,.85,0,.14);B(bus,2.15,.7,1.14,yellow,-.1,1.52,0,.12);
  [-.72,-.2,.32,.8].forEach(x=>B(bus,.38,.38,.035,0xafe0e6,x,1.57,.59,.03));
  [-.75,.75].forEach(x=>[-.64,.64].forEach(z=>wheel(bus,x,.43,z,.3)));
  [-.59,.59].forEach(z=>{B(bus,2.1,.08,.035,cream,0,1.05,z,.01);B(bus,2.15,.06,.04,ink,0,.65,z,.01);for(let i=0;i<4;i++)B(bus,.035,.43,.05,cream,-.5+i*.51,1.57,z,.01)});
  B(bus,.04,.44,.96,0x9edbe0,1.09,1.53,0,.015);B(bus,.07,.12,.9,ink,1.26,.66,0,.02);
  [-.42,.42].forEach(z=>{S(bus,.09,glow(0xffe9a8),1.27,.98,z);S(bus,.07,coral,-1.27,.99,z)});
  B(bus,.9,.1,1,cream,-.12,1.92,0,.04);bus.scale.setScalar(1.35);fijo.add(bus);
  // Mototaxi genérica: cabina abierta, manillar y tres ruedas.
  const moto=new THREE.Group();moto.position.set(-5,0,1.7);
  B(moto,1.4,.35,.9,coral,-.15,.56,0,.09);B(moto,.65,.45,.73,0xede0c5,-.38,.97,0,.08);
  B(moto,1.28,.12,1.02,teal,-.16,1.9,0,.05);
  [-.65,.45].forEach(x=>[-.4,.4].forEach(z=>pipe(moto,[x,.7,z],[x,1.87,z],.035,ink)));
  pipe(moto,[.55,.55,0],[.9,1.22,0],.055,ink);pipe(moto,[.65,1.22,-.34],[.65,1.22,.34],.04,ink);
  [-.42,.42].forEach(z=>wheel(moto,-.5,.34,z,.3));wheel(moto,.9,.34,0,.27);
  B(moto,1.38,.08,1.1,cream,-.16,1.97,0,.035);
  [-.48,.48].forEach(z=>{B(moto,1.28,.15,.04,teal,-.16,1.83,z,.02);B(moto,.65,.1,.09,cream,-.55,1.12,z,.025)});
  B(moto,.55,.13,.72,ink,-.4,1.18,0,.04);B(moto,.13,.52,.72,ink,-.68,1.38,0,.04);
  B(moto,.34,.1,.5,ink,.24,1.05,0,.025);B(moto,.12,.4,.5,ink,.05,1.26,0,.025);
  pipe(moto,[.88,.4,0],[.6,1.22,0],.045,0xb8cecb);
  [-.23,.23].forEach(z=>S(moto,.09,glow(0xffe6a0),.71,1.11,z));
  B(moto,.13,.34,.62,coral,.67,.74,0,.04);B(moto,.08,.24,.7,cream,.75,.74,0,.025);
  curve(moto,[[.4,1.28,-.36],[.5,1.5,-.36],[.65,1.55,-.36]],.018,ink,12);
  moto.scale.setScalar(1.35);fijo.add(moto);
  // Cargador y cable moldeado con segmentos redondeados.
  B(fijo,.8,1.65,.58,cream,5,.88,1.5,.12);B(fijo,.61,.52,.04,ink,5,1.38,1.81,.04);
  pipe(fijo,[5.4,1.2,1.5],[5.72,.65,1.5],.035,ink);pipe(fijo,[5.72,.65,1.5],[5.65,.28,1.8],.035,ink);pipe(fijo,[5.65,.28,1.8],[5.42,.45,2],.035,ink);
  // Carcasa de carga y cable flexible de una sola curva.
  B(fijo,.66,.08,.6,teal,5,1.72,1.5,.025);B(fijo,.65,.08,.61,teal,5,.12,1.5,.025);
  B(fijo,.48,.25,.025,0x98e0d5,5,1.41,1.84,.02);
  for(let i=0;i<4;i++)B(fijo,.065,.1,.02,i<3?0x58c99b:cream,4.84+i*.105,1.4,1.865,.01);
  curve(fijo,[[5.4,1.37,1.48],[5.72,1.25,1.5],[5.82,.55,1.57],[5.66,.25,1.88],[5.37,.43,2.02]],.035,ink);
  B(fijo,.13,.24,.12,ink,5.37,.48,2.02,.025);
  // Dos pilas de neum?ticos, conos y canaletas mantienen libre el recorrido.
  [[-6.15,-6.5],[2.1,-6.95]].forEach(([x,z])=>{for(let i=0;i<3;i++){
    const o=T(.26,.095,ink,x,.16+i*.18,z);o.rotation.x=Math.PI/2;fijo.add(o);
  }});
  [[-6.2,-3.65],[-1.55,-3.45],[4.15,-3.8]].forEach(([x,z])=>{
    B(fijo,.38,.045,.38,ink,x,.1,z,.025);Y(fijo,.035,.16,.42,coral,x,.33,z,16);Y(fijo,.09,.12,.065,cream,x,.32,z,16);
  });
  [-5.95,-2.05].forEach(x=>{B(fijo,.22,.035,2.8,0x9aa9a2,x,.2,-5.1,.01);for(let i=0;i<14;i++)B(fijo,.18,.01,.035,ink,x,.225,-6.35+i*.19,.004)});
  // Guirnalda y se?al?tica exclusivamente gr?fica.
  curve(fijo,[[-6.8,2.69,-7.55],[-4,2.4,-7.55],[-1,2.52,-7.55],[2,2.4,-7.55],[4.8,2.69,-7.55]],.018,ink,32);
  for(let i=0;i<12;i++){const x=-6.4+i*.98,y=2.43+.16*Math.abs(Math.sin((x+1)*.52));Y(fijo,.018,.018,.11,ink,x,y,-7.55,8);S(fijo,.075,glow(i%3===0?0xffd982:i%3===1?0x9ee4d1:0xffb8a0),x,y-.08,-7.55)}
  B(fijo,.8,.68,.08,cream,-6,2.07,-7.57,.04);
  const icon=T(.17,.035,teal,-6,2.1,-7.5);fijo.add(icon);pipe(fijo,[-6.12,1.91,-7.49],[-5.88,2.24,-7.49],.03,teal);
  B(fijo,.75,.68,.08,cream,4.05,2.05,-7.57,.04);B(fijo,.3,.33,.035,teal,4.05,2.05,-7.49,.03);B(fijo,.06,.12,.03,yellow,4.05,2.06,-7.46,.01);
  // Segundo punto de carga, adosado a la pared y dentro de la zona del taller.
  B(fijo,.4,.6,.16,cream,2.05,1.4,-7.58,.04);B(fijo,.31,.26,.025,teal,2.05,1.48,-7.48,.02);
  B(fijo,.05,.12,.02,yellow,2.05,1.48,-7.46,.008);
  curve(fijo,[[2.25,1.35,-7.48],[2.4,1.07,-7.35],[2.37,.72,-7.32],[2.2,.83,-7.25]],.022,ink,16);
  B(fijo,.08,.15,.08,ink,2.2,.84,-7.25,.015);
  // Macetas y postes iluminados con material básico, sin luces de escena.
  [[-8,0],[8,0],[-7.5,6.5],[7.5,6.5]].forEach(([x,z],i)=>{Y(fijo,.1,.16,.14,ink,x,.07,z,8);Y(fijo,.045,.055,1.9,ink,x,1,z,8);S(fijo,.16,glow(0xffe7a5),x,2.03,z);});
  [[-8.3,-3],[8.5,-3],[-8.6,3],[8.6,3],[-5,9.2],[5,9.2]].forEach(([x,z],i)=>{Y(fijo,.22,.17,.35,0xc97858,x,.18,z,10);S(fijo,.3,i%2?0x51b880:0x69c77f,x,.55,z);S(fijo,.18,0x9adb94,x+.16,.72,z);});
  // Fachada de dos naves: el gran vano central permanece abierto.
  B(fijo,12.1,.18,3.1,0xb3d3c6,-.9,.1,-8.75,.03);
  B(fijo,12,2.95,.2,cream,-.9,1.56,-10.15,.05);
  [-6.85,5.05].forEach(x=>B(fijo,.25,3.1,3,cream,x,1.58,-8.65,.04));
  [-6.85,-1.15,5.05].forEach(x=>{B(fijo,.27,3.12,.3,teal,x,1.6,-7.2,.04);B(fijo,.42,.16,.42,coral,x,3.13,-7.2,.03)});
  B(fijo,12.1,.55,.26,cream,-.9,3.05,-7.2,.05);
  B(fijo,12.35,.16,.5,coral,-.9,3.37,-7.13,.03);
  [-4,2.1].forEach(x=>{
    const roof=hip(6.45,.85,3.9,0x33a89c);roof.position.set(x,3.35,-8.7);fijo.add(roof);
    B(fijo,6.48,.11,4,cream,x,3.34,-8.7,.025);
    const sh=new THREE.Shape();sh.moveTo(-2.9,0);sh.lineTo(2.9,0);sh.quadraticCurveTo(2.65,.9,0,1.05);sh.quadraticCurveTo(-2.65,.9,-2.9,0);sh.closePath();
    const ped=me(new THREE.ExtrudeGeometry(sh,{depth:.18,bevelEnabled:false,curveSegments:12}),0xffead0,x,3.42,-7.23);fijo.add(ped);
    B(fijo,2.2,.08,1.25,0x284d60,x,4.12,-8.5,.02);
    for(let i=0;i<3;i++)B(fijo,.64,.025,1.08,0x4785a1,x-.7+i*.7,4.18,-8.5,.01);
  });
  // Ventanales laterales y portones recogidos revelan las zonas de trabajo.
  [-6.05,4.25].forEach(x=>{fijo.add(win(1.05,1.1,x,2.1,-7.03));B(fijo,1.3,.16,.25,teal,x,1.36,-6.95,.02)});
  [-5.25,-1.75,.35,3.85].forEach(x=>{B(fijo,.15,2.5,.18,0x406773,x,1.35,-7.02,.02);B(fijo,.24,.18,.3,yellow,x,2.66,-6.98,.02)});
  B(fijo,1.15,.8,.12,cream,-.9,3.67,-6.99,.04);
  fijo.add(T(.25,.065,teal,-.9,3.7,-6.9));
  for(let i=0;i<8;i++){const a=i*Math.PI/4,o=B(fijo,.15,.14,.08,teal,-.9+Math.cos(a)*.32,3.7+Math.sin(a)*.32,-6.88,.01);o.rotation.z=a}
  // Banderines de tela entre los extremos del alero.
  pipe(fijo,[-6.5,3.15,-6.83],[4.7,3.15,-6.83],.018,ink);
  for(let i=0;i<14;i++){const x=-6.15+i*.8;const sh=new THREE.Shape();sh.moveTo(-.22,0);sh.lineTo(.22,0);sh.lineTo(0,-.34);sh.closePath();const o=me(new THREE.ShapeGeometry(sh),[coral,yellow,teal,cream][i%4],x,3.13,-6.8);fijo.add(o)}
  // Escalera exterior y brazos del elevador, con apoyos bajo el chasis.
  for(let i=0;i<6;i++)B(fijo,.8,.13,.35,0xe2b98f,5.52,.12+i*.16,-9.5+i*.34,.02);
  [[-5.5,-4.8,-4.8,-5.2],[-5.5,-4.8,-4.8,-4.3],[-2.5,-4.8,-3.25,-5.2],[-2.5,-4.8,-3.25,-4.3]].forEach(q=>pipe(fijo,[q[0],1.08,q[1]],[q[2],1.08,q[3]],.07,yellow));
  // Equipo en la periferia: composici?n densa sin ocupar los encuentros.
  // P?rtico con motor suspendido.
  [-8.8,-6.6].forEach(x=>{B(fijo,.17,2.8,.2,coral,x,1.4,-1.5,.02);B(fijo,.6,.1,.45,ink,x,.09,-1.5,.02)});
  B(fijo,2.5,.2,.25,coral,-7.7,2.82,-1.5,.03);pipe(fijo,[-7.7,2.75,-1.5],[-7.7,1.75,-1.5],.025,ink);
  B(fijo,.9,.65,.65,0x698a91,-7.7,1.45,-1.5,.06);for(let i=0;i<4;i++)B(fijo,.08,.12,.58,cream,-8+i*.2,1.8,-1.5,.01);
  // Carrito rojo, torno y pared de neum?ticos.
  B(fijo,.85,.85,.55,coral,-8,.5,-4.2,.05);for(let i=0;i<3;i++)B(fijo,.68,.14,.025,cream,-8,.35+i*.21,-3.91,.01);
  [-8.3,-7.7].forEach(x=>[-4.42,-3.98].forEach(z=>S(fijo,.09,ink,x,.1,z)));
  B(fijo,1.5,.75,.65,teal,6.7,.45,-4.5,.05);B(fijo,1.25,.18,.48,cream,6.7,.94,-4.5,.03);Y(fijo,.2,.2,.45,ink,6.55,1.17,-4.5,12).rotation.z=Math.PI/2;
  B(fijo,1.6,1.65,.16,0xdca97e,8.5,.9,-3.2,.03);
  for(let i=0;i<3;i++)for(let j=0;j<2;j++)fijo.add(T(.23,.075,ink,8.05+i*.45,.52+j*.58,-3.07));
  // Segundo cargador y cubierta solar para la estaci?n doble.
  B(fijo,.7,1.55,.55,cream,6.15,.83,1.25,.08);B(fijo,.52,.42,.04,teal,6.15,1.3,1.56,.03);
  [4.35,6.8].forEach(x=>B(fijo,.1,2.45,.1,ink,x,1.25,.85,.02));
  B(fijo,3.05,.14,1.55,teal,5.58,2.55,.95,.03);
  for(let i=0;i<4;i++)B(fijo,.62,.035,1.28,0x396b83,4.55+i*.69,2.64,.95,.01);
  // Bicicleta en soporte y sem?foro.
  [-8.9,-7.55].forEach(x=>{const o=T(.43,.045,ink,x,.53,4.75);fijo.add(o)});
  [[-8.9,.53,4.75],[-8.25,1.15,4.75],[-7.55,.53,4.75],[-8.45,.53,4.75],[-8.25,1.15,4.75]].forEach((q,i,a)=>{if(i<a.length-1)pipe(fijo,q,a[i+1],.035,coral)});
  pipe(fijo,[-8.45,.53,4.75],[-8.85,1.22,4.75],.03,coral);B(fijo,.4,.08,.12,ink,-8.85,1.26,4.75,.01);
  B(fijo,.12,2.2,.12,ink,8.5,1.1,3.9,.02);B(fijo,.42,.88,.25,ink,8.5,2.15,3.9,.04);[coral,yellow,0x63ca83].forEach((c,i)=>S(fijo,.1,c,8.5,2.4-i*.25,4.05));
  // Quiosco sin marca y mobiliario.
  B(fijo,1.5,1.1,.95,0xffdca9,8.25,.55,-.4,.04);B(fijo,1.7,.12,1.15,teal,8.25,1.17,-.4,.03);
  [-.7,.7].forEach(dx=>B(fijo,.08,1.2,.08,ink,8.25+dx,1.78,-.4,.01));
  for(let i=0;i<5;i++)B(fijo,.34,.12,1.3,i%2?cream:coral,7.57+i*.34,2.42,-.4,.02);
  [-.42,0,.42].forEach((dx,i)=>Y(fijo,.1,.1,.35,[coral,teal,yellow][i],8.25+dx,1.4,-.25,8));
  fijo.add(bench(-8.5,1.1,Math.PI/2),bench(8.3,6,Math.PI),bench(-3,9.6,Math.PI));
  // Dron suspendido y una rampa de prueba.
  B(fijo,.55,.16,.4,cream,7.4,3.1,-5.8,.03);[-1,1].forEach(dx=>[-1,1].forEach(dz=>{pipe(fijo,[7.4,3.1,-5.8],[7.4+dx*.55,3.1,-5.8+dz*.42],.035,ink);const o=T(.19,.025,teal,7.4+dx*.55,3.12,-5.8+dz*.42);o.rotation.x=Math.PI/2;fijo.add(o)}));
  const ramp=B(fijo,1.65,.15,.9,0xc9d2c7,7.1,.21,7.1,.02);ramp.rotation.z=-.17;
  // Lomas suaves en los bordes aportan relieve sin cerrar los recorridos.
  [[-9,-5.8,1.15],[9,-5.4,1.05],[-9.6,2.8,.9],[9.5,2.5,.95],[-6.4,9.1,.85],[6.8,9,.9]].forEach(([x,z,r])=>{
    const loma=S(fijo,r,0x65c66c,x,.02,z);loma.scale.set(1.3,.23,.85);
  });
  // Parterres y herramientas bajas acompa?an los caminos, sin invadirlos.
  [[-2.65,.1],[2.65,.0]].forEach(([x,z],i)=>{
    B(fijo,1.45,.14,.72,0xd99b75,x,.12,z,.04);
    B(fijo,1.27,.08,.58,0x518a5b,x,.21,z,.02);
    [-.4,0,.4].forEach((dx,j)=>{S(fijo,.18,0x66c87d,x+dx,.38,z);S(fijo,.075,[coral,yellow,cream][(i+j)%3],x+dx,.55,z)});
  });
  [[-3,2],[3,2]].forEach(([x,z],i)=>{const o=disc(.43,i?0x7dd2c4:0xf4c86d,x,z,.055);o.scale.z=.7;fijo.add(o)});
  // Cercas bajas en el per?metro, charcos y plantaciones.
  [[-9,5.9,-8,7.8],[-9.4,-3.2,-9.1,-.1],[9.2,-3.6,9.1,-1.9],[8.6,7.2,7.5,8.7]].forEach(q=>{pipe(fijo,[q[0],.45,q[1]],[q[2],.45,q[3]],.045,cream);[0,.5,1].forEach(t=>B(fijo,.1,.65,.1,cream,q[0]+(q[2]-q[0])*t,.35,q[1]+(q[3]-q[1])*t,.01))});
  [[-7.1,5.9],[7.3,-2.2],[-3.4,6.4],[3.3,7.4]].forEach(([x,z],i)=>{const o=disc(.38,0x8bd6d3,x,z,.06);o.scale.set(1.6,1,.55);fijo.add(o)});
  [[-9,-6.1,.8,1],[9,-5.6,.8,0],[-9.7,2.7,.75,0],[9.8,2.3,.75,1],[-6.6,8.8,.65,0],[6.8,8.8,.65,1],[-3.8,9.7,.55,2],[4,9.8,.55,0]].forEach(q=>{fijo.add(arbolTaller(...q));obst.push([q[0],q[1],.5]);occ.push([q[0],q[1],.75*q[2],2.7*q[2]])});
  [[-9,-4.7],[-9,1.8],[-8,7.1],[8.7,-5.1],[9.1,4.9],[6.1,9.6],[-5.2,9.6],[-3.7,6.5],[3.5,6.3]].forEach((q,i)=>fijo.add(bush(q[0],q[1],.8+i%3*.12)));
  for(let i=0;i<160;i++){const a=i*2.399,r=3.2+(i%13)*.57,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<1.2||z < -3||Math.hypot(x+5,z-3)<2.4||Math.hypot(x-5,z-3)<2.5||z>4.3&&z<9.5)continue;const blade=me(G('taller-pasto',()=>new THREE.ConeGeometry(.035,.22,4)),i%5?0x77ce70:yellow,x,.11,z);blade.rotation.y=a;fijo.add(blade)}
  [[-7.7,-1.5,1.15],[-8,-4.2,.6],[6.7,-4.5,.85],[8.5,-3.2,.9],[8.25,-.4,1],[6.15,1.25,.55],[-2.65,.1,.8],[2.65,0,.8]].forEach(q=>obst.push(q));
  [[-7.7,-1.5,1.15,2.9],[8.25,-.4,1,2.5],[5.58,.95,1.5,2.7],[8.5,-3.2,.9,1.8]].forEach(q=>occ.push(q));
  g.add(hornear(fijo));
  // Cada estado es independiente para que el juego pueda alternarlo.
  ['mototaxi','bus','carga'].forEach(k=>{antes[k]=new THREE.Group();despues[k]=new THREE.Group();g.add(antes[k],despues[k]);despues[k].visible=false});
  const estado=(grupo,construir)=>{const tmp=new THREE.Group();construir(tmp);grupo.add(bake(tmp))};
  estado(antes.mototaxi,p=>{const o=disc(.55,0x566b76,-4.7,2.55,.09);o.scale.z=.5;p.add(o);S(p,.12,0xef7566,-4.3,.5,2.25)});
  estado(despues.mototaxi,p=>{Y(p,.2,.2,.06,0x6ecb96,-4.7,.1,2.55,12);S(p,.12,glow(0x7ee0a5),-4.3,.5,2.25)});
  estado(antes.bus,p=>{[[.6,1.2], [.85,1.6], [1.05,1.95]].forEach(([x,y],i)=>S(p,.18+i*.05,0xaeb8b5,x,y,-7.35))});
  estado(despues.bus,p=>{S(p,.12,glow(0x7ee0a5),1.2,.92,-6.75);B(p,.42,.07,.04,0x65c88d,.75,1.05,-6.75,.02)});
  estado(antes.carga,p=>{S(p,.14,glow(0xff786d),5,1.36,1.85)});
  estado(despues.carga,p=>{S(p,.14,glow(0x80efb0),5,1.36,1.85)});
  // Elementos móviles separados del bloque estático.
  const pantalla=B(g,.17,.07,.025,glow(0xe8fff5),2.7,1.5,-5.65,.01);
  const pulso=S(g,.09,glow(0xa9f9c7),5,.75,1.82);
  // Componentes animados son peque?os y permanecen independientes del bloque horneado.
  const ventilador=new THREE.Group();ventilador.position.set(3,1.49,-5.61);
  for(let i=0;i<4;i++){const a=i*Math.PI/2,o=B(ventilador,.12,.035,.02,teal,Math.cos(a)*.065,Math.sin(a)*.065,0,.008);o.rotation.z=a}g.add(ventilador);
  const aguja=B(g,.13,.018,.02,coral,3.32,1.21,-5.23,.005);
  const bateria=S(g,.045,glow(0xa5f6bb),-4.35,1.4,-4.19);
  const chispa=S(g,.035,glow(0xffd16a),3.27,1.77,-5.44);chispa.visible=false;
  function anim(t,dt){
    if(typeof calm!=='undefined' && calm)return;
    alza.position.y=.08*Math.sin(t*.7);
    pantalla.scale.x=.75+.25*(1+Math.sin(t*2))*.5;
    pulso.scale.setScalar(.85+.15*Math.sin(t*2.2));
    ventilador.rotation.z=t*1.6;aguja.rotation.z=.35*Math.sin(t*1.3);
    bateria.position.y=1.4+alza.position.y;bateria.scale.setScalar(.8+.2*(1+Math.sin(t*2))*.5);
    chispa.visible=Math.sin(t*2.3)>.96;
  }
  return {g,at,obst,occ,npc,pistas,antes,despues,anim};
}
