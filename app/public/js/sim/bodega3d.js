/* LA COMPRA EN ORDEN. Dos partes que cualquiera entiende sin saber programar.
   1. Conectar: cinco máquinas desordenadas (lector, caja, cobro, registro, boleta) se ponen en el orden en que viaja una compra.
      Una compra de prueba recorre el camino y se detiene en la primera máquina fuera de lugar, explicando qué sale mal.
   2. Proteger: en hora punta aparecen cobros dobles por dos causas (el lector pita dos veces, 30 %; alguien toca «Pagar» dos veces, 22 %).
      Protecciones en los tramos: ignorar pitido (solo sirve en el tramo lector → caja), bloquear «Pagar» (junto al cobro),
      revisar número de compra (solo justo antes de cobrar: antes no hay número y después ya es tarde). Dos soluciones válidas. */
registrarSim('bodega',(X,D)=>{
  const es=X.escena,K=kitSim(X,D),V=K.V,TX=D.textos,REQ=D.requisitos,PX=[-5.2,-2.6,0,2.6,5.2],NV=30;
  let fase='mirar',corre=null,viaje=null,ult=0,intentos=0,espera=0,avisoPad=null,avisoTiempo=0;
  K.cuarto({w:15,d:8,h:3.6,muro:0xc7ad8d,zocalo:0x68564b,noche:true,ext:1.2,piso:MATS.concreto(),ventanas:[]});
  K.estante(2.6,2.5,.5,5,-6,-3.6);K.estante(2.6,2.5,.5,5,-3.2,-3.6);
  K.maceta(6.6,-3.2,.8);K.lampara(0,3.35,-2.8,0xffd395,.7);
  [-1,0,1].forEach((q,i)=>{const x=3.9+q*.65;es.add(X.caja(.56,.42,.48,K.std(0x996b46,.9),x,.21,-3.15,.03));for(let j=0;j<3;j++)es.add(X.cil(.07,.07,.2,K.std([0x7d9a52,0xd99c56,0xb65c48][i],.8),x+(j-1)*.14,.51,-3.15,8))});
  const due=K.persona(-5.8,-1.4,.7,{ropa:0x8a5a6b,pant:0x2a2f38,cabello:'mono',pelo:0x8b857c,piel:0xb98260,delantal:0x33506b,detalle:true}),vec=K.persona(-5.8,2.2,2.4,{ropa:0x6b6f52,pant:0x3a3630,piel:0x8a5a3e}),prac=K.persona(5.8,-2.4,-.6,{ropa:0x3f6b74,pant:0x2a2f38,piel:0xd0a078,lentes:true,detalle:true});
  const basic=c=>new THREE.MeshBasicMaterial({color:C(c)});
  /* cinco lugares numerados y los cables que los unen */
  const PAD=PX.map((x,i)=>{const m=X.marca(x,0,.78,0x8ad1ff);const n=X.lamina(.46,.46,128,(c,w,h)=>{c.fillStyle='#0b141b';c.beginPath();c.arc(w/2,h/2,w/2-4,0,7);c.fill();K.txt(c,String(i+1),w/2,h/2+4,84,'#8ad1ff','center',800)},x,.025,1.15,true);n.malla.rotation.x=-Math.PI/2;return {p:V(x,0,0),i,x,m}});
  const CAB=[0,1,2,3].map(i=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,8),new THREE.MeshStandardMaterial({color:C(0x46606e),emissive:C(0x0c1c26),roughness:.5}));X.barra(m,V(PX[i]+.8,.1,0),V(PX[i+1]-.8,.1,0),.05);es.add(m);return m});
  /* Cada válvula gira 90°: solo la posición horizontal deja pasar la compra. */
  const valvulas=PX.slice(0,4).map((x,i)=>{const g=K.grupo((x+PX[i+1])/2,.24,0),m=K.std(0xe5a94e,.4,.35);g.add(X.caja(1.1,.18,.22,m,0,0,0,.04),X.cil(.18,.18,.12,K.std(0x304c5c,.4,.4),0,.12,0,16));g.rotation.y=i%2?Math.PI/2:0;return {g,abierta:i%2===0}});
  function gira(i){if(fase!=='conecta')return;const v=valvulas[i];v.abierta=!v.abierta;v.g.rotation.y=v.abierta?0:Math.PI/2;sfx('pop');X.avisar(v.abierta?'El tramo quedó conectado.':'El tramo quedó cerrado.');mide()}
  /* las máquinas */
  let pap=null;const leds=[];
  const arma={lee:g=>g.add(X.cil(.06,.1,.7,K.std(0x2c333a,.6),0,.48,0,14),X.caja(.5,.08,.4,0x1b2126,0,.86,0,.03),X.caja(.3,.02,.2,basic(0xd94f3d),0,.91,0,.005)),
    suma:g=>g.add(X.caja(.8,.3,.6,0x2c333a,0,.3,0,.04),X.caja(.62,.46,.05,0x14242e,0,.76,-.1,.02),X.caja(.54,.38,.02,basic(0x3f86b5),0,.76,-.07,.005)),
    cobra:g=>{g.add(X.cil(.05,.08,.62,K.std(0x2c333a,.6),0,.44,0,12),X.caja(.34,.1,.52,0x1b2126,0,.8,0,.04),X.caja(.26,.02,.16,basic(0x5fd38a),0,.86,-.12,.005),X.caja(.26,.02,.2,0x4a5560,0,.86,.1,.005));const t=X.caja(.22,.012,.14,0xe9a23b,.05,.93,.2,.004);t.rotation.y=.4;g.add(t)},
    guarda:g=>{g.add(X.caja(.62,1.3,.6,K.std(0x1b2126,.5,.3),0,.8,0,.03));for(let i=0;i<4;i++){g.add(X.caja(.52,.2,.02,K.std(0x2c363e,.5,.4),0,.35+i*.27,.31,.01));const l=X.caja(.05,.05,.02,basic(0x5fd38a),-.18,.35+i*.27,.33,.005);l.castShadow=false;g.add(l);leds.push(l)}},
    boleta:g=>{g.add(X.caja(.6,.4,.5,0x3a444c,0,.34,0,.05));pap=X.caja(.3,.02,.4,0xf3efdf,0,.56,.12,.003);g.add(pap)}};
  const INI=[2,0,4,3,1];/* posición inicial desordenada de cada máquina */
  const MQ=D.maquinas.map((d,i)=>{const g=K.grupo(PX[INI[i]],0,2.75,X.cil(.55,.62,.14,K.std(0x35424c,.6,.3),0,.07,0,28));arma[d.id](g);const m={d,g,e:X.etiqueta(V(0,0,0),d.n,'')};
    m.q=K.pieza(g,{alza:.5,lejos:1.4,radio:58,si:()=>false,casas:()=>PAD,al:()=>{X.avisar(d.dice);mide()},fuera:mide});return m});
  /* las protecciones (aparecen en la segunda parte) */
  const GAP=[0,1,2,3].map(i=>{const x=(PX[i]+PX[i+1])/2,m=X.marca(x,0,.42,0xf3c969);m.visible=false;return {p:V(x,.35,0),i,x,m}});
  const PR=D.protecciones.map((d,i)=>{const g=K.grupo(-2.6+i*2.6,.35,2.75,X.caja(.8,.5,.8,d.col,0,0,0,.08),X.caja(.6,.02,.6,0xeef3f8,0,.26,0,.01)),l=X.lamina(.56,.56,128,(c,w,h)=>{c.fillStyle='#eef3f8';c.fillRect(0,0,w,h);K.txt(c,d.ico,w/2,h/2+4,70,'#16232f','center',800)},0,.275,0);es.remove(l.malla);l.malla.rotation.x=-Math.PI/2;g.add(l.malla);g.visible=false;
    const m={d,g,e:X.etiqueta(V(0,0,0),d.n,'')};m.e.ver=false;m.q=K.pieza(g,{alt:.35,alza:.5,lejos:1.2,radio:48,si:()=>fase==='protege',casas:()=>GAP,al:c=>{const b=d.donde.includes(c.i);X.avisar(b ? d.dice:d.lejos,b?'':'ojo');mideP()},fuera:mideP});return m});
  const PK=Array.from({length:12},()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.24,14,10),basic(0x7fd6a4));m.visible=false;es.add(m);return m});
  // El panel muestra el último resultado con letras grandes; el detalle queda en los indicadores.
  const log=X.lamina(5.4,1.8,900,(g,w,h)=>{g.fillStyle='#0b141b';g.fillRect(0,0,w,h);const ultima=corre&&corre.log[corre.log.length-1];K.txt(g,'ÚLTIMA VENTA',36,100,72,'#b9d4e6');K.txt(g,ultima?(ultima[1]==='mal'?'COBRO DOBLE':'VENTA OK'):'ESPERANDO',36,230,100,ultima&&ultima[1]==='mal'?'#ff9a86':'#7fd6a4')},.8,2.7,-3.85,true);
  const ruta=k=>{const s=Math.min(.9999,Math.max(0,k))*4,i=Math.floor(s);return PX[i]+(PX[i+1]-PX[i])*(s-i)};
  const lugar=id=>{const m=PR.find(z=>z.d.id===id&&z.q.casa);return m ? m.q.casa.i:-1};
  const puestas=()=>PR.filter(m=>m.q.casa);
  const cam={tx:.3,ty:.7,tz:.9,az:0,el:.5,d:10.8,an:13,pv:{az:0,el:.55,an:14},min:5,max:20,elMin:.12},camP=Object.assign({},cam,{az:.06,el:.36,pv:{az:0,el:.5,an:14}});
  /* parte 1: conectar */
  function mide(){if(fase!=='conecta')return;const n=valvulas.filter(v=>v.abierta).length;X.medida('m','Tramos conectados',n+' de 4',n===4?'ok':'ojo');if(intentos)X.medida('i','Compras de prueba',intentos+'','');X.controles([{n:'Probar una compra',main:true,f:prueba}])}
  function conecta(){fase='conecta';X.sinMedidas();MQ.forEach(m=>{m.e.ver=true});X.objetivo(TX.conecta);X.camara(cam);mide()}
  function prueba(){intentos++;const bad=valvulas.findIndex(v=>!v.abierta);fase='viaje';X.controles([]);X.objetivo(TX.viaje);viaje={t:0,bad,fin:bad<0?4:bad+.5};sfx('pop')}
  function llega(){const v=viaje;viaje=null;if(v.bad>=0){X.avisar('La compra se detuvo: gira el tramo cerrado para conectar el flujo.','mal');fase='conecta';mide();return}
    CAB.forEach(c=>{c.material.color.set(C(0x5fd38a));c.material.emissive.set(C(0x1d5a36))});PAD.forEach(p=>p.m.material.color.set(C(0x5fd38a)));sfx('win');X.avisar(TX.bienOrden);X.medida('m','Máquinas en su lugar','5 de 5','ok');fase='espera';espera=7}
  /* hora punta y parte 2: proteger */
  function eventos(n,s){const r=()=>(s=(s*16807)%2147483647)/2147483647,ex=puestas().reduce((a,m)=>a+m.d.s,0);
    return Array.from({length:n},(_,i)=>{const reb=r()<.3,tap=r()<.22;let c=(reb&&lugar('pitido')!==0?2:1)+(tap&&![1,2].includes(lugar('bloqueo'))?1:0);if(lugar('numero')===1)c=1;return {i,reb,tap,cobros:c,seg:1.2+ex}})}
  function corrida(n,s,fin){corre={i:0,t:0,n,log:[],dob:0,esp:0,tot:0,vis:[],ev:eventos(n,s),fin};log.pinta()}
  function venta(v){const c=corre;c.tot++;c.esp+=v.seg;if(v.cobros>1){c.dob++;const por=v.reb&&v.tap?TX.porAmbos:v.reb?TX.porPitido:TX.porToque;c.log.push(['Venta '+(v.i+1)+': cobrada '+v.cobros+' veces ('+por+')','mal']);sfx('tense');if(c.dob===1){vec.habla=X.t+3;vec.gesto='malestar';X.avisar('El cobro se duplicó: '+por+'. Revisa dónde frenar la copia.','mal')}}else c.log.push(['Venta '+(v.i+1)+': bien, '+K.num(v.seg)+' s','ok']);c.vis.push({v,t:0});log.pinta()}
  function punta(){fase='punta';X.objetivo(TX.punta);X.camara(camP);corrida(12,77,()=>{fase='espera2';espera=4;X.avisar(TX.vistoDoble,'mal')})}
  function mideP(){if(fase!=='protege')return;const n=puestas().length;X.medida('p','Protecciones puestas',n+' de 2',n>2?'mal':'');X.controles([{n:'Probar '+NV+' ventas',main:true,off:!n||n>2,f:lanza}])}
  function protege(){fase='protege';corre=null;vec.gesto='neutro';log.pinta();X.sinMedidas();GAP.forEach(g=>{g.m.visible=true});PR.forEach(m=>{m.g.visible=true;m.e.ver=true});X.objetivo(TX.protege);X.camara(cam);mideP()}
  function lanza(){const n=puestas().length;if(!n||n>2)return;fase='prueba';X.controles([]);X.sinMedidas();PR.forEach(m=>{m.e.ver=!!m.q.casa});X.objetivo(TX.prueba);X.camara(camP);corrida(NV,31,informe)}
  function informe(){const c=corre;fase='fin';const e=c.esp/c.n,ok=!c.dob&&e<=REQ.seg,pn=lugar('numero'),pp=lugar('pitido'),pb=lugar('bloqueo');
    if(ok){vec.gesto='alivio';due.gesto='alivio';due.f.userData.brazo('D',-1.4,.3,-1);X.avisar('La compra pasa una sola vez. La bodega vuelve a vender con tranquilidad.','ok')}
    const lee=ok?(pn===1?TX.leeNum:TX.leeDos):pn>=0&&pn!==1?TX.leeNumLugar:pp===0&&![1,2].includes(pb)?TX.leeToque:[1,2].includes(pb)&&pp!==0?TX.leePitido:TX.leeDob;
    X.informe({titulo:ok?TX.cumple:TX.observado,filas:[['Ventas cobradas dos veces',c.dob+' de '+c.n,'0',c.dob?'mal':'ok'],['Espera por venta',K.num(e)+' s','hasta '+K.num(REQ.seg)+' s',e<=REQ.seg?'ok':'mal'],['Orden de las máquinas','correcto','correcto','ok'],['Protecciones usadas',puestas().map(m=>m.d.n).join(' y ')||'ninguna','hasta 2','']],lectura:lee,resumen:D.resultado,otra:protege})}
  /* primero se escucha */
  const lee0=MQ[0].g.position;
  MQ.forEach((m,i)=>{m.q.casa=PAD[i];PAD[i].pieza=m.q;m.g.position.copy(PAD[i].p)});
  conecta();X.camara(cam,true);
  return {paso(dt,t){K.paso(dt,t);if(avisoTiempo>0){avisoTiempo-=dt;if(avisoTiempo<=0&&avisoPad){avisoPad.m.material.color.set(C(0x8ad1ff));avisoPad=null}}leds.forEach((l,i)=>{l.visible=Math.sin(t*(3+i%3)+i*2)>-.3});MQ.forEach(m=>{m.e.v.copy(m.g.position).add(V(0,m.d.id==='guarda'?1.75:1.35,0))});PR.forEach(m=>{m.e.v.copy(m.g.position).add(V(0,.6,0))});PK.forEach(p=>{p.visible=false});
      if(espera>0){espera-=dt;if(espera<=0){if(fase==='espera')punta();else if(fase==='espera2')protege()}}
      if(viaje){viaje.t+=dt*(X.calm?3:1.4);const k=Math.min(viaje.t,viaje.fin)/4,p=PK[0];p.visible=true;p.position.set(ruta(k),.75+Math.abs(Math.sin(viaje.t*Math.PI))*.35,0);p.material.color.set(C(viaje.bad>=0&&viaje.t>=viaje.fin-.3?0xff6a4d:0x8ad1ff));if(viaje.t>=viaje.fin+.6)llega();return}
      if(fase==='conecta'&&PAD.every(p=>p.pieza)){const p=PK[0];p.visible=true;p.position.set(PX[0],.75+Math.sin(t*3)*.08,0)}
      if(pap)pap.position.z=.12+(corre?Math.sin(t*9)*.03:0);
      if(!corre)return;const c=corre;if(c.i<c.n){c.t+=dt*(c.n===NV?2.5:(X.calm?8:3.6));while(c.i<c.n&&c.i<c.t)venta(c.ev[c.i++])}else c.t+=dt*1.4;
      let k=0;c.vis=c.vis.filter(q=>(q.t+=dt*.5)<1);c.vis.slice(-8).forEach(q=>{const n=Math.min(2,q.v.cobros);for(let j=0;j<n&&k<12;j++){const p=PK[k++];p.visible=true;p.position.set(ruta(q.t-(j?.04:0)),.7+(j?.32:0),j?.22:0);p.material.color.set(C(q.v.cobros>1?0xff6a4d:0x7fd6a4))}});
      ult-=dt;if(ult<0&&fase!=='fin'){ult=.2;X.medida('v','Ventas',c.i+' de '+c.n,'');X.medida('d','Cobradas dos veces',c.dob+'',c.dob?'mal':'ok');X.medida('e','Espera',K.num(c.tot ? c.esp/c.tot:0)+' s',c.tot&&c.esp/c.tot>REQ.seg?'mal':'ok')}
      if(c.i>=c.n&&!c.vis.length&&c.fin){const f=c.fin;c.fin=null;f()}},
    toca(x,y){if(fase!=='conecta')return;const v=X.cerca(x,y,valvulas.map(q=>({p:q.g.position})),48);if(v!=null){const i=typeof v==='number'?v:valvulas.findIndex(q=>q.g.position===v.p);if(i>=0)gira(i)}},
    auto(){
      if(fase==='conecta'){const i=valvulas.findIndex(v=>!v.abierta);return i<0?()=>prueba():()=>gira(i)}
      if(fase!=='protege')return null;const b=PR.find(m=>m.d.id!=='numero'&&m.q.casa);if(b)return ()=>K.saca(b.q);const n=PR.find(m=>m.d.id==='numero');if(lugar('numero')!==1)return ()=>K.pon(n.q,GAP[1]);return ()=>lanza()}};
});
