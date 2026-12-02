/* PLANO DE UNA FERIA: ubicar puestos y probar el flujo de visitantes.
   Rejilla de 1 m. Cada visitante busca 2 productos: sigue un campo de distancias (BFS) hasta el puesto y luego a la salida.
   Velocidad = 1.25·(1 − .34·(vecinos en la celda − 1)). Compra si llega al frente y hay menos de 3 en cola; también compra al paso (8 %).
   Coche y silla solo usan celdas con 2 m libres. */
registrarSim('feria',(X,D)=>{
  const es=X.escena,V=(x,y,z)=>new THREE.Vector3(x,y,z),TX=D.textos,REQ=D.requisitos,NX=10,NZ=14,x0=-NX/2+.5,z0=-NZ/2+.5,CE=(x,z)=>x+z*NX;
  let fase='diseno',corre=null,T=0,sel=null,ult=0,lluvia=0,campos={},salida=null,ancho=null,ocup=new Uint8Array(NX*NZ),dens=new Float32Array(NX*NZ),calor=new Float32Array(NX*NZ),tot=null;
  X.exposicion(1.0);es.fog=new THREE.Fog(C(0xe2c9a8),34,110);const cie=X.cielo(0x55749a,0xd3b79a,0xf0cfa0);const sol=X.sol(0xffd6a0,2.1,[-9,11,7],0xd5def0,0x6b5540,.62);
  const adq=X.malla(new THREE.PlaneGeometry(NX+2.4,60),new THREE.MeshStandardMaterial({color:C(0xa39786),map:textura('adoquin',256,1,(g,n)=>{g.fillStyle='#8d8578';g.fillRect(0,0,n,n);let s=3;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let j=0;j<8;j++)for(let i=0;i<5;i++){const q=170+r()*50;g.fillStyle='rgb('+q+','+(q-8)+','+(q-22)+')';g.fillRect(i*52+(j%2)*26-24,j*32+2,48,28)}}),roughness:.95}));adq.material.map.repeat.set(6,28);adq.rotation.x=-Math.PI/2;adq.castShadow=false;es.add(adq);
  const sue=X.malla(new THREE.PlaneGeometry(160,160),MATS.tierra(),0,-.05);sue.rotation.x=-Math.PI/2;es.add(sue);
  /* fachadas */
  const mu=k=>new THREE.MeshStandardMaterial({color:C(k),map:ruidoTex('muro','#efefef',['#dcdcdc','#ffffff','#e4e4e4'],2),roughness:.95}),vid=new THREE.MeshStandardMaterial({color:C(0x2f3d47),roughness:.25,metalness:.2}),pue=new THREE.MeshStandardMaterial({color:C(0x5b3f2c),roughness:.8}),bal=MATS.madera();
  const fondo=new THREE.Group();
  [-1,1].forEach(s=>{for(let i=0;i<6;i++){const z=-17+i*6.4,h=3.2+((i*5+(s>0?2:0))%3)*1.3,x=s*(NX/2+3.2);fondo.add(X.malla(new THREE.BoxGeometry(4.2,h,6.2),mu([0xd9b07c,0xb5664a,0xdcd3bf,0x7f9aa0,0xc98f63,0xa8ad92][(i+(s>0?3:0))%6]),x,h/2,z));const f=x-s*2.12;fondo.add(X.malla(new THREE.BoxGeometry(.08,2.1,1),pue,f,1.05,z-1.4),X.malla(new THREE.BoxGeometry(.08,1,1.1),vid,f,1.6,z+1.3));if(h>4.4){fondo.add(X.malla(new THREE.BoxGeometry(.08,1.1,.9),vid,f,h-1.2,z-1.2),X.malla(new THREE.BoxGeometry(.8,.08,2.6),bal,f-s*.3,h-2,z+1.2));for(let q=0;q<7;q++)fondo.add(X.malla(new THREE.BoxGeometry(.05,.8,.05),bal,f-s*.66,h-1.6,z+q*.4))}fondo.add(X.malla(new THREE.BoxGeometry(4.4,.16,6.3),mu(0x8d7a66),x,h+.06,z))}});
  [-1,1].forEach(s=>[-9,-1,7].forEach(z=>{fondo.add(X.cil(.05,.08,4.2,0x3a3f44,s*(NX/2+.75),2.1,z));const l=new THREE.Mesh(new THREE.SphereGeometry(.16,14,10),new THREE.MeshBasicMaterial({color:C(0xfff0c8)}));l.position.set(s*(NX/2+.5),4.2,z);fondo.add(l)}));
  es.add(bake(fondo));
  /* mapa de flujo */
  const cv=X.lamina(NX,NZ,320,(g,w,h)=>{g.clearRect(0,0,w,h);const a=w/NX,b=h/NZ;for(let z=0;z<NZ;z++)for(let x=0;x<NX;x++){const k=Math.min(1,calor[CE(x,z)]/9);if(k>.04){g.fillStyle='rgba('+(k>.6?'190,50,25':'214,150,40')+','+(k*.62).toFixed(2)+')';g.fillRect(x*a+1,z*b+1,a-2,b-2)}}if(fase==='diseno'){g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=1;for(let i=0;i<=NX;i++){g.beginPath();g.moveTo(i*a,0);g.lineTo(i*a,h);g.stroke()}for(let i=0;i<=NZ;i++){g.beginPath();g.moveTo(0,i*b);g.lineTo(w,i*b);g.stroke()}}if(lluvia>0){g.fillStyle='rgba(70,110,140,.4)';D.charco.forEach(q=>{g.beginPath();g.ellipse((q[0]+.5)*a,(q[1]+.5)*b,a*1.3,b,0,0,7);g.fill()})}},0,.03,0);cv.malla.rotation.x=-Math.PI/2;cv.malla.material.transparent=true;cv.malla.material.depthWrite=false;cv.malla.castShadow=false;
  /* puestos */
  const PU=D.puestos.map((d,i)=>{const g=new THREE.Group();es.add(g);const h=new THREE.Group();h.add(X.caja(1.8,.8,.8,0x6b4c33,0,.4,0,.03),X.caja(1.9,.06,.95,0x8c6b4a,0,.83,0,.02));[[-.85,-.4],[.85,-.4],[-.85,.4],[.85,.4]].forEach(q=>h.add(X.cil(.025,.025,2.2,0x8b9398,q[0],1.1,q[1],8)));
    const t=X.malla(new THREE.BoxGeometry(2.1,.05,1.5),new THREE.MeshStandardMaterial({map:textura('toldo'+i,64,1,(c,n)=>{for(let k=0;k<8;k++){c.fillStyle=k%2?'#e8dfcb':d.color;c.fillRect(k*8,0,8,n)}}),roughness:.9}),0,2.25,.12);t.rotation.x=.14;g.add(t);const fal=X.malla(new THREE.BoxGeometry(2.1,.22,.03),t.material,0,2.06,.86);g.add(fal);
    for(let k=0;k<14;k++){const x=-.78+(k%7)*.26,z=k<7?-.16:.2;h.add(d.tipo==='ropa'?X.caja(.2,.08,.26,[0x8a3a3a,0x2f4f6b,0xc9b48c,0x4f6b4a][k%4],x,.9,z,.02):d.tipo==='jugos'?X.cil(.06,.05,.2,[0xd98a2c,0xb5382f,0x8fae4a][k%3],x,.96,z,12):X.malla(new THREE.SphereGeometry(d.tipo==='pan'?.11:.1,12,10),new THREE.MeshStandardMaterial({color:C(d.tipo==='pan'?0xb9803f:d.tipo==='artesania'?[0x9c4a36,0x3f6b72,0xd9b56a][k%3]:[0xb5382f,0xd98a2c,0x8fae4a,0xd9c04a][k%4]),roughness:.7}),x,.94,z))}g.add(bake(h));
    const v=figura({ropa:[0x4a5c6b,0x7a4a38,0x5c6b48,0x6b5a7a,0x8a6a3f,0x3f5a56][i],delantal:0xd8d2c2,cabello:i%2?'mono':'corto',piel:[0xb98260,0x9c6a48,0xc08a63][i%3]});v.position.set(0,0,-.75);g.add(v);
    const moneda=X.cil(.16,.16,.045,0xe9b940,0,2.7,0,12);moneda.visible=false;g.add(moneda);
    const e=X.etiqueta(V(0,0,0),d.n,'');const p={g,d,v,e,moneda,cx:d.x,cz:d.z,r:d.r||0,ventas:0,cola:0,ix:d.x,iz:d.z,ir:d.r||0};return p});
  const celdas=(p,cx,cz,r)=>{cx=cx==null? p.cx:cx;cz=cz==null? p.cz:cz;r=r==null? p.r:r;return r%2?[[cx,cz],[cx,cz+1]]:[[cx,cz],[cx+1,cz]]},dir=r=>[[0,1],[1,0],[0,-1],[-1,0]][r],frente=p=>{const d=dir(p.r);return celdas(p).map(c=>[c[0]+d[0],c[1]+d[1]])};
  const cabe=(p,cx,cz,r)=>celdas(p,cx,cz,r).every(c=>c[0]>=0&&c[1]>=0&&c[0]<NX&&c[1]<NZ&&!PU.some(q=>q!==p&&celdas(q).some(k=>k[0]===c[0]&&k[1]===c[1])));
  function coloca(p){const c=celdas(p),mx=(c[0][0]+c[1][0])/2,mz=(c[0][1]+c[1][1])/2;p.g.position.set(x0+mx,0,z0+mz);p.g.rotation.y=[0,Math.PI/2,Math.PI,-Math.PI/2][p.r];p.e.v.set(x0+mx,2.75,z0+mz)}
  function bfs(metas,bloq){const d=new Int16Array(NX*NZ).fill(-1),q=[];metas.forEach(m=>{if(m[0]>=0&&m[1]>=0&&m[0]<NX&&m[1]<NZ&&!bloq[CE(m[0],m[1])]&&d[CE(m[0],m[1])]<0){d[CE(m[0],m[1])]=0;q.push(m)}});for(let i=0;i<q.length;i++){const[x,z]=q[i],k=d[CE(x,z)];[[1,0],[-1,0],[0,1],[0,-1]].forEach(w=>{const a=x+w[0],b=z+w[1];if(a>=0&&b>=0&&a<NX&&b<NZ&&!bloq[CE(a,b)]&&d[CE(a,b)]<0){d[CE(a,b)]=k+1;q.push([a,b])}})}return d}
  function planea(){ocup.fill(0);PU.forEach(p=>celdas(p).forEach(c=>{ocup[CE(c[0],c[1])]=1}));ancho=new Uint8Array(NX*NZ);for(let z=0;z<NZ;z++)for(let x=0;x<NX;x++){let ok=!ocup[CE(x,z)];if(ok){const a=x>0&&!ocup[CE(x-1,z)],b=x<NX-1&&!ocup[CE(x+1,z)];ok=a||b}ancho[CE(x,z)]=ok?0:1}
    const sal=[],ent=[];for(let x=0;x<NX;x++){sal.push([x,0]);ent.push([x,NZ-1])}salida={norte:bfs(sal,ocup),sur:bfs(ent,ocup),norteA:bfs(sal,ancho)};PU.forEach((p,i)=>{campos[i]=bfs(frente(p),ocup);p.accA=bfs(frente(p),ancho)});
    const ac=salida.norteA,ok=[...Array(NX).keys()].some(x=>ac[CE(x,NZ-1)]>=0);tot={acceso:ok}}
  /* visitantes */
  const N=D.maxVisitas,NVIS=8,mul=X.multitud(NVIS);let A=[];
  const coche=new THREE.Group();coche.add(X.caja(.42,.3,.6,0x3a4a5c,0,.62,0,.08),X.caja(.4,.04,.04,0x22262b,0,1,-.42,.01));[[-.2,.24],[.2,.24],[-.2,-.24],[.2,-.24]].forEach(q=>{const w=X.cil(.1,.1,.04,0x1c1f23,q[0],.1,q[1],14);w.rotation.z=Math.PI/2;coche.add(w)});const mama=figura({ropa:0x7a4a5c,cabello:'largo',alto:1.62});mama.position.z=-.75;coche.add(mama);es.add(coche);
  const silla=new THREE.Group();silla.add(X.caja(.46,.06,.46,0x22262b,0,.5,0,.02),X.caja(.46,.5,.05,0x22262b,0,.76,-.24,.02));[-.27,.27].forEach(q=>{const w=X.malla(new THREE.TorusGeometry(.28,.025,8,26),MATS.acero(0x6a7278),q,.3,-.05);w.rotation.y=Math.PI/2;silla.add(w)});const joven=figura({ropa:0x3f6b72,cabello:'corto',alto:1.6});joven.position.set(0,-.02,-.05);joven.userData.sienta();joven.position.y=-.28;silla.add(joven);es.add(silla);coche.visible=silla.visible=false;
  let sem=41;const rz=()=>(sem=(sem*16807)%2147483647)/2147483647;
  const CATS=D.puestos.map(d=>d.tipo);
  function nuevo(i,esp){const n=rz()>.35,w=[Math.floor(rz()*PU.length),Math.floor(rz()*PU.length)];return {i,esp,x:x0+Math.floor(rz()*NX)*1+(rz()-.5)*.4,z:(n? z0+NZ-1+1+rz()*2:z0-1-rz()*2),n,quiere:w,esp2:0,fase:rz()*6,vivo:true,ang:n? Math.PI:0,lento:0,tv:0,alto:1.5+rz()*.25,esper:0}}
  function arranca(fr){corre={fr,t:0,cupo:fr.n,sale:0,A:[],at:0,tt:0};A=corre.A;lluvia=fr.lluvia?1:0;PU.forEach(p=>{p.cola=0});const e1=nuevo(-1,coche),e2=nuevo(-2,silla);[e1,e2].forEach((q,k)=>{q.n=true;q.x=x0+NX/2-.5+(k?1.6:-1.6);q.z=z0+NZ+.6+k*1.6;q.quiere=[];q.ok=false;q.v0=.95});A.push(e1,e2);coche.visible=silla.visible=true}
  const FR=D.franjas;let fi=0,ventas=0,acc=0,accT=0,at=0,att=0;
  function dia(){X.sinMedidas();fase='ensayo';fi=0;ventas=acc=accT=at=att=0;PU.forEach(p=>{p.ventas=0});calor.fill(0);planea();sel=null;X.objetivo(FR[0].nom);X.camara({tx:0,ty:.4,tz:0,az:.16,el:.72,d:18,an:13});X.controles([]);arranca(FR[0])}
  function acaba(){const prom=ventas/PU.length,menor=Math.min(...PU.map(p=>p.ventas)),eq=prom? menor/prom:0,ata=att? at/att:0,ac=accT? acc/accT:0,ok=ventas>=REQ.ventas&&eq>=REQ.equidad&&ac>=1&&ata<=REQ.atasco;
    if(fase==='primera'){fase='diseno';corre=null;coche.visible=silla.visible=false;X.avisar(TX.visto);X.objetivo(TX.diseno);X.camara({tx:0,ty:.3,tz:.2,az:.02,el:.95,d:19,an:13.4});mul.vacia();cv.pinta();ctl();return}
    if(ok){sfx('win');X.avisar('La feria funciona y todas las personas pueden pasar.','ok')}
    X.informe({titulo:ok? TX.cumple:TX.observado,filas:[['Ventas de toda la feria','S/ '+ventas,'S/ '+REQ.ventas+' o más',ventas>=REQ.ventas?'ok':'mal'],['Puesto que menos vendió',Math.round(eq*100)+' % del promedio',Math.round(REQ.equidad*100)+' % o más',eq>=REQ.equidad?'ok':'mal'],['Coche y silla de ruedas',acc+' de '+accT+' cruzaron','todos',ac>=1?'ok':'mal'],['Tiempo en atascos',Math.round(ata*100)+' %','hasta '+Math.round(REQ.atasco*100)+' %',ata<=REQ.atasco?'ok':'mal']],lectura:eq>=.85?TX.leeJusta:ventas>=REQ.ventas? TX.leeVende:TX.leeFalta,resumen:D.resultado,otra:()=>{fase='diseno';corre=null;lluvia=0;coche.visible=silla.visible=false;mul.vacia();X.sinMedidas();X.objetivo(TX.diseno);X.camara({tx:0,ty:.3,tz:.2,az:.02,el:.95,d:19,an:13.4});cv.pinta();ctl()}})}
  function ctl(){X.sinMedidas();planea();X.medida('a','Paso para silla y coche',tot.acceso?'libre':'cerrado',tot.acceso?'ok':'mal');const ll=PU.filter(p=>frente(p).every(c=>c[0]<0||c[1]<0||c[0]>=NX||c[1]>=NZ||ocup[CE(c[0],c[1])]));X.medida('f','Puestos sin frente libre',ll.length+'',ll.length?'mal':'ok');X.controles([sel?{n:'Girar '+sel.d.n.toLowerCase(),f:gira}:null,{n:'Abrir la feria',main:true,f:dia}])}
  function gira(){const r=(sel.r+1)%4;if(cabe(sel,sel.cx,sel.cz,r)){sel.r=r;coloca(sel);ctl()}else{X.avisar(TX.ocupado,'mal');sfx('tense')}}
  PU.forEach(p=>{coloca(p);X.tomable(p.g,{alt:0,alza:.3,dy:1,radio:44,si:()=>fase==='diseno',toma:()=>{sel=p;p.va=[p.cx,p.cz]},suelta:q=>{const cx=Math.round(q.x-x0-(p.r%2?0:.5)),cz=Math.round(q.z-z0-(p.r%2?.5:0));if(cabe(p,cx,cz,p.r)){p.cx=cx;p.cz=cz;sfx('stamp')}else{X.avisar(TX.ocupado);sfx('tense')}coloca(p);ctl()}})});
  planea();X.camara({tx:0,ty:.3,tz:.2,az:.02,el:.95,d:19,an:13.4,min:8,max:34,elMin:.2},true);X.objetivo(TX.diseno);ctl();
  function FRp(){fi=0;ventas=acc=accT=at=att=0;calor.fill(0);arranca({seg:13,n:D.primera})}
  function mueve(a,dt){
    let campo=null;const esp=a.esp;let cx=Math.round(a.x-x0),cz=Math.round(a.z-z0);const den=cz>=0&&cz<NZ&&cx>=0&&cx<NX;
    if(a.esper>0){a.esper-=dt;if(a.esper<=0){const p=PU[a.q];p.cola--;p.ventas+=p.d.precio;ventas+=p.d.precio;a.quiere=a.quiere.filter(k=>k!==a.q);p.sal=1;sfx('pop')}return}
    if(!den){a.z+=(a.n?-1:1)*1.2*dt;a.fase+=dt*6;a.x=Math.max(x0,Math.min(x0+NX-1,a.x));if(a.n&&a.z<z0-5||!a.n&&a.z>z0+NZ+4){a.vivo=false}if(esp&&a.z<z0-.6&&!a.ok){a.ok=true;acc++}return}
    const obj=a.quiere[0];campo=esp? salida.norteA:obj!=null? campos[obj]:a.n? salida.norte:salida.sur;
    if(obj!=null&&campo[CE(cx,cz)]===0){const p=PU[obj];if(p.cola<3){p.cola++;a.q=obj;a.esper=1.1+(lluvia&&D.charco.some(c=>Math.abs(c[0]-p.cx)<2&&Math.abs(c[1]-p.cz)<2)?1.4:0);a.ang=Math.atan2(p.g.position.x-a.x,p.g.position.z-a.z);return}a.quiere.shift();return}
    if(obj!=null&&campo[CE(cx,cz)]<0){a.quiere.shift();return}
    let mj=null,md=1e9;const act=campo[CE(cx,cz)];[[0,a.n?-1:1],[1,0],[-1,0],[0,a.n?1:-1]].forEach(w=>{const x=cx+w[0],z=cz+w[1];if(x<0||x>=NX||z<0||z>=NZ)return;const d=campo[CE(x,z)];if(d<0)return;const q=d+Math.max(0,dens[CE(x,z)]-1)*.8+((a.i*7+x*3+z)%5)*.06;if(q<md){md=q;mj=[x,z]}});
    const dn=dens[CE(cx,cz)],v=(a.v0||1.25)*Math.max(.16,1-.34*Math.max(0,dn-1))*(lluvia?.85:1);att+=dt;if(v<.6)at+=dt;
    if(!mj){if(campo[CE(cx,cz)]<0){a.tv+=dt;if(a.tv>2&&!a.fin){a.fin=1;if(esp)X.avisar(TX.noPasa,'mal')}return}mj=[cx,cz+(a.n?-1:1)]}
    if(act===0&&obj==null)mj=[cx,cz+(a.n?-1:1)];
    const tx=x0+mj[0]+((a.i*13)%7-3)*.07*(esp?0:1),tz=z0+mj[1];X.hacia(a,tx,tz,v,dt);if(a.a!=null)a.ang+=Math.atan2(Math.sin(a.a-a.ang),Math.cos(a.a-a.ang))*Math.min(1,dt*7);a.fase+=dt*v*4.6;
    calor[CE(cx,cz)]+=dt*(dn>2?1.4:.22);
    if(!esp&&obj==null&&!a.imp){PU.forEach((p,k)=>{if(!a.imp&&Math.hypot(p.g.position.x-a.x,p.g.position.z-a.z)<1.9){a.imp=1;if((a.i*31+k*17)%100<8)a.quiere=[k]}})}
  }
  return {
    paso(dt,t){
      PU.forEach((p,i)=>{p.v.userData.quieto(t+i);p.v.userData.mira(Math.sin(t*.6+i)*.5,0);p.sal=Math.max(0,(p.sal||0)-dt*1.6);p.v.userData.brazo('D',-.5-p.sal*1.1,.1,-.6);p.moneda.visible=p.sal>0;p.moneda.position.y=2.7+(1-p.sal)*.65;p.moneda.rotation.z=t*7;const k=fase==='ensayo'||fase==='primera'?p.d.n+' · S/ '+p.ventas:p.d.n;p.e.texto(k,sel===p&&fase==='diseno'?'ojo':'');if(X.enMano()&&X.enMano().o===p.g)p.e.v.set(p.g.position.x,3,p.g.position.z)});
      if(!corre)return;const dr=dt;corre.t+=dr;dt*=1.8;dens.fill(0);A.forEach(a=>{if(!a.vivo)return;const cx=Math.round(a.x-x0),cz=Math.round(a.z-z0);if(cx>=0&&cz>=0&&cx<NX&&cz<NZ)dens[CE(cx,cz)]+=a.esp?1.6:1});
      corre.sale+=dr;const cad=corre.fr.seg*.5/corre.cupo;while(corre.sale>cad&&A.length-2<corre.cupo&&A.length-2<N){corre.sale-=cad;A.push(nuevo(A.length-2,null))}
      A.forEach(a=>{if(a.vivo)mueve(a,dt)});
      const visibles=A.slice(2).filter(a=>a.vivo).slice(0,NVIS);
      for(let i=0;i<NVIS;i++){const a=visibles[i];if(a&&a.vivo)mul.pon(i,a.x,0,a.z,a.ang,a.fase,a.alto,true);else mul.pon(i,0,-50,0,0,0,1,false)}mul.listo();
      [[A[0],coche,mama],[A[1],silla,joven]].forEach(([a,g,f],k)=>{if(!a)return;g.visible=a.vivo;g.position.set(a.x,0,a.z);g.rotation.y=a.ang;if(!k)f.userData.anda(a.fase)});
      cie.material.uniforms.a.value.lerp(C(lluvia?0x5d6873:0x55749a),dt);sol.intensity+=((lluvia?.9:2.1)-sol.intensity)*Math.min(1,dt);
      ult-=dt;if(ult<0){ult=.3;cv.pinta();X.medida('v','Ventas','S/ '+ventas,'');X.medida('t','En atascos',Math.round(att? at/att*100:0)+' %',att&&at/att>REQ.atasco?'mal':'ok');X.medida('m','Puesto que menos vende','S/ '+Math.min(...PU.map(p=>p.ventas)),'')}
      if(corre.t>corre.fr.seg){accT+=2;A.slice(0,2).forEach(a=>{if(a&&!a.ok&&a.z<z0+NZ*.35&&!a.fin){a.ok=true;acc++}});if(fase==='primera')return acaba();fi++;if(fi<FR.length){X.objetivo(FR[fi].nom);arranca(FR[fi])}else{corre=null;acaba()}}
    },
    toca(x,y){if(fase!=='diseno')return;const q=X.cerca(x,y,PU.map(p=>({p:V(p.g.position.x,1,p.g.position.z),q:p})),44);sel=q? q.q:null;ctl()},
    auto(){if(fase==='mirar')return ()=>{fase='primera';X.controles([]);FRp()};if(fase!=='diseno')return null;const k=D.solucion.findIndex((s,i)=>PU[i].cx!==s[0]||PU[i].cz!==s[1]||PU[i].r!==s[2]);if(k<0)return dia;return ()=>{const s=D.solucion[k],p=PU[k];const o=PU.find(q=>q!==p&&celdas(q).some(c=>celdas(p,s[0],s[1],s[2]).some(w=>w[0]===c[0]&&w[1]===c[1])));if(o){for(let z=0;z<NZ;z++){const x=8;if(cabe(o,x,z,0)&&!celdas(p,s[0],s[1],s[2]).some(w=>celdas(o,x,z,0).some(c=>c[0]===w[0]&&c[1]===w[1]))){o.cx=x;o.cz=z;o.r=0;coloca(o);break}}}p.cx=s[0];p.cz=s[1];p.r=s[2];coloca(p);sfx('stamp');ctl()}}
  };
});
