/* SERVICIO DE ALMUERZO: ordenar la cocina y sacar tres platos a tiempo, seguros y bien hechos.
   Sartén: Ts' = .3·(25+215·fuego − Ts). Interior: Ti' = .03·(Ts − Ti). Dorado por lado: b' = .0012·max(0, Ts − 130).
   Pollo listo: Ti ≥ 74 °C y cada lado entre .4 y 1.15. Papas: dorado' = 1/11 por segundo en el aceite; listas entre .75 y 1.2. */
registrarSim('cocina',(X,D)=>{
  const es=X.escena,V=(x,y,z)=>new THREE.Vector3(x,y,z),TX=D.textos,REQ=D.requisitos,Y=.92;
  let fase='orden',arreglos=0,cortes=0,porc=0,papas=0,T=0,ult=0,panelUlt=-1,hechos=[],merma=0,perilla=null,corte=null,cest={b:0,en:false},ap=[];
  X.exposicion(1.08);es.background=C(0x8f948f);es.fog=new THREE.Fog(C(0x8f948f),12,40);const sol=X.sol(0xfff0dc,1.2,[3,6,4],0xe4eaee,0x5a5048,.66);Object.assign(sol.shadow.camera,{left:-4,right:4,top:4,bottom:-4});sol.shadow.camera.updateProjectionMatrix();
  const ino=new THREE.MeshStandardMaterial({color:C(0xb9c0c4),roughness:.32,metalness:.55}),neg=new THREE.MeshStandardMaterial({color:C(0x1d2023),roughness:.55,metalness:.3}),bl=new THREE.MeshStandardMaterial({color:C(0xf1efe9),roughness:.25}),mad=new THREE.MeshStandardMaterial({color:C(0xd9b88c),map:MATS.madera().map,roughness:.7});
  const caja=(w,h,d,m,x,y,z,r,p)=>{const o=X.caja(w,h,d,m,x,y,z,r);(p||es).add(o);return o},cil=(a,b,h,m,x,y,z,n,p)=>{const o=X.cil(a,b,h,m,x,y,z,n);(p||es).add(o);return o};
  es.add(X.sala({w:9,d:6.5,h:3.4,muro:0xd9dcd8,zocalo:0x6d767a}));
  const azu=X.malla(new THREE.PlaneGeometry(8.8,1.3),new THREE.MeshStandardMaterial({color:C(0xeceeea),map:textura('azulejo',128,1,(g,n)=>{g.fillStyle='#f3f4f0';g.fillRect(0,0,n,n);g.strokeStyle='#c4c9c6';g.lineWidth=4;g.strokeRect(0,0,n,n)}),roughness:.18}),0,1.6,-3.17);azu.material.map.repeat.set(30,5);es.add(azu);
  // Acentos cálidos y utensilios hacen legible el fondo sin competir con el pase.
  caja(8.8,.16,.06,0xb45d3f,0,2.72,-3.1,.01);
  caja(1.35,.5,.05,0x315b55,2.95,2.35,-3.08,.02);
  const mural=X.lamina(1.15,.32,256,(g,w,h)=>{g.fillStyle='#315b55';g.fillRect(0,0,w,h);g.fillStyle='#fff2d8';g.textAlign='center';g.font='700 38px sans-serif';g.fillText('COCINA EN EQUIPO',w/2,h*.62)},2.95,2.35,-3.03);
  for(let i=0;i<5;i++){const x=-2.7+i*.24;cil(.055,.055,.18,ino,x,2.35,-3.04,12);caja(.018,.25,.018,neg,x,2.57,-3.04,.004)}
  /* mesada principal */
  caja(3.7,.08,1.35,ino,0,Y-.04,0,.01);caja(3.6,.76,1.2,new THREE.MeshStandardMaterial({color:C(0x7d868a),roughness:.4,metalness:.4}),0,.46,0,.01);for(let i=0;i<4;i++)caja(.82,.6,.02,ino,-1.32+i*.88,.46,.61,.01);[[-1.7,.5],[1.7,.5],[-1.7,-.5],[1.7,-.5]].forEach(q=>cil(.03,.03,.1,neg,q[0],.05,q[1],10));
  /* fondo: refrigerador, repisa, campana, pase */
  caja(1,2.1,.8,ino,-3.4,1.05,-2.6,.03);caja(.03,.5,.04,neg,-3,1.2,-2.17,.005);caja(2.6,.05,.4,ino,1.2,1.95,-2.95,.01);for(let i=0;i<9;i++)cil(.1,.09,.16+((i*7)%3)*.05,[ino,bl,neg][i%3],.1+i*.28,2.06+((i*7)%3)*.025,-2.95,18);caja(2.4,.06,.6,ino,-1.1,1.0,-2.75,.01);caja(2.3,.9,.5,0x7d868a,-1.1,.48,-2.75,.01);for(let i=0;i<4;i++)cil(.16,.14,.2,ino,-1.9+i*.5,1.13,-2.75,22);
  
  const pase=new THREE.Group();pase.position.set(0,0,-1.25);es.add(pase);caja(3,.05,.42,ino,0,1.22,0,.01,pase);[-1.4,1.4].forEach(x=>cil(.025,.025,1.2,ino,x,.6,0,10,pase));[-.8,.8].forEach(x=>{const l=X.malla(new THREE.ConeGeometry(.13,.16,20,1,true),new THREE.MeshStandardMaterial({color:C(0x9c3a2a),side:THREE.DoubleSide,roughness:.4}),x,1.78,0);pase.add(l);cil(.006,.006,.5,neg,x,2.1,0,6,pase);const p=new THREE.PointLight(0xffc98a,.35,2.2,1.6);p.position.set(x,1.66,0);pase.add(p)});
  const gente=[[.4,-2.2,0,0x3a3f44,'corto']].map((q,i)=>{const f=figura({ropa:q[3],delantal:i<2?0x3a3f44:0,pant:0x2b2f35,cabello:q[4],piel:[0xb98260,0xc08a63,0x9c6a48][i],detalle:true});f.position.set(q[0],0,q[1]);f.rotation.y=q[2];es.add(f);return f});
  /* hornillas, sartenes, perillas */
  const SA=[-1.32,-.6].map((x,i)=>{const q={x,z:-.22,f:0,Ts:25,pz:null};cil(.2,.2,.03,neg,x,Y+.01,-.22,28);q.llama=[...Array(12).keys()].map(k=>{const a=k/12*6.283,m=new THREE.Mesh(new THREE.ConeGeometry(.018,.07,8),new THREE.MeshBasicMaterial({color:C(0x5aa8ff),transparent:true,opacity:.85}));m.position.set(x+Math.cos(a)*.13,Y+.05,-.22+Math.sin(a)*.13);es.add(m);return m});const g=new THREE.Group();g.position.set(x,Y+.075,-.22);es.add(g);cil(.19,.15,.045,neg,0,0,0,34,g);cil(.168,.14,.02,new THREE.MeshStandardMaterial({color:C(0x2b2e31),roughness:.25,metalness:.5}),0,.018,0,34,g);const m=caja(.035,.02,.26,neg,-.02,.01,.3,.008,g);m.rotation.x=-.12;q.g=g;q.vap=[0,1,2].map(k=>{const o=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),new THREE.MeshBasicMaterial({color:C(0xffffff),transparent:true,opacity:0,depthWrite:false}));es.add(o);return o});
    const p=cil(.055,.06,.05,neg,x,.72,.64,24);p.rotation.x=Math.PI/2;const r=caja(.012,.045,.012,0xf0efe9,0,.026,-.022,.002,p);q.per=p;q.e=X.etiqueta(V(x,Y+.36,-.3),'','');return q});
  /* freidora con canasta */
  caja(.5,.04,.44,neg,.1,Y+.01,-.22,.02);const ace=cil(.17,.17,.02,new THREE.MeshStandardMaterial({color:C(0xc08a2c),roughness:.08,transparent:true,opacity:.9}),.1,Y+.03,-.22,30);const can=new THREE.Group();can.position.set(.1,Y+.22,-.22);es.add(can);const mal=X.malla(new THREE.CylinderGeometry(.15,.13,.12,18,3,true),new THREE.MeshStandardMaterial({color:C(0x9aa2a8),wireframe:true}));can.add(mal);caja(.02,.02,.3,ino,0,.06,.28,.005,can);caja(.04,.04,.1,neg,0,.06,.44,.012,can);const pap=[...Array(14).keys()].map(i=>{const o=caja(.018,.018,.11,0xe6cf8a,Math.sin(i*2.4)*.08,-.02+(i%3)*.02,Math.cos(i*1.7)*.06,.003,can);o.rotation.set(i,i*1.3,0);return o});const eC=X.etiqueta(V(.1,Y+.5,-.3),'','');
  /* tabla, tomate, cuchillo */
  caja(.56,.035,.4,mad,.92,Y+.02,-.16,.012);const tomR=X.malla(new THREE.SphereGeometry(.075,22,16),new THREE.MeshStandardMaterial({color:C(0xb5301f),roughness:.28}),.92,Y+.1,-.16);tomR.scale.y=.86;es.add(tomR);const roda=[...Array(5).keys()].map(i=>{const o=cil(.07,.07,.02,new THREE.MeshStandardMaterial({color:C(0xc9402c),roughness:.4}),.8+i*.06,Y+.06,-.16,22);o.rotation.z=1.3;o.visible=false;return o});const cuc=new THREE.Group();caja(.26,.045,.006,ino,0,0,0,.002,cuc);caja(.12,.035,.02,neg,.19,0,0,.006,cuc);es.add(cuc);cuc.position.set(.92,Y+.2,.06);const eT=X.etiqueta(V(.92,Y+.36,-.2),'','');
  const ens=new THREE.Group();[0,1,2].forEach(i=>{const o=cil(.055,.055,.012,0xc9402c,-.04+i*.04,.02+i*.006,0,18,ens)});for(let i=0;i<5;i++){const o=X.malla(new THREE.SphereGeometry(.05,8,6),new THREE.MeshStandardMaterial({color:C(i%2?0x5c8a3a:0x77a04e),roughness:.9}),Math.sin(i*2)*.06,.02,Math.cos(i*2)*.05);o.scale.y=.4;ens.add(o)}es.add(ens);ens.visible=false;const casaE=V(1.36,Y+.02,-.1);ens.position.copy(casaE);caja(.3,.03,.26,bl,1.36,Y+.0,-.1,.02);
  const porP=new THREE.Group();for(let i=0;i<8;i++){const o=caja(.018,.018,.1,0xd9a53a,Math.sin(i*2.4)*.05,.02+(i%3)*.015,Math.cos(i*1.7)*.04,.003,porP);o.rotation.set(i,i*1.3,0)}es.add(porP);porP.visible=false;const casaP=V(.42,Y+.02,-.24);porP.position.copy(casaP);
  /* pollos crudos */
  caja(.5,.04,.34,ino,-1.5,Y+.0,.36,.02);const PO=[0,1,2].map(i=>{const m=X.malla(new THREE.SphereGeometry(.095,20,14),new THREE.MeshStandardMaterial({color:C(0xe6b9a6),roughness:.45}));m.scale.set(1,.42,.78);es.add(m);const q={m,Ti:8,b:[0,0],lado:0,en:null,casa:V(-1.62+i*.13,Y+.06,.36),listo:false,uso:false};m.position.copy(q.casa);return q});
  /* platos */
  const PL=[0,1,2].map(i=>{const g=new THREE.Group();cil(.17,.11,.025,bl,0,0,0,36,g);cil(.12,.12,.01,bl,0,.012,0,30,g);es.add(g);const q={g,i,c:{},casa:V(-.55+i*.55,Y+.02,.36),ser:false,e:X.etiqueta(V(0,0,0),'','')};g.position.copy(q.casa);return q});
  const OR=D.pedidos;
  // Panel de pase: una señal visible de la espera, sin tapar la mesa.
  const panel={mensaje:'PASE - 0 / 3',tarde:false};
  const espera=X.lamina(1.55,.34,512,(g,w,h)=>{g.fillStyle='#172b35';g.fillRect(0,0,w,h);g.fillStyle=panel.tarde?'#ffb39e':'#eaf5ed';g.textAlign='center';g.font='700 '+(panel.tarde?45:65)+'px sans-serif';g.textBaseline='middle';g.fillText(panel.mensaje||'PASE - 0 / 3',w/2,h/2)},.05,1.65,-1.03,true);
  espera.malla.visible=false;
  const letrero=X.etiqueta(V(.4,2.05,-2.2),'Equipo de servicio','');

  /* arreglos previos */
  const cru=new THREE.Group();caja(.34,.03,.24,ino,0,0,0,.01,cru);const cc=X.malla(new THREE.SphereGeometry(.09,16,12),new THREE.MeshStandardMaterial({color:C(0xe6b9a6),roughness:.45}),0,.04,0);cc.scale.set(1.1,.45,.8);cru.add(cc);es.add(cru);cru.position.set(1.2,Y+.02,.38);
  const agua=X.malla(new THREE.CircleGeometry(.34,30),new THREE.MeshStandardMaterial({color:C(0x9fb6c2),roughness:.04,metalness:.3,transparent:true,opacity:.75}),.6,.015,1.25);agua.rotation.x=-Math.PI/2;agua.scale.y=.6;agua.castShadow=false;es.add(agua);const trap=caja(.3,.05,.22,0x4f7a9c,-.5,Y+.03,.5,.015);
  const com=X.lamina(.2,.28,160,(g,w,h)=>{g.fillStyle='#f4f1e6';g.fillRect(0,0,w,h);g.fillStyle='#2a3038';g.font='700 30px sans-serif';g.textAlign='center';g.fillText('Mesa 4',w/2,44);g.fillStyle='#8b8f96';for(let i=0;i<4;i++)g.fillRect(24,66+i*28,w-48-i*8,9)},.28,1.42,-1.02);const com2=X.lamina(.2,.28,160,(g,w,h)=>{g.fillStyle='#f4f1e6';g.fillRect(0,0,w,h);g.fillStyle='#2a3038';g.font='700 30px sans-serif';g.textAlign='center';g.fillText('Mesa 4',w/2,44);g.fillStyle='#8b8f96';for(let i=0;i<4;i++)g.fillRect(24,66+i*28,w-48-i*8,9)},.0,1.42,-1.02);const tacho=cil(.16,.13,.4,new THREE.MeshStandardMaterial({color:C(0x4a5560),roughness:.6}),1.62,.2,.95,22);
  const AR=[{o:cru,dest:()=>V(-1.5,Y+.04,.36),n:TX.aCrudo,ok:TX.okCrudo,fin:()=>{cru.visible=false}},{o:trap,dest:()=>V(.6,.05,1.25),n:TX.aAgua,ok:TX.okAgua,fin:()=>{agua.visible=trap.visible=false}},{o:com.malla,dest:()=>V(1.62,.42,.95),n:TX.aCom,ok:TX.okCom,fin:()=>{com.malla.visible=false}}];
  AR.forEach(a=>{a.casa=a.o.position.clone();a.e=X.etiqueta(a.casa.clone().add(V(0,.2,0)),a.n,'');X.tomable(a.o,{frente:true,radio:42,si:()=>!X.terminado&&!a.hecho,suelta:p=>{const s=X.pantalla(p),b=X.pantalla(a.dest());if(Math.hypot(s.x-b.x,s.y-b.y)<70)hazAr(a);else{a.o.position.copy(a.casa);X.avisar(TX.llevalo)}}})});
  function hazAr(a){a.hecho=true;a.e.quita();a.fin();arreglos++;sfx('stamp');X.avisar(a.ok,'ok');ctl()}
  /* toma de piezas */
  const cerca3=(p,q,r)=>{const a=X.pantalla(p),b=X.pantalla(q);return Math.hypot(a.x-b.x,a.y-b.y)<(r||58)};
  PO.forEach(q=>X.tomable(q.m,{frente:true,radio:36,si:()=>fase==='servicio'&&!q.uso,suelta:p=>{const s=SA.find(k=>!k.pz||k.pz===q ? cerca3(p,k.g.position):false);if(s&&!q.en){aSarten(q,s);return}const pl=PL.find(k=>!k.ser&&!k.c.p&&cerca3(p,k.g.position,60));if(pl){aPlato(q,pl);return}vuelve(q)}}));
  const vuelve=q=>{if(q.en)q.m.position.set(q.en.x,Y+.12,-.22);else q.m.position.copy(q.casa)};
  function aSarten(q,s){if(q.en)q.en.pz=null;q.en=s;s.pz=q;vuelve(q);sfx('pop')}
  function aPlato(q,pl){if(q.Ti<REQ.temp){vuelve(q);X.avisar(TX.crudo,'mal');return}if(q.en)q.en.pz=null;q.en=null;q.uso=true;pl.c.p=q;if(Math.max(...q.b)>1.15)merma++;q.m.position.copy(pl.g.position).add(V(-.05,.05,-.02));sfx('stamp')}
  X.tomable(ens,{frente:true,radio:36,si:()=>fase==='servicio'&&porc>0,suelta:p=>{const pl=PL.find(k=>!k.ser&&!k.c.e&&cerca3(p,k.g.position,60));if(pl)pEns(pl);ens.position.copy(casaE)}});
  X.tomable(porP,{frente:true,radio:36,si:()=>fase==='servicio'&&papas>0,suelta:p=>{const pl=PL.find(k=>!k.ser&&!k.c.f&&cerca3(p,k.g.position,60));if(pl)pPap(pl);porP.position.copy(casaP)}});
  function clona(g,pl,dx,dz){const c=g.clone();c.visible=true;c.position.set(dx,.02,dz);pl.g.add(c);sfx('stamp')}
  const pEns=pl=>{porc--;pl.c.e=1;clona(ens,pl,.07,.05)},pPap=pl=>{papas--;pl.c.f=1;clona(porP,pl,.04,-.08)};
  X.tomable(can,{frente:true,radio:46,si:()=>fase==='servicio'&&!can.userData.espera,suelta:p=>{if(p.y<Y+.17||X.pantalla(p).y>X.pantalla(V(.1,Y+.16,-.22)).y)baja();else sube()}});
  function baja(){cest.en=true;can.position.set(.1,Y+.06,-.22)}
  function sube(){can.position.set(.1,Y+.22,-.22);if(!cest.en)return;cest.en=false;if(cest.b>=.75){if(cest.b>1.2){merma++;X.avisar(TX.papaQ,'mal')}else{papas+=3;sfx('warm');X.avisar(TX.papaOk,'ok')}cest.b=0}else X.avisar(TX.papaC)}
  PL.forEach(pl=>X.tomable(pl.g,{frente:true,radio:34,si:()=>fase==='servicio'&&!pl.ser&&pl.c.p&&pl.c.e&&pl.c.f,mueve:p=>{pl.c.p.m.position.copy(p).add(V(-.05,.05,-.02))},suelta:p=>{if(cerca3(p,V(p.x,1.25,-1.25),95)||X.pantalla(p).y<X.pantalla(V(0,1.05,-1.25)).y+20)sirve(pl);else{pl.g.position.copy(pl.casa);pl.c.p.m.position.copy(pl.casa).add(V(-.05,.05,-.02))}}}));
  function sirve(pl){pl.ser=true;pl.g.position.set(-.8+pl.i*.8,1.26,-1.25);pl.c.p.m.position.copy(pl.g.position).add(V(-.05,.05,-.02));pl.t=T;hechos.push(pl);sfx('warm');X.avisar(TX.sale+' '+OR[pl.i].n+'.','ok');if(hechos.length===3)ap.push([1.6,termina])}
  function termina(){const tarde=PL.filter(p=>!p.ser||p.t>OR[p.i].limite).length,bien=PL.filter(p=>p.ser&&p.c.p.Ti>=REQ.temp).length,jug=PL.filter(p=>p.ser&&p.c.p.Ti<=REQ.tope&&Math.max(...p.c.p.b)<=1.15&&Math.min(...p.c.p.b)>=.3).length,ok=!tarde&&bien===3&&arreglos===3&&!merma&&jug>=2;
    X.informe({titulo:ok?TX.cumple:TX.observado,filas:[['Platos a tiempo',(3-tarde)+' de 3','3',tarde?'mal':'ok'],['Pollo a temperatura segura',bien+' de 3','3 (desde '+REQ.temp+' °C)',bien===3?'ok':'mal'],['Pollo jugoso y dorado',jug+' de 3','2 o más',jug>=2?'ok':'mal'],['Comida desperdiciada',merma+'','0',merma?'mal':'ok'],['Cocina en orden',arreglos+' de 3','3',arreglos===3?'ok':'mal']],lectura:arreglos<3?'Quedó un riesgo sin corregir. Arrástralo a su lugar antes o durante el servicio.':tarde?TX.leeTarde:jug<3?TX.leeSeco:TX.leeBien,resumen:D.resultado,otra:reinicia})}
  function reinicia(){T=0;hechos=[];merma=0;panelUlt=-1;cortes=porc=papas=0;cest={b:0,en:false};can.position.set(.1,Y+.22,-.22);SA.forEach(s=>{s.f=0;s.Ts=25;s.pz=null});PO.forEach(q=>{Object.assign(q,{Ti:8,b:[0,0],lado:0,en:null,uso:false,av:0});q.m.position.copy(q.casa)});PL.forEach(p=>{p.ser=false;p.c={};p.g.position.copy(p.casa);while(p.g.children.length>2)p.g.remove(p.g.children[2])});nuevoT();X.sinMedidas();ctl()}
  const nuevoT=()=>{cortes=0;tomR.visible=true;roda.forEach(r=>{r.visible=false})};
  function empieza(){fase='servicio';espera.malla.visible=true;X.sinMedidas();X.objetivo(TX.servicio);if(arreglos<3)X.avisar('Quedan riesgos en la cocina. Puedes corregirlos durante el servicio.','mal');X.camara({tx:0,ty:1.12,tz:-.12,az:0,el:.68,d:4.5,an:3.8,min:2,max:6,elMin:.3});ctl()}
  function ctl(){if(fase==='orden'){X.medida('a','Riesgos corregidos',arreglos+' de 3',arreglos===3?'ok':'ojo');return X.controles([{n:'Abrir el servicio',main:true,f:empieza}])}X.controles([])}
  X.camara({tx:0,ty:.85,tz:0,az:0,el:.53,d:4.2,an:3.9,min:2,max:7,elMin:.2},true);X.objetivo(TX.orden);ctl();
  const col=q=>{const b=q.b[1-q.lado]>q.b[q.lado]?q.b[1-q.lado]:q.b[0]*.5+q.b[1]*.5;return b};
  return {
    paso(dt,t){
      ap.forEach(a=>{a[0]-=dt});const f0=ap.find(a=>a[0]<=0);if(f0){ap=ap.filter(a=>a!==f0);f0[1]()}
      gente.forEach((f,i)=>{f.userData.quieto(t+i);f.userData.gesto('neutro',t+i);f.userData.mira(Math.sin(t*.6+i*2)*.35,.15);if(i<2){f.userData.brazo('D',-.9+Math.sin(t*4+i)*.12,.1,-.9);f.userData.brazo('I',-.8+Math.sin(t*3.2+i)*.1,.1,-.9)}});
      const S=SA,on=fase==='servicio'&&!X.terminado,d=dt*(X.calm?.8:1);
      S.forEach((s,i)=>{s.Ts+=((25+215*s.f)-s.Ts)*.3*d;s.llama.forEach((m,k)=>{m.visible=s.f>.03;m.scale.y=.3+s.f*(1+Math.sin(t*14+k)*.15);m.position.y=Y+.02+.035*m.scale.y});s.per.rotation.z=-s.f*4.2;s.e.ver=fase==='servicio';s.e.v.y=Y+.36+i*.17;s.e.texto(s.pz?'Pollo por dentro '+Math.round(s.pz.Ti)+'°':'Sartén '+Math.round(s.Ts)+'°',s.pz ? s.pz.Ti>=REQ.temp?(s.pz.Ti>REQ.tope?'ojo':'ok'):'':'');
        s.vap.forEach((v,k)=>{const u=(t*.6+k/3)%1;v.position.set(s.x+Math.sin(t+k*2)*.05,Y+.15+u*.5,-.22);v.scale.setScalar(.5+u*1.8);v.material.color.set(C(s.pz&&Math.max(...s.pz.b)>1.15?0x45484a:0xffffff));v.material.opacity=s.pz&&s.Ts>110?(1-u)*(Math.max(...s.pz.b)>1.15?.55:.16):0});
        if(on&&s.pz){const q=s.pz;q.Ti+=(Math.max(q.Ti,s.Ts)-q.Ti)*.03*d;q.b[q.lado]+=Math.max(0,s.Ts-130)*.0012*d;if(q.b[q.lado]>1.2&&!q.av){q.av=1;X.avisar(TX.quema,'mal')}}});
      PO.forEach(q=>{const b=q.b[1-q.lado],c=C(0xe6b9a6).lerp(C(0xb8742e),Math.min(1,Math.max(b,(q.Ti-20)/120)));if(b>1)c.lerp(C(0x2a1a10),Math.min(1,(b-1)*2));q.m.material.color.copy(c)});
      if(on&&cest.en){cest.b+=d/11;if(cest.b>1.25&&!cest.av){cest.av=1;X.avisar(TX.papaQ,'mal')}}pap.forEach((o,k)=>{o.material.color.copy(C(0xefe0ae)).lerp(C(cest.b>1.1?0x6b3f16:0xd9962c),Math.min(1,cest.b));if(cest.en)o.position.y=-.02+(k%3)*.02+Math.sin(t*9+k)*.006});eC.ver=eT.ver=fase==='servicio';eC.texto(cest.en?'Papas '+Math.round(cest.b*100)+' %':papas?'Papas listas: '+papas:TX.papBaja,cest.en ? cest.b>=.75?cest.b>1.15?'mal':'ok':'':papas?'ok':'');eT.texto(porc?'Ensaladas: '+porc:TX.corta,porc?'ok':'');
      ens.visible=porc>0||!!(X.enMano()&&X.enMano().o===ens);porP.visible=papas>0||!!(X.enMano()&&X.enMano().o===porP);cuc.position.x+=((corte ? corte.x:.92)-cuc.position.x)*Math.min(1,dt*14);cuc.position.y+=((corte?Y+.1:Y+.2)-cuc.position.y)*Math.min(1,dt*14);
      PL.forEach(p=>{p.e.ver=fase==='servicio';p.e.v.copy(p.g.position).add(V(0,p.ser?.2+(p.i%2)*.16:-.02,p.ser?0:.2+(p.i%2)*.17));const r=OR[p.i].limite-T;p.e.texto(p.ser?OR[p.i].n+': servido':OR[p.i].n+' · '+Math.max(0,Math.round(r))+' s',p.ser?'ok':r<12?'mal':r<30?'ojo':'')});
      if(!on)return;T+=X.calm ? d*.45:d;
      const tarde=PL.some((p,i)=>!p.ser&&T>OR[i].limite), estado=hechos.length+(tarde?10:0);
      if(estado!==panelUlt){panelUlt=estado;panel.tarde=tarde;panel.mensaje=tarde?'PEDIDO EN ESPERA':'PASE - '+hechos.length+' / 3';espera.pinta();if(tarde){sfx('tense');X.avisar('Una mesa sigue esperando. Termina y sube su plato al pase.','mal')}}
      if(tarde){gente[0].userData.gesto('malestar',t);gente[0].userData.brazo('D',-.8+Math.sin(t*3)*.2,.2,-1)}
      ult-=dt;if(ult<0){ult=.25;X.medida('s','Platos servidos',hechos.length+' de 3','');X.medida('m','Desperdicio',merma+'',merma?'mal':'ok')}
      if(T>REQ.fin&&!ap.length)ap.push([.1,termina]);
    },
    baja(x,y){if(fase!=='servicio')return false;const s=SA.find(q=>{const a=X.pantalla(V(q.x,.74,.66));return Math.hypot(a.x-x,a.y-y)<42});if(s){perilla={s,x,y};return true}const a=X.pantalla(V(.92,Y+.08,-.16));if(tomR.visible&&Math.hypot(a.x-x,a.y-y)<64){corte={y,x:.92};return true}return false},
    arrastra(x,y){if(perilla){perilla.s.f=Math.max(0,Math.min(1,perilla.s.f+((x-perilla.x)-(y-perilla.y))*.008));perilla.x=x;perilla.y=y}else if(corte){if(Math.abs(y-corte.y)>26){corte.y=y;corta1()}}},
    suelta(){perilla=corte=null},
    toca(x,y){if(fase!=='servicio')return;const s=SA.find(q=>q.pz&&Math.hypot(X.pantalla(q.g.position).x-x,X.pantalla(q.g.position).y-y)<46);if(s)voltea(s.pz)},
    auto(){
      if(fase==='orden'){const a=AR.find(q=>!q.hecho);return a?()=>hazAr(a):empieza}
      if(ap.length||hechos.length===3)return null;
      const riesgo=AR.find(a=>!a.hecho);if(riesgo)return ()=>hazAr(riesgo);
      const s0=SA.find(s=>Math.abs(s.f-.78)>.05);if(s0)return ()=>{s0.f=.78};
      const q=PO.find(p=>p.en&&p.Ti>=REQ.temp+1);if(q){const pl=PL.find(k=>!k.c.p);if(pl)return ()=>aPlato(q,pl)}
      const v=PO.find(p=>p.en&&p.lado===0&&p.b[0]>.5);if(v)return ()=>voltea(v);
      const c=PO.find(p=>!p.en&&!p.uso),s=SA.find(k=>!k.pz);if(c&&s&&s.Ts>120)return ()=>aSarten(c,s);
      if(cest.en&&cest.b>=.85)return sube;if(!cest.en&&papas<1&&PL.some(p=>!p.c.f))return baja;
      const pe=PL.find(p=>!p.c.e);if(pe)return porc?()=>pEns(pe):corta1;const pf=PL.find(p=>!p.c.f);if(pf&&papas)return ()=>pPap(pf);
      const l=PL.find(p=>!p.ser&&p.c.p&&p.c.e&&p.c.f);if(l)return ()=>sirve(l);return null}
  };
  function voltea(q){q.lado=1-q.lado;q.m.rotation.z+=Math.PI;sfx('pop')}
  function corta1(){if(!tomR.visible)return;cortes++;sfx('pop');roda[Math.min(4,cortes-1)].visible=true;tomR.scale.x=1-cortes*.18;if(cortes>=3){tomR.visible=false;porc+=3;sfx('stamp');ap.push([.5,nuevoT2])}}
  function nuevoT2(){tomR.scale.x=1;nuevoT()}
});
