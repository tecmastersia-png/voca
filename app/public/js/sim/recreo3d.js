/* CALOR EN EL PATIO: observar, medir, priorizar y prevenir. Simulación educativa, sin tratamientos reales.
   Por minuto y persona: T' = .055·sol + .05·act·sol − .035·(T−36.8) − .11·paño + .02·(si hidratación < 60)
   Hidratación: H' = −(.8·sol + .5·act); cada vaso suma 12. sol: 1 al sol, .4 con toldo, .12 en sombra. */
registrarSim('recreo',(X,D)=>{
  const es=X.escena,V=(x,y,z)=>new THREE.Vector3(x,y,z),TX=D.textos,REQ=D.requisitos;
  let fase='observar',sel=null,min=0,medidas=0,vasos=D.vasos,panos=D.panos,toldo=0,aviso=false,turnos=false,midiendo=null,ult=0,termo,reloj,inst=[];
  X.exposicion(.92);es.fog=new THREE.Fog(C(0xdfe3dc),50,150);X.cielo(0x4f86b8,0xa9c8dc,0xe8e6d8);X.sol(0xfff0d2,2.2,[7,16,9],0xdce8f2,0x8a7c68,.55);
  /* patio */
  const losa=X.lamina(17.5,13,1024,(g,w,h)=>{g.fillStyle='#85807a';g.fillRect(0,0,w,h);let s=9;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<5200;i++){g.globalAlpha=.06;g.fillStyle=i%2?'#615c55':'#a39d93';g.fillRect(r()*w,r()*h,1+r()*4,1+r()*4)}g.globalAlpha=.25;g.strokeStyle='#57524b';g.lineWidth=2;for(let i=1;i<5;i++){g.beginPath();g.moveTo(w*i/5,0);g.lineTo(w*i/5,h);g.stroke()}for(let i=1;i<4;i++){g.beginPath();g.moveTo(0,h*i/4);g.lineTo(w,h*i/4);g.stroke()}g.globalAlpha=.8;g.strokeStyle='#e9e3cf';g.lineWidth=7;g.strokeRect(w*.12,h*.3,w*.76,h*.62);g.beginPath();g.moveTo(w*.5,h*.3);g.lineTo(w*.5,h*.92);g.stroke();g.beginPath();g.arc(w*.5,h*.61,h*.13,0,7);g.stroke();g.globalAlpha=1},0,.012,.8);
  losa.malla.rotation.x=-Math.PI/2;losa.malla.receiveShadow=true;losa.malla.castShadow=false;
  const suelo=X.malla(new THREE.PlaneGeometry(140,120),MATS.pasto());suelo.rotation.x=-Math.PI/2;suelo.castShadow=false;es.add(suelo);
  const muro=new THREE.MeshStandardMaterial({color:C(0xd8c39a),map:ruidoTex('muro','#efefef',['#dcdcdc','#ffffff','#e4e4e4'],2),roughness:.95}),zoc=new THREE.MeshStandardMaterial({color:C(0x7d5a4a),roughness:.9}),vid=new THREE.MeshStandardMaterial({color:C(0x32424c),roughness:.2,metalness:.2}),mar=new THREE.MeshStandardMaterial({color:C(0x6e7a80),roughness:.6});
  [0,3.1].forEach((y,k)=>{es.add(X.malla(new THREE.BoxGeometry(20,3,4),muro,0,1.5+y,-8.9),X.malla(new THREE.BoxGeometry(20.6,.22,6.2),MATS.concreto(),0,3.02+y,-8.1));if(!k)es.add(X.malla(new THREE.BoxGeometry(20,.7,.06),zoc,0,.36,-6.88));for(let i=0;i<5;i++){const x=-8+i*4;es.add(X.malla(new THREE.BoxGeometry(1.9,1.1,.08),vid,x,1.85+y,-6.87),X.malla(new THREE.BoxGeometry(2.05,.08,.12),mar,x,1.27+y,-6.84));if(i%2)es.add(X.malla(new THREE.BoxGeometry(.95,2.1,.08),zoc,x+1.75,1.06+y,-6.85))}});
  for(let i=0;i<6;i++)es.add(X.malla(new THREE.BoxGeometry(.28,6.1,.28),MATS.concreto(),-9.8+i*3.92,3.05,-5.2));
  for(let i=0;i<13;i++)es.add(X.malla(new THREE.BoxGeometry(.05,1,.05),mar,-9.8+i*1.63,3.6,-5.15));es.add(X.malla(new THREE.BoxGeometry(20,.06,.06),mar,0,4.1,-5.15));
  X.arboles([[-11,-2.5,5.2],[-12.2,3,6],[11,-1.6,5.6],[12.4,4,5],[-15,-7,7],[15,-8,7],[-17,2,6.4],[17,2,6.6],[-13,-12,7.5],[12,-13,8],[4,-15,8],[-4,-15,7.6]]);
  /* kiosco, bebedero, mesa */
  es.add(X.caja(2.6,2.3,1.8,0x5d7f86,7.3,1.15,-3.4,.04),X.caja(3,.12,2.4,0xb9563d,7.3,2.36,-3.2,.03),X.caja(2.2,.9,.08,0x2b2f33,7.3,1.5,-2.48,.01),X.caja(2.4,.1,.5,0xc9b48c,7.3,1.02,-2.3,.02));
  es.add(X.caja(1.5,.85,.5,0x8f9a9d,-7.2,.42,-4.4,.03));[-.4,.4].forEach(q=>es.add(X.cil(.02,.02,.2,0xd5dadd,-7.2+q,.95,-4.35)));
  const mesa=new THREE.Group();mesa.position.set(-3.6,0,-2.7);es.add(mesa);mesa.add(X.caja(1.9,.06,.8,0xe4e0d6,0,.78,0,.02));[[-.85,-.3],[.85,-.3],[-.85,.3],[.85,.3]].forEach(q=>mesa.add(X.cil(.025,.025,.76,0x7d858a,q[0],.39,q[1])));mesa.add(X.caja(.42,.3,.3,0xf1f1ec,-.65,.96,-.1,.03));const cruz=X.caja(.16,.05,.02,0x2f7d62,-.65,.98,.062,.005),cr2=X.caja(.05,.16,.02,0x2f7d62,-.65,.98,.062,.005);mesa.add(cruz,cr2);
  const bidon=X.cil(.19,.19,.42,new THREE.MeshStandardMaterial({color:C(0x9fc7d8),transparent:true,opacity:.75,roughness:.1}),.0,1.02,-.15);mesa.add(bidon);
  const enf=figura({bata:true,ropa:0x2f7d62,pant:0x3a4a52,cabello:'mono',piel:0xb98260,detalle:true});enf.position.set(-2.2,0,-3);enf.rotation.y=.5;es.add(enf);
  /* toldo */
  const poste=(x,z)=>{const p=X.cil(.07,.09,3.4,0x7b858a,x,1.7,z);es.add(p)};poste(2.6,-.6);poste(2.6,4.4);poste(7.6,-.6);poste(7.6,4.4);
  const lona=X.malla(new THREE.BoxGeometry(1,.05,5),new THREE.MeshStandardMaterial({color:C(0xc9b58d),map:ruidoTex('lona','#e7e0cf',['#d2c8b1','#f6f1e4'],2),roughness:.9,side:THREE.DoubleSide}),2.7,3.32,1.9);es.add(lona);
  const asa=X.malla(new THREE.CylinderGeometry(.09,.09,5.2,12),MATS.acero(0xb0702d),2.9,3.3,1.9);asa.rotation.x=Math.PI/2;es.add(asa);
  /* sombras disponibles */
  const lugares=[-5.6,-1.4,1.4,4.2].map(x=>({x,z:-5.9,quien:null,m:X.marca(x,-5.9,.62,0x7fd6a4)}));lugares.forEach(q=>{q.m.visible=false;es.add(X.caja(1.2,.44,.42,0x8c6b4a,q.x,.22,-6.35,.03))});
  /* estudiantes */
  const P=D.personas.map((d,i)=>{const f=figura({ropa:0xe9e7df,pant:0x3b4a5c,piel:d.piel,pelo:0x1a1410,cabello:d.cabello,alto:d.alto,detalle:true});f.position.set(d.x,0,d.z);f.rotation.y=d.ang;es.add(f);
    const p=Object.assign({},d,{f,T:d.temp,H:d.hid,act:d.act,bx:d.x,bz:d.z,dx:d.x,dz:d.z,fs:i*1.3,med:{},pano:0,esp:0,sombra:null,lista:false});p.e=X.etiqueta(V(d.x,2,d.z),'','');p.e.ver=false;return p});
  const riesgo=p=>p.T>=38||p.confusa,cab=p=>V(p.f.position.x,1.6*p.alto/1.7,p.f.position.z);
  const bal=X.malla(new THREE.SphereGeometry(.12,18,14),new THREE.MeshStandardMaterial({color:C(0xd9d4c4),roughness:.6}),0,.12,3);es.add(bal);
  /* recursos */
  const vaso=new THREE.Group();vaso.add(X.malla(new THREE.CylinderGeometry(.055,.045,.13,16),new THREE.MeshStandardMaterial({color:C(0xbfe0ee),transparent:true,opacity:.85,roughness:.1})));const pano=X.caja(.2,.05,.14,0x8fb7c9,0,0,0,.02);
  const casaV=V(-3.5,.87,-2.45),casaP=V(-2.95,.84,-2.45);vaso.position.copy(casaV);pano.position.copy(casaP);es.add(vaso,pano);
  const cercaDe=q=>{let k=null,d=1.5;P.forEach(p=>{const w=Math.hypot(p.f.position.x-q.x,p.f.position.z-q.z);if(w<d){d=w;k=p}});return k};
  const daAgua=p=>{if(vasos<1){X.avisar(TX.sinAgua,'mal');return}vasos--;p.H=Math.min(100,p.H+12);p.f.userData.gesto('alivio');sfx('warm');X.avisar(p.nom+': bebe despacio.')},
    daPano=p=>{if(panos<1){X.avisar(TX.sinPano,'mal');return}panos--;p.pano=5;sfx('warm');X.avisar(p.nom+': paño fresco.')},
    aSombra=(p,q)=>{if(p.sombra)p.sombra.quien=null;q.quien=p;p.sombra=q;p.lista=true;p.f.position.set(q.x,0,q.z-.12);p.f.rotation.set(0,0,0);p.f.position.y=0;p.f.userData.sienta();p.sentada=true;sfx('stamp')};
  const abreToldo=k=>{toldo=Math.max(.04,Math.min(1,k));const w=.4+toldo*4.8;lona.scale.x=w;lona.position.x=2.6+w/2;asa.position.x=2.6+w};
  abreToldo(.04);
  /* instrumentos para medir de cerca */
  const haceInst=()=>{termo=new THREE.Group();termo.add(X.caja(.05,.17,.035,0xf2f4f3,0,0,0,.012),X.caja(.036,.05,.04,0x35505c,0,.03,0,.004),X.cil(.02,.026,.04,0x2f7d62,0,.1,0));reloj=new THREE.Group();const c=X.cil(.06,.06,.02,0xe9edee,0,0,0,24);c.rotation.x=Math.PI/2;const b=X.malla(new THREE.TorusGeometry(.062,.008,8,24),MATS.acero(0xa8b2b8));reloj.add(c,b,X.caja(.006,.05,.004,0x22303a,0,.02,.013,.001),X.caja(.035,.006,.004,0xb9563d,.014,0,.013,.001));
    [termo,reloj].forEach(o=>{o.visible=false;es.add(o)});X.tomable(termo,{frente:true,radio:44,si:()=>fase==='medir'&&!midiendo,suelta:p=>prueba('temp',p)});X.tomable(reloj,{frente:true,radio:44,si:()=>fase==='medir'&&!midiendo,suelta:p=>prueba('pulso',p)})};
  haceInst();
  const blanco=k=>k==='temp'?cab(sel).add(V(Math.sin(sel.f.rotation.y)*.1,.06,Math.cos(sel.f.rotation.y)*.1)):sel.f.userData.bD.userData.mano.getWorldPosition(V(0,0,0));
  function ponInst(){const a=sel.f.rotation.y,c=V(Math.sin(a),0,Math.cos(a)),d=V(Math.cos(a),0,-Math.sin(a)),b=sel.f.position.clone().addScaledVector(c,.55);termo.position.copy(b).addScaledVector(d,-.22).setY(.98);reloj.position.copy(b).addScaledVector(d,.22).setY(.98);termo.rotation.y=reloj.rotation.y=a;termo.visible=reloj.visible=true}
  function prueba(k,p){const a=X.pantalla(p),b=X.pantalla(blanco(k));if(Math.hypot(a.x-b.x,a.y-b.y)<58){(k==='temp'?termo:reloj).position.copy(blanco(k));midiendo={k,t:0};X.avisar(TX.quieto)}else{X.avisar(k==='temp'?TX.frente:TX.muneca);ponInst()}}
  function abre(p){if(p.sentada&&fase!=='observar')return;sel=p;fase='medir';p.f.rotation.x=0;const a=p.f.rotation.y,k=p.alto/1.7;X.camara({tx:p.f.position.x,ty:1.22*k,tz:p.f.position.z,az:a,el:.06,d:2.5});ponInst();X.objetivo(TX.medir);X.avisar(p.dice);ctl()}
  function cierra(){fase='observar';if(sel&&Object.keys(sel.med).length){sel.e.ver=true}sel=null;termo.visible=reloj.visible=false;X.objetivo(TX.observar);X.camara({tx:0,ty:.6,tz:-.8,az:.1,el:.42,d:13,an:11,min:6,max:30,elMin:.15});ctl()}
  function termina(){const bajo=P.filter(p=>p.T<38).length,esp=Math.max(...P.map(p=>p.esp)),secos=P.filter(p=>p.H<55).length,ok=bajo===P.length&&aviso&&!secos;
    X.informe({titulo:ok?TX.cumple:TX.observado,filas:[['Estudiantes bajo 38,0°',bajo+' de '+P.length,'todos',bajo===P.length?'ok':'mal'],['Mayor espera de alguien en riesgo',esp.toFixed(0)+' min','hasta '+REQ.espera+' min',esp<=REQ.espera?'ok':'ojo'],['Con sed importante',secos+'','0',secos?'mal':'ok'],['Aviso a la posta y familia',aviso?'sí':'no','sí, hay una persona confundida',aviso?'ok':'mal'],['Vasos de agua usados',(D.vasos-vasos)+' de '+D.vasos,'sin desperdiciar','']],lectura:turnos?TX.leeTurnos:toldo>.8?TX.leeToldo:TX.leeNada,resumen:D.resultado,otra:reinicia})}
  function reinicia(){min=0;vasos=D.vasos;panos=D.panos;aviso=turnos=false;abreToldo(.04);lugares.forEach(q=>{q.quien=null});P.forEach(p=>{Object.assign(p,{T:p.temp,H:p.hid,act:D.personas.find(d=>d.nom===p.nom).act,pano:0,esp:0,sombra:null,lista:false});parate(p);p.f.position.set(p.bx,0,p.bz)});atiende()}
  function parate(p){if(!p.sentada)return;p.sentada=false;const u=p.f.userData;u.pI.rotation.x=u.pD.rotation.x=0;u.pI.userData.c.rotation.x=u.pD.userData.c.rotation.x=0;u.bI.rotation.x=u.bD.rotation.x=0;p.f.position.y=0}
  function atiende(){fase='atender';sel=null;termo.visible=reloj.visible=false;X.sinMedidas();X.objetivo(TX.atender);X.camara({tx:0,ty:.4,tz:-1.6,az:.02,el:.62,d:14.5,an:14,min:8,max:34,elMin:.3});lugares.forEach(q=>{q.m.visible=true});P.forEach(p=>{p.e.ver=true});ctl()}
  function ctl(){
    if(fase==='medir')return X.controles([{n:'Preguntar cómo se siente',f:()=>{sel.med.resp=sel.respuesta;X.avisar('«'+sel.respuesta+'»')}},{n:'Volver al patio',main:true,f:cierra}]);
    if(fase==='observar')return X.controles(medidas>=3?[{n:'Empezar a atender',main:true,f:atiende}]:[]);
    X.controles([{n:'Avisar a la posta',sub:aviso?'avisado':'y a la familia',on:aviso,f:()=>{aviso=true;X.avisar(TX.avisado,'ok');ctl()}},{n:'Jugar por turnos',sub:turnos?'activo':'menos esfuerzo',on:turnos,f:()=>{turnos=!turnos;X.avisar(turnos?TX.turnosSi:TX.turnosNo);ctl()}}])}
  const fmt=n=>n.toFixed(1).replace('.',',');
  /* arrastres de la atención */
  P.forEach(p=>X.tomable(p.f,{alt:0,alza:.25,dy:1,radio:40,si:()=>fase==='atender'&&!X.terminado,toma:()=>{parate(p)},suelta:q=>{const l=lugares.filter(z=>!z.quien||z.quien===p).map(z=>[Math.hypot(z.x-q.x,z.z-q.z),z]).sort((a,b)=>a[0]-b[0])[0];if(l&&l[0]<1.9){aSombra(p,l[1]);return}if(p.sombra){p.sombra.quien=null;p.sombra=null}p.f.position.y=0;p.bx=Math.max(-7.6,Math.min(7.6,q.x));p.bz=Math.max(-4,Math.min(5.6,q.z));p.dx=p.bx;p.dz=p.bz;if(q.z<-4.2)X.avisar(TX.lleno)}}));
  X.tomable(vaso,{alt:.87,radio:34,si:()=>fase==='atender'&&vasos>0,suelta:q=>{const p=cercaDe(q);if(p)daAgua(p);else X.avisar(TX.acerca);vaso.position.copy(casaV)}});
  X.tomable(pano,{alt:.84,radio:34,si:()=>fase==='atender'&&panos>0,suelta:q=>{const p=cercaDe(q);if(p)daPano(p);else X.avisar(TX.acerca);pano.position.copy(casaP)}});
  X.tomable(asa,{alt:3.3,alza:0,radio:44,si:()=>fase==='atender',mueve:p=>{abreToldo((p.x-3)/4.8);asa.position.set(asa.position.x,3.3,1.9)},suelta:()=>{asa.position.set(3+toldo*4.8,3.3,1.9);if(toldo>.8){sfx('stamp');X.avisar(TX.toldo,'ok')}}});
  const eA=X.etiqueta(V(0,0,0),TX.eToldo,''),eV=X.etiqueta(V(-4.2,1.5,-2.5),'',''),eP=X.etiqueta(V(-2.7,.5,-2.1),'','');
  X.camara({tx:0,ty:.6,tz:-.8,az:.3,el:.36,d:13.5,an:11,min:6,max:30,elMin:.15},true);X.objetivo(TX.observar);ctl();
  function sol(p){const x=p.f.position.x,z=p.f.position.z;if(p.sombra||z<-4.4)return .12;const bt=2.8+toldo*5;return x>2.2&&x<bt&&z>-1&&z<4.8?.4:1}
  return {
    paso(dt,t){
      enf.userData.quieto(t);enf.userData.mira(Math.sin(t*.4)*.4,0);enf.userData.gesto('neutro',t);
      bal.position.set(1.5+Math.sin(t*1.3)*2.6,.12+Math.abs(Math.sin(t*3.1))*.25,3.2+Math.cos(t*.9)*1.6);bal.rotation.x+=dt*5;
      P.forEach((p,i)=>{const u=p.f.userData,mal=p.T>=38;u.gesto(mal||p.confusa?'malestar':p.T<37.6?'alivio':'neutro',t+i);
        if(X.enMano()&&X.enMano().o===p.f){u.anda(t*9);return}
        if(p.sentada||p.postura==='sentada'&&!p.lista&&fase!=='atender'){if(p.postura==='sentada'&&!p.sentada){u.sienta();p.sentada=true}u.mira(mal?0:Math.sin(t*.6+i)*.4,mal?.45:.05);return}
        if(p.postura==='sentada'&&!p.lista){if(!p.sentada){u.sienta();p.sentada=true}u.mira(0,.5);return}
        if(sel===p){u.quieto(t);u.mira(0,mal?.22:0);return}
        const v=p.vel*(turnos&&fase==='atender'?.5:1);if(X.hacia(p.f.position,p.dx,p.dz,v,dt)){const r=p.ruta;p.dx=p.bx+Math.sin(t*1.7+i*2)*r;p.dz=p.bz+Math.cos(t*1.3+i*3)*r}else{p.f.rotation.y+=Math.atan2(Math.sin(p.f.position.a-p.f.rotation.y),Math.cos(p.f.position.a-p.f.rotation.y))*Math.min(1,dt*6)}
        p.fs+=dt*v*4.6;u.anda(p.fs);u.mira(p.confusa?Math.sin(t*1.1)*.7:0,mal?.3:0);if(p.confusa)p.f.rotation.z=Math.sin(t*2.2)*.05});
      P.forEach(p=>{p.e.v.set(p.f.position.x,(p.sentada?1.55:2.02),p.f.position.z);if(fase==='medir')p.e.ver=false;else if(fase==='observar')p.e.ver=!!p.med.temp;if(fase==='atender')p.e.texto(p.med.temp||p.lista?fmt(p.T)+'°':'sin medir',p.med.temp||p.lista?p.T>=38?'mal':p.T>=37.6?'ojo':'ok':'');else if(p.med.temp)p.e.texto(fmt(p.med.temp)+'°'+(p.med.pulso?' · '+p.med.pulso+' lat/min':''),p.med.temp>=38?'mal':'ok')});
      if(midiendo){midiendo.t+=dt;if(midiendo.t>1.5){const k=midiendo.k;midiendo=null;if(k==='temp'){if(!sel.med.temp)medidas++;sel.med.temp=sel.T;X.avisar('Temperatura: '+fmt(sel.T)+' grados.',sel.T>=38?'mal':'ok')}else{sel.med.pulso=Math.round(78+(sel.T-36.8)*22+(100-sel.H)*.3);X.avisar('Pulso: '+sel.med.pulso+' latidos por minuto.')}sfx('clue');sel.e.ver=true;ponInst()}}
      eA.ver=eV.ver=eP.ver=fase==='atender';eA.v.set(asa.position.x,3.75,1.9);eV.texto('Agua: '+vasos);eP.texto('Paños: '+panos);
      if(fase==='observar'||fase==='medir')X.medida('m','Estudiantes medidos',medidas+' de '+P.length,'');
      if(fase!=='atender'||X.terminado)return;
      const dm=dt/(X.calm?3.6:2.6);min+=dm;
      P.forEach(p=>{const s=sol(p),act=p.sombra?.05:p.act*(turnos?.45:1);p.T+=dm*(.055*s+.05*act*s-.035*(p.T-36.8)-(p.pano>0?.17:0)+(p.H<60?.02:0)-(p.sombra?.02:0));p.H=Math.max(20,p.H-dm*(.8*s+.5*act));p.pano=Math.max(0,p.pano-dm);if(riesgo(p)&&!p.sombra)p.esp+=dm});
      ult-=dt;if(ult<0){ult=.25;const mx=Math.max(...P.map(p=>p.T));X.medida('t','Minuto',min.toFixed(0)+' de '+REQ.minutos,'');X.medida('x','Temperatura más alta',fmt(mx)+'°',mx>=38?'mal':'ok');X.medida('r','En riesgo',P.filter(riesgo).length+'',P.some(p=>riesgo(p)&&!p.sombra)?'mal':'ojo')}
      if(min>=REQ.minutos&&!X.enMano())termina();
    },
    toca(x,y){if(fase!=='observar')return;const q=X.cerca(x,y,P.map(p=>({p:V(p.f.position.x,p.sentada?.85:1.2,p.f.position.z),q:p})),46);if(q)abre(q.q)},
    auto(){
      if(midiendo)return null;
      if(fase==='medir'){if(!sel.med.temp)return ()=>{termo.position.copy(blanco('temp'));midiendo={k:'temp',t:0}};if(!sel.med.pulso)return ()=>{reloj.position.copy(blanco('pulso'));midiendo={k:'pulso',t:0}};return cierra}
      if(fase==='observar'){const p=P.find(q=>!q.med.temp&&(q.temp>=38||q.confusa))||(medidas<3?P.find(q=>!q.med.temp):null);return p?()=>abre(p):atiende}
      if(!aviso)return ()=>{aviso=true;ctl()};if(!turnos)return ()=>{turnos=true;ctl()};
      const p=P.filter(q=>riesgo(q)&&!q.sombra).sort((a,b)=>b.T-a.T)[0],l=lugares.find(q=>!q.quien);if(p&&l)return ()=>aSombra(p,l);
      const h=P.filter(q=>q.T>=38&&q.pano<=0)[0];if(h&&panos)return ()=>daPano(h);const w=P.filter(q=>q.H<66).sort((a,b)=>a.H-b.H)[0];if(w&&vasos)return ()=>daAgua(w);
      if(toldo<.9)return ()=>abreToldo(1);return null}
  };
});
