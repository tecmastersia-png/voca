/* VOCA: laboratorio de software. Script global para Three.js r128. */
function construirTecnologia(){
  const g=new THREE.Group(), fijo=new THREE.Group();
  const at={biblioteca:[-5,1],bodega:[5,1],colores:[0,-5]};
  const npc={biblioteca:[[-6.8,1.7,1.2],[-5,3,Math.PI],[-3.2,1.7,-1.2]],bodega:[[3.2,1.7,1.2],[5,3,Math.PI],[6.8,1.7,-1.2]],colores:[[-1.9,-4.5,1.3],[0,-3,Math.PI],[1.9,-4.5,-1.3]]};
  const pistas={biblioteca:[[-7.8,3.4],[-5.1,4.9],[-7.8,-.5]],bodega:[[7.8,3.4],[5.1,4.9],[7.8,-.5]],colores:[[-3.3,-6],[0,-1.6],[3.3,-6]]};
  const obst=[[-5,-.35,.65],[5,-.35,.65],[0,-6.4,.65],[-8.7,-6.1,.7],[8.7,-6.1,.7],[-9,-3,.65],[9,-3,.65],[-9,0,.65],[9,0,.65],[-9,5.5,.65],[9,5.5,.65],[-6.5,7.8,.65],[6.5,7.8,.65]];
  const occ=obst.map(q=>[q[0],q[1],q[2],2]);
  const antes={},despues={}, azul=0x244fda, tinta=0x171e50, lila=0x8252ee, cian=0x39e5ee, amarillo=0xffd75c, blanco=0xf5f6ff;
  const cubo=G('tecnologia-cubo',()=>new THREE.BoxGeometry(1,1,1));
  const esfera=G('tecnologia-esfera',()=>new THREE.IcosahedronGeometry(1,2));
  const esferaFina=G('tecnologia-esfera-fina',()=>new THREE.IcosahedronGeometry(1,3));
  const cilindro=G('tecnologia-cilindro',()=>new THREE.CylinderGeometry(1,1,1,24));
  const aro=G('tecnologia-aro',()=>new THREE.TorusGeometry(1,.055,8,32));
  function pieza(p,geo,c,x,y,z,sx,sy,sz){const o=me(geo,c,x,y,z);o.scale.set(sx,sy,sz);p.add(o);return o}
  const B=(p,c,x,y,z,w,h,d)=>pieza(p,cubo,c,x,y,z,w,h,d);
  const D=(p,c,x,y,z,r,h)=>pieza(p,cilindro,c,x,y,z,r,h,r);
  const S=(p,c,x,y,z,r)=>pieza(p,esfera,c,x,y,z,r,r,r);
  const A=(p,c,x,y,z,r)=>pieza(p,aro,c,x,y,z,r,r,r);
  const beam=(p,c,a,b,w)=>{const v=new THREE.Vector3().subVectors(new THREE.Vector3(...b),new THREE.Vector3(...a)),o=B(p,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,v.length(),w);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o};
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
  // Isla y plaza de piedra: el eje de circulaci?n permanece abierto.
  fijo.add(terrain(10.75,6.7,0x55be78,0x626b9c));
  [[-7,-1,2.1],[7,-1,2],[-7,5,1.8],[7,5,1.8]].forEach(q=>D(fijo,0x79d28a,q[0],.035,q[1],q[2],.025));
  function camino(q){fijo.add(ribbon(q,1.8,0x536caa,.055),ribbon(q,1.58,0xc3cbe2,.065),ribbon(q,1.36,0xe2e5f1,.075))}
  camino([[0,10.8],[0,8],[0,5],[0,2],[0,-2],[0,-5.2]]);
  camino([[0,2.4],[-2,2.2],[-3.5,1.6],[-5,1]]);camino([[0,2.4],[2,2.2],[3.5,1.6],[5,1]]);
  D(fijo,0x667cad,0,.067,1.1,3.25,.06);D(fijo,0xd4d9e7,0,.105,1.1,3.02,.045);
  [2.65,2.05,1.35].forEach((r,i)=>{let o=A(fijo,i===1?0x9eaecd:0x8397c0,0,.14,1.1,r);o.rotation.x=Math.PI/2;o.scale.z=.13});
  for(let i=0;i<28;i++){let a=i*Math.PI*2/28;let o=B(fijo,0xb6c2d8,Math.cos(a)*2.4,.135,1.1+Math.sin(a)*2.4,.42,.025,.035);o.rotation.y=-a}
  // Dos cuerpos de laboratorio con estanter?as visibles y ventanas enmarcadas.
  B(fijo,0x303a98,0,.17,-7.25,12.8,.34,3.5);
  B(fijo,0x3b2bb0,-2.15,2.33,-8.75,8.5,4.3,.35);B(fijo,0x1552cf,4.15,1.95,-8.75,4,3.55,.35);
  [-6.25,6.25].forEach(x=>B(fijo,0x5633c3,x,2.1,-7.15,.35,4.15,3.5));
  B(fijo,0x35208d,-2.1,4.55,-7.15,8.6,.28,3.7);B(fijo,0x7950ed,4.1,3.9,-7.15,4.2,.28,3.7);
  B(fijo,0x17c1df,-2.1,4.72,-7.15,8.7,.07,3.7);B(fijo,0xa693ff,4.1,4.08,-7.15,4.3,.08,3.7);
  // Perfiles redondeados horizontales y marcos acristalados.
  let roof=D(fijo,0x6240db,-2.1,4.49,-7.1,.3,8.5);roof.rotation.z=Math.PI/2;
  [-5.55,-3.75,-1.95,-.15,1.65,3.45,5.25].forEach((x,i)=>{
    B(fijo,0x111f61,x,2.2,-8.49,1.55,3.05,.1);B(fijo,glow(i%2?0x477be2:0x4764c5),x,2.2,-8.42,1.42,2.92,.04);
    for(let j=0;j<3;j++){B(fijo,0x77ebef,x,1.25+j*.73,-8.33,1.35,.06,.12);for(let k=0;k<5;k++)B(fijo,[cian,lila,amarillo,blanco,0xff7da9][(i+j+k)%5],x-.52+k*.26,1.52+j*.73,-8.24,.16,.46,.14)}
    B(fijo,0xcef8ff,x-.82,2.2,-5.49,.1,3.7,.14);B(fijo,0xcef8ff,x+.82,2.2,-5.49,.1,3.7,.14);B(fijo,0x77dfff,x,3.98,-5.49,1.72,.1,.14);B(fijo,0x77dfff,x,.4,-5.49,1.72,.1,.14);
  });
  B(fijo,azul,0,4.2,-5.46,12.4,.22,.32);B(fijo,glow(cian),0,4.05,-5.27,12,.065,.05);
  [-4.3,4].forEach((x,i)=>{B(fijo,i?cian:0xffc44e,x,3.12,-5.15,2.65,.13,.85);for(let j=0;j<6;j++)B(fijo,i?blanco:0xffeead,x-1.1+j*.44,3.05,-4.72,.21,.1,.06)});
  for(let i=0;i<3;i++)B(fijo,[0xa6b8d7,0xc3cde2,0xe2e7ef][i],0,.1+i*.1,-5.32+i*.3,5.4-i*.3,.2,.5);
  // Robot de techo: silueta ancha, altura total inferior a seis.
  B(fijo,tinta,0,5.12,-6.65,1.95,.95,.6);B(fijo,cian,0,5.15,-6.3,1.68,.7,.13);
  [-.48,.48].forEach(x=>B(fijo,glow(amarillo),x,5.2,-6.2,.24,.18,.08));B(fijo,blanco,0,4.84,-6.2,.65,.08,.08);
  [-1,1].forEach(x=>{B(fijo,lila,x,5.08,-6.65,.18,.48,.42);B(fijo,blanco,x*.64,5.66,-6.65,.08,.18,.08)});
  for(let i=0;i<8;i++)B(fijo,i%2?cian:lila,-5.4+i*1.5,4.82,-7.9,.7,.1,.6);
  // Estaciones de los tres retos.
  function escritorio(x,c){B(fijo,c,x,.65,-.35,1.55,1.3,.9);B(fijo,blanco,x,1.34,-.35,1.75,.12,1.05);B(fijo,tinta,x,1.75,-.45,1.1,.8,.16);B(fijo,0x475890,x,1.75,-.35,.94,.64,.04)}
  escritorio(-5,azul);escritorio(5,lila);
  B(fijo,tinta,0,1.05,-6.4,1.8,2.1,.9);B(fijo,azul,0,1.15,-5.91,1.58,1.8,.1);B(fijo,0x26376d,0,1.5,-5.83,1.3,.9,.06);
  ['biblioteca','bodega','colores'].forEach(k=>{antes[k]=new THREE.Group();despues[k]=new THREE.Group();g.add(antes[k],despues[k]);despues[k].visible=false});
  function estado(dest,fn){const p=new THREE.Group();fn(p);dest.add(unir(p))}
  estado(antes.biblioteca,p=>{B(p,glow(0xff536f),-5,1.75,-.31,.82,.48,.04);for(let i=0;i<3;i++){let o=B(p,[amarillo,cian,blanco][i],-5.55+i*.5,.26,.3,.65,.15,.45);o.rotation.y=i*.6}});
  estado(despues.biblioteca,p=>{B(p,glow(0x62f5ae),-5,1.75,-.31,.82,.48,.04);B(p,blanco,-5,.53,.3,1.05,.9,.35);for(let i=0;i<4;i++)B(p,[azul,cian,lila,amarillo][i],-5.39+i*.26,.55,.51,.18,.65,.06)});
  estado(antes.bodega,p=>{B(p,glow(0xff536f),5,1.75,-.31,.82,.48,.04);[-.55,0,.55].forEach((x,i)=>{let o=B(p,0xffc668,5+x,.25,.28,.42,.42,.38);o.rotation.z=(i-1)*.4})});
  estado(despues.bodega,p=>{B(p,glow(0x62f5ae),5,1.75,-.31,.82,.48,.04);[-.45,0,.45].forEach(x=>B(p,0xffc668,5+x,.32,.3,.38,.55,.38))});
  estado(antes.colores,p=>{[-.4,0,.4].forEach(x=>B(p,0x99a5bc,x,1.5,-5.77,.3,.55,.04))});
  estado(despues.colores,p=>{[-.4,0,.4].forEach((x,i)=>B(p,glow([amarillo,cian,0xff79bf][i]),x,1.5,-5.77,.3,.55,.04))});
  // Servidor y pantalla de gr?ficos.
  B(fijo,tinta,-8.7,1.15,-6.1,1.25,2.3,.85);for(let i=0;i<5;i++){B(fijo,0x4c5e9a,-8.7,.35+i*.4,-5.65,1,.29,.06);for(let j=0;j<3;j++)S(fijo,glow(j%2?cian:amarillo),-9.05+j*.15,.35+i*.4,-5.6,.055)}
  B(fijo,tinta,8.7,1.23,-6.1,1.65,1.8,.26);B(fijo,0x2251a5,8.7,1.27,-5.94,1.44,1.55,.05);for(let i=0;i<5;i++)B(fijo,[cian,lila,amarillo][i%3],8.18+i*.26,.85+i*.17,-5.88,.17,.25+i*.26,.04);
  // Impresora 3D y robot industrial.
  B(fijo,blanco,-9,.46,-3,1.45,.85,1);B(fijo,tinta,-9,1.32,-3,1.25,1,.85);B(fijo,cian,-9,1.33,-2.55,1,.75,.05);B(fijo,lila,-9,1.06,-2.49,.5,.25,.06);B(fijo,amarillo,-9,1.55,-2.48,.16,.25,.08);
  D(fijo,tinta,9,.12,-3,.7,.2);D(fijo,lila,9,.42,-3,.42,.5);beam(fijo,azul,[9,.65,-3],[8.65,1.45,-3],.26);S(fijo,amarillo,8.65,1.45,-3,.18);beam(fijo,cian,[8.65,1.45,-3],[9.25,2,-3],.22);S(fijo,blanco,9.25,2,-3,.2);beam(fijo,lila,[9.25,2,-3],[9.6,1.65,-3],.15);
  // Arcade y tel?fono gigante.
  B(fijo,lila,-9,.85,0,1.2,1.7,.85);B(fijo,tinta,-9,1.48,.45,1.05,.8,.08);B(fijo,glow(cian),-9,1.48,.51,.85,.6,.04);B(fijo,amarillo,-9,.88,.55,1.15,.15,.4);S(fijo,0xff6d9d,-9,.99,.64,.1);
  B(fijo,tinta,9,1.15,0,1.18,2.3,.25);B(fijo,0x2970df,9,1.17,.15,1,1.92,.05);for(let i=0;i<4;i++)for(let j=0;j<3;j++)B(fijo,[cian,amarillo,lila][(i+j)%3],8.7+j*.3,.62+i*.34,.19,.2,.2,.03);
  // Mesas de prototipos y visor VR: objetos bajos en primer plano.
  B(fijo,blanco,-9,.66,5.5,1.55,.14,.9);[-.6,.6].forEach(x=>B(fijo,azul,-9+x,.33,5.5,.12,.66,.12));B(fijo,tinta,-9,.78,5.5,1.2,.1,.65);for(let i=0;i<4;i++)D(fijo,[cian,lila,amarillo,blanco][i],-9.45+i*.3,.9,5.5,.09,.14);
  D(fijo,azul,9,.35,5.5,.55,.7);D(fijo,blanco,9,.73,5.5,.65,.12);B(fijo,tinta,9,1.03,5.5,1,.48,.55);B(fijo,glow(cian),9,1.03,5.8,.8,.27,.05);[-.55,.55].forEach(x=>B(fijo,lila,9+x,1.03,5.5,.12,.2,.5));
  // Coche aut?nomo y antena baja.
  B(fijo,cian,-6.5,.4,7.8,1.65,.48,.9);B(fijo,blanco,-6.5,.73,7.8,.9,.3,.75);B(fijo,tinta,-6.5,.76,8.19,.65,.18,.04);[-.6,.6].forEach(x=>[-.47,.47].forEach(z=>{let o=D(fijo,tinta,-6.5+x,.25,7.8+z,.21,.16);o.rotation.x=Math.PI/2}));D(fijo,amarillo,-6.5,.99,7.8,.13,.16);
  D(fijo,tinta,6.5,.16,7.8,.58,.26);B(fijo,azul,6.5,.65,7.8,.22,.9,.22);let dish=A(fijo,lila,6.5,1.17,7.8,.42);dish.rotation.x=.35;S(fijo,glow(cian),6.5,1.17,7.8,.12);
  // Nodos de circuitos de volumen real, repartidos por los laterales.
  for(let i=0;i<112;i++){let side=i%2?1:-1, x=side*(7.6+(i%5)*.35),z=-5.3+Math.floor(i/10)*1.05;if(Math.hypot(x,z)>10.9)continue;S(fijo,i%4?0x64d8b4:cian,x,.09,z,.045)}
  for(let i=0;i<21;i++)pieza(fijo,esferaFina,i%2?cian:lila,-5.2+i*.52,4.83,-7.9,.14,.14,.14);
  g.add(unir(fijo));
  const dron=new THREE.Group();B(dron,blanco,0,0,0,.7,.2,.5);[-1,1].forEach(x=>[-1,1].forEach(z=>{beam(dron,tinta,[0,0,0],[x*.55,0,z*.45],.06);let o=A(dron,cian,x*.55,.04,z*.45,.2);o.rotation.x=Math.PI/2}));const vuelo=unir(dron);g.add(vuelo);
  const luz=S(g,glow(cian),-8.7,2.22,-5.57,.1), pulso=S(g,glow(amarillo),6.5,1.17,7.8,.13);
  const rotor=B(g,glow(cian),-9,1.56,-2.43,.35,.05,.04),senal=B(g,glow(amarillo),8.7,2.08,-5.84,.25,.08,.04),cursor=B(g,glow(blanco),-5,1.75,-.27,.08,.32,.03);
  function anim(t,dt){if(typeof calm!=='undefined'&&calm)return;vuelo.position.set(7.9+Math.cos(t*.6)*.65,3+.12*Math.sin(t*1.4),-3.8+Math.sin(t*.6)*.65);vuelo.rotation.y=-t*.6;luz.scale.setScalar(.1*(.7+.3*(.5+.5*Math.sin(t*3))));pulso.scale.setScalar(.13*(.8+.2*Math.sin(t*2)));rotor.position.x=-9+.26*Math.sin(t*1.4);senal.scale.x=.6+.4*(.5+.5*Math.sin(t*1.8));cursor.visible=Math.sin(t*2)>0}
  return {g,at,obst,occ,npc,pistas,antes,despues,anim};
}




