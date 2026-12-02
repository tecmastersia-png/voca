/* Modelo semanal ficticio: vendidos = min(compra, demanda); merma = compra - vendidos; caja += vendidos * 5 - compra * 2 - 100. */
registrarSim('socios',(X,D)=>{
  const es=X.escena,K=kitSim(X,D),V=K.V,TX=D.textos,REQ=D.requisitos;let fase='mirar',sem=0,caja=300,fruta=80,corre=null,hist=[];
  K.calle({fondo:5,n:6,salta:2,col:[0xc9a56f,0x8fa79b,0xd8c7a4,0xc77d63,0xb9bcc0,0xd8b56f]});
  const pu=K.grupo(0,0,-3.2),to=new THREE.MeshStandardMaterial({color:C(0xd98a3d),roughness:.9,side:THREE.DoubleSide});pu.add(X.caja(7,1.05,1,MATS.madera(),0,.52,.8,.03),X.caja(7.2,.08,1.2,K.std(0xe9e2d0,.5),0,1.08,.8,.02));for(let i=0;i<8;i++){const l=X.caja(.9,.04,1.7,i%2?0xe9e2d0:0xc9672f,-3.15+i*.9,2.95,1.1,.01);l.rotation.x=.28;pu.add(l)}[-3.4,3.4].forEach(x=>pu.add(X.cil(.06,.06,2.9,K.std(0x5c646b,.5,.4),x,1.45,1.6,8)));
  for(let i=0;i<5;i++){const c=[0xe08a2e,0xd94f3d,0xe9c23b,0x7c9a3f,0xb5546b][i];pu.add(X.cil(.13,.1,.4,new THREE.MeshStandardMaterial({color:C(c),roughness:.2,transparent:true,opacity:.9}),-2.6+i*.4,1.32,.6,18));for(let k=0;k<5;k++)pu.add(X.malla(new THREE.SphereGeometry(.1,12,10),K.std(c,.6),1.1+i*.36,1.2+(k>2?.14:0),.55+(k%3)*.17))}
  const lic=K.grupo(-.6,1.12,-2.5,X.cil(.14,.18,.2,0x2c333a,0,.1,0,18),X.cil(.15,.12,.35,new THREE.MeshStandardMaterial({color:C(0xf0c36a),transparent:true,opacity:.8,roughness:.1}),0,.38,0,18));
  const A=K.persona(-1.6,-3.6,0,{ropa:0xb5546b,pant:0x2a2f38,cabello:'largo',delantal:0xefe6cf,piel:0xb98260,detalle:true}),B=K.persona(1.2,-3.6,0,{ropa:0x3f6b74,pant:0x3a3630,cabello:'mono',delantal:0xefe6cf,piel:0xd0a078,detalle:true,lentes:true}),ay=K.persona(3,-3.5,-.2,{ropa:0x6b6f52,pant:0x2a2f38,piel:0x8a5a3e,delantal:0xefe6cf});

  // Tablero de trabajo: destinos grandes arriba, tarjetas debajo y compra en la base.
  const tablero=X.lamina(7,3.2,1050,(g,w,h)=>{
    g.fillStyle='#183039';g.fillRect(0,0,w,h);
    K.txt(g,TX.tablero,35,45,48,'#f4ead6');
    [-1,1].forEach((v,i)=>{const x=i?580:100;g.strokeStyle='#c5d5ca';g.lineWidth=5;g.setLineDash([15,10]);g.strokeRect(x,100,360,95);g.setLineDash([]);K.txt(g,TX.destino,x+180,148,37,'#d8e3dc','center')});
    K.txt(g,TX.compra+': '+fruta+' '+TX.unidades,35,350,43,'#f3c969');
    g.strokeStyle='#d8e3dc';g.lineWidth=7;g.beginPath();g.moveTo(150,415);g.lineTo(900,415);g.stroke();
    K.txt(g,'40',70,415,37,'#f4ead6');K.txt(g,'120',930,415,37,'#f4ead6');
  },0,2.2,1.7);tablero.malla.visible=false;
  const casas=[{p:V(-1.6,2.85,1.82)},{p:V(1.6,2.85,1.82)}];
  const fichas=[TX.reunion,TX.tareas].map((n,i)=>{const m=X.caja(2.4,.46,.12,i?0xc69752:0x6e9e90,-1.6+i*3.2,1.92,1.82,.03);es.add(m);const e=X.etiqueta(m.position.clone(),n,'');e.ver=false;const q=K.pieza(m,{frente:true,alza:0,radio:65,lejos:1.1,si:()=>fase==='decide',casas:()=>[casas[i]],al:()=>{mide();},fuera:mide});m.visible=false;return {m,e,q}});
  const desl=X.caja(.32,.32,.18,0xf2c76c,0,1.03,1.85,.06);es.add(desl);desl.visible=false;
  const slider=K.corredera(desl,{eje:'x',a:-2.5,b:2.5,val:.6,frente:true,radio:55,si:()=>fase==='decide',f:v=>{fruta=40+Math.round(v*8)*10;tablero.pinta();mide()}});
  const cajas=Array.from({length:12},(_,i)=>{const m=X.caja(.28,.22,.28,K.std(0xc78a4b,.8),-1.55+i*.28,1.24,-1.6,.025);es.add(m);m.visible=false;return m});
  // El mostrador muestra ventas acumuladas y fruta pendiente durante el ensayo.
  let repinta=0;
  const estado=X.lamina(4.5,1.05,900,(g,w,h)=>{
    g.fillStyle='#183039';g.fillRect(0,0,w,h);
    const c=corre, vend=c?Math.min(c.v,Math.floor(c.v*Math.min(1,c.t/8))):0;
    K.txt(g,TX.ventas+': '+vend+' / '+(c ? c.demanda:0),35,65,64,'#f4ead6');
    const restante=c ? c.compra-vend:0;
    K.txt(g,(c&&c.t>=8&&c.v<c.demanda?TX.sinFruta+': '+(c.demanda-c.v):(c&&c.t>=8&&c.mer?TX.sobran:TX.quedan)+': '+restante),35,150,55,c&&c.t>=8&&(c.mer||c.v<c.demanda)?'#ff9c7e':'#f3c969');
  },0,3.35,-2,true);estado.malla.visible=false;
  function mide(){if(fase!=='decide')return;X.medida('s',TX.semana,`${sem+1} de 2`,'');X.medida('a',TX.acuerdo,fichas.filter(f=>f.q.casa).length+' de 2',fichas.every(f=>f.q.casa)?'ok':'ojo');X.medida('c',TX.compra,fruta+' '+TX.unidades,'');if(hist.length)X.medida('m',TX.merma,hist[0].mer+' '+TX.unidades,hist[0].mer?'mal':'ok')}
  function decide(){fase='decide';tablero.malla.visible=true;desl.visible=true;fichas.forEach(f=>{f.m.visible=true;f.e.ver=true});X.objetivo(sem?TX.ajusta:TX.decide);X.camara({tx:0,ty:2,tz:1.5,az:0,el:.05,d:8,an:7.5,min:4,max:18,elMin:-.02});mide();X.controles([{n:TX.probar,main:true,f:abre}])}
  function abre(){if(!fichas.every(f=>f.q.casa)){X.avisar(TX.incompleto,'mal');return}fase='semana';const demanda=sem?90:80,v=Math.min(fruta,demanda),mer=fruta-v;corre={t:0,v,mer,compra:fruta,demanda};tablero.malla.visible=false;desl.visible=false;fichas.forEach(f=>{f.m.visible=false;f.e.ver=false});estado.malla.visible=true;estado.pinta();cajas.forEach((c,i)=>{c.visible=i<Math.ceil(fruta/10)});sfx('pop');X.controles([]);X.objetivo(TX.ensayo);X.camara({tx:0,ty:2,tz:-2,az:0,el:.08,d:7,an:7.4});}
  function cierra(){const q=corre;corre=null;estado.malla.visible=false;cajas.forEach(c=>c.visible=false);caja+=q.v*5-q.compra*2-100;hist.push(q);sem++;X.avisar(q.mer?TX.sobra.replace('{n}',q.mer):q.v<q.demanda?TX.falta:TX.justo,q.mer||q.v<q.demanda?'mal':'ok');if(sem===2)informe();else decide()}
  function informe(){fase='fin';const q=hist[1],ok=q.mer<=10&&q.v>=80;X.informe({titulo:ok?TX.cumple:TX.observado,filas:[[TX.comprada,q.compra+'',TX.unidades,''],[TX.vendida,q.v+'',TX.unidades,''],[TX.merma,q.mer+'',TX.hasta, q.mer<=10?'ok':'mal'],[TX.caja,'S/ '+caja,TX.ficticia,''],[TX.acuerdo,TX.completo,TX.dos,'ok']],lectura:q.mer?TX.leeMerma:q.v<80?TX.leeFalta:TX.leeBien,resumen:D.resultado,otra:()=>{sem=1;hist=hist.slice(0,1);caja=300+hist[0].v*5-hist[0].compra*2-100;decide()}})}
  const ob=K.observa([{p:V(-1.6,1.9,-3.3),n:TX.socia1,dice:TX.o1,f:()=>{A.habla=X.t+3}},{p:V(1.2,1.9,-3.3),n:TX.socia2,dice:TX.o2,f:()=>{B.habla=X.t+3}},{p:V(3.2,1.8,-3.2),n:TX.ayudante,dice:TX.o3,f:()=>{ay.habla=X.t+3}},{p:V(1.8,1.3,-2.4),n:TX.fruta,dice:TX.o4}],decide);
  X.camara({tx:.8,ty:1.4,tz:-2,az:.2,el:.14,d:8.6,an:8.2,min:4,max:18,elMin:0},true);X.objetivo(TX.mirar);
  return {paso(dt,t){K.paso(dt,t);fichas.forEach(f=>f.e.v.copy(f.m.position));lic.rotation.y=Math.sin(t*3)*.03;if(corre){corre.t+=dt;const vend=Math.min(corre.v,Math.floor(corre.v*Math.min(1,corre.t/8))),rest=corre.compra-vend;cajas.forEach((c,i)=>{c.visible=i<Math.ceil(rest/10);c.position.y=1.24+(corre.t>8&&corre.mer?.035*Math.sin(t*8+i):0);c.material=K.std(corre.t>8&&corre.mer?0xb94f3c:0xc78a4b,.8)});repinta-=dt;if(repinta<=0){estado.pinta();repinta=.2}A.f.userData.brazo('D',-.8+Math.sin(t*4)*.15,.1,-.8);if(corre.t>8&&corre.t-dt<=8){sfx(corre.mer||corre.v<corre.demanda?'tense':'warm');if(corre.mer)ay.gesto='malestar'}if(corre.t>12.5){ay.gesto='neutro';cierra()}}},auto(){if(ob.activo)return ob.auto();if(fase!=='decide')return null;const f=fichas.find(x=>!x.q.casa);if(f)return ()=>K.pon(f.q,casas[fichas.indexOf(f)]);if(fruta!==80&&sem===0)return ()=>slider.pon(.5);if(fruta!==90&&sem===1)return ()=>slider.pon(.625);return abre}};
});
