/* VOCA: laboratorio creativo de desarrollo de software. Three.js r128. */
function construirTecnologia(){
  const g=new THREE.Group(), fijo=new THREE.Group();
  const at={biblioteca:[-5,1],bodega:[5,1],colores:[0,-5]};
  const obst=[[-5,-.35,.65],[5,-.35,.65],[0,-6.4,.65],[-8,-5,.65],[8,-5,.65],[-9,2,.45],[9,2,.45],[-7.5,7.3,.45],[7.5,7.3,.45]];
  const occ=obst.map(q=>[q[0],q[1],q[2],2.4]);
  const npc={biblioteca:[[-6.8,1.7,1.2],[-5,3,Math.PI],[-3.2,1.7,-1.2]],bodega:[[3.2,1.7,1.2],[5,3,Math.PI],[6.8,1.7,-1.2]],colores:[[-1.9,-4.5,1.3],[0,-3,Math.PI],[1.9,-4.5,-1.3]]};
  const pistas={biblioteca:[[-7.8,3.4],[-5.1,4.9],[-7.8,-.5]],bodega:[[7.8,3.4],[5.1,4.9],[7.8,-.5]],colores:[[-3.3,-6],[0,-1.6],[3.3,-6]]};
  const antes={},despues={}, azul=0x2563eb, tinta=0x202750, lila=0xa88af5, cian=0x4be1e6, amarillo=0xffd45c, blanco=0xf6f4ff;
  const cubo=G('tecnologia-cubo',()=>new THREE.BoxGeometry(1,1,1));
  const esfera=G('tecnologia-esfera',()=>new THREE.IcosahedronGeometry(1,1));
  const cilindro=G('tecnologia-cilindro',()=>new THREE.CylinderGeometry(1,1,1,10));
  const cono=G('tecnologia-cono',()=>new THREE.ConeGeometry(1,1,6));
  const aro=G('tecnologia-aro',()=>new THREE.TorusGeometry(1,.08,5,16));
  function pieza(p,geo,c,x,y,z,sx,sy,sz){const o=me(geo,c,x,y,z);o.scale.set(sx,sy,sz);p.add(o);return o}
  const B=(p,c,x,y,z,w,h,d)=>pieza(p,cubo,c,x,y,z,w,h,d);
  const D=(p,c,x,y,z,r,h)=>pieza(p,cilindro,c,x,y,z,r,h,r);
  const S=(p,c,x,y,z,r)=>pieza(p,esfera,c,x,y,z,r,r,r);
  const A=(p,c,x,y,z,r)=>pieza(p,aro,c,x,y,z,r,r,r);
  // Agrega las mallas por material luminoso o mate en dos llamadas de dibujo.
  function unir(grupo){
    grupo.updateMatrixWorld(true);const inv=grupo.matrixWorld.clone().invert(), partes=[[],[]], total=[0,0];
    grupo.traverse(o=>{if(!o.isMesh)return;const e=o.material.userData.glow?1:0, geo=o.geometry, n=geo.index?geo.index.count:geo.attributes.position.count;partes[e].push([o,geo,n,new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld)]);total[e]+=n});
    const out=new THREE.Group();
    for(let e=0;e<2;e++){if(!total[e])continue;const P=new Float32Array(total[e]*3),N=new Float32Array(total[e]*3),C0=new Float32Array(total[e]*3);let k=0;
      partes[e].forEach(([o,geo,n,m])=>{const p=geo.attributes.position,no=geo.attributes.normal,vc=geo.attributes.color,ix=geo.index, a=m.elements, nm=new THREE.Matrix3().getNormalMatrix(m).elements, col=o.material.color, neg=m.determinant()<0;
        for(let i=0;i<n;i++){const j=neg?(i%3===1?i+1:i%3===2?i-1:i):i,v=ix?ix.getX(j):j,x=p.getX(v),y=p.getY(v),z=p.getZ(v),nx=no.getX(v),ny=no.getY(v),nz=no.getZ(v);
          P[k]=a[0]*x+a[4]*y+a[8]*z+a[12];P[k+1]=a[1]*x+a[5]*y+a[9]*z+a[13];P[k+2]=a[2]*x+a[6]*y+a[10]*z+a[14];
          N[k]=nm[0]*nx+nm[3]*ny+nm[6]*nz;N[k+1]=nm[1]*nx+nm[4]*ny+nm[7]*nz;N[k+2]=nm[2]*nx+nm[5]*ny+nm[8]*nz;
          C0[k]=vc?vc.getX(v):col.r;C0[k+1]=vc?vc.getY(v):col.g;C0[k+2]=vc?vc.getZ(v):col.b;k+=3;
        }});
      const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));geo.setAttribute('normal',new THREE.BufferAttribute(N,3));geo.setAttribute('color',new THREE.BufferAttribute(C0,3));const m=e?new THREE.MeshBasicMaterial({vertexColors:true}):new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8});const o=new THREE.Mesh(geo,m);o.castShadow=o.receiveShadow=!e;out.add(o);
    }return out;
  }
  fijo.add(terrain(11.7,6.7,0x60c873,0x7375a5));
  function camino(q){fijo.add(ribbon(q,1.5,0x7792db,.065),ribbon(q,1.13,0xe0eaff,.085))}
  camino([[0,11],[0,8],[0,5],[0,2],[0,-1],[0,-5]]);camino([[0,4],[-2,3.8],[-3.5,2.8],[-5,1]]);camino([[0,4],[2,3.8],[3.5,2.8],[5,1]]);
  // Laboratorio bajo y ancho: fachada abierta, biblioteca y cubierta luminosa.
  B(fijo,0x354ca3,0,.15,-7,12.8,.3,4);B(fijo,0x253b96,-1.9,4.35,-7,8.4,.3,4.3);
  B(fijo,0x5731b4,-2,2.2,-8.85,8.4,4.2,.3);
  B(fijo,0x184dd4,4.2,2.02,-8.85,4.2,3.8,.3);
  [-6.1,6.1].forEach(x=>B(fijo,0x5232b8,x,2.2,-7,.32,4.2,4));
  [-4,-2,0,2,4].forEach(x=>{B(fijo,0x233b7b,x,2.5,-8.65,1.75,2.65,.1);for(let j=0;j<3;j++){B(fijo,0x83e6ef,x,1.55+j*.8,-8.55,1.5,.07,.1);for(let i=0;i<5;i++)B(fijo,[cian,lila,amarillo,blanco,azul][(i+j)%5],x-.6+i*.29,1.86+j*.8,-8.48,.2,.48,.12)}});
  B(fijo,azul,0,4.14,-5.05,12,.22,.28);B(fijo,glow(cian),0,4.01,-4.88,10.9,.055,.05);
  [-5.5,5.5].forEach(x=>B(fijo,blanco,x,2.2,-5.05,.22,4.2,.22));
  // Dos alas escalonadas, cubierta curva, marcos e interior de biblioteca.
  B(fijo,0x1a36a8,4.15,3.82,-7,4.5,.32,4.3);
  B(fijo,0x9171f3,4.15,4.02,-7,4.6,.12,4.4);
  const tecnologiaCurva=G('tecnologia-cubierta-curva',()=>new THREE.CylinderGeometry(1,1,1,32,1,false,0,Math.PI));
  const tecnologiaTecho=pieza(fijo,tecnologiaCurva,0x6542d9,-2,4.43,-7,4.15,.35,2.15);tecnologiaTecho.rotation.z=Math.PI/2;
  [-5.7,-3.9,-2.1,-.3,1.5,3.3,5.1].forEach(x=>{
    B(fijo,0x2f267f,x,2.05,-5.08,.15,3.95,.18);
    B(fijo,0x80eaff,x,2.05,-4.96,.045,3.65,.05);
    B(fijo,0xf8c93c,x,.25,-4.87,.32,.27,.35);
  });
  [-4.8,-2.9,-1,1,3,4.8].forEach((x,i)=>{
    B(fijo,0x12265f,x,2.5,-8.48,1.45,2.9,.1);
    B(fijo,glow(i%2?0x38d5f4:0x7c8fff),x,3.47,-8.37,1.22,.05,.04);
    for(let j=0;j<3;j++){B(fijo,0x4ee5ef,x,1.3+j*.68,-8.31,1.3,.055,.08);for(let k=0;k<5;k++)B(fijo,[0xffc83f,0x52d7ff,0xf469bb,0x9886ff][(i+j+k)%4],x-.48+k*.24,1.55+j*.68,-8.24,.16,.43,.1)}
  });
  [-4.6,3.8].forEach((x,i)=>{B(fijo,i?0x15a9db:0xf6bb38,x,3.25,-4.65,2.25,.12,.85);for(let j=0;j<6;j++)B(fijo,i?0x80efff:0xffe293,x-.94+j*.38,3.19,-4.2,.18,.08,.05)});
  B(fijo,0x162f88,0,4.54,-4.9,2.1,.68,.18);const tecnologiaSimbolo=A(fijo,glow(amarillo),0,4.55,-4.77,.25);tecnologiaSimbolo.rotation.z=.78;
  for(let i=0;i<3;i++)B(fijo,[0x697bc4,0x9ba9df,0xc7d1f4][i],0,.09+i*.09,-4.54+i*.23,5.6-i*.3,.18,.46);
  // Tres instalaciones identificables desde la cámara.
  B(fijo,azul,-5,.65,-.35,1.45,1.3,.85);B(fijo,blanco,-5,1.34,-.35,1.6,.12,1);B(fijo,tinta,-5,1.7,-.48,.85,.65,.14);
  B(fijo,0xe8c999,5,.65,-.35,1.65,1.3,.85);B(fijo,blanco,5,1.34,-.35,1.8,.12,1);B(fijo,lila,5,1.6,-.42,.7,.43,.48);B(fijo,tinta,5,1.86,-.42,.52,.12,.4);
  B(fijo,tinta,0,1.05,-6.4,1.65,2.1,.9);B(fijo,azul,0,1.16,-5.9,1.48,1.75,.12);B(fijo,glow(cian),0,1.65,-5.82,1.1,.56,.04);B(fijo,lila,0,.65,-5.79,1.35,.35,.2);
  ['biblioteca','bodega','colores'].forEach(k=>{antes[k]=new THREE.Group();despues[k]=new THREE.Group();g.add(antes[k],despues[k]);despues[k].visible=false});
  function estado(dest,fn){const p=new THREE.Group();fn(p);dest.add(unir(p))}
  estado(antes.biblioteca,p=>{B(p,glow(0xff526b),-5,1.71,-.39,.65,.43,.04);for(let i=0;i<4;i++){const o=B(p,[lila,amarillo,azul,cian][i],-5.65+i*.13,.18+i*.13,.25,.62,.11,.39);o.rotation.y=i*.23}});
  estado(despues.biblioteca,p=>{B(p,glow(0x64f5a0),-5,1.71,-.39,.65,.43,.04);B(p,blanco,-5.65,.5,.2,.42,.9,.35);for(let i=0;i<4;i++)B(p,[azul,lila,cian,amarillo][i],-5.8+i*.1,.48,.4,.07,.63,.06)});
  estado(antes.bodega,p=>{B(p,glow(0xff526b),5,1.84,-.18,.38,.09,.03);[[-.8,.65],[.1,.8],[.8,.4]].forEach(([x,z],i)=>{const o=B(p,blanco,5+x,.075,z,.28,.02,.4);o.rotation.y=i*.8})});
  estado(despues.bodega,p=>{B(p,glow(0x68f5a6),5,1.84,-.18,.38,.09,.03);B(p,blanco,5.58,1.45,-.12,.38,.05,.35)});
  estado(antes.colores,p=>{[-.42,0,.42].forEach(x=>D(p,0xa4a8cb,x,.9,-5.61,.12,.07))});
  estado(despues.colores,p=>{D(p,glow(amarillo),-.42,.9,-5.61,.14,.07);const o=B(p,glow(cian),0,.9,-5.61,.22,.08,.22);o.rotation.y=.5;pieza(p,cono,glow(0xff81c5),.42,.94,-5.61,.16,.2,.16)});
  // Servidores, impresora 3D y mesa de prototipos.
  [-8,8].forEach((x,j)=>{B(fijo,tinta,x,1.25,-5,1.1,2.5,.8);for(let i=0;i<5;i++){B(fijo,0x52639d,x,.4+i*.4,-4.57,.88,.28,.05);B(fijo,glow(i%2?cian:amarillo),x+.3,.4+i*.4,-4.52,.08,.08,.03)}});
  B(fijo,blanco,-8,.47,-2.8,1.4,.85,1);B(fijo,tinta,-8,1.1,-2.8,1.05,.85,.7);B(fijo,cian,-8,1.11,-2.4,.78,.55,.05);B(fijo,lila,-8,1.03,-2.34,.3,.35,.05);
  B(fijo,blanco,8,.6,-2.8,1.6,.16,1);[-.65,.65].forEach(dx=>B(fijo,azul,8+dx,.3,-2.8,.1,.6,.1));B(fijo,tinta,8,1.05,-2.9,.85,.65,.1);B(fijo,glow(cian),8,1.05,-2.83,.67,.47,.03);
  // Árboles geométricos, arbustos y bancas sin alterar el registro global de colisiones.
  [[-9,2], [9,2],[-7.5,7.3],[7.5,7.3],[-9,-7],[9,-7]].forEach(([x,z],i)=>{D(fijo,0x6b5788,x,.52,z,.12,1.04);pieza(fijo,cono,i%2?0x62d39f:0x50bd99,x,1.45,z,.75,1.55,.75);pieza(fijo,cono,i%2?0x8ce4c3:0x87d6ef,x,2.15,z,.54,1.2,.54)});
  [[-9,4.4],[9,4.4],[-6.2,8.5],[6.2,8.5],[-9,-.5],[9,-.5]].forEach(([x,z],i)=>{S(fijo,0x3db990,x,.23,z,.35);S(fijo,i%2?lila:amarillo,x+.22,.3,z,.14)});
  [[-4,7.8],[4,7.8]].forEach(([x,z])=>{B(fijo,lila,x,.45,z,1.4,.15,.5);[-.5,.5].forEach(dx=>B(fijo,tinta,x+dx,.22,z,.12,.44,.4));B(fijo,blanco,x,.75,z-.2,1.4,.35,.1)});
  // Dos robots y un puente de luz con paneles abstractos.
  [[-7,5.3],[7,5.3]].forEach(([x,z],i)=>{D(fijo,tinta,x,.14,z,.35,.22);B(fijo,blanco,x,.58,z,.65,.7,.5);B(fijo,azul,x,1.08,z,.7,.46,.48);B(fijo,glow(cian),x,1.1,z+.25,.48,.18,.03);[-.2,.2].forEach(dx=>S(fijo,glow(amarillo),x+dx,1.1,z+.28,.045));D(fijo,lila,x,1.4,z,.04,.22)});
  [-2.4,2.4].forEach(x=>{B(fijo,azul,x,.95,-1,.18,1.9,.18);B(fijo,glow(cian),x,1.9,-1,.34,.12,.34)});B(fijo,glow(cian),0,1.94,-1,4.8,.08,.1);
  [[-7,-7],[7,-7]].forEach(([x,z])=>{B(fijo,tinta,x,1.3,z,.08,2.6,.08);B(fijo,glow(cian),x,2.15,z,.85,.7,.04);const o=A(fijo,glow(amarillo),x,2.15,z+.04,.23);o.rotation.z=.3});
  // Mesas de experimentación y pequeños circuitos decorativos.
  [[-9,4.3],[9,4.3]].forEach(([x,z],i)=>{
    B(fijo,blanco,x,.7,z,1.25,.13,.75);[-.5,.5].forEach(dx=>B(fijo,azul,x+dx,.35,z,.09,.7,.09));
    B(fijo,tinta,x,.87,z,1,.13,.52);[-.3,0,.3].forEach((dx,j)=>{D(fijo,[cian,amarillo,lila][j],x+dx,.98,z,.09,.1);B(fijo,glow(j===i?cian:amarillo),x+dx,1.04,z,.08,.03,.08)});
  });
  [[-6.3,-3.1],[6.3,-3.1]].forEach(([x,z],i)=>{
    B(fijo,0xe7e9ff,x,.14,z,1.55,.25,1.05);B(fijo,lila,x,.3,z,1.38,.08,.9);
    B(fijo,blanco,x,.7,z,1,.72,.55);B(fijo,tinta,x,1.15,z,.85,.18,.48);
    B(fijo,glow(i?amarillo:cian),x,1.15,z+.25,.6,.07,.03);
  });
  // Jardines técnicos, adoquines y nodos luminosos dan escala al primer plano.
  [[-6.1,6.7],[6.1,6.7],[-9,6],[9,6]].forEach(([x,z],i)=>{
    B(fijo,0x6d73bc,x,.13,z,1.2,.22,.7);B(fijo,0x388f83,x,.27,z,1.04,.09,.53);
    [-.35,0,.35].forEach((dx,j)=>{S(fijo,0x62d5a9,x+dx,.41,z,.2);S(fijo,[cian,lila,amarillo][(i+j)%3],x+dx,.57,z,.07)})
  });
  [[-2.8,8.5],[2.8,8.5],[-3.1,5.7],[3.1,5.7],[-8.4,0],[8.4,0]].forEach(([x,z],i)=>{
    D(fijo,0x8ca8dc,x,.055,z,.36,.08);D(fijo,glow(i%2?cian:amarillo),x,.11,z,.1,.04);
  });
  for(let i=0;i<22;i++){let x=-5.3+i*.5;B(fijo,i%2?cian:amarillo,x,4.52,-5.45,.28,.06,.38)}
  [-3,3].forEach(x=>{B(fijo,azul,x,3.2,-4.84,1.25,.65,.12);B(fijo,glow(cian),x,3.2,-4.75,1.05,.47,.04);for(let j=0;j<3;j++)B(fijo,glow(j===1?amarillo:blanco),x-.34+j*.3,3.2,-4.7,.12,.12,.02)});
  [[-4.3,-7],[4.3,-7]].forEach(([x,z])=>{B(fijo,blanco,x,.5,z,1.6,.1,.75);[-.65,.65].forEach(dx=>B(fijo,lila,x+dx,.25,z,.1,.5,.1));B(fijo,tinta,x,1,z-.25,.85,.7,.08);B(fijo,glow(cian),x,1,z-.2,.68,.52,.03);B(fijo,azul,x,.57,z+.16,.75,.04,.25)});
  [[-8,7.8],[8,7.8]].forEach(([x,z])=>{B(fijo,lila,x,.7,z,.14,1.4,.14);B(fijo,blanco,x,1.4,z,1.1,.12,.55);B(fijo,glow(cian),x,1.34,z+.3,.8,.05,.04)});
  [[-9,4.3,.6],[9,4.3,.6],[-7,5.3,.35],[7,5.3,.35],[-4,7.8,.5],[4,7.8,.5],[-6.3,-3.1,.7],[6.3,-3.1,.7]].forEach(q=>obst.push(q));
  g.add(unir(fijo));
  // Dron y baliza animados permanecen fuera del bloque estático.
  const dron=new THREE.Group();B(dron,blanco,0,0,0,.55,.18,.45);[-1,1].forEach(x=>[-1,1].forEach(z=>{B(dron,tinta,x*.32,0,z*.24,.35,.05,.05);const r=A(dron,glow(cian),x*.5,.04,z*.24,.18);r.rotation.x=Math.PI/2}));const movil=unir(dron);movil.position.set(7,3.2,-3.5);g.add(movil);const movil2=movil.clone();movil2.position.set(-7,3.6,-3.7);g.add(movil2);
  const baliza=S(g,glow(amarillo),-8,2.7,-5,.11);
  function anim(t,dt){if(typeof calm!=='undefined'&&calm)return;movil.position.y=3.2+.12*Math.sin(t*1.3);movil.rotation.y=.12*Math.sin(t*.7);movil2.position.y=3.6+.1*Math.sin(t*1.1+1);baliza.scale.setScalar(.85+.15*Math.sin(t*2))}
  return {g,at,obst,occ,npc,pistas,antes,despues,anim};
}
