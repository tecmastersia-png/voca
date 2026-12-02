/* SEÑALES DE EVACUACIÓN: diseñar y ubicar señales, y probar si la gente las sigue.
   Cada persona, en un cruce, busca la señal visible más cercana (línea libre, hasta R celdas). Si está bajo una señal, sigue su flecha; si no ve ninguna, duda 0,8 s y elige.
   R = (letra en cm)/6 · k ; k = 1 si contraste ≥ 4.5, si no .5 ; con poca luz ×.5 salvo contraste ≥ 7.
   Contraste = (L1+.05)/(L2+.05), con luminancia relativa. Una celda llena frena: v = 1.3·max(.25, 1−.2·(n−2)). */
registrarSim('cartel',(X,D)=>{
  const es=X.escena,V=(x,y,z)=>new THREE.Vector3(x,y,z),TX=D.textos,REQ=D.requisitos,M=D.mapa,NX=M[0].length,NZ=M.length,K=1.3,px=x=>(x-(NX-1)/2)*K,pz=z=>(z-(NZ-1)/2)*K,CE=(x,z)=>x+z*NX,DIR=[[0,1],[1,0],[0,-1],[-1,0]];
  const libre=(x,z)=>x>=0&&z>=0&&x<NX&&z<NZ&&M[z][x]!=='#';let fase='diseno',sel=null,comb=0,letra=0,corre=null,luz=1,res=[],ult=0,calor=new Float32Array(NX*NZ);
  X.exposicion(1.02);es.background=C(0x7d8288);es.fog=new THREE.Fog(C(0x7d8288),30,80);const sol=X.sol(0xfff2dc,1.7,[-6,14,7],0xdfe6ee,0x5f564a,.62);
  const pis=new THREE.MeshStandardMaterial({color:C(0xb9b4aa),map:textura('loseta2',256,1,(g,n)=>{g.fillStyle='#e6e2d9';g.fillRect(0,0,n,n);g.fillStyle='#d5d0c4';g.fillRect(0,0,n/2,n/2);g.fillRect(n/2,n/2,n/2,n/2);g.strokeStyle='#b5afa2';g.lineWidth=2;g.strokeRect(0,0,n/2,n/2);g.strokeRect(n/2,n/2,n/2,n/2)}),roughness:.45});pis.map.repeat.set(NX,NZ);
  const p0=X.malla(new THREE.PlaneGeometry(NX*K,NZ*K),pis);p0.rotation.x=-Math.PI/2;p0.castShadow=false;es.add(p0);const f0=X.malla(new THREE.PlaneGeometry(120,120),new THREE.MeshStandardMaterial({color:C(0x6f747a),roughness:1}),0,-.2);f0.rotation.x=-Math.PI/2;es.add(f0);
  /* muros cortados para ver adentro */
  const HM=.95,mw=new THREE.MeshStandardMaterial({color:C(0xd9d0bd),roughness:.9}),mz=new THREE.MeshStandardMaterial({color:C(0x4f6a72),roughness:.8}),mt=new THREE.MeshStandardMaterial({color:C(0x8d8676),roughness:.9});let n=0;for(let z=0;z<NZ;z++)for(let x=0;x<NX;x++)if(M[z][x]==='#')n++;
  const im=[[new THREE.BoxGeometry(K,HM,K),mw,HM/2],[new THREE.BoxGeometry(K+.02,.5,K+.02),mz,.25],[new THREE.BoxGeometry(K+.01,.05,K+.01),mt,HM]].map(q=>{const m=new THREE.InstancedMesh(q[0],q[1],n),o=new THREE.Object3D();let i=0;for(let z=0;z<NZ;z++)for(let x=0;x<NX;x++)if(M[z][x]==='#'){o.position.set(px(x),q[2],pz(z));o.updateMatrix();m.setMatrixAt(i++,o.matrix)}m.castShadow=m.receiveShadow=true;es.add(m);return m});
  /* aulas: carpetas, pizarras, plantas, casilleros */
  const mue=new THREE.Group(),car=(x,z,r)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=r||0;g.add(X.caja(.5,.04,.36,0xa5855c,0,.62,0,.01),X.caja(.36,.04,.34,0x3f5a66,0,.4,.42,.01));[[-.22,-.15],[.22,-.15],[-.22,.15],[.22,.15]].forEach(q=>g.add(X.cil(.014,.014,.6,0x59626a,q[0],.3,q[1],6)));mue.add(g)};
  for(let z=0;z<NZ;z++)for(let x=0;x<NX;x++){if('AB'.includes(M[z][x])&&(x+z)%2)car(px(x)+.2,pz(z)-.2,.2*(x%3));if(M[z][x]==='p'){mue.add(X.cil(.2,.15,.36,0x8a4f36,px(x)+.34,.18,pz(z)+.34,14),X.malla(new THREE.SphereGeometry(.3,10,8),new THREE.MeshStandardMaterial({color:C(0x4f6b46),roughness:1}),px(x)+.34,.62,pz(z)+.34))}}
  mue.updateMatrixWorld();es.add(bake(mue));
  const salX=M[NZ-1].indexOf('S'),malX=M[NZ-1].indexOf('X');const marco=(x,c,t)=>{es.add(X.caja(.12,1.9,.14,0x3f4a50,px(x)-.56,.95,pz(NZ-1)+.5,.01),X.caja(.12,1.9,.14,0x3f4a50,px(x)+.56,.95,pz(NZ-1)+.5,.01),X.caja(1.26,.3,.16,c,px(x),1.85,pz(NZ-1)+.5,.02))};marco(salX,0x1f7a4c);marco(malX,0x6a5a48);es.add(X.caja(1,1.7,.08,0x7a5c40,px(malX),.85,pz(NZ-1)+.52,.01));const pat=X.malla(new THREE.PlaneGeometry(NX*K+4,5),new THREE.MeshStandardMaterial({color:C(0x8c9a6a),roughness:1}),0,.0,pz(NZ-1)+3.2);pat.rotation.x=-Math.PI/2;es.add(pat);
  /* Patio de un centro educativo: jardineras, bancas y camino de salida. */
  const patio=new THREE.Group();
  for(const x of [-5,5]){
    patio.add(X.caja(1.5,.32,.58,0x9c634b,x,.16,pz(NZ-1)+2.2,.04));
    for(let j=-1;j<=1;j++) patio.add(X.malla(new THREE.SphereGeometry(.26,8,6),new THREE.MeshStandardMaterial({color:C(j===0?0x668654:0x52734f),roughness:1}),x+j*.4,.53,pz(NZ-1)+2.2));
    patio.add(X.caja(1.35,.09,.38,0x9e7753,x,.5,pz(NZ-1)+3.6,.02));
    for(const q of [-.52,.52]) patio.add(X.caja(.08,.5,.3,0x596568,x+q,.25,pz(NZ-1)+3.6,.01));
  }
  patio.add(X.caja(2,.025,4.3,0xc7b89a,px(salX),.02,pz(NZ-1)+2.8,.02));
  patio.updateMatrixWorld();es.add(bake(patio));
  X.etiqueta(V(px(salX),2.15,pz(NZ-1)+.5),'Salida','').b.dataset.e='ok';X.etiqueta(V(px(malX),2.15,pz(NZ-1)+.5),'Depósito','');
  const avisoDesvio=X.cil(.16,.16,.12,0xd04b35,px(malX),2.14,pz(NZ-1)+.5,16);avisoDesvio.visible=false;es.add(avisoDesvio);
  const mapa=X.lamina(NX*K,NZ*K,360,(g,w,h)=>{g.clearRect(0,0,w,h);const a=w/NX,b=h/NZ;for(let z=0;z<NZ;z++)for(let x=0;x<NX;x++){const k=Math.min(1,calor[CE(x,z)]/4);if(k>.05){g.fillStyle='rgba(196,60,30,'+(k*.6).toFixed(2)+')';g.fillRect(x*a+2,z*b+2,a-4,b-4)}}if(sel&&fase==='diseno'){const R=radio();g.strokeStyle='rgba(40,120,80,.9)';g.lineWidth=4;DIR.forEach(d=>{let x=sel.x,z=sel.z;for(let i=0;i<R;i++){if(!libre(x+d[0],z+d[1]))break;x+=d[0];z+=d[1]}g.beginPath();g.moveTo((sel.x+.5)*a,(sel.z+.5)*b);g.lineTo((x+.5)*a,(z+.5)*b);g.stroke()})}},0,.02,0);mapa.malla.rotation.x=-Math.PI/2;mapa.malla.material.transparent=true;mapa.malla.material.depthWrite=false;mapa.malla.castShadow=false;
  /* señales */
  const COM=D.colores,LE=D.letras,lum=h=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)},k=parseInt(h.slice(1),16);return .2126*f(k>>16)+.7152*f(k>>8&255)+.0722*f(k&255)},con=c=>{const a=lum(c.fondo),b=lum(c.figura);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
  const radio=()=>{const c=con(COM[comb]);return Math.max(1,Math.round(LE[letra].cm/6*(c>=4.5?1:.5)*(luz<1&&c<7?.5:1)))},costo=()=>SE.filter(s=>s.on).length*LE[letra].precio;
  const SE=[];for(let i=0;i<D.maximo;i++){const estado={d:0},g=new THREE.Group();es.add(g);g.add(X.cil(.018,.018,1.55,0x8a939a,0,.78,0,8),X.cil(.16,.18,.05,0x3c4348,0,.025,0,18));const l=X.lamina(1.1,.72,256,(c,w,h)=>{const q=COM[comb];c.fillStyle=q.fondo;c.fillRect(0,0,w,h);c.strokeStyle=q.figura;c.lineWidth=8;c.strokeRect(8,8,w-16,h-16);c.fillStyle=q.figura;c.save();c.translate(w*.5,h*.4);c.rotate([Math.PI,Math.PI/2,0,-Math.PI/2][estado.d]);c.scale(letra?1.15:.8,letra?1.15:.8);c.translate(-w*.5,-h*.4);c.beginPath();c.moveTo(w*.5,h*.14);c.lineTo(w*.78,h*.46);c.lineTo(w*.6,h*.46);c.lineTo(w*.6,h*.62);c.lineTo(w*.4,h*.62);c.lineTo(w*.4,h*.46);c.lineTo(w*.22,h*.46);c.fill();c.restore();},0,0,0,false);es.remove(l.malla);const cab=new THREE.Group();cab.position.y=1.72;cab.rotation.x=-1.05;g.add(cab);cab.add(l.malla);l.malla.position.z=.045;cab.add(X.caja(1.15,.77,.06,0x26363a,0,0,0,.035));const aro=new THREE.Mesh(new THREE.RingGeometry(.28,.37,24),new THREE.MeshBasicMaterial({color:C(0xf4b445),side:THREE.DoubleSide}));aro.rotation.x=-Math.PI/2;aro.position.y=.04;aro.visible=false;g.add(aro);SE.push(Object.assign(estado,{g,cab,l,aro,on:false,x:0,z:0,i}))}
  const DN=['abajo','derecha','arriba','izquierda'];
  function gira(s){s.cab.rotation.set(-1.15,0,0);s.l.pinta()}
  function pos(s){if(s.on)s.g.position.set(px(s.x),0,pz(s.z));else s.g.position.set(px(0)+(s.i+.4)*1.42,0,pz(0)-1.5);gira(s)}
  const pintaS=()=>{SE.forEach(s=>s.l.pinta());mapa.pinta()};
  D.inicio.forEach((q,i)=>{SE[i].on=true;[SE[i].x,SE[i].z,SE[i].d]=q});SE.forEach(pos);
  /* personas */
  const N=D.personas,mul=X.multitud(N),inicio=[];for(let z=0;z<NZ;z++)for(let x=0;x<NX;x++)if('ABC'.includes(M[z][x]))inicio.push([x,z]);
  let sem=77;const rz=()=>(sem=(sem*16807)%2147483647)/2147483647;
  function ve(a,s,R){if(s.x!==a.x&&s.z!==a.z)return 0;const dx=Math.sign(s.x-a.x),dz=Math.sign(s.z-a.z),n=Math.abs(s.x-a.x)+Math.abs(s.z-a.z);if(n>R)return 0;for(let i=1;i<=n;i++)if(!libre(a.x+dx*i,a.z+dz*i))return 0;return n||.5}
  function decide(a){
    const ops=DIR.map((d,i)=>i).filter(i=>libre(a.x+DIR[i][0],a.z+DIR[i][1])&&!(a.d!=null&&i===(a.d+2)%4)),R=radio();
    const s=SE.find(q=>q.on&&q.x===a.x&&q.z===a.z);if(s&&libre(a.x+DIR[s.d][0],a.z+DIR[s.d][1])&&!(a.ul===s.i&&a.rep>2)){a.rep=a.ul===s.i ? a.rep+1:0;a.ul=s.i;return s.d}
    if(!ops.length){a.perd=1;return (a.d+2)%4}if(ops.length===1)return ops[0];
    let mj=null,md=99;SE.forEach(q=>{if(!q.on||q.i===a.ul||a.vis[q.i]>1)return;const k=ve(a,q,R);if(k>=1&&k<md){const d=DIR.findIndex(w=>w[0]===Math.sign(q.x-a.x)&&w[1]===Math.sign(q.z-a.z));if(a.d!=null&&d===(a.d+2)%4)return;md=k;mj=[d,q.i]}});
    if(mj){a.vis[mj[1]]=(a.vis[mj[1]]||0)+1;return mj[0]}
    if(M[a.z][a.x]!=='.'&&a.d==null){return ops[Math.floor(rz()*ops.length)]}
    a.duda=.8;dudas++;const rec=ops.includes(a.d)&&rz()<.45;return rec ? a.d:ops[Math.floor(rz()*ops.length)]}
  let dudas=0;
  function arranca(lz){luz=lz;sem=77;dudas=0;avisoDesvio.visible=false;calor.fill(0);corre={t:0,A:[...Array(N).keys()].map(i=>{const c=inicio[i%inicio.length];return {x:c[0],z:c[1],d:null,wx:px(c[0])+(rz()-.5)*.8,wz:pz(c[1])+(rz()-.5)*.8,tx:null,ang:0,fase:rz()*6,alto:1.45+rz()*.25,duda:rz()*2.2,out:false,vis:{},ul:-1,rep:0,perd:0,i}})}}
  function tablero(){X.medida('c','Contraste',con(COM[comb]).toFixed(1)+' a 1',con(COM[comb])>=4.5?'ok':'mal');X.medida('r','Se lee hasta',(radio()*K).toFixed(1)+' m','');X.medida('s','Costo','S/ '+costo(),costo()<=REQ.costo?'ok':'mal')}
  function ctl(){if(fase!=='diseno')return X.controles(fase==='mirar'?[{n:'Ver el simulacro',main:true,f:()=>{fase='primera';X.controles([]);X.objetivo(TX.viendo);arranca(1)}}]:[]);tablero();X.controles([{n:'Colores',sub:COM[comb].n,f:()=>{comb=(comb+1)%COM.length;pintaS();ctl()}},{n:'Letra',sub:LE[letra].n,f:()=>{letra=(letra+1)%LE.length;pintaS();ctl()}},sel&&sel.on?{n:'Girar flecha',sub:'hacia '+DN[sel.d],f:()=>{sel.d=(sel.d+1)%4;pos(sel);sfx('pop');X.avisar('Flecha hacia '+DN[sel.d]+'.');ctl()}}:null,{n:'Hacer el simulacro',main:true,f:ensaya}])}
  function disena(){fase='diseno';luz=1;corre=null;mul.vacia();X.sinMedidas();X.objetivo(TX.diseno);X.camara({tx:0,ty:0,tz:.8,az:0,el:1.02,d:22,an:NX*K+3,pv:{tz:-.2,an:NX*K+.6}});calor.fill(0);mapa.pinta();ctl()}
  function ensaya(){fase='ensayo';sel=null;res=[];X.sinMedidas();X.objetivo(TX.luz);X.controles([]);X.camara({tx:0,ty:0,tz:1,az:.08,el:.95,d:22,an:NX*K+3,pv:{tz:0,an:NX*K+1}});arranca(1)}
  function termina(){const t=Math.max(res[0].t,res[1].t),p=res[0].p+res[1].p,c=con(COM[comb]),ok=!res[0].q&&!res[1].q&&t<=REQ.tiempo&&p<=REQ.perdidas&&c>=4.5&&costo()<=REQ.costo;
    X.informe({titulo:ok?TX.cumple:TX.observado,filas:[['Salieron todos en',res[0].q?'no salieron '+res[0].q:res[0].t.toFixed(0)+' s','hasta '+REQ.tiempo+' s',!res[0].q&&res[0].t<=REQ.tiempo?'ok':'mal'],['Con poca luz',res[1].q?'no salieron '+res[1].q:res[1].t.toFixed(0)+' s','hasta '+REQ.tiempo+' s',!res[1].q&&res[1].t<=REQ.tiempo?'ok':'mal'],['Entraron al depósito',p+' veces','hasta '+REQ.perdidas,p<=REQ.perdidas?'ok':'mal'],['Contraste',c.toFixed(1)+' a 1','4,5 a 1 o más',c>=4.5?'ok':'mal'],['Costo','S/ '+costo(),'hasta S/ '+REQ.costo,costo()<=REQ.costo?'ok':'ojo']],lectura:ok?(letra?TX.leeGrande:TX.leeChica):TX.leeFalta,resumen:D.resultado,otra:disena})}
  SE.forEach(s=>X.tomable(s.g,{alt:0,alza:.35,dy:1.4,radio:38,si:()=>fase==='diseno',toma:()=>{sel=s;SE.forEach(k=>k.aro.visible=k===s);ctl()},suelta:q=>{const x=Math.round(q.x/K+(NX-1)/2),z=Math.round(q.z/K+(NZ-1)/2);if(libre(x,z)&&!SE.some(k=>k!==s&&k.on&&k.x===x&&k.z===z)){s.on=true;s.x=x;s.z=z;sfx('stamp');X.avisar('Señal colocada. Tócala para girar la flecha.','ok')}else if(z<0){s.on=false;sfx('pop')}else{X.avisar(TX.pared);sfx('tense')}pos(s);mapa.pinta();ctl()}}));
  X.camara({tx:0,ty:0,tz:1,az:.08,el:.95,d:22,an:NX*K+3,pv:{tz:0,an:NX*K+1},min:8,max:34,elMin:.35,elMax:1.4},true);X.objetivo(TX.diseno);ctl();
  function solucion(){const d=new Int16Array(NX*NZ).fill(-1),q=[[salX,NZ-1]];d[CE(salX,NZ-1)]=0;for(let i=0;i<q.length;i++)DIR.forEach(w=>{const x=q[i][0]+w[0],z=q[i][1]+w[1];if(libre(x,z)&&d[CE(x,z)]<0){d[CE(x,z)]=d[CE(q[i][0],q[i][1])]+1;q.push([x,z])}});return D.claves.map(c=>{const i=DIR.findIndex(w=>libre(c[0]+w[0],c[1]+w[1])&&d[CE(c[0]+w[0],c[1]+w[1])]===d[CE(c[0],c[1])]-1);return [c[0],c[1],i]})}
  const SOL=solucion();
  return {
    paso(dt,t){
      SE.forEach(s=>{s.aro.visible=sel===s&&fase==='diseno';if(sel===s&&fase==='diseno')s.g.position.y=Math.max(s.g.position.y,.04+Math.sin(t*5)*.03)});
      sol.intensity+=((luz<1?.28:1.7)-sol.intensity)*Math.min(1,dt*2);es.background.lerp(C(luz<1?0x23282e:0x7d8288),Math.min(1,dt*2));es.fog.color.copy(es.background);
      if(!corre){ult-=dt;if(ult<0){ult=.5;mapa.pinta()}return}
      const d=dt*2.3;corre.t+=d;const den={};corre.A.forEach(a=>{if(!a.out){const k=CE(a.x,a.z);den[k]=(den[k]||0)+1}});let q=0;
      corre.A.forEach(a=>{
        if(a.out){a.wz+=d*1.2;if(a.wz<pz(NZ-1)+5){mul.pon(a.i,a.wx,0,a.wz,0,a.fase+=d*6,a.alto,true)}return}q++;
        if(a.duda>0){a.duda-=d;mul.pon(a.i,a.wx,0,a.wz,a.ang+Math.sin(t*5+a.i)*.9,0.1,a.alto,true);calor[CE(a.x,a.z)]+=d*.14;return}
        if(a.tx==null){if(M[a.z][a.x]==='S'){a.out=true;return}if(M[a.z][a.x]==='X'&&!a.enX){a.enX=1;a.perd++;corre.p=(corre.p||0)+1;if(corre.p===1){avisoDesvio.visible=true;X.avisar(TX.desvio,'mal')}}else if(M[a.z][a.x]!=='X')a.enX=0;const nd=decide(a);if(a.duda>0&&a.d!=null){a.d=nd;a.tx=px(a.x+DIR[nd][0])+((a.i*7)%5-2)*.11;a.tz=pz(a.z+DIR[nd][1])+((a.i*11)%5-2)*.11;a.nx=a.x+DIR[nd][0];a.nz=a.z+DIR[nd][1];return}a.d=nd;a.nx=a.x+DIR[nd][0];a.nz=a.z+DIR[nd][1];a.tx=px(a.nx)+((a.i*7)%5-2)*.11;a.tz=pz(a.nz)+((a.i*11)%5-2)*.11}
        const v=1.3*Math.max(.25,1-.2*Math.max(0,(den[CE(a.x,a.z)]||1)-2)),o={x:a.wx,z:a.wz};if(X.hacia(o,a.tx,a.tz,v,d)){a.x=a.nx;a.z=a.nz;a.tx=null}a.wx=o.x;a.wz=o.z;if(o.a!=null)a.ang+=Math.atan2(Math.sin(o.a-a.ang),Math.cos(o.a-a.ang))*Math.min(1,d*6);a.fase+=d*v*4.4;if((den[CE(a.x,a.z)]||0)>4)calor[CE(a.x,a.z)]+=d*.05;mul.pon(a.i,a.wx,0,a.wz,a.ang,a.fase,a.alto,true)});
      mul.listo();ult-=dt;if(ult<0){ult=.3;mapa.pinta();X.medida('a','Segundos',corre.t.toFixed(0),corre.t>REQ.tiempo?'mal':'');X.medida('b','Faltan salir',q+'',q?'':'ok');X.medida('d','Entradas erradas',(corre.p||0)+'',corre.p?'mal':'ok')}
      if(!q||corre.t>REQ.tiempo*1.5){const r={t:corre.t,p:corre.p||0,q};if(fase==='primera'){X.avisar(q?TX.visto.replace('{n}',q):TX.visto2);return disena()}res.push(r);if(res.length===1){X.objetivo(TX.oscuro);arranca(.4)}else{corre=null;luz=1;if(!res[0].q&&!res[1].q&&res[0].p+res[1].p<=REQ.perdidas){sfx('win');X.avisar('El grupo llegó a la salida.','ok')}else{sfx('tense');X.avisar('Algunas personas se desviaron o no llegaron. Ajusta las señales.','mal')}termina()}}
    },
    toca(x,y){if(fase!=='diseno')return;const k=X.cerca(x,y,SE.map(s=>({p:V(s.g.position.x,1.4,s.g.position.z),s})),40);sel=k ? k.s:null;mapa.pinta();ctl()},
    auto(){if(fase==='mirar')return ()=>{fase='primera';X.controles([]);X.objetivo(TX.viendo);arranca(1)};if(fase!=='diseno')return null;if(comb!==D.mejor)return ()=>{comb=D.mejor;pintaS();ctl()};if(letra!==1)return ()=>{letra=1;pintaS();ctl()};const k=SE.findIndex((s,i)=>SOL[i]?!(s.on&&s.x===SOL[i][0]&&s.z===SOL[i][1]&&s.d===SOL[i][2]):s.on);if(k<0)return ensaya;return ()=>{const s=SE[k];if(!SOL[k])s.on=false;else{const o=SE.find(q=>q!==s&&q.on&&q.x===SOL[k][0]&&q.z===SOL[k][1]);if(o){o.on=false;pos(o)}s.on=true;[s.x,s.z,s.d]=SOL[k]}pos(s);sfx('stamp');ctl()}}
  };
});
