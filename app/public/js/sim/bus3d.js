/* CONSUMO DE UN BUS. litros/100 km = (rodadura(p) + aire + cuestas) / eficiencia(filtro, inyector, ruta).
   rodadura = 9.4·(90/p)^1.1 ; aire 6.2 ; cuestas = 5.1 (ruta nueva) o 2.9 ; eficiencia = 1 − .13·polvo − .03·inyector.
   Aprender la causa exige cambiar UNA cosa entre dos pruebas. */
registrarSim('bus',(X,D)=>{
  const es=X.escena,K=kitSim(X,D),V=K.V,TX=D.textos,REQ=D.requisitos;let fase='medir',med={},psi=62,polvo=1,iny=1,cuesta=1,gasto=0,corre=0,prueba=[],cambios=[],aplicados=[],vel=0,anterior=0;
  const fantasma=new THREE.Group(); fantasma.visible=false; es.add(fantasma);
  const fantMat=new THREE.MeshStandardMaterial({color:C(0x86cbd4),transparent:true,opacity:.3,depthWrite:false});
  fantasma.add(X.caja(8.2,1.5,2.3,fantMat,0,1.35,0,.14), X.caja(8,.95,2.24,fantMat,0,2.5,0,.08));
  [-2.6,2.2].forEach(x=>[-1.05,1.05].forEach(z=>{const r=X.cil(.52,.52,.3,fantMat,x,.52,z,18);r.rotation.x=Math.PI/2;fantasma.add(r)}));
  K.cuarto({w:17,d:11,h:5,muro:0xc9cdc8,zocalo:0x3e5566,piso:MATS.concreto(),ventanas:[{x:-5,y:3.4,w:2.4,h:1.2},{x:0,y:3.4,w:2.4,h:1.2},{x:5,y:3.4,w:2.4,h:1.2}]});
  /* bus */
  const B=K.grupo(0,0,-1),am=K.std(0xd9a12e,.45,.15),os=K.std(0x23303a,.15,.2),ng=K.std(0x1b1d20,.9);
  B.add(X.caja(8.2,1.5,2.3,am,0,1.35,0,.14),X.caja(8,.95,2.24,os,0,2.5,0,.08),X.caja(8.2,.22,2.3,am,0,3.05,0,.1),X.caja(8.24,.16,2.34,K.std(0x2b2b2b,.6),0,1.05,0,.02));for(let i=0;i<8;i++)B.add(X.caja(.14,.98,2.3,am,-3.9+i*1.11,2.5,0,.02));
  B.add(X.caja(.9,1.9,.06,K.std(0x31434d,.2,.2),2.9,1.75,1.15,.02),X.caja(.06,.9,2,K.std(0x2e4450,.12,.2),4.1,2.4,0,.02),X.caja(.3,.2,.5,K.std(0xf0ecdc,.2),4.05,1.1,.8,.03),X.caja(.3,.2,.5,K.std(0xf0ecdc,.2),4.05,1.1,-.8,.03));
  const rot=X.lamina(3.4,.4,512,(g,w,h)=>{g.fillStyle='#d9a12e';g.fillRect(0,0,w,h);K.txt(g,'TRANSPORTE ESCOLAR',w/2,h/2,44,'#23262a','center',700)},-1,1.5,.17);
  const ruedas=[[-2.6,1.05],[2.2,1.05],[-2.6,-1.05],[2.2,-1.05]].map(q=>{const g=new THREE.Group();g.position.set(q[0],.52,q[1]);const l=X.malla(new THREE.CylinderGeometry(.52,.52,.3,26),ng),a=X.malla(new THREE.CylinderGeometry(.28,.28,.32,16),K.std(0xaab0b4,.4,.6));l.rotation.x=a.rotation.x=Math.PI/2;g.add(l,a);for(let i=0;i<5;i++)g.add(X.cil(.03,.03,.34,K.std(0x55595d,.5,.5),Math.cos(i*1.256)*.17,Math.sin(i*1.256)*.17,0,6));g.children.slice(2).forEach(c=>{c.rotation.x=Math.PI/2});B.add(g);return g});
  /* motor abierto atrás */
  const M=new THREE.Group();M.position.set(-4.5,0,0);B.add(M);M.add(X.caja(.9,.9,1.3,K.std(0x59636b,.5,.4),.2,1,0,.06),X.cil(.2,.2,.9,K.std(0x6d4c3a,.6,.2),.1,1.62,-.2,16),X.caja(.5,.16,1.1,K.std(0x33404a,.5,.3),.1,1.5,.2,.04));for(let i=0;i<4;i++)M.add(X.cil(.04,.04,.4,K.std(0xb0702d,.4,.5),-.2,1.5,-.45+i*.3,8));const tapa=X.caja(.08,1.3,2.1,am,-.5,2.6,0,.03);tapa.rotation.z=1.15;M.add(tapa);
  const filtro=X.cil(.21,.21,.5,K.std(0x6a6257,1),0,1.62,.45,22);filtro.rotation.x=Math.PI/2;M.add(filtro);const tubo=X.caja(.1,.5,.1,ng,-.1,1.25,.6,.02);M.add(tubo);
  /* rodillos */
  [-2.6,2.2].forEach(x=>[-.35,.35].forEach(q=>{const r=X.cil(.14,.14,3,MATS.acero(0x7d868d),x+q,.08,-1,18);r.rotation.x=Math.PI/2;es.add(r)}));
  K.estante(2.4,2.4,.5,4,-7,-4.9);
  const mec=K.persona(-5.9,2.1,.9,{ropa:0x2f4a63,pant:0x27303a,chaleco:0xc98a2a,piel:0xb98260,cabello:'mono',detalle:true}),cho=K.persona(5.3,2,-.7,{ropa:0xe1ded4,pant:0x2a2f38,piel:0x8a5a3e,pelo:0x8b857c});
  const litros=(p,f,i,c)=>(9.4*Math.pow(90/p,1.1)+6.2+(c?5.1:2.9))/(1-.13*f-.03*i),hoy=()=>litros(psi,polvo,iny,cuesta),base0=litros(62,1,1,1);
  /* pantalla */
  const pan=X.lamina(5.2,2.05,1040,(g,w,h)=>{const u=prueba[prueba.length-1],meta=base0*(1-REQ.baja/100);g.fillStyle='#0f1b25';g.fillRect(0,0,w,h);K.txt(g,TX.panel,38,65,49,'#b9d4e6');K.txt(g,corre>0?K.num(anterior+(hoy()-anterior)*(1-corre/14))+' L / 100 km':(u?K.num(u.l)+' L / 100 km':'—'),38,190,100,corre>0?'#f2b65e':u&&u.l<=meta?'#7fd6a4':'#ffffff');K.txt(g,TX.meta+' '+K.num(meta)+' L / 100 km',38,290,48,'#7fd6a4');g.fillStyle='#344653';g.fillRect(38,330,w-76,24);g.fillStyle=u&&u.l<=meta?'#7fd6a4':'#e9a23b';g.fillRect(38,330,(w-76)*Math.min(1,(corre>0?hoy():u ? u.l:base0)/base0),24)},0,3.8,-5.3,true);
  /* El escape muestra el esfuerzo del motor durante cada ensayo. */
  const humo=Array.from({length:5},(_,i)=>{const m=X.malla(new THREE.SphereGeometry(.18+i*.045,10,8),K.std(0x666c6c,1));m.visible=false;es.add(m);return m});
  /* herramientas */
  const bomba=K.grupo(-2.2,0,3.4,X.caja(.7,.5,.4,0x9c3f35,0,.4,0,.08),X.cil(.2,.2,.8,K.std(0x2f3a42,.4,.4),0,.75,0,16),X.cil(.09,.09,.06,K.std(0xf1efe6,.3),0,1.18,0,14)),
    fn=K.grupo(-.6,0,3.4,X.cil(.22,.22,.55,K.std(0xefe6cf,1),0,.35,0,22),X.cil(.24,.24,.06,K.std(0x2f6b4f,.6),0,.64,0,22)),
    li=K.grupo(1,0,3.4,X.caja(.5,.6,.3,0x2f5a7c,0,.35,0,.06),X.cil(.03,.03,.3,K.std(0xb0702d,.4,.5),0,.8,0,8)),
    ma=K.grupo(2.6,0,3.4,X.caja(.9,.04,.6,0xe9dfc4,0,.6,0,.01),X.caja(.5,.02,.06,0x9c3f35,0,.63,0,.01),X.cil(.03,.03,.6,ng,-.3,.3,0,6),X.cil(.03,.03,.6,ng,.3,.3,0,6));
  const H=[{id:'psi',o:bomba,n:'Llantas',c:90,p:V(-2.6,0,.6),f:()=>{psi=90}},{id:'polvo',o:fn,n:'Filtro',c:120,p:V(-4.5,0,.6),f:()=>{polvo=0;filtro.material=K.std(0xefe6cf,1)}},{id:'iny',o:li,n:'Inyectores',c:380,p:V(-4.5,0,.6),f:()=>{iny=0}},{id:'cuesta',o:ma,n:'Otra ruta',c:60,p:V(3.6,0,1.2),f:()=>{cuesta=0}}];
  H.forEach(h=>{h.e=X.etiqueta(V(h.o.position.x,1.45,3.4),h.n,'');h.e.ver=false;h.q=K.pieza(h.o,{alt:0,lejos:2.2,radio:46,si:()=>fase==='decide'&&corre<=0&&!h.ya,casas:()=>[{p:h.p.clone(),multi:true}],al:()=>usa(h)})});
  function usa(h){if(h.ya)return;h.ya=true;h.f();aplicados.push(h);gasto+=h.c;cambios.push(h.n);h.e.texto('✓ '+h.n,'ok');X.avisar(h.n+': S/ '+h.c+'.',cambios.length>1?'':'ok');if(cambios.length>1)X.avisar(TX.dos,'mal');K.saca(h.q);mide();ctl()}
  function deshacer(){const h=aplicados.pop();if(!h)return;h.ya=false;gasto-=h.c;if(h.id==='psi')psi=62;if(h.id==='polvo'){polvo=1;filtro.material=K.std(0x6a6257,1)}if(h.id==='iny')iny=1;if(h.id==='cuesta')cuesta=1;h.e.texto(h.n,'');cambios=cambios.filter(n=>n!==h.n);const i=prueba.findIndex(p=>p.estado&&p.estado.includes(h.id));if(i>=0)prueba=prueba.slice(0,i);pan.pinta();X.avisar(TX.deshizo.replace('{n}',h.n));mide();ctl()}

  function mide(){X.medida('g','Gastado','S/ '+gasto,gasto<=REQ.costo?'ok':'mal');const u=prueba[prueba.length-1];X.medida('l','Última prueba',u?K.num(u.l)+' l':'—','');X.medida('d','Baja',u?K.num((1-u.l/base0)*100,0)+' %':'—',u&&(1-u.l/base0)*100>=REQ.baja?'ok':'')}
  function ctl(){const botones=cambios.length?[{n:'Probar en rodillos',off:corre>0,f:rueda,main:true},{n:'Deshacer último',off:corre>0,f:deshacer}]:[{n:'Deshacer último',off:!aplicados.length||corre>0,f:deshacer},{n:'Entregar diagnóstico',off:prueba.length<2||corre>0,f:informe,main:prueba.length>=2}];X.controles(botones)}
  function rueda(){if(corre>0)return;anterior=prueba.length ? prueba[prueba.length-1].l:base0; corre=14;fantasma.visible=true;ctl();pan.pinta();sfx('tense');X.avisar(TX.corre)}
  function listo(){fantasma.visible=false;const n=prueba.length ? cambios.length>1?'varios':cambios[0]:'inicio';prueba.push({l:hoy(),n:n.toLowerCase(),una:cambios.length<=1,cs:cambios.slice(),estado:aplicados.map(h=>h.id)});cambios=[];pan.pinta();sfx('clue');const a=prueba[prueba.length-2];if(a)X.avisar(prueba[prueba.length-1].una?TX.una.replace('{n}',K.num(a.l-hoy())):TX.mezcla,prueba[prueba.length-1].una?'ok':'mal');mide();ctl()}
  function informe(){const b=(1-hoy()/base0)*100,una=prueba.slice(1).filter(p=>p.una).length,ok=b>=REQ.baja&&gasto<=REQ.costo&&una>=2;fase='fin';
    const mj=prueba.slice(1).map((p,i)=>({n:p.cs.join(' y '),d:prueba[i].l-p.l,u:p.una})).filter(p=>p.u).sort((x,y)=>y.d-x.d)[0];
    X.informe({titulo:ok?TX.cumple:TX.observado,filas:[['Consumo',K.num(prueba[0].l)+' → '+K.num(hoy())+' l','bajar '+REQ.baja+' %',b>=REQ.baja?'ok':'mal'],['Pruebas de una sola cosa',una+'','desde 2',una>=2?'ok':'mal'],['Lo que más ayudó',mj ? mj.n.toLowerCase():'no se sabe','saber cuál fue',mj?'ok':'mal'],['Costo','S/ '+gasto,'hasta S/ '+REQ.costo,gasto<=REQ.costo?'ok':'mal']],lectura:una<2?TX.leeMezcla:!H[3].ya&&b>=REQ.baja?TX.leeTaller:H[3].ya?TX.leeRuta:TX.leePoco,resumen:D.resultado,otra:decide})}
  function decide(){fase='decide';X.sinMedidas();X.objetivo(TX.decide);X.camara({tx:-1,ty:1.5,tz:.2,az:.02,el:.3,d:12.5,an:11.5,pv:{az:-.4,el:.46,an:10.6},min:6,max:24,elMin:.08});H.forEach(h=>{h.e.ver=true});if(!prueba.length)listo();mide();ctl()}

  decide();
  let pt=0;return {paso(dt,t){K.paso(dt,t);const v=corre>0?9:0;vel+=(v-vel)*Math.min(1,dt*2.5);ruedas.forEach(r=>{r.rotation.z-=vel*dt});B.position.y=corre>0&&!X.calm?Math.sin(t*38)*.012:0; if(corre>0){fantasma.position.set(-1.2+(14-corre)*.12,0,-2.8);}humo.forEach((m,i)=>{const k=(t*.55+i/5)%1;m.visible=corre>0;m.position.set(-4.7-k*1.4,1.05+k*1.5,.45);m.scale.setScalar((.5+k)*(hoy()/base0));m.material.color.set(C(hoy()<=base0*(1-REQ.baja/100)?0xb4c1bc:0x666c6c))});H.forEach(h=>{h.e.v.set(h.o.position.x,h.o.position.y+1.45,h.o.position.z)});if(corre>0){corre-=dt;pt-=dt;if(pt<0){pt=.3;pan.pinta()}if(corre<=0){corre=0;listo()}}},
    auto(){if(fase!=='decide'||corre>0)return null;if(cambios.length)return rueda;const b=(1-hoy()/base0)*100,h=H.find(q=>!q.ya&&q.id!=='iny');if(h&&(b<REQ.baja||prueba.length<3))return ()=>usa(h);if(prueba.length<2)return ()=>usa(H[2]);return informe}};
});
