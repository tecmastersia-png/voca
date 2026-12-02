/* ROBOT DE LA BIBLIOTECA: escribir un programa con condiciones y repeticiones, y probarlo con cuatro casos.
   El programa es una lista de líneas {op, n} (n = sangría). Un intérprete real la ejecuta paso a paso. */
registrarSim('biblioteca',(X,D)=>{
  const es=X.escena,V=(x,y,z)=>new THREE.Vector3(x,y,z),TX=D.textos,OPS=D.ordenes,BLOQ={mientras:1,si:1,sino:1};
  let prog=D.inicio.map(q=>({op:q[0],n:q[1]})),sel=prog.length-1,fase='mirar',run=null,res=[],act=-1,mala=-1,vel=1,tiempo=0,ult=0,arr=null;
  X.exposicion(1.0);es.background=C(0x6d675d);es.fog=new THREE.Fog(C(0x6d675d),18,60);
  const sol=X.sol(0xffe9c8,1.35,[4,7,5],0xd2dde6,0x3d3328,.6);sol.shadow.camera.left=sol.shadow.camera.bottom=-8;sol.shadow.camera.right=sol.shadow.camera.top=8;sol.shadow.camera.updateProjectionMatrix();
  const mad=MATS.madera(),met=MATS.acero(0x59646c);
  es.add(X.sala({w:12,d:9,h:4,muro:0xcfc7b6,zocalo:0x5d4a3a,piso:new THREE.MeshStandardMaterial({color:C(0xb09a80),map:textura('parquet',256,4,(g,n)=>{g.fillStyle='#b99a74';g.fillRect(0,0,n,n);for(let i=0;i<8;i++)for(let j=0;j<4;j++){g.fillStyle=['#a5845c','#b8976d','#97764f','#c0a078'][(i*3+j)%4];g.fillRect(j*64+(i%2)*32,i*32,63,31)}}),roughness:.5}),ventanas:[{x:-3.6,y:2.4,w:1.5,h:1.7},{x:0,y:2.4,w:1.5,h:1.7},{x:3.6,y:2.4,w:1.5,h:1.7}]}));
  [-2.6,1.8].forEach(x=>{const l=new THREE.PointLight(0xffdca8,.7,9,1.5);l.position.set(x,3.1,.4);es.add(l);const p=X.malla(new THREE.ConeGeometry(.34,.24,24,1,true),new THREE.MeshStandardMaterial({color:C(0x2f4a3d),side:THREE.DoubleSide,roughness:.5}),x,3.2,.4);es.add(p);const f=new THREE.Mesh(new THREE.SphereGeometry(.09,14,10),new THREE.MeshBasicMaterial({color:C(0xfff1cf)}));f.position.set(x,3.12,.4);es.add(f)});
  /* estantes con libros instanciados */
  const libros=[],EST=[[-4.6,-3.7,0],[-1.9,-3.7,0],[.8,-3.7,0],[3.5,-3.7,0],[-5.5,-1,Math.PI/2],[-5.5,1.8,Math.PI/2]];let s=17;const rz=()=>(s=(s*16807)%2147483647)/2147483647;
  EST.forEach(q=>{const g=new THREE.Group();g.position.set(q[0],0,q[1]);g.rotation.y=q[2];es.add(g);[[-1.2],[1.2]].forEach(k=>g.add(X.caja(.06,2.5,.42,mad,k[0],1.25,0,.01)));for(let i=0;i<6;i++)g.add(X.caja(2.4,.04,.4,mad,0,.06+i*.48,0,.008));g.add(X.caja(2.4,2.5,.03,0x4d3826,0,1.25,-.2,.005));g.updateMatrixWorld();for(let i=0;i<5;i++){let x=-1.12;while(x<1.1){const w=.035+rz()*.05,h=.26+rz()*.14;if(rz()>.06)libros.push([V(x+w/2,.08+i*.48+h/2,.02).applyMatrix4(g.matrixWorld),w,h,.24,q[2],rz()]);x+=w+.004}}});
  const im=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({roughness:.85}),libros.length),o3=new THREE.Object3D();libros.forEach((b,i)=>{o3.position.copy(b[0]);o3.rotation.set(0,b[4],0);o3.scale.set(b[1],b[2],b[3]);o3.updateMatrix();im.setMatrixAt(i,o3.matrix);im.setColorAt(i,C([0x6b2f2a,0x2f4a5c,0x3f5540,0x8a6d3a,0x4b3a55,0x8c857a,0x27374a,0x73503a][Math.floor(b[5]*8)]))});im.castShadow=true;im.frustumCulled=false;es.add(im);
  /* mostrador y personas */
  const mo=new THREE.Group();mo.position.set(4.1,0,1.6);mo.rotation.y=-Math.PI/2+.25;es.add(mo);mo.add(X.caja(2.4,1,.7,mad,0,.5,0,.03),X.caja(2.6,.07,.86,0x3a2a1e,0,1.03,0,.02),X.caja(2.2,.6,.03,0x5d4a3a,0,.5,.36,.01));
  const pant=X.lamina(.62,.4,256,(g,w,h)=>{g.fillStyle='#10222c';g.fillRect(0,0,w,h);g.fillStyle='#8fd0b4';g.font='600 22px sans-serif';g.fillText('Pedidos',14,30);g.fillStyle='#3d5b66';for(let i=0;i<4;i++)g.fillRect(14,48+i*26,150-i*22,12)},0,0,0,true);mo.add(pant.malla);pant.malla.position.set(-.6,1.36,.02);mo.add(X.caja(.68,.46,.03,0x1c2226,-.6,1.36,-.01,.01),X.caja(.06,.2,.06,0x1c2226,-.6,1.12,-.02,.01));
  const bib=figura({ropa:0x4a5c55,pant:0x2d333a,cabello:'corto',lentes:true,piel:0xc08a63,detalle:true});bib.position.set(3.1,0,.2);bib.rotation.y=-1.4;es.add(bib);const est=figura({ropa:0x7a4338,pant:0x2f3a4a,cabello:'largo',piel:0xb98260,detalle:true,alto:1.62});est.position.set(2.5,0,1.9);est.rotation.y=.9;es.add(est);
  const plantas=kitSim(X,D);plantas.maceta(5.1,-3.3,.75);plantas.maceta(-5,3,.65);
  X.lamina(1.5,.45,300,(g,w,h)=>{g.fillStyle='#31564e';g.fillRect(0,0,w,h);g.fillStyle='#fff1d7';g.textAlign='center';g.font='bold 39px sans-serif';g.fillText('LECTURA',w/2,58)},-1.8,3.4,-4.42,true);
  /* robot */
  const rb=new THREE.Group();es.add(rb);const cue=new THREE.MeshStandardMaterial({color:C(0xd8dcdc),roughness:.35}),osc=new THREE.MeshStandardMaterial({color:C(0x23292e),roughness:.5});
  rb.add(X.caja(.62,.2,.78,cue,0,.22,0,.07),X.caja(.64,.06,.8,osc,0,.12,0,.02),X.caja(.08,.95,.12,osc,0,.78,-.28,.02),X.caja(.2,.12,.1,cue,0,1.3,-.26,.03));const ojo=X.malla(new THREE.BoxGeometry(.14,.03,.01),new THREE.MeshBasicMaterial({color:C(0x7fe0c0)}),0,1.3,-.205);rb.add(ojo);
  const rue=[[-.3,.26],[.3,.26],[-.3,-.26],[.3,-.26]].map(q=>{const w=X.cil(.1,.1,.06,osc,q[0],.1,q[1],18);w.rotation.z=Math.PI/2;rb.add(w);return w});const bra=new THREE.Group();bra.position.set(0,.5,-.1);rb.add(bra);bra.add(X.caja(.46,.03,.44,met,0,0,.12,.008),X.caja(.5,.05,.04,osc,0,.02,-.1,.01));
  const haz=new THREE.Mesh(new THREE.ConeGeometry(.42,1.1,24,1,true),new THREE.MeshBasicMaterial({color:C(0x7fe0c0),transparent:true,opacity:.13,side:THREE.DoubleSide,depthWrite:false}));haz.rotation.x=-Math.PI/2;haz.position.set(0,1.1,.5);rb.add(haz);const lib=X.caja(.22,.06,.3,0x8a3a2c,0,.05,.14,.01);lib.visible=false;bra.add(lib);
  const CASA=[0,1.1],ESTA=[-1.9,-2.75],MOST=[3.1,1.3],linea=(a,b)=>{const m=X.malla(new THREE.PlaneGeometry(.09,Math.hypot(b[0]-a[0],b[1]-a[1])),new THREE.MeshStandardMaterial({color:C(0x3f6b86),roughness:.6}),(a[0]+b[0])/2,.006,(a[1]+b[1])/2);m.rotation.set(-Math.PI/2,0,Math.atan2(b[0]-a[0],b[1]-a[1]));m.castShadow=false;es.add(m)};linea(CASA,ESTA);linea(CASA,MOST);linea(ESTA,MOST);
  rb.position.set(CASA[0],0,CASA[1]);const eR=X.etiqueta(V(0,0,0),'','');eR.ver=false;
  const eBib=X.etiqueta(V(3.1,1.95,.2),'Personal',''),eEst=X.etiqueta(V(2.5,1.9,1.9),'Espera un libro','');
  const alerta=X.caja(.28,.28,.04,new THREE.MeshBasicMaterial({color:C(0xff6a4d)}),0,1.54,-.26,.02);rb.add(alerta);alerta.visible=false;
  /* editor */
  const pan=document.createElement('div');pan.className='sim-cod';const lis=document.createElement('ol'),pal=document.createElement('div'),her=document.createElement('div');lis.className='sim-lin';pal.className='sim-pal';her.className='sim-her';pan.append(lis,her,pal);X.panel(pan);
  const boton=(t,f,c)=>{const b=document.createElement('button');b.type='button';b.textContent=t;if(c)b.className=c;b.onclick=()=>{sfx('pop');f()};return b};
  const toca=()=>{act=-1;mala=-1;pinta()};
  function inserta(op){if(prog.length>=D.maximo){X.avisar(TX.lleno);return}const q=prog[sel],n=op==='sino'?Math.max(0,(q ? q.n : 0)-1):q ? (BLOQ[q.op] ? q.n+1 : q.n) : 0;prog.splice(sel+1,0,{op,n:Math.min(4,n)});sel++;toca()}
  function pinta(){
    lis.replaceChildren();prog.forEach((q,i)=>{const l=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=OPS[q.op]+(BLOQ[q.op]?':':'');b.style.marginLeft=q.n*18+'px';b.className=(BLOQ[q.op]?'blo ':'')+(i===act?'act ':'')+(i===mala?'mala':'');b.setAttribute('aria-pressed',i===sel);b.onclick=()=>{sel=i;pinta()};l.append(b);lis.append(l);if(i===act&&b.scrollIntoView)b.scrollIntoView({block:'nearest'})});
    her.replaceChildren();if(!run)her.append(boton('⇤',()=>{const q=prog[sel];if(q&&q.n>0){q.n--;toca()}}),boton('⇥',()=>{const q=prog[sel];if(q&&q.n<4){q.n++;toca()}}),boton('↑',()=>mueve(-1)),boton('↓',()=>mueve(1)),boton('Quitar',()=>{if(prog.length>1){prog.splice(sel,1);sel=Math.max(0,sel-1);toca()}}));
    pal.replaceChildren();if(!run)Object.keys(OPS).forEach(k=>pal.append(boton(OPS[k],()=>inserta(k),BLOQ[k]?'blo':'')));pan.classList.toggle('corre',!!run);pan.hidden=fase==='mirar'&&!run;ctl()}
  const mueve=d=>{const j=sel+d;if(j<0||j>=prog.length)return;const q=prog[sel];prog[sel]=prog[j];prog[j]=q;sel=j;toca()};
  /* intérprete */
  function arbol(){let i=0;const lee=n=>{const L=[];while(i<prog.length&&prog[i].n>=n){if(prog[i].n>n){throw {i,t:TX.eSangria}}const q={op:prog[i].op,i,hijos:null};i++;if(BLOQ[q.op])q.hijos=lee(n+1);L.push(q)}return L};return lee(0)}
  function* corre(L,M){let cond=null;for(const q of L){
    if(q.op==='mientras'){let v=0;yield {i:q.i,op:'mira'};while(M.cola.length){if(++v>6)throw {i:q.i,t:TX.eBucle};const antes=M.cola.length;yield* corre(q.hijos,M);yield {i:q.i,op:'mira'};if(M.cola.length===antes&&v>2)throw {i:q.i,t:TX.eBucle}}cond=null}
    else if(q.op==='si'){if(!M.cola.length)throw {i:q.i,t:TX.eSin};if(M.lugar!=='estante')throw {i:q.i,t:TX.eLejos};yield {i:q.i,op:'sensor'};cond=M.cola[0].hay;if(cond)yield* corre(q.hijos,M)}
    else if(q.op==='sino'){if(cond===null)throw {i:q.i,t:TX.eSino};yield {i:q.i,op:'mira'};if(!cond)yield* corre(q.hijos,M);cond=null}
    else{if(q.op==='estante'){if(!M.cola.length)throw {i:q.i,t:TX.eSin};yield {i:q.i,op:'va',a:ESTA};M.lugar='estante'}
      if(q.op==='mostrador'){yield {i:q.i,op:'va',a:MOST};M.lugar='mostrador'}
      if(q.op==='tomar'){if(M.lugar!=='estante')throw {i:q.i,t:TX.eLejos};if(M.lleva)throw {i:q.i,t:TX.eYa};if(!M.cola.length||!M.cola[0].hay)throw {i:q.i,t:TX.eNoHay};yield {i:q.i,op:'toma'};M.lleva=true}
      if(q.op==='entregar'){if(M.lugar!=='mostrador')throw {i:q.i,t:TX.eMost};if(!M.lleva)throw {i:q.i,t:TX.eNada};yield {i:q.i,op:'deja'};M.lleva=false;M.cola.shift();M.bien++}
      if(q.op==='avisar'){if(!M.cola.length)throw {i:q.i,t:TX.eSin};if(M.cola[0].hay)throw {i:q.i,t:TX.eAviso};yield {i:q.i,op:'avisa'};M.cola.shift();M.bien++}}}}
  const PRU=D.pruebas;
  function prueba(k){alerta.visible=false;eEst.texto('Espera un libro','');fase='ensayo';rb.position.set(CASA[0],0,CASA[1]);lib.visible=false;const M={cola:PRU[k].pedidos.map(h=>({hay:h})),lugar:'casa',lleva:false,bien:0,total:PRU[k].pedidos.length};run={k,M,it:null,paso:null,t:0,esp:.8,dist:0};X.objetivo('Prueba '+(k+1)+' de '+PRU.length+': '+PRU[k].n);X.camara({tx:.2,ty:.9,tz:-.6,az:.12,el:.5,d:9.4,an:7.4,min:4,max:16,elMin:.1});try{run.it=corre(arbol(),M)}catch(e){return falla(e)}pinta()}
  function falla(e){sfx('tense');alerta.visible=true;eR.ver=true;eR.texto('El robot se detuvo','mal');eEst.texto('Sigue esperando','mal');if(!e||!e.t){console.error(e);e={i:0,t:TX.eSangria}}mala=e.i;act=-1;res[run.k]=false;ojo.material.color.copy(C(0xff6a4d));X.avisar(e.t,'mal');run.mal=3.4;pinta()}
  function sigue(){if(run.k+1<PRU.length){const k=run.k+1;run=null;prueba(k)}else termina()}
  function termina(){run=null;fase='editar';est.userData.gesto('alivio',X.t);est.userData.brazo('D',-2,.3,-1);X.avisar('El robot terminó los pedidos y avisó cuando faltaba un libro.','ok');X.informe({titulo:TX.cumple,filas:[['Pruebas superadas',PRU.length+' de '+PRU.length,'todas','ok'],['Líneas del programa',prog.length+'','hasta '+D.ideal,prog.length<=D.ideal?'ok':'ojo'],['Recorrido del robot',tiempo.toFixed(0)+' m','hasta '+D.metros+' m',tiempo<=D.metros?'ok':'ojo'],['Cuando no hay libro','avisa a la persona','que nadie quede esperando','ok']],lectura:tiempo<=D.metros?TX.leeBien:TX.leeLargo,resumen:D.resultado,otra:()=>{res=[];tiempo=0;edita()}});pinta()}
  function edita(){fase='editar';run=null;act=-1;rb.position.set(CASA[0],0,CASA[1]);lib.visible=false;ojo.material.color.copy(C(0x7fe0c0));alerta.visible=false;eEst.texto('Espera un libro','');X.objetivo(TX.editar);X.camara({tx:.2,ty:.9,tz:-.6,az:.2,el:.42,d:9.6,an:7.4});pinta()}
  function ctl(){X.medida('p','Pruebas',res.filter(Boolean).length+' de '+PRU.length,res.includes(false)?'mal':res.filter(Boolean).length===PRU.length?'ok':'');X.medida('l','Líneas',prog.length+'',prog.length<=D.ideal?'':'ojo');X.medida('est','Estrellas',res.filter(Boolean).length===PRU.length?'★'.repeat(prog.length<=D.ideal?3:prog.length<=D.ideal+2?2:1):'—','');if(run)return X.controles([{n:vel>1?'Velocidad normal':'Más rápido',f:()=>{vel=vel>1?1:3;ctl()}}]);if(fase==='mirar')return X.controles([{n:'Ejecutar el programa actual',main:true,f:()=>empieza()}]);X.controles([{n:'Ejecutar las pruebas',main:true,f:()=>empieza()}])}
  function empieza(){res=[];tiempo=0;mala=-1;prueba(0)}
  edita();X.camara({tx:.2,ty:.9,tz:-.6,az:.34,el:.34,d:10,an:7.4,min:4,max:16,elMin:.1},true);
  return {
    paso(dt,t){
      bib.userData.quieto(t);bib.userData.gesto('neutro',t);bib.userData.mira(Math.sin(t*.6)*.4,.1);est.userData.quieto(t);est.userData.gesto(run&&run.mal?'malestar':'neutro',t);est.userData.mira(Math.sin(t*.45)*.3,0);est.userData.brazo('D',-1,.1,-1.3);
      haz.material.opacity=.1+Math.sin(t*5)*.03;bra.position.y+=((lib.visible?.74:.5)-bra.position.y)*Math.min(1,dt*4);eR.v.set(rb.position.x,1.72,rb.position.z);
      if(!run){eR.ver=false;return}
      if(run.mal){alerta.visible=Math.sin(t*10)>0;run.mal-=dt;rb.rotation.y+=Math.sin(t*22)*.012;if(run.mal<=0)edita();return}
      if(run.fin){run.fin-=dt;if(run.fin<=0){run.fin=0;sigue()}return}
      const d=dt*(X.calm?1:1)*vel;if(run.esp>0){run.esp-=d;return}
      if(!run.paso){let r;try{r=run.it.next()}catch(e){return falla(e)}
        if(r.done){const M=run.M;if(M.bien<M.total){const i=prog.length-1;return falla({i,t:M.cola.length&&M.bien?TX.eFaltan:TX.eIncompleto})}res[run.k]=true;act=-1;sfx('warm');X.avisar(TX.pasa+' '+PRU[run.k].n+'.','ok');run.fin=1.5;pinta();return}
        run.paso=r.value;run.t=0;act=r.value.i;pinta();eR.ver=true;eR.texto(OPS[prog[act].op],'')}
      const p=run.paso;run.t+=d;
      if(p.op==='va'){const x=rb.position.x,z=rb.position.z;const lle=X.hacia(rb.position,p.a[0],p.a[1],2.6,d);tiempo+=Math.hypot(rb.position.x-x,rb.position.z-z);if(rb.position.a!=null){let g=rb.position.a-rb.rotation.y;g=Math.atan2(Math.sin(g),Math.cos(g));rb.rotation.y+=g*Math.min(1,d*7)}rue.forEach(w=>{w.rotation.x+=d*14});if(lle){run.paso=null;run.esp=.25}}
      else if(p.op==='toma'){rb.rotation.y+=(Math.PI-rb.rotation.y)*Math.min(1,d*5);if(run.t>.7){lib.visible=true;sfx('clue');run.paso=null;run.esp=.3}}
      else if(p.op==='deja'){if(run.t>.7){lib.visible=false;eEst.texto('Libro entregado','ok');sfx('stamp');run.paso=null;run.esp=.3}}
      else if(p.op==='avisa'){eR.texto(TX.noHay,'ojo');eEst.texto('Aviso recibido','ok');if(run.t>1.1){sfx('pop');run.paso=null;run.esp=.2}}
      else if(p.op==='sensor'){rb.rotation.y+=(Math.PI-rb.rotation.y)*Math.min(1,d*5);eR.texto(run.M.cola[0].hay?TX.siHay:TX.noHay,run.M.cola[0].hay?'ok':'ojo');if(run.t>1){run.paso=null}}
      else if(run.t>.45)run.paso=null;
    },
    auto(){
      if(run)return null;if(fase==='mirar')return empieza;const S=D.solucion,igual=prog.length===S.length&&prog.every((q,i)=>q.op===S[i][0]&&q.n===S[i][1]);if(igual)return ()=>{vel=2;empieza()};
      const k=S.findIndex((q,i)=>!prog[i]||prog[i].op!==q[0]||prog[i].n!==q[1]);return ()=>{if(k<0){prog.length=S.length}else{const q={op:S[k][0],n:S[k][1]};if(prog[k]&&prog[k].op===q.op)prog[k].n=q.n;else prog.splice(k,0,q);sel=k}toca()}}
  };
});
