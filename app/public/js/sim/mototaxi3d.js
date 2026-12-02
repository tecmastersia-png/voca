/* TALLER: diagnosticar y reparar el freno de una mototaxi, y probarlo.
   Presión p = 42·(1−.7·aire)·(1−fuga) bar. Frenado a = μ·(1−calor·n)·p·.42·carga − pendiente (m/s²), tope 7.2.
   Distancia d = v·.35 + v²/(2a), con v = 30 km/h. Valores del simulador. */
registrarSim('mototaxi',(X,D)=>{
  const es=X.escena,V=(x,y,z)=>new THREE.Vector3(x,y,z),TX=D.textos,REQ=D.requisitos,PA=D.pastillas;
  let reloj=0, fase='elevar',alto=0,medido={},tuercas=0,giro=null,aire=.5,fuga=.62,past=-1,mang=false,par=0,bombeo=0,costo=0,ens=null,burb=[],ult=0,desliza=0,sacando=0;
  X.exposicion(1.06);es.fog=new THREE.Fog(C(0x2b3036),26,90);es.background=C(0x39424a);
  const sol=X.sol(0xfff3df,1.5,[3.5,6,5],0xcfd8e0,0x3b342c,.62);sol.shadow.camera.left=sol.shadow.camera.bottom=-7;sol.shadow.camera.right=sol.shadow.camera.top=7;sol.shadow.camera.updateProjectionMatrix();
  const ac=MATS.acero(0x8e99a3),neg=new THREE.MeshStandardMaterial({color:C(0x1b1d20),roughness:.85}),rojo=new THREE.MeshStandardMaterial({color:C(0x9c2f26),roughness:.38,metalness:.15}),cro=new THREE.MeshStandardMaterial({color:C(0xc9d0d6),roughness:.22,metalness:.75});
  const m=(g,ma,x,y,z,p)=>{const o=X.malla(g,ma,x,y,z);(p||es).add(o);return o},caja=(w,h,d,ma,x,y,z,p,r)=>{const o=X.caja(w,h,d,ma,x,y,z,r);(p||es).add(o);return o},tubo=(a,b,r,ma,p)=>{const o=m(new THREE.CylinderGeometry(1,1,1,12),ma,0,0,0,p);X.barra(o,a,b,r);return o};
  /* taller */
  const sala=new THREE.Group();es.add(sala);
  const S=X.sala({w:11,d:8,h:3.6,muro:0xb9b3a4,zocalo:0x3f4a52,piso:new THREE.MeshStandardMaterial({color:C(0x7d7c78),map:ruidoTex('piso','#b5b5b0',['#8c8c88','#d2d2cc','#9a9a95','#8a8a86'],9),roughness:.62}),ventanas:[{x:3.4,y:2.3,w:2,h:1.1}]});sala.add(S);
  [-2.4,1.2].forEach(x=>{caja(2.2,.06,.16,0xe9edf0,x,3.35,-.6,sala);const t=m(new THREE.CylinderGeometry(.035,.035,2.1,10),new THREE.MeshBasicMaterial({color:0xffffff}),x,3.29,-.6,sala);t.rotation.z=Math.PI/2;t.castShadow=false;const l=new THREE.PointLight(0xeaf3ff,.55,9,1.6);l.position.set(x,3.1,-.2);sala.add(l)});
  const tab=X.lamina(3.2,1.5,768,(g,w,h)=>{g.fillStyle='#5b4a38';g.fillRect(0,0,w,h);g.fillStyle='#4d3e2f';for(let i=0;i<w;i+=24)for(let j=0;j<h;j+=24){g.beginPath();g.arc(i+12,j+12,2,0,7);g.fill()}g.strokeStyle='#cdd5db';g.lineCap='round';const L=(x,y,a,b,k)=>{g.lineWidth=k;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()};for(let i=0;i<7;i++){L(60+i*52,50,60+i*52,150+i*9,9);g.lineWidth=7;g.beginPath();g.arc(60+i*52,42,14,.5,5.6);g.stroke()}g.strokeStyle='#b5452f';for(let i=0;i<5;i++){L(470+i*56,40,470+i*56,110,17)}g.strokeStyle='#cdd5db';for(let i=0;i<5;i++)L(470+i*56,110,470+i*56,200,6);g.strokeStyle='#d9a23a';L(80,270,260,270,16);L(340,250,340,330,20);g.strokeStyle='#8fa0ab';g.lineWidth=10;g.beginPath();g.arc(520,290,38,0,7);g.stroke();L(620,250,700,330,14)},-1.7,2.05,-3.9);sala.add(tab.malla);
  const banco=new THREE.Group();banco.position.set(1.15,0,-1.5);sala.add(banco);caja(2.5,.08,.8,MATS.madera(),0,.86,0,banco,.02);[[-1.15,-.32],[1.15,-.32],[-1.15,.32],[1.15,.32]].forEach(q=>caja(.08,.82,.08,0x3a444b,q[0],.41,q[1],banco,.01));caja(2.3,.05,.6,0x4a545b,0,.25,0,banco,.01);[[-.7,0x8a3a2c],[0,0x2f5d6b],[.7,0x8c7a3a]].forEach(q=>caja(.5,.32,.4,q[1],q[0],.44,0,banco,.03));
  caja(1,1.1,.5,0x8f2d25,-4.2,.56,-3.3,sala,.03);for(let i=0;i<4;i++)caja(.9,.02,.03,0xc9d0d6,-4.2,.25+i*.24,-3.04,sala,.005);[[-4.6,-1.2],[-4.75,-.5],[-4.5,-.9]].forEach((q,i)=>{const l=m(new THREE.TorusGeometry(.26,.1,10,22),neg,q[0],.1+i*.2,q[1],sala);l.rotation.x=Math.PI/2});m(new THREE.CylinderGeometry(.28,.28,.85,20),new THREE.MeshStandardMaterial({color:C(0x2e5a73),roughness:.5}),4.6,.43,-2.6,sala);
  const mec=figura({ropa:0x3b5568,pant:0x2b3440,delantal:0,cabello:'corto',piel:0xb98260,detalle:true});mec.position.set(-2.9,0,-1.4);mec.rotation.y=.9;sala.add(mec);const due=figura({ropa:0x6b4a3a,pant:0x2f3238,cabello:'mono',piel:0x9c6a48,detalle:true,alto:1.6});due.position.set(3.5,0,-1.2);due.rotation.y=-.8;sala.add(due);
  /* mototaxi: largo 2.7 m, frente hacia −x; rueda delantera en x=−.95 */
  const moto=new THREE.Group();es.add(moto);
  const rueda=(x,z,r)=>{const g=new THREE.Group();g.position.set(x,r,z);const t=m(new THREE.TorusGeometry(r-.065,.065,14,40),neg,0,0,0,g);for(let i=0;i<2;i++){const a=m(new THREE.TorusGeometry(r-.12,.012,8,40),cro,0,0,(i-.5)*.06,g)}m(new THREE.CylinderGeometry(.05,.05,.14,16),cro,0,0,0,g).rotation.x=Math.PI/2;for(let i=0;i<18;i++){const a=i/18*6.283,s=(i%2?1:-1)*.04;tubo(V(Math.cos(a)*.05,Math.sin(a)*.05,s),V(Math.cos(a+.25)*(r-.125),Math.sin(a+.25)*(r-.125),0),.004,cro,g)}moto.add(g);return g};
  const rd=rueda(-.95,0,.3),rt1=rueda(1.1,-.5,.27),rt2=rueda(1.1,.5,.27);
  const disco=m(new THREE.CylinderGeometry(.15,.15,.012,36),cro,0,0,.1,rd);disco.rotation.x=Math.PI/2;for(let i=0;i<10;i++){const a=i/10*6.283;m(new THREE.CylinderGeometry(.011,.011,.016,8),neg,Math.cos(a)*.11,Math.sin(a)*.11,.1,rd).rotation.x=Math.PI/2}
  tubo(V(-.95,.3,.16),V(-.72,1.02,.13),.026,cro,moto);tubo(V(-.95,.3,-.16),V(-.72,1.02,-.13),.026,cro,moto);caja(.16,.06,.36,rojo,-.73,.98,0,moto);const guar=m(new THREE.TorusGeometry(.35,.07,8,22,2.2),rojo,-.95,.3,0,moto);guar.rotation.z=.5;guar.scale.z=1.3;
  tubo(V(-.7,1.06,-.34),V(-.7,1.06,.34),.018,neg,moto);[-.34,.34].forEach(z=>m(new THREE.CylinderGeometry(.028,.028,.14,12),neg,-.7,1.06,z*1.1,moto).rotation.x=Math.PI/2);const faro=m(new THREE.CylinderGeometry(.11,.09,.12,20),new THREE.MeshStandardMaterial({color:C(0xf4eecf),roughness:.15,emissive:C(0x6a5f30)}),-.9,.92,0,moto);faro.rotation.z=Math.PI/2;
  caja(.66,.2,.2,rojo,-.35,.86,0,moto,.08);caja(.5,.1,.24,neg,-.02,.9,0,moto,.04);caja(.34,.3,.22,ac,-.3,.48,0,moto,.05);for(let i=0;i<4;i++)caja(.3,.015,.26,cro,-.3,.42+i*.045,0,moto,.004);tubo(V(-.72,.98,0),V(-.5,.36,0),.03,neg,moto);tubo(V(-.5,.34,0),V(.5,.32,0),.032,neg,moto);tubo(V(.4,.32,-.5),V(.4,.32,.5),.03,neg,moto);tubo(V(.4,.32,-.5),V(1.4,.32,-.5),.03,neg,moto);tubo(V(.4,.32,.5),V(1.4,.32,.5),.03,neg,moto);
  caja(1.25,.08,1.1,0x2c3136,.88,.4,0,moto,.02);caja(.5,.14,1,0x5c2a22,1.18,.66,0,moto,.06);caja(.1,.55,1,0x5c2a22,1.42,.9,0,moto,.05);caja(1.2,.5,.04,rojo,.9,.68,-.55,moto,.015);caja(1.2,.5,.04,rojo,.9,.68,.55,moto,.015);caja(.06,.5,1.1,rojo,.3,.68,0,moto,.02);[[.3,-.54],[.3,.54],[1.48,-.54],[1.48,.54]].forEach(q=>tubo(V(q[0],.9,q[1]),V(q[0],1.68,q[1]),.02,cro,moto));
  const techo=m(new THREE.CylinderGeometry(1.6,1.6,1.35,20,1,true,-.46,.92),new THREE.MeshStandardMaterial({color:C(0x27485a),roughness:.8,side:THREE.DoubleSide}),.88,.16,0,moto);techo.rotation.set(Math.PI/2,0,0);techo.rotation.order='ZXY';techo.rotation.set(0,Math.PI/2,0);techo.geometry.rotateZ(Math.PI/2);techo.visible=false;caja(1.4,.05,1.25,0x27485a,.88,1.7,0,moto,.02);caja(1.3,.04,1.1,0x31576c,.88,1.745,0,moto,.02);caja(.02,.5,.95,new THREE.MeshStandardMaterial({color:C(0xcfe3ee),transparent:true,opacity:.35,roughness:.05}),.29,1.22,0,moto,.005);caja(.06,.16,.28,0xe8e6df,1.52,.6,0,moto,.02);
  /* freno delantero */
  const pinza=caja(.1,.13,.08,0xb98a2c,-.83,.33,.13,moto,.02);const bomba=caja(.09,.07,.07,0x3a3f45,-.66,1.1,.24,moto,.02);m(new THREE.CylinderGeometry(.03,.03,.05,14),new THREE.MeshStandardMaterial({color:C(0xd9c58a),roughness:.2}),-.66,1.16,.24,moto);
  const palF=caja(.2,.018,.025,cro,-.8,1.06,.34,moto,.008);
  const curva=new THREE.CatmullRomCurve3([V(-.66,1.07,.25),V(-.78,.9,.27),V(-.82,.7,.22),V(-.8,.5,.22),V(-.82,.39,.17)]),mgG=new THREE.TubeGeometry(curva,30,.016,8),vieja=m(mgG,new THREE.MeshStandardMaterial({color:C(0x3a332c),roughness:.95}),0,0,0,moto),grieta=m(new THREE.TorusGeometry(.019,.007,6,12),new THREE.MeshStandardMaterial({color:C(0x8a5a2c),roughness:.9}),-.815,.63,.22,moto);grieta.rotation.x=1.5;
  const gota=m(new THREE.SphereGeometry(.014,10,8),new THREE.MeshStandardMaterial({color:C(0xc9a24a),roughness:.1,transparent:true,opacity:.9}),-.81,.6,.22,moto),charco=m(new THREE.CircleGeometry(.14,24),new THREE.MeshStandardMaterial({color:C(0x54431f),roughness:.1,transparent:true,opacity:.8}),-.8,.012,.24);charco.rotation.x=-Math.PI/2;charco.castShadow=false;
  const tu=[0,1,2,3].map(i=>{const a=i/4*6.283+.78,o=m(new THREE.CylinderGeometry(.018,.018,.03,6),ac,Math.cos(a)*.055,Math.sin(a)*.055,.13,rd);o.rotation.x=Math.PI/2;return {o,g:0,fuera:false}});
  /* gata, manómetro, repuestos */
  const gata=new THREE.Group();gata.position.set(-.3,0,.42);es.add(gata);caja(.34,.08,.24,0xb03b2b,0,.05,0,gata,.02);const emb=m(new THREE.CylinderGeometry(.045,.045,.22,14),cro,0,.16,-.1,gata);const pal=caja(.03,.5,.03,0x2b3136,.1,.3,.12,gata,.008);pal.geometry.translate(0,.2,0);pal.position.y=.1;
  const man=new THREE.Group();const di=m(new THREE.CylinderGeometry(.075,.075,.03,26),cro,0,0,0,man);di.rotation.x=Math.PI/2;const cara=m(new THREE.CircleGeometry(.064,26),new THREE.MeshBasicMaterial({color:C(0xf4f2ea)}),0,0,.017,man),agu=caja(.008,.05,.004,0xb5382a,0,.02,.022,man,.001);agu.geometry.translate(0,.012,0);agu.position.y=0;m(new THREE.CylinderGeometry(.012,.012,.07,10),cro,0,-.1,0,man);es.add(man);const casaM=V(-.92,.9,1.05);man.position.copy(casaM);man.visible=false;
  const nueva=new THREE.Group();m(new THREE.TorusGeometry(.1,.016,8,26),new THREE.MeshStandardMaterial({color:C(0x16181b),roughness:.7}),0,0,0,nueva).rotation.x=Math.PI/2;nueva.visible=false;es.add(nueva);
  const pz=PA.map((p,i)=>{const g=new THREE.Group();caja(.12,.05,.08,[0x6b4a2e,0x555b62,0xb9b2a0][i],0,0,0,g,.01);caja(.13,.02,.085,0x2a2f34,0,-.03,0,g,.004);g.visible=false;es.add(g);return g});
  const PT=[{k:'bomba',p:()=>V(-.66,1.12+alto,.24),v:()=>42*(1-.5*.7*0)},{k:'manguera',p:()=>V(-.8,.55+alto,.24),v:()=>mang?42*(1-.7*aire):17},{k:'pinza',p:()=>V(-.83,.36+alto,.18),v:()=>mang?42*(1-.7*aire):14}];
  const eMan=X.etiqueta(V(0,0,0),'Medidor','');
  const eP=PT.map((q,i)=>{const e=X.etiqueta(V(0,0,0),D.puntos[i],'');e.ver=false;return e}),eH=X.etiqueta(V(0,0,0),TX.bombea,''),eT=X.etiqueta(V(0,0,0),'','');eT.ver=false;
  const casaN=()=>V(-1.18,.26,.75),casaPz=i=>V(-.9+i*.32,.25,.9);
  nueva.scale.setScalar(1.8); pz.forEach(g=>g.scale.setScalar(1.7));
  const eN=X.etiqueta(V(0,0,0),'Manguera nueva',''), eR=pz.map((g,i)=>X.etiqueta(V(0,0,0),PA[i].n+' - S/ '+PA[i].precio,''));
  /* pista */
  const pista=new THREE.Group();pista.visible=false;pista.position.set(0,0,0);es.add(pista);const asf=m(new THREE.PlaneGeometry(160,9),new THREE.MeshStandardMaterial({color:C(0x4b4d50),map:ruidoTex('asf','#b0b0b0',['#7c7c7c','#d0d0d0','#919191'],16),roughness:.95}),20,.0,0,pista);asf.rotation.x=-Math.PI/2;const ver=m(new THREE.PlaneGeometry(200,120),MATS.pasto(),20,-.03,0,pista);ver.rotation.x=-Math.PI/2;
  for(let i=-8;i<26;i++)m(new THREE.BoxGeometry(1.4,.012,.12),new THREE.MeshStandardMaterial({color:C(0xe6dfc6),roughness:.9}),i*3.2,.008,-2.2,pista);for(let i=0;i<=14;i+=2){m(new THREE.BoxGeometry(.06,.014,6.4),new THREE.MeshStandardMaterial({color:C(i===REQ.marca?0xd9542f:0xcfcfc8),roughness:.9}),-i,.01,.6,pista)}
  for(let i=0;i<8;i++){const c=new THREE.Group();c.position.set(-i*2,0,3.2);m(new THREE.ConeGeometry(.14,.42,16),new THREE.MeshStandardMaterial({color:C(0xd9632a),roughness:.7}),0,.23,0,c);caja(.34,.03,.34,0x2b2b2b,0,.015,0,c,.005);pista.add(c)}
  const casas=new THREE.Group();pista.add(casas);for(let i=0;i<9;i++){const h=2.6+(i*37%5)*.6;m(new THREE.BoxGeometry(5.4,h,4),new THREE.MeshStandardMaterial({color:C([0xc9a27a,0xb7765a,0xd8d0be,0x9aa89a][i%4]),map:ruidoTex('muro','#efefef',['#dcdcdc','#ffffff','#e4e4e4'],2),roughness:.95}),-34+i*6.2,h/2,-8.5,casas);m(new THREE.BoxGeometry(1,1,.06),new THREE.MeshStandardMaterial({color:C(0x2f3d47),roughness:.25}),-35+i*6.2,h*.55,-6.47,casas);m(new THREE.BoxGeometry(.9,2,.06),new THREE.MeshStandardMaterial({color:C(0x5c4636),roughness:.8}),-33+i*6.2,1,-6.47,casas)}
  /* Límite de frenado visible desde la pista. */
  const limite=new THREE.Group();limite.position.set(-REQ.distancia,0,2.2);pista.add(limite);
  m(new THREE.ConeGeometry(.26,.65,16),new THREE.MeshStandardMaterial({color:C(0xe87524),roughness:.65}),0,.34,-1.4,limite); caja(.55,.04,.55,0x343b3c,0,.02,-1.4,limite,.01); caja(.08,1.3,.08,0xf4e8c6,0,.65,0,limite);caja(.75,.46,.07,0xb43828,0,1.2,0,limite,.03);
  const avisoLim=X.lamina(.65,.35,256,(g,w,h)=>{g.fillStyle='#b43828';g.fillRect(0,0,w,h);g.fillStyle='#ffffff';g.font='bold 52px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('LÍMITE',w/2,h/2)},0,1.2,.045,true);es.remove(avisoLim.malla);limite.add(avisoLim.malla);
  const cil=X.cil;
  const pres=()=>42*(1-.7*aire)*(1-fuga);
  function fuera(){const p=PA[past];return pres()}
  function tablero(){X.medida('p','Presión en la rueda',pres().toFixed(0)+' bar',pres()>37?'ok':pres()>25?'ojo':'mal');if(fase!=='elevar'&&fase!=='medir'&&fase!=='tuercas'){X.medida('a','Aire en el freno',Math.round(aire*100)+' %',aire<.08?'ok':'ojo');X.medida('c','Costo','S/ '+costo,costo<=REQ.costo?'ok':'mal')}}
  const CAM={elevar:{tx:-.4,ty:.6,tz:.2,az:-.35,el:.16,d:4.4,an:3.5,min:2,max:8,elMin:.02},medir:{tx:-.72,ty:.82,tz:.2,az:-.28,el:.12,d:2.7,an:1.15},tuercas:{tx:-.95,ty:.58,tz:.1,az:-.1,el:.1,d:1.7,an:.75},reparar:{tx:-.7,ty:.48,tz:.58,az:-.2,el:.42,d:2.8,an:1.8},par:{tx:-.82,ty:.66,tz:.2,az:-.2,el:.1,d:1.5,an:.7},purgar:{tx:-.74,ty:.95,tz:.2,az:-.4,el:.1,d:2.5,an:1.2},montar:{tx:-.4,ty:.6,tz:.2,az:-.4,el:.16,d:4.4,an:2.6}};
  function va(f){fase=f;eMan.ver=f==='medir';eN.ver=f==='reparar'&&!mang;eR.forEach((e,i)=>{e.ver=f==='reparar'&&past!==i});X.objetivo(TX[f]);X.camara(CAM[f]||{});eH.ver=f==='elevar'||f==='purgar';eP.forEach(e=>{e.ver=f==='medir'});eT.ver=f==='par';man.visible=f==='medir';if(f==='reparar'){nueva.visible=!mang;nueva.position.copy(casaN());pz.forEach((g,i)=>{g.visible=past!==i;g.position.copy(casaPz(i))})}else{nueva.visible=false;pz.forEach((g,i)=>{g.visible=false})}ctl();tablero()}
  function prepara(){alto=.22; rd.position.z=.6; rd.position.x=-1.83; va('reparar')}
  function ctl(){
    if(fase==='medir')return X.controles(medido.pinza&&Object.keys(medido).length>=2?[{n:'Preparar reparación',main:true,f:prepara}]:[]);
    if(fase==='reparar')return X.controles([past>=0?{n:PA[past].n,sub:'S/ '+PA[past].precio+' · '+PA[past].dice,on:true,f:()=>{}}:null,mang&&past>=0?{n:'Ajustar la conexión',main:true,f:()=>va('par')}:null]);
    if(fase==='par')return X.controles([{n:'Listo',main:true,off:par<4,f:()=>{fuga=par<16?.22:par>27?.3:0;X.avisar(par<16?TX.flojo:par>27?TX.pasado:TX.justo,par<16||par>27?'mal':'ok');va('purgar')}}]);
    if(fase==='purgar')return X.controles([{n:'Reajustar',f:()=>{par=0;va('par')}},{n:'Montar y probar',main:true,f:prueba}]);X.controles([])}
  const suma=()=>{costo=(mang?REQ.manguera:0)+(past>=0?PA[past].precio:0)};
  function prueba(){va('montar');desliza=0;rd.position.z=0;rd.position.x=-.95;tu.forEach(t=>{t.fuera=false;t.g=0;t.o.position.z=.13});ens={k:-1,espera:1.6,r:[]};moto.position.y=0;X.controles([])}
  const PR=D.pruebas;
  function corre(){ens.k++;if(ens.k>=PR.length)return cierre();const q=PR[ens.k],p=PA[past<0?0:past],mu=(past<0?.2:p.mu)*(1-(past<0?.3:p.calor)*ens.k),a=Math.max(.8,Math.min(7.2,mu*pres()*.42*q.carga-q.pend)),v=30/3.6;ens.a=a;ens.v=v;ens.x=-34;ens.frena=false;ens.t=0;ens.d=0;ens.vis=q;sala.visible=gata.visible=charco.visible=false;pista.visible=true;moto.position.set(34,0,.6);casas.visible=true;sol.position.set(8,14,10);es.background=C(0xaec4d2);es.fog.color.copy(C(0xc9d3d6));es.fog.near=30;es.fog.far=120;X.camara({tx:2,ty:.8,tz:.4,az:-.35,el:.14,d:11,an:9,min:5,max:30});X.objetivo(q.n);X.sinMedidas()}
  function cierre(){const peor=Math.max(...ens.r),ok=peor<=REQ.distancia&&costo<=REQ.costo;X.informe({titulo:ok?TX.cumple:TX.observado,filas:ens.r.map((d,i)=>[PR[i].n,d.toFixed(1)+' m','hasta '+REQ.distancia+' m',d<=REQ.distancia?'ok':'mal']).concat([['Presión en la rueda',pres().toFixed(0)+' bar','37 bar o más',pres()>=37?'ok':'mal'],['Costo del arreglo','S/ '+costo,'hasta S/ '+REQ.costo,costo<=REQ.costo?'ok':'mal']]),lectura:past<0||!mang?TX.leeSin:PA[past].lectura,resumen:D.resultado,otra:()=>{ens=null;sala.visible=gata.visible=true;pista.visible=false;moto.position.set(0,0,0);es.background=C(0x39424a);es.fog.color.copy(C(0x2b3036));es.fog.near=26;es.fog.far=90;sol.position.set(3.5,6,5);alto=.22;rd.position.z=.6;rd.position.x=-1.83;rd.rotation.z=0;X.sinMedidas();va('reparar')}})}
  X.tomable(man,{frente:true,radio:46,si:()=>fase==='medir',suelta:p=>{const q=PT.map(z=>{const a=X.pantalla(z.p()),b=X.pantalla(p);return [Math.hypot(a.x-b.x,a.y-b.y),z]}).sort((a,b)=>a[0]-b[0])[0];if(q[0]<56)mide(q[1]);else{man.position.copy(casaM).setY(casaM.y+alto);X.avisar(TX.acerca)}}});
  function mide(z){man.position.copy(z.p()).add(V(0,.06,.12));medido[z.k]=1;man.userData.v=z.v();sfx('clue');const i=PT.indexOf(z);eP[i].texto(D.puntos[i]+': '+z.v().toFixed(0)+' bar',z.v()<30?'mal':'ok');X.avisar(D.lecturas[i]);ctl()}
  const aPinza=p=>{const a=X.pantalla(V(-.83,.4+alto,.18)),b=X.pantalla(p);return Math.hypot(a.x-b.x,a.y-b.y)<80};
  X.tomable(nueva,{frente:true,radio:44,si:()=>fase==='reparar'&&!mang,suelta:p=>{if(aPinza(p)||Math.abs(p.x+.8)<.3){ponM()}else{nueva.position.copy(casaN());X.avisar('Lleva la manguera junto al freno de la rueda.','mal')}}});
  function ponM(){mang=true;eN.ver=false;vieja.material.color.copy(C(0x16181b));vieja.material.roughness=.6;grieta.visible=false;gota.visible=false;nueva.visible=false;sfx('stamp');X.avisar(TX.mang,'ok');suma();ctl();tablero()}
  pz.forEach((g,i)=>X.tomable(g,{frente:true,radio:40,si:()=>fase==='reparar'&&past!==i,suelta:p=>{if(aPinza(p))ponP(i);else{g.position.copy(casaPz(i));X.avisar('Lleva la pastilla junto al freno de la rueda.','mal')}}}));
  function ponP(i){if(past>=0){pz[past].visible=true;pz[past].position.copy(casaPz(past))}past=i;pz[i].visible=false;eR.forEach((e,j)=>{e.ver=j!==i});sfx('stamp');X.avisar(PA[i].n+': '+PA[i].dice);suma();ctl();tablero()}
  alto=.22; rd.position.z=.6; rd.position.x=-1.83; va('reparar'); X.camara(CAM.reparar,true); X.avisar('La manguera pierde líquido. Cambia las piezas para probar el freno.');
  return {
    paso(dt,t){
      if(!ens){reloj+=dt; X.medida('tiempo','Tiempo de taller',Math.floor(reloj)+' s','');} mec.userData.quieto(t);mec.userData.gesto('neutro',t);mec.userData.mira(Math.sin(t*.5)*.3,.25);due.userData.quieto(t);due.userData.gesto(fase==='montar'?'alivio':'neutro',t);due.userData.mira(Math.sin(t*.37)*.2,.1);due.userData.brazo('D',-.9,.1,-1.4);
      if(!ens){moto.position.y=alto;emb.scale.y=1+alto*4;emb.position.y=.14+alto*.4}
      eH.v.copy(fase==='purgar'?V(-.95,1.16+alto,.4):V(-.15,.72,.62));eH.texto(fase==='purgar'?TX.palanca:TX.bombea+' '+Math.round(alto/.22*100)+' %');
      eMan.v.copy(man.position).add(V(0,.15,0));
      eN.v.copy(nueva.position).add(V(0,.18,0)); eR.forEach((e,i)=>e.v.copy(pz[i].position).add(V(0,.16,0)));
      PT.forEach((q,i)=>{eP[i].v.copy(q.p()).add(V(i===0?.2:.24,0,0))});
      if(!mang&&gota.visible){gota.position.y=.6-((t*.7)%1)*.55;gota.scale.setScalar(Math.min(1,((t*.7)%1)*4))}
      if(man.visible){const v=man.userData.v||0;agu.rotation.z+=((1.9-v/50*3.8)-agu.rotation.z)*Math.min(1,dt*6)}
      tu.forEach(k=>{k.o.rotation.y=k.g;if(k.fuera)k.o.position.z+=(.42-k.o.position.z)*Math.min(1,dt*4)});
      if(tuercas===4&&fase==='tuercas'){sacando+=dt;rd.position.z=Math.min(.6,sacando*.6);rd.position.x=-.95-Math.max(0,sacando-.6)*1.1;if(sacando>1.4)va('reparar')}
      if(fase==='par'){eT.v.set(-.6,.5+alto,.2);eT.texto(par.toFixed(0)+' de 20',par<16?'ojo':par>27?'mal':'ok')}
      palF.rotation.z+=((bombeo>.4?.35:0)-palF.rotation.z)*Math.min(1,dt*9);
      if(!ens)return;
      if(ens.k<0){ens.espera-=dt;if(ens.espera<0)corre();return}
      if(ens.k>=PR.length)return;
      ens.t+=dt;const d0=ens.v*.35;if(ens.x<0){ens.x+=8.33*dt}else{ens.d+=ens.d<d0?8.33*dt:ens.vv*dt;if(ens.d>=d0){ens.vv=Math.max(0,(ens.vv==null?8.33:ens.vv)-ens.a*dt);if(!ens.son){ens.son=1;sfx('tense')}}else ens.vv=8.33}
      const av=ens.x<0?ens.x:ens.d;moto.position.x=-av;const vel=ens.x<0?8.33:ens.d<d0?8.33:ens.vv;[rd,rt1,rt2].forEach(r=>{r.rotation.z+=vel*dt/.3});moto.rotation.z=ens.x>=0&&vel>.2&&ens.d>d0?.025:moto.rotation.z*.9;X.camara({tx:-av+1});X.medida('v','Velocidad',(vel*3.6).toFixed(0)+' km/h','');X.medida('d','Distancia',ens.d.toFixed(1)+' m',ens.d>REQ.distancia?'mal':'ok');
      if(ens.x>=0&&vel<=.05){if(!ens.fin){ens.fin=1.6;ens.r.push(ens.d);sfx(ens.d<=REQ.distancia?'warm':'tense');X.avisar(ens.d>REQ.distancia?'Pasó el límite: revisa la presión o cambia la pastilla.':'Se detuvo antes del límite: '+ens.d.toFixed(1).replace('.',',')+' m.',ens.d<=REQ.distancia?'ok':'mal')}ens.fin-=dt;if(ens.fin<=0){ens.fin=0;ens.vv=null;ens.son=0;corre()}}
    },
    baja(x,y){
      const cerca=(v,r)=>{const a=X.pantalla(v);return Math.hypot(a.x-x,a.y-y)<r};
      if(fase==='elevar'&&cerca(V(-.2,.4,.54),90)){giro={k:'gata',y};return true}
      if(fase==='tuercas'){const k=tu.find(q=>!q.fuera&&cerca(q.o.getWorldPosition(V(0,0,0)),34));if(k){giro={k:'tu',t:k,a:null};return true}}
      if(fase==='par'&&cerca(V(-.82,.4+alto,.18),120)){giro={k:'par',a:null};return true}
      if(fase==='purgar'&&cerca(V(-.82,1.06+alto,.34),110)){giro={k:'pur',y,baj:false};return true}
      return false},
    arrastra(x,y){if(!giro)return;
      if(giro.k==='gata'){const d=Math.abs(y-giro.y);giro.y=y;pal.rotation.z=Math.max(-.7,Math.min(.2,pal.rotation.z+d*.004*(Math.sin(X.t*9)>0?1:-1)));alto=Math.min(.22,alto+d*.00022);if(alto>=.22){giro=null;sfx('stamp');X.avisar(TX.subida,'ok');va('medir');man.position.copy(casaM).setY(casaM.y+alto)}return}
      const c=X.pantalla(giro.k==='tu'?giro.t.o.getWorldPosition(V(0,0,0)):V(-.82,.4+alto,.18));
      if(giro.k==='pur'){if(!giro.baj&&y-giro.y>34){giro.baj=true;bombeo=1;aire=Math.max(.02,aire*.58);sfx('pop');tablero();if(aire<.08)X.avisar(TX.sinAire,'ok')}if(giro.baj&&y-giro.y<14){giro.baj=false;bombeo=0}return}
      const a=Math.atan2(y-c.y,x-c.x);if(giro.a!=null){let d=a-giro.a;d=Math.atan2(Math.sin(d),Math.cos(d));if(giro.k==='tu'){giro.t.g+=Math.abs(d);if(giro.t.g>5){suelta1(giro.t);giro=null;return}}else{par=Math.min(34,par+Math.abs(d)*2.1);ctl()}}if(giro)giro.a=a},
    suelta(){giro=null;bombeo=0},
    auto(){
      if(fase==='elevar')return ()=>{alto=.22;sfx('stamp');va('medir');man.position.copy(casaM).setY(casaM.y+alto)};
      if(fase==='medir'){const z=PT.find(q=>!medido[q.k]);return z?()=>mide(z):prepara}
      if(fase==='tuercas'){const k=tu.find(q=>!q.fuera);return k?()=>suelta1(k):null}
      if(fase==='reparar'){if(!mang)return ponM;if(past!==1)return ()=>ponP(1);return ()=>va('par')}
      if(fase==='par')return par<19?()=>{par=20;ctl()}:()=>{fuga=par<=27?0:.3;va('purgar')};
      if(fase==='purgar'){if(fuga>0)return ()=>{par=0;va('par')};if(aire>=.08)return ()=>{aire*=.58;bombeo=1;sfx('pop');tablero()};return prueba}
      return null}
  };
  function suelta1(k){k.fuera=true;tuercas=tu.filter(q=>q.fuera).length;sfx('stamp');X.avisar(tuercas+' de 4 tuercas')}
});
