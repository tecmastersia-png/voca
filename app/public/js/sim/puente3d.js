/* PUENTE PEATONAL: inspeccionar, diseñar el refuerzo y ensayarlo.
   Unidades: metros y kN. Dos cerchas iguales bajo el tablero; se calcula una (rigideces) y se refleja en la otra. */
registrarSim('puente',(X,D)=>{
  const es=X.escena,V=(x,y,z)=>new THREE.Vector3(x,y,z),L=16,P=4,H=1.7,ZP=1.05,REQ=D.requisitos,PF=D.perfiles,CI=D.cimientos;
  const azar=(()=>{let s=23;return()=>(s=(s*16807)%2147483647)/2147483647})();
  let crecidaSuperada=false;
  let fase='inspeccion',vistos=0,sel=1,cim=0,N=[],B=[],ens=null,mirada=null,trazo=null,res={fs:0,flecha:0,costo:0,estable:false},nivelRio=-5.3,metaRio=-5.3,hundido=0,gente=[],toca=null;
  /* ---- escenario ---- */
  X.exposicion(1.02);es.fog=new THREE.Fog(C(0xd9c9b0),70,220);X.cielo(0x5f86ad,0xb9cad3,0xe9d3b0);
  const sol=X.sol(0xffe2b8,2.3,[-16,15,18],0xcfe0f0,0x5a4a38,.62);
  const alt=(x,z)=>{const borde=L/2+.4+Math.sin(z*.21)*1.1+Math.sin(z*.53+1)*.5,a=Math.abs(x)-borde,f=-6.4+Math.sin(x*.5+z*.3)*.22;if(a>0)return Math.min(.0,-.2+a*.06)+Math.sin(x*.18)*Math.cos(z*.15)*.5*Math.min(1,a*.12)+Math.min(6,Math.max(0,a-16)*.16)*(1+.4*Math.sin(z*.09+x*.05));const k=Math.max(0,1+a/5.2);return f+(6.2)*Math.pow(k,1.8)+Math.sin(z*1.7+x)*.16*k};
  const ter=new THREE.PlaneGeometry(130,120,80,60);ter.rotateX(-Math.PI/2);const tp=ter.attributes.position,tc=[];
  for(let i=0;i<tp.count;i++){const x=tp.getX(i),z=tp.getZ(i);let y=alt(x,z);if(Math.abs(z)<2.6&&Math.abs(x)>L/2+.2&&Math.abs(x)<30)y=Math.min(y,-.16);if(Math.abs(z)<3.4&&Math.abs(x)>L/2-3.4&&Math.abs(x)<L/2+.5)y=Math.min(y,x>0?-5.5:-4.3);tp.setY(i,y);const pen=Math.abs(alt(x+.6,z)-alt(x-.6,z)),k=y<-5.6?C(0x8d8069):pen>1?C(0xa58763):Math.abs(z)<2.2&&Math.abs(x)<40?C(0xc3ab86):C(0x8f9a62).lerp(C(0xb5a674),.5+.5*Math.sin(x*.4)*Math.cos(z*.33));tc.push(k.r,k.g,k.b)}
  ter.setAttribute('color',new THREE.Float32BufferAttribute(tc,3));ter.computeVertexNormals();
  const tm=new THREE.Mesh(ter,new THREE.MeshStandardMaterial({vertexColors:true,map:ruidoTex('grano','#d8d8d8',['#a9a9a9','#f4f4f4','#c2c2c2'],40),roughness:1}));tm.receiveShadow=true;es.add(tm);
  const ag=new THREE.PlaneGeometry(40,120,30,80);ag.rotateX(-Math.PI/2);const agua=new THREE.Mesh(ag,new THREE.MeshStandardMaterial({color:C(0x6f7f74),roughness:.16,metalness:.2,transparent:true,opacity:.9}));agua.position.y=nivelRio;es.add(agua);
  /* montañas */
  for(let k=0;k<3;k++){const n=46,pts=[],idx=[],R0=110+k*34;for(let i=0;i<=n;i++){const a=-Math.PI+i/n*Math.PI*2,h=3+k*6+Math.abs(Math.sin(i*1.7+k))*6+Math.sin(i*.6+k*2)*4;pts.push(Math.cos(a)*R0,-8,Math.sin(a)*R0,Math.cos(a)*R0,h,Math.sin(a)*R0);if(i<n){const q=i*2;idx.push(q,q+1,q+2,q+1,q+3,q+2)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));g.setIndex(idx);es.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:C([0x9c9a86,0xb5b4a6,0xc9c7bc][k]),side:THREE.DoubleSide,fog:false})))}
  /* rocas, arbustos y eucaliptos instanciados */
  const inst=(geo,mat,n,f)=>{const m=new THREE.InstancedMesh(geo,mat,n),o=new THREE.Object3D();for(let i=0;i<n;i++){f(o,i);o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.castShadow=m.receiveShadow=true;m.frustumCulled=false;es.add(m)};
  const rg=new THREE.DodecahedronGeometry(1,0);inst(rg,MATS.roca(),90,o=>{const z=(azar()-.5)*70,x=(azar()-.5)*15,s=.16+azar()*.6;o.position.set(x,alt(x,z)+s*.2,z);o.rotation.set(azar()*6,azar()*6,0);o.scale.set(s*1.3,s*.8,s)});
  const copa=k=>{const g=new THREE.SphereGeometry(1,8,6),p=g.attributes.position,v=V(0,0,0);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=1+.16*Math.sin(v.x*7+k)*Math.sin(v.y*6+k*2)+.1*Math.sin(v.z*13+v.x*9)+.06*Math.sin(v.y*21+k);p.setXYZ(i,v.x*n,v.y*n,v.z*n)}g.computeVertexNormals();return g};
  const ab=[];while(ab.length<190){const x=(azar()-.5)*90,z=(azar()-.5)*90;if(Math.abs(x)>L/2+2&&Math.abs(z)>3.6)ab.push([x,z])}
  inst(copa(1),new THREE.MeshStandardMaterial({color:C(0x66743f),map:ruidoTex('hoja','#c9c9c9',['#8f8f8f','#ffffff','#a8a8a8','#6f6f6f'],3),roughness:1}),110,(o,i)=>{const q=ab[i],s=.25+azar()*.55;o.position.set(q[0],alt(q[0],q[1])+s*.4,q[1]);o.rotation.set(0,azar()*6,0);o.scale.set(s,s*.8,s)});
  const arb=ab.slice(110).filter(q=>Math.hypot(q[0],q[1])>13&&(q[1]<-4||Math.abs(q[0])>38));inst(new THREE.CylinderGeometry(.09,.17,6,6),new THREE.MeshStandardMaterial({color:C(0xa08d78),roughness:1}),arb.length,(o,i)=>{const q=arb[i];o.position.set(q[0],alt(q[0],q[1])+3,q[1]);o.rotation.set(0,0,0);o.scale.set(1,1,1)});
  [0,1,2].forEach(k=>inst(copa(k),new THREE.MeshStandardMaterial({color:C([0x56694a,0x677c58,0x4a5d42][k]),map:ruidoTex('hoja','#c9c9c9',['#8f8f8f','#ffffff','#a8a8a8','#6f6f6f'],3),roughness:1}),arb.length,(o,i)=>{const q=arb[i],s=1.15+((i*7+k*3)%5)*.12;o.position.set(q[0]+Math.sin(i+k*2)*.55,alt(q[0],q[1])+4.1+k*1.05,q[1]+Math.cos(i*2+k)*.55);o.rotation.set(0,i,0);o.scale.set(s*(1-k*.16),s*1.1,s*(1-k*.16))}));
  /* colegio y casas al fondo */
  const casa=(x,z,w,h,d,c,te)=>{const g=new THREE.Group();g.position.set(x,alt(x,z)-.2,z);const m=X.malla(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:C(c),map:ruidoTex('muro','#efefef',['#cfcfcf','#ffffff','#dcdcdc'],1),roughness:.95}),0,h/2,0);g.add(m);const t=X.malla(new THREE.BoxGeometry(w+.6,.18,d+.7),new THREE.MeshStandardMaterial({color:C(te),roughness:.8}),0,h+.1,0);t.rotation.z=.04;g.add(t);for(let i=0;i<Math.floor(w/1.6);i++){const v=X.malla(new THREE.BoxGeometry(.8,.8,.06),new THREE.MeshStandardMaterial({color:C(0x2f3d47),roughness:.25,metalness:.2}),-w/2+1+i*1.6,h*.55,d/2+.02);v.castShadow=false;g.add(v)}es.add(g)};
  casa(19,-6.5,9,3.4,5,0xd9b98a,0x8a4f36);casa(24,5.5,6,2.8,4.5,0xc9cdb9,0x7d5a45);casa(-17,-7,5,2.7,4,0xb9755a,0x9a9387);casa(-20,6,5.5,2.8,4,0xd8d2c2,0x8a8f93);casa(-27,-3,4.5,5.2,4,0xc08a63,0x8d8d88);
  /* estribos y tablero */
  const con=MATS.concreto(),mad=MATS.madera(),ace=MATS.acero(0x6a7683);
  const estI=X.malla(new THREE.BoxGeometry(2.2,5.6,3.6),con,-L/2-1.05,-3.02,0),estD=X.malla(new THREE.BoxGeometry(2.2,5.6,3.6),con,L/2+1.05,-3.02,0);es.add(estI,estD);
  const socava=X.malla(new THREE.SphereGeometry(1.5,16,12),new THREE.MeshStandardMaterial({color:C(0x2b211a),roughness:1}),L/2-.05,-5.5,.2);socava.scale.set(.75,.62,1.1);es.add(socava);
  const defensa=new THREE.Group();es.add(defensa);
  const tab=[];for(let i=0;i<54;i++){const m=X.malla(new THREE.BoxGeometry(.27,.07,2.3),mad,-L/2+.15+i*.2975,.02,0);m.userData.rx=(azar()-.5)*.02;es.add(m);tab.push(m)}
  const rajado=tab[33];rajado.material=new THREE.MeshStandardMaterial({color:C(0x4a3526),roughness:1});rajado.rotation.z=.14;
  const largueros=[],postes=[],pasam=[];[-1,1].forEach(s=>{for(let i=0;i<P;i++){const m=X.malla(new THREE.CylinderGeometry(1,1,1,4),ace);es.add(m);largueros.push({m,i,s});const q=X.malla(new THREE.CylinderGeometry(1,1,1,8),ace);es.add(q);pasam.push({m:q,i,s})}for(let i=0;i<=P*2;i++){const m=X.malla(new THREE.CylinderGeometry(.028,.028,1.05,8),ace);es.add(m);postes.push({m,x:-L/2+i*L/(P*2),s})}});
  const marcaRio=X.malla(new THREE.BoxGeometry(.05,.1,3.62),new THREE.MeshStandardMaterial({color:C(0x5b4632),roughness:1}),-L/2+.06,-2.1,0);es.add(marcaRio);
  /* ---- modelo ---- */
  const nodo=(x,y,fijo,tipo)=>{N.push({x,y,fijo:!!fijo,tipo,u:0,v:0,su:0,sv:0});return N.length-1};
  for(let i=0;i<=P;i++)nodo(-L/2+i*L/P,-.12,i===0||i===P,'sup');for(let i=0;i<P;i++)nodo(-L/2+(i+.5)*L/P,-.12-H,false,'inf');nodo(-L/2,-.12-H,true,'apo');nodo(L/2,-.12-H,true,'apo');
  for(let i=0;i<P;i++)B.push({a:i,b:i+1,tab:true,EA:150000,cap:118,f:0});
  const dist=(a,b)=>Math.hypot(N[a].x-N[b].x,N[a].y-N[b].y),hay=(a,b)=>B.find(q=>(q.a===a&&q.b===b)||(q.a===b&&q.b===a)),puede=(a,b)=>a!==b&&!hay(a,b)&&!(N[a].fijo&&N[b].fijo)&&dist(a,b)<4.6;
  const gB=new THREE.CylinderGeometry(1,1,1,10),gN=new THREE.SphereGeometry(.17,16,12),nm=N.map((n,i)=>{const m=new THREE.Mesh(gN,new THREE.MeshStandardMaterial({color:C(0xe9a23b),roughness:.4,emissive:C(0x6b3f00),emissiveIntensity:.4,depthTest:false,transparent:true}));m.renderOrder=5;m.visible=false;es.add(m);return m});
  const guia=new THREE.Mesh(gB,new THREE.MeshBasicMaterial({color:C(0x8ad1ff),transparent:true,opacity:.75}));guia.visible=false;es.add(guia);
  function pon(a,b,k){const q={a,b,k,EA:PF[k].EA,cap:PF[k].cap,f:0,m:[-1,1].map(()=>{const m=X.malla(gB,MATS.acero(0x8d99a8));es.add(m);return m})};B.push(q);return q}
  function quita(q){q.m.forEach(m=>{es.remove(m);m.material.dispose()});if(q.e)q.e.quita();B.splice(B.indexOf(q),1);if(mirada===q)mirada=null}
  function resuelve(carga){
    const id=[],n=N.length,A=[];let m=0,mx=0;for(let i=0;i<n;i++)id.push(N[i].fijo?-1:m++*2);const z=m*2;for(let i=0;i<z;i++){A.push(new Float64Array(z+1));A[i][i]=16}
    for(const q of B){const a=N[q.a],b=N[q.b],l=dist(q.a,q.b),c=(b.x-a.x)/l,s=(b.y-a.y)/l,k=q.EA/l,g=[[id[q.a],0,-c],[id[q.a],1,-s],[id[q.b],0,c],[id[q.b],1,s]];for(const p of g)if(p[0]>=0)for(const r of g)if(r[0]>=0)A[p[0]+p[1]][r[0]+r[1]]+=k*p[2]*r[2]}
    for(const k in carga)if(id[k]>=0)A[id[k]+1][z]-=carga[k];
    for(let i=0;i<z;i++){let p=i;for(let j=i+1;j<z;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;const t=A[i];A[i]=A[p];A[p]=t;const d=A[i][i]||1e-9;for(let j=i+1;j<z;j++){const f=A[j][i]/d;if(f)for(let k=i;k<=z;k++)A[j][k]-=f*A[i][k]}}
    const u=new Float64Array(z);for(let i=z-1;i>=0;i--){let s=A[i][z];for(let j=i+1;j<z;j++)s-=A[i][j]*u[j];u[i]=s/(A[i][i]||1e-9)}
    N.forEach((o,i)=>{o.u=id[i]<0?0:u[id[i]];o.v=id[i]<0?0:u[id[i]+1];mx=Math.max(mx,Math.abs(o.v))});
    let fs=99,peor=null;for(const q of B){const a=N[q.a],b=N[q.b],l=dist(q.a,q.b),c=(b.x-a.x)/l,s=(b.y-a.y)/l;q.f=q.EA/l*((b.u-a.u)*c+(b.v-a.v)*s);const k=q.cap*(q.f<0&&!q.tab?.85:1)/Math.max(.01,Math.abs(q.f));q.uso=1/k;if(k<fs){fs=k;peor=q}}
    return {fs,flecha:mx,peor,estable:mx<.12}}
  const cargaTotal=n=>{const o={},w=n*.7/2/P;for(let i=0;i<=P;i++)o[i]=w*(i===0||i===P?.5:1);return o};
  function evalua(){const r=resuelve(cargaTotal(REQ.personas)),ac=B.filter(q=>!q.tab),costo=Math.round(ac.reduce((s,q)=>s+dist(q.a,q.b)*2*PF[q.k].precio,0)/10)*10+CI[cim].precio;res=Object.assign(r,{costo});if(!r.estable)res.fs=Math.min(res.fs,.2);tablero()}
  const soles=n=>'S/ '+n.toString().replace(/\B(?=(\d{3})+$)/g,' ');
  function tablero(){
    if(fase==='inspeccion'){X.medida('v','Revisado',vistos+' de 3','');return}
    X.medida('c','Costo',soles(res.costo),res.costo<=REQ.presupuesto?'ok':'mal');X.medida('f','Factor de seguridad',res.estable? res.fs.toFixed(2):'inestable',res.estable&&res.fs>=REQ.factor?'ok':'mal');X.medida('d','Deformación',res.estable?(res.flecha*1000).toFixed(0)+' mm':'—',res.estable&&res.flecha*1000<=REQ.flecha?'ok':'mal')}
  function controles(){
    if(fase==='inspeccion')return X.controles([]);
    if(fase==='ensayo')return X.controles([]);
    const L2=PF.map((p,i)=>({n:p.n,sub:'S/ '+p.precio+' el metro',on:(mirada? mirada.k:sel)===i,f:()=>{sel=i;if(mirada){mirada.k=i;mirada.EA=PF[i].EA;mirada.cap=PF[i].cap;evalua()}controles()}}));
    if(mirada)L2.push({n:'Quitar barra',f:()=>{quita(mirada);evalua();controles()}},{n:'Listo',f:()=>{mirada=null;controles()}});
    else L2.push({n:'Base: '+CI[cim].n,sub:CI[cim].precio? soles(CI[cim].precio):'sin costo',f:()=>{cim=(cim+1)%CI.length;pintaDefensa();X.avisar(CI[cim].dice);evalua();controles()}},{n:'Ensayar',main:true,f:ensayar});
    X.controles(L2)}
  function pintaDefensa(){defensa.clear();const x0=L/2+.1;if(cim===1)for(let i=0;i<34;i++){const s=.28+azar()*.34,m=X.malla(rg,MATS.roca(),x0-.6+(azar()-.5)*2.1,-6+azar()*1.5,(azar()-.5)*4.6);m.scale.set(s*1.2,s*.85,s);m.rotation.set(azar()*6,azar()*6,0);defensa.add(m)}
    if(cim===2)for(let i=0;i<6;i++){const m=X.malla(new THREE.CylinderGeometry(.22,.22,5,14),con,x0-.35+(i%2)*.9,-6.2,-1.3+Math.floor(i/2)*1.3);defensa.add(m)}if(cim===2)defensa.add(X.malla(new THREE.BoxGeometry(1.9,.6,3.8),con,x0+.1,-4.6,0));socava.visible=cim===0}
  /* ---- fases ---- */
  const puntos=D.inspeccion.map((q,i)=>{const p=[V(L/2-.4,-4.7,0),V(rajado.position.x,.3,0),V(-L/2+.1,-2.1,0)][i],cm2=[{tx:L/2-.6,ty:-3.6,tz:0,az:-.95,el:.1,d:8.5},{tx:rajado.position.x,ty:0,tz:0,az:.35,el:.75,d:7},{tx:-L/2+.6,ty:-2.2,tz:0,az:.95,el:.14,d:8.5}][i];
    const e=X.etiqueta(p,q.n,'',()=>{X.camara(cm2);X.avisar(q.dato);if(!e.v2){e.v2=1;vistos++;e.b.classList.add('visto');sfx('clue');tablero();if(vistos===3)X.controles([{n:'Diseñar el refuerzo',main:true,f:diseno}])}});return e});
  function diseno(){fase='diseno';X.sinMedidas();puntos.forEach(e=>{e.ver=false});X.objetivo(D.textos.diseno);X.camara({tx:0,ty:-1.2,tz:0,az:.16,el:.1,d:17.5,an:17.6});nm.forEach(m=>{m.visible=true});evalua();controles()}
  function ensayar(){
    if(!res.estable){X.avisar(D.textos.inestable,'mal');sfx('tense');return}
    fase='ensayo';crecidaSuperada=false;mirada=null;controles();X.objetivo(D.textos.ensayo);X.camara({tx:0,ty:-1.4,tz:0,az:.45,el:.16,d:19,an:17});ens={t:0,paso:'sube',n:0,falla:null};X.sinMedidas();nm.forEach(m=>{m.visible=false});sfx('stamp');
    if(!gente.length){
      const cuerpoGeo=new THREE.BoxGeometry(.34,.62,.19), cabezaGeo=new THREE.SphereGeometry(.13,8,6), piernaGeo=new THREE.BoxGeometry(.12,.62,.14);
      const ropa=[0x35506b,0x7a3b34,0x4a5a3c,0x6b6f78,0x2d3b52,0x8a6a3f].map(c=>new THREE.MeshStandardMaterial({color:C(c),roughness:.85}));
      const piel=new THREE.MeshStandardMaterial({color:C(0xb98260),roughness:.9}), pantalon=new THREE.MeshStandardMaterial({color:C(0x30343a),roughness:.9});
      for(let i=0;i<10;i++){const g=new THREE.Group(), torso=new THREE.Mesh(cuerpoGeo,ropa[i%ropa.length]), cabeza=new THREE.Mesh(cabezaGeo,piel), izq=new THREE.Mesh(piernaGeo,pantalon), der=new THREE.Mesh(piernaGeo,pantalon);torso.position.y=1.05;cabeza.position.y=1.52;izq.position.set(-.1,.32,0);der.position.set(.1,.32,0);g.add(torso,cabeza,izq,der);g.userData.anda=f=>{izq.rotation.x=Math.sin(f)*.35;der.rotation.x=-izq.rotation.x};g.visible=false;es.add(g);gente.push({g,x:0,z:(azar()-.5)*1.5,v:.75+azar()*.3,f:azar()*6})}
    }
    gente.forEach((p,i)=>{p.x=-L/2-2-i*.62-azar()*.3;p.g.visible=true;p.g.rotation.y=Math.PI/2})}
  function detiene(txt){ens.paso='falla';ens.tf=0;X.avisar(txt,'mal')}
  function vuelve(){X.sinMedidas();fase='diseno';ens=null;metaRio=-5.3;hundido=0;gente.forEach(p=>{p.g.visible=false});nm.forEach(m=>{m.visible=true});X.objetivo(D.textos.diseno);X.camara({tx:0,ty:-1.2,tz:0,az:.16,el:.1,d:17.5,an:17.6});evalua();controles()}
  function termina(){const A=res,ok2=A.costo<=REQ.presupuesto&&A.fs>=REQ.factor&&A.flecha*1000<=REQ.flecha&&crecidaSuperada;
    X.informe({titulo:ok2?D.textos.cumple:D.textos.observado,filas:[['Factor de seguridad',A.fs.toFixed(2),REQ.factor.toFixed(2)+' o más',A.fs>=REQ.factor?'ok':'mal'],['Costo',soles(A.costo),'hasta '+soles(REQ.presupuesto),A.costo<=REQ.presupuesto?'ok':'mal'],['Deformación',(A.flecha*1000).toFixed(0)+' mm','hasta '+REQ.flecha+' mm',A.flecha*1000<=REQ.flecha?'ok':'mal'],['Crecida del río',CI[cim].crecida,'que no mueva la base',crecidaSuperada?'ok':'mal']],lectura:CI[cim].lectura+' Los valores son del simulador y no sustituyen un diseño profesional.',resumen:D.resultado,otra:vuelve})}
  /* ---- dibujo del modelo ---- */
  const AMP=14,pos=(i,s)=>{const n=N[i],h=n.x>L/2-.1?-hundido:n.x>0?-hundido*n.x/(L/2):0,fallo=ens&&ens.paso==='falla'?Math.min(1,ens.tf)*.7*Math.max(0,1-Math.abs(n.x)/(L/2)):0;return V(n.x+n.su*AMP*.5,n.y+n.sv*AMP+h-fallo,ZP*s)};
  const nodoEn=(x,y)=>{let k=-1,d=34;N.forEach((n,i)=>{[1,-1].forEach(s=>{const p=X.pantalla(pos(i,s)),q=Math.hypot(p.x-x,p.y-y)+(s<0?6:0);if(q<d){d=q;k=i}})});return k};
  const barraEn=(x,y)=>{let k=null,d=20;B.filter(q=>!q.tab).forEach(q=>{[1,-1].forEach(s=>{const a=X.pantalla(pos(q.a,s)),b=X.pantalla(pos(q.b,s)),l=(b.x-a.x)**2+(b.y-a.y)**2,t=Math.max(.15,Math.min(.85,((x-a.x)*(b.x-a.x)+(y-a.y)*(b.y-a.y))/(l||1))),w=Math.hypot(a.x+(b.x-a.x)*t-x,a.y+(b.y-a.y)*t-y);if(w<d){d=w;k=q}})});return k};
  const gris=C(0x8d99a8),seguro=C(0x36b979),alerta=C(0xf2b83e),roto=C(0xe04431),selc=C(0xffd9a0);
  function pintaModelo(dt){
    const s=Math.min(1,dt*9);N.forEach((n,i)=>{const u=res.estable||ens? n.u:0,v=res.estable||ens? n.v:0;n.su+=(u-n.su)*s;n.sv+=(v-n.sv)*s;nm[i].position.copy(pos(i,1));const k=trazo&&trazo.a===i?1.5:trazo&&puede(trazo.a,i)?1.25+Math.sin(X.t*8)*.1:1;nm[i].scale.setScalar(k);nm[i].material.emissiveIntensity=trazo&&puede(trazo.a,i)?1.2:.4});
    B.forEach(q=>{if(q.tab)return;const r=[.055,.075,.1][q.k];q.m.forEach((m,j)=>{X.barra(m,pos(q.a,j?1:-1),pos(q.b,j?1:-1),r);const u=Math.min(1,q.uso||0);m.material.color.copy(q===mirada ? selc : fase==='ensayo' ? (q.roto ? roto : u<.55 ? seguro : alerta).clone().lerp(roto,Math.max(0,(u-.7)/.3)) : gris)});
      if(fase==='ensayo'&&!q.e)q.e=X.etiqueta(V(0,0,0),'','');if(q.e){q.e.ver=fase==='ensayo'&&u2(q)>.28;const a=pos(q.a,1),b=pos(q.b,1);q.e.v.copy(a).add(b).multiplyScalar(.5);q.e.texto(Math.round(u2(q)*100)+' %',u2(q)>1?'mal':u2(q)>1/REQ.factor?'ojo':'ok')}});
    const yT=x=>{const t=Math.max(0,Math.min(P-.001,(x+L/2)/(L/P))),i=Math.floor(t),f=t-i,fallo=ens&&ens.paso==='falla'?Math.min(1,ens.tf)*.7*Math.max(0,1-Math.abs(x)/(L/2)):0;return (N[i].sv*(1-f)+N[i+1].sv*f)*AMP-hundido*Math.max(0,x/(L/2))-fallo};
    tab.forEach(m=>{m.position.y=.02+yT(m.position.x)});largueros.forEach(q=>X.barra(q.m,pos(q.i,q.s),pos(q.i+1,q.s),.1));pasam.forEach(q=>{const a=pos(q.i,q.s),b=pos(q.i+1,q.s);a.y+=1.16;b.y+=1.16;X.barra(q.m,a,b,.035)});postes.forEach(q=>{q.m.position.set(q.x,.5+yT(q.x),ZP*q.s)});return yT}
  const u2=q=>q.uso||0;
  X.camara({tx:0,ty:-1.6,tz:0,az:.5,el:.22,d:25,an:22,min:6,max:40,elMin:.02},true);diseno();
  return {
    paso(dt,t){
      nivelRio+=(metaRio-nivelRio)*Math.min(1,dt*.7);agua.position.y=nivelRio;const p=ag.attributes.position;if(!X.calm){for(let i=0;i<p.count;i++)p.setY(i,Math.sin(p.getX(i)*.9+t*1.3)*.05+Math.sin(p.getZ(i)*.7+t*2.1)*.06);p.needsUpdate=true;ag.computeVertexNormals()}
      agua.material.color.lerp(C(metaRio>-5?0x7d6850:0x6f7f74),Math.min(1,dt));
      const yT=pintaModelo(dt);
      if(trazo){guia.visible=true;const a=pos(trazo.a,1);let b=trazo.p;if(trazo.s>=0&&trazo.s!==trazo.a)b=pos(trazo.s,1);X.barra(guia,a,b,.05)}else guia.visible=false;
      if(!ens)return;ens.t+=dt;let en=0;
      gente.forEach((q,i)=>{const fr=ens.paso==='falla';let v=fr||ens.paso==='rio'?0:ens.paso==='sale'?q.v*1.5:q.v;const lim=L/2-1.1-i*.53;if(ens.paso==='sube'&&q.x>lim)v=0;q.x+=v*dt*1.0;q.f+=v*dt*6.4;const dentro=q.x>-L/2&&q.x<L/2;if(dentro)en++;q.g.position.set(q.x,(dentro?.06+yT(q.x):-.1),q.z);q.g.userData.anda(v? q.f:0)});
      const n=ens.paso==='sube'||ens.paso==='sale'?Math.round(en/gente.length*REQ.personas):REQ.personas;ens.n=n;
      if(ens.paso!=='falla'){const r=resuelve(cargaTotal(n));res.estable=true;res.flechaV=r.flecha;X.medida('n','Personas en el puente',String(n),'');X.medida('f','Factor de seguridad',r.fs>9?'9+':r.fs.toFixed(2),r.fs>=REQ.factor?'ok':r.fs>=1?'ojo':'mal');X.medida('d','Deformación',(r.flecha*1000).toFixed(0)+' mm',r.flecha*1000<=REQ.flecha?'ok':'ojo');
        if(r.fs<1){r.peor.roto=1;r.peor.uso=1.2;detiene(r.peor.tab?D.textos.fallaTab:D.textos.fallaBarra)}}
      if(ens.paso==='sube'&&en===gente.length){ens.paso='carga';ens.tc=0;X.avisar(D.textos.lleno)}
      else if(ens.paso==='carga'&&(ens.tc+=dt)>6.6){ens.paso='rio';ens.tc=0;metaRio=-3.1;X.avisar(D.textos.crecida);X.camara({tx:L/2-3,ty:-2.4,az:-.35,el:.12,d:15})}
      else if(ens.paso==='rio'&&(ens.tc+=dt)>3.4){if(cim===0){hundido=Math.min(.55,hundido+dt*.3);if(hundido>.5)detiene(D.textos.fallaBase)}else if(ens.tc>4.6){crecidaSuperada=true;ens.paso='sale';ens.tc=0;metaRio=-5.3;X.camara({tx:0,ty:-1.4,az:.45,el:.2,d:21,an:17})}}
      else if(ens.paso==='sale'&&(ens.tc+=dt)>3.6){B.forEach(q=>{q.roto=0});evalua();termina();ens.paso='fin'}
      else if(ens.paso==='falla'&&(ens.tf+=dt)>4.6){B.forEach(q=>{q.roto=0});evalua();termina();ens.paso='fin'}
    },
    baja(x,y){if(fase!=='diseno')return false;const k=nodoEn(x,y);if(k<0)return false;trazo={a:k,s:-1,p:pos(k,1)};sfx('pop');return true},
    arrastra(x,y){if(!trazo)return;const k=nodoEn(x,y);trazo.s=k>=0&&puede(trazo.a,k)?k:-1;const r=X.rayo(x,y).ray,t=(ZP-r.origin.z)/r.direction.z;if(t>0)trazo.p=r.at(t,V(0,0,0))},
    suelta(x,y){if(!trazo)return;const a=trazo.a,k=nodoEn(x,y);trazo=null;if(k<0||k===a)return;if(hay(a,k)){mirada=hay(a,k).tab? null:hay(a,k);controles();return}if(!puede(a,k)){X.avisar(N[a].fijo&&N[k].fijo?D.textos.fijos:D.textos.larga);return}pon(a,k,sel);sfx('stamp');evalua();controles()},
    toca(x,y){if(fase!=='diseno')return;mirada=barraEn(x,y);controles();if(mirada)X.avisar(PF[mirada.k].n+': soporta '+PF[mirada.k].cap+' kN. Trabaja al '+Math.round(u2(mirada)*100)+' %.')},
    auto(){
      if(fase==='inspeccion'){const e=puntos.find(q=>!q.v2);return e?()=>e.b.click():diseno}
      if(fase!=='diseno')return null;const b=i=>P+1+i,S=[];for(let i=0;i<P;i++)S.push([i,b(i),1],[b(i),i+1,1]);for(let i=0;i<P-1;i++)S.push([b(i),b(i+1),1]);
      const f=S.find(q=>!hay(q[0],q[1]));if(f)return ()=>{pon(f[0],f[1],f[2]);sfx('stamp');evalua();controles()};
      const ex=B.find(q=>!q.tab&&!S.some(s=>(s[0]===q.a&&s[1]===q.b)||(s[0]===q.b&&s[1]===q.a)));if(ex)return ()=>{quita(ex);evalua();controles()};
      const mal=B.find(q=>!q.tab&&q.k!==1);if(mal)return ()=>{mal.k=1;mal.EA=PF[1].EA;mal.cap=PF[1].cap;evalua();controles()};
      if(cim!==2)return ()=>{cim=2;pintaDefensa();evalua();controles()};return ensayar}
  };
});
