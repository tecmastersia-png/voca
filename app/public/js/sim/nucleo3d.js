/* ---------- núcleo de simuladores 3D: usa el mismo lienzo y el mismo renderizador del mundo ----------
   registrarSim('nombre',(X,D)=>sim)   D = practicas.json → caso → sim
   sim.paso(dt,t)            lógica por cuadro
   sim.toca(x,y,ev)          toque corto en pantalla (píxeles)
   sim.baja(x,y) → true      si devuelve true, el arrastre es del simulador y no gira la cámara
   sim.arrastra(x,y) / sim.suelta(x,y)
   sim.auto()                siguiente acción útil (función) o null: la usan «Ver un paso» y las pruebas
   Terminar: X.informe({titulo,filas:[[dato,valor,requisito,estado]],lectura,resumen}) */
const SIMS={};
function registrarSim(n,f){SIMS[n]=f}
let simActual=null;
/* texturas hechas por código: nada se descarga */
const TEX={};
function textura(clave,tam,rep,pinta){
  if(TEX[clave])return TEX[clave];
  const c=document.createElement('canvas');c.width=c.height=tam;pinta(c.getContext('2d'),tam);
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return TEX[clave]=t;
}
const ruidoTex=(clave,base,puntos,rep)=>textura(clave,256,rep||1,(g,n)=>{
  g.fillStyle=base;g.fillRect(0,0,n,n);let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<5200;i++){g.globalAlpha=.05+r()*.14;g.fillStyle=puntos[i%puntos.length];const a=1+r()*3.4;g.fillRect(r()*n,r()*n,a,a)}
  for(let i=0;i<26;i++){g.globalAlpha=.05;g.fillStyle=puntos[i%puntos.length];g.beginPath();g.arc(r()*n,r()*n,10+r()*36,0,7);g.fill()}});
const MATS={
  concreto:()=>new THREE.MeshStandardMaterial({map:ruidoTex('concreto','#9a9a96',['#6d6d69','#b9b9b3','#84847e'],2),roughness:.92}),
  madera:()=>new THREE.MeshStandardMaterial({map:textura('madera',256,1,(g,n)=>{g.fillStyle='#7a5a3c';g.fillRect(0,0,n,n);let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<150;i++){g.globalAlpha=.12+r()*.2;g.strokeStyle=['#4d3622','#9b7650','#5f452c'][i%3];g.lineWidth=.6+r()*1.6;const y=r()*n;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(n*.3,y+r()*8-4,n*.7,y+r()*8-4,n,y);g.stroke()}}),roughness:.85}),
  acero:c=>new THREE.MeshStandardMaterial({color:C(c||0x8d99a8),roughness:.42,metalness:.55}),
  tierra:()=>new THREE.MeshStandardMaterial({map:ruidoTex('tierra','#6d5540',['#4c3a2a','#8a7052','#5c4835'],6),roughness:1}),
  pasto:()=>new THREE.MeshStandardMaterial({map:ruidoTex('pasto','#5d6f3f',['#42522b','#7d8a52','#4f6136','#8a8556'],10),roughness:1}),
  roca:()=>new THREE.MeshStandardMaterial({map:ruidoTex('roca','#74706a',['#4f4b46','#98938a','#615c55'],2),roughness:1,flatShading:true})
};
/* figura humana con proporción adulta, sin rasgos de caricatura. Pies en y=0, mira hacia +z.
   o:{ropa,pant,piel,pelo,alto,cabello:'corto|largo|mono|rapado',bata,chaleco,delantal,casco,lentes,detalle:true para primeros planos}
   userData: anda(fase), sienta(), acuesta(), brazo('I'|'D',hombroX,hombroZ,codo), mira(y,x), gesto('neutro|alivio|malestar|habla',t) */
function figura(o){
  o=Object.assign({ropa:0x35506b,pant:0x2a2f38,piel:0xb98260,pelo:0x1c1613,alto:1.7,cabello:'corto'},o);
  const g=new THREE.Group(),k=o.alto/1.7,m=(c,r)=>new THREE.MeshStandardMaterial({color:C(c),roughness:r||.8}),nd=o.detalle?20:o.bajo?7:12,nl=o.bajo?6:10;
  const ro=m(o.bata?0xeef1f2:o.ropa),pa=m(o.pant),pi=m(o.piel,.62),pe=m(o.pelo,.9),T=new THREE.Group();g.add(T);
  const M=(geo,ma,x,y,z,p)=>{const q=new THREE.Mesh(geo,ma);q.position.set(x,y,z);q.castShadow=true;(p||T).add(q);return q};
  const tor=M(new THREE.CylinderGeometry(.195,.148,.5,nd),ro,0,1.18,0);tor.scale.z=.62;M(new THREE.SphereGeometry(.196,nd,8),ro,0,1.42,0).scale.set(1.06,.42,.62);
  if(o.bata){const f=M(new THREE.CylinderGeometry(.16,.21,.42,nd,1,true),ro,0,.82,0);f.scale.z=.7;f.material.side=THREE.DoubleSide;M(new THREE.BoxGeometry(.12,.26,.02),m(o.ropa),0,1.32,.115)}
  if(o.chaleco){const q=M(new THREE.CylinderGeometry(.205,.16,.44,nd),m(o.chaleco),0,1.2,0);q.scale.z=.64;const b=M(new THREE.CylinderGeometry(.2,.197,.05,nd),m(0xe6e6dc,.35),0,1.22,0);b.scale.z=.66}
  if(o.delantal){const q=M(new THREE.CylinderGeometry(.2,.21,.72,nd,1,true,-1.1,2.2),m(o.delantal),0,1.0,.012);q.scale.z=.66;q.material.side=THREE.DoubleSide}
  M(new THREE.CylinderGeometry(.148,.152,.16,nd),pa,0,.88,0).scale.z=.68;M(new THREE.CylinderGeometry(.05,.058,.11,12),pi,0,1.5,0);
  const ca=new THREE.Group();ca.position.set(0,1.535,0);T.add(ca);const H=(geo,ma,x,y,z)=>M(geo,ma,x,y,z,ca);
  const cr=H(new THREE.SphereGeometry(.106,nd+4,nd),pi,0,.095,.004);cr.scale.set(.87,1.16,1);H(new THREE.SphereGeometry(.07,nd,10),pi,0,.028,.03).scale.set(.95,.8,.9);
  [-1,1].forEach(q=>{H(new THREE.SphereGeometry(.024,8,8),pi,q*.093,.085,-.005).scale.set(.5,1.1,.8)});
  H(new THREE.ConeGeometry(.016,.05,8),pi,0,.085,.112).rotation.x=-.35;
  const ojo=[],ceja=[];let boca=null;
  if(o.detalle){[-1,1].forEach(q=>{const b=H(new THREE.SphereGeometry(.0135,12,10),m(0xf4f1ea,.3),q*.035,.108,.094);b.scale.set(1.15,.72,.5);const n=H(new THREE.SphereGeometry(.0075,10,8),m(0x2a1c14,.2),q*.035,.108,.1005);n.scale.z=.5;ojo.push(b,n);const c=H(new THREE.BoxGeometry(.032,.0055,.008),pe,q*.036,.131,.099);c.rotation.z=-q*.08;ceja.push(c)});boca=H(new THREE.BoxGeometry(.04,.005,.006),m(0x8a4a42,.6),0,.045,.094)}
  else [-1,1].forEach(q=>{H(new THREE.SphereGeometry(.009,8,6),m(0x1f1713,.4),q*.035,.106,.099)});
  const pl=H(new THREE.SphereGeometry(.113,nd+2,nd,0,6.3,0,o.cabello==='rapado'?1.35:1.56),pe,0,.102,-.01);pl.scale.set(.93,1.1,1.03);pl.rotation.x=-.3;
  if(o.cabello==='largo'){const q=H(new THREE.CylinderGeometry(.1,.085,.26,nd,1,false),pe,0,-.015,-.055);q.scale.z=.55}if(o.cabello==='mono')H(new THREE.SphereGeometry(.05,12,10),pe,0,.17,-.105);
  if(o.casco){const q=H(new THREE.SphereGeometry(.128,18,10,0,6.3,0,1.57),m(o.casco,.35),0,.125,0);q.scale.set(1,.92,1.1);H(new THREE.CylinderGeometry(.135,.135,.012,18),m(o.casco,.35),0,.125,.02).scale.z=1.15}
  if(o.lentes)[-1,1].forEach(q=>{const l=new THREE.Mesh(new THREE.TorusGeometry(.021,.0025,6,16),m(0x22262b,.3));l.position.set(q*.035,.108,.108);ca.add(l)});
  const miembro=(x,y,l1,l2,r,ma,mb,p0)=>{const p=new THREE.Group();p.position.set(x,y,0);const a=new THREE.Mesh(new THREE.CylinderGeometry(r,r*.82,l1,nl),ma);a.position.y=-l1/2;a.castShadow=true;const c=new THREE.Group();c.position.y=-l1;const jn=new THREE.Mesh(new THREE.SphereGeometry(r*.9,nl,nl-2),ma);c.add(jn);const b=new THREE.Mesh(new THREE.CylinderGeometry(r*.8,r*.6,l2,nl),mb);b.position.y=-l2/2;b.castShadow=true;c.add(b);p.add(a,c);p.userData.c=c;p0.add(p);return p};
  const pI=miembro(-.085,.82,.4,.4,.08,pa,pa,g),pD=miembro(.085,.82,.4,.4,.08,pa,pa,g),bI=miembro(-.212,1.415,.28,.25,.052,ro,o.bata?ro:pi,T),bD=miembro(.212,1.415,.28,.25,.052,ro,o.bata?ro:pi,T);[bI,bD].forEach(b=>{const q=new THREE.Mesh(new THREE.SphereGeometry(.062,nl,nl-2),ro);q.castShadow=true;b.add(q)});
  [pI,pD].forEach(p=>{const z=new THREE.Mesh(new THREE.BoxGeometry(.09,.07,.24),m(0x22242a));z.position.set(0,-.385,.05);z.castShadow=true;p.userData.c.add(z)});
  [bI,bD].forEach(p=>{const z=new THREE.Mesh(new THREE.SphereGeometry(.037,nl,nl-2),pi);z.scale.set(.75,1.35,.55);z.position.y=-.285;z.castShadow=true;p.userData.c.add(z);p.userData.mano=z});
  bI.rotation.z=-.1;bD.rotation.z=.1;g.scale.setScalar(k);
  const U=g.userData={T,pI,pD,bI,bD,ca,boca,
    anda(f){const s=Math.sin(f),c=Math.cos(f);pI.rotation.x=s*.5;pD.rotation.x=-s*.5;pI.userData.c.rotation.x=Math.max(0,c)*.7;pD.userData.c.rotation.x=Math.max(0,-c)*.7;bI.rotation.x=-s*.4;bD.rotation.x=s*.4;bI.userData.c.rotation.x=bD.userData.c.rotation.x=-.3},
    quieto(t){T.scale.y=1+Math.sin((t||0)*1.7)*.004;pI.rotation.x=pD.rotation.x=0;pI.userData.c.rotation.x=pD.userData.c.rotation.x=0},
    sienta(){pI.rotation.x=pD.rotation.x=-1.5;pI.userData.c.rotation.x=pD.userData.c.rotation.x=1.5;bI.rotation.x=bD.rotation.x=-.5;bI.userData.c.rotation.x=bD.userData.c.rotation.x=-.75;g.position.y-=.36*k},
    acuesta(){g.rotation.x=-Math.PI/2},
    brazo(l,x,z,codo){const p=l==='I'?bI:bD;p.rotation.x=x;p.rotation.z=(l==='I'?-1:1)*(z==null?.1:z);p.userData.c.rotation.x=codo==null?-.2:codo},
    mira(y,x){ca.rotation.y=y||0;ca.rotation.x=x||0},
    gesto(n,t){if(!boca)return;const q=n==='habla'?Math.abs(Math.sin((t||0)*9)):0;boca.scale.set(n==='alivio'?1.2:1,1+q*3.2,1);ceja.forEach((c,i)=>{c.rotation.z=(i?-1:1)*(n==='malestar'?.28:n==='alivio'?.04:.08)});const b=((t||0)%4.1)>3.98;ojo.forEach(e=>{e.visible=!b})}};
  return g;
}
function copaGeo(k){const g=new THREE.SphereGeometry(1,16,12),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),n=1+.16*Math.sin(x*7+k)*Math.sin(y*6+k*2)+.1*Math.sin(z*13+x*9)+.06*Math.sin(y*21+k);p.setXYZ(i,x*n,y*n,z*n)}g.computeVertexNormals();return g}
function crearSim(D,api){
  const E=document.createElement('section');E.className='sim';E.setAttribute('aria-label',D.titulo);
  E.innerHTML='<div class="sim-vin" aria-hidden="true"></div><header class="sim-cab"><div><small>Simulador</small><h1></h1><p class="sim-obj"></p></div><div class="sim-acc"><button type="button" data-k="guia" class="ico" aria-label="Cómo se juega" title="Cómo se juega">?</button><button type="button" data-k="eko" class="ico eko" aria-label="Pregúntale a Eko cómo jugar" title="Pregúntale a Eko">Eko</button><button type="button" data-k="paso">Ver un paso</button><button type="button" data-k="salir">Saltar</button></div></header><div class="sim-etq" aria-hidden="true"></div><p class="sim-aviso" role="status" aria-live="polite"></p><footer class="sim-pie"><div class="sim-med"></div><div class="sim-ctl"></div></footer>';
  E.querySelector('h1').textContent=D.titulo;document.body.append(E);document.body.classList.add('en-sim');
  const es=new THREE.Scene(),cm=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,.1,600),gl=$('#gl'),obs=[],me2={};
  const O={az:.5,el:.28,d:24,tx:0,ty:0,tz:0,an:0,min:8,max:46,elMin:-.05,elMax:1.2},meta=Object.assign({},O);
  let G=null,t=0,muerto=false,fin=false,ant=null,pid=null,mueve=0,mio=false,dedos=new Map(),pin=0,avT=0,etqs=[],tomas=[],marcas=[],tom=null,agarre=null,pan=null;const pues=[];
  const X={escena:es,cam:cm,orbita:meta,calm,get t(){return t},
    objetivo(s){E.querySelector('.sim-obj').textContent=s},
    avisar(s,tipo){const a=E.querySelector('.sim-aviso');a.textContent=s;/* con «Voz sí» se dice en voz alta lo que pasa y lo que dice cada persona */if(typeof say==='function'&&auto&&touched&&!mudo&&!E.querySelector('.sim-guia'))say(String(s).replace(/[«»]/g,''));a.dataset.tipo=tipo||'';a.classList.add('on');a.classList.remove('pum');void a.offsetWidth;if(tipo)a.classList.add('pum');avT=tipo==='mal'?6:4.2;if(tipo==='mal')sfx('tense')},
    /* indicador vivo: estado 'ok' | 'mal' | 'ojo' | '' */
    medida(k,nombre,valor,estado){let m=me2[k];if(!m){m=me2[k]=document.createElement('div');m.className='sim-m';m.innerHTML='<span></span><b></b><i></i>';m.children[0].textContent=nombre;E.querySelector('.sim-med').append(m)}if(m.children[1].textContent!==valor)m.children[1].textContent=valor;m.dataset.e=estado||'';m.children[2].textContent=estado==='ok'?'✓':estado==='mal'?'✕':estado==='ojo'?'!':''},
    sinMedidas(){Object.keys(me2).forEach(k=>{me2[k].remove();delete me2[k]})},
    /* fila de controles: [{n:'texto',f:()=>{},on:bool,main:bool,off:bool,sub:'detalle'}] */
    controles(L){const c=E.querySelector('.sim-ctl');c.replaceChildren();L.forEach(q=>{if(!q)return;const b=document.createElement('button');b.type='button';b.className=q.main?'main':'';const n=document.createElement('span');n.textContent=q.n;b.append(n);if(q.sub){const s=document.createElement('small');s.textContent=q.sub;b.append(s)}if(q.on!=null)b.setAttribute('aria-pressed',!!q.on);b.disabled=!!q.off;b.onclick=()=>{sfx('pop');q.f()};c.append(b)})},
    /* panel propio dentro del pie, encima de los botones */
    panel(n){E.querySelector('.sim-pie').append(n);E.classList.add('con-panel');pan=n;return n},
    /* etiqueta anclada a un punto 3D; devuelve {v:Vector3,texto(s,estado),quita()} */
    etiqueta(v,s,clase,f){const b=document.createElement(f?'button':'span');b.className='sim-e '+(clase||'');b.textContent=s;if(f){b.type='button';b.onclick=f}E.querySelector('.sim-etq').append(b);if(f)E.querySelector('.sim-etq').removeAttribute('aria-hidden');const o={v,b,ver:true,texto(x,k){if(b.textContent!==x)b.textContent=x;if(k!=null)b.dataset.e=k},quita(){b.remove();etqs=etqs.filter(z=>z!==o)}};etqs.push(o);return o},
    pantalla(v){const p=v.clone().project(cm);return {x:(p.x*.5+.5)*innerWidth,y:(-.5*p.y+.5)*innerHeight,z:p.z}},
    rayo(x,y){const r=new THREE.Raycaster();r.setFromCamera(new THREE.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),cm);return r},
    elige(x,y,L){const h=X.rayo(x,y).intersectObjects(L,true)[0];return h||null},
    /* o: {tx,ty,tz,az,el,d,an}; an = ancho en metros que debe caber en pantalla */
    camara(o,ya){if(o.pv&&innerWidth/innerHeight<.8)o=Object.assign({},o,o.pv);if(o.d){meta.an=0;meta.d0=o.d}Object.assign(meta,o);if(ya)Object.assign(O,meta)},
    malla(g,m,x,y,z){const o=new THREE.Mesh(g,m);o.position.set(x||0,y||0,z||0);o.castShadow=o.receiveShadow=true;return o},
    /* barra entre dos puntos */
    barra(m,a,b,r){m.position.copy(a).add(b).multiplyScalar(.5);m.scale.set(r,a.distanceTo(b),r);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize())},
    /* punto del rayo sobre un plano horizontal (y) o null */
    enPlano(x,y,alt){const r=X.rayo(x,y).ray,t=((alt||0)-r.origin.y)/r.direction.y;return t>0?r.at(t,new THREE.Vector3()):null},
    /* punto sobre un plano frente a la cámara que pasa por v */
    enFrente(x,y,v){const p=new THREE.Plane().setFromNormalAndCoplanarPoint(cm.getWorldDirection(new THREE.Vector3()).negate(),v);return X.rayo(x,y).ray.intersectPlane(p,new THREE.Vector3())},
    /* objeto tocable más cercano en pantalla: L=[{p:Vector3,...}], radio en píxeles */
    cerca(x,y,L,radio){let k=null,d=radio||34;L.forEach(q=>{const a=X.pantalla(q.p);if(a.z>1)return;const w=Math.hypot(a.x-x,a.y-y);if(w<d){d=w;k=q}});return k},
    caja(w,h,d,m,x,y,z,r){return X.malla(rbox(w,h,d,r==null?Math.min(w,h,d)*.12:r),typeof m==='number'?new THREE.MeshStandardMaterial({color:C(m),roughness:.75}):m,x,y,z)},
    cil(a,b,h,m,x,y,z,n){return X.malla(new THREE.CylinderGeometry(a,b,h,n||20),typeof m==='number'?new THREE.MeshStandardMaterial({color:C(m),roughness:.6}):m,x,y,z)},
    /* habitación abierta por delante (+z). o:{w,d,h,piso:material,muro:color,zocalo:color,ventanas:[{x,y,w,h}]} en la pared del fondo */
    sala(o){o=Object.assign({w:8,d:6,h:3,muro:0xd9d5cc,zocalo:0x8f9aa0,ventanas:[]},o);const g=new THREE.Group(),mu=new THREE.MeshStandardMaterial({color:C(o.muro),map:ruidoTex('muro','#efefef',['#dcdcdc','#ffffff','#e4e4e4'],2),roughness:.95});
      const p=X.malla(new THREE.PlaneGeometry(o.w,o.d),o.piso||new THREE.MeshStandardMaterial({color:C(0xb8b2a6),map:textura('loseta',256,o.w/2,(q,n)=>{q.fillStyle='#e9e6df';q.fillRect(0,0,n,n);q.strokeStyle='#b9b4a8';q.lineWidth=3;q.strokeRect(0,0,n/2,n/2);q.strokeRect(n/2,n/2,n/2,n/2);q.strokeRect(0,0,n,n)}),roughness:.5}));p.rotation.x=-Math.PI/2;p.castShadow=false;g.add(p);
      const f=X.malla(new THREE.BoxGeometry(o.w,o.h,.12),mu,0,o.h/2,-o.d/2);const a=X.malla(new THREE.BoxGeometry(.12,o.h,o.d),mu,-o.w/2,o.h/2,0),b=X.malla(new THREE.BoxGeometry(.12,o.h,o.d),mu,o.w/2,o.h/2,0);g.add(f,a,b);[[o.w,.12,.16,0,-o.d/2+.07],[.16,.12,o.d,-o.w/2+.07,0],[.16,.12,o.d,o.w/2-.07,0]].forEach(q=>g.add(X.malla(new THREE.BoxGeometry(q[0],q[1],q[2]),new THREE.MeshStandardMaterial({color:C(o.zocalo),roughness:.7}),q[3],.06,q[4])));
      o.ventanas.forEach(v=>{const c=new THREE.Mesh(new THREE.PlaneGeometry(v.w,v.h),new THREE.MeshBasicMaterial({color:C(0xdfeaf2)}));c.position.set(v.x,v.y,-o.d/2+.07);g.add(c);[[v.w+.12,.07,0,v.h/2],[v.w+.12,.07,0,-v.h/2],[.07,v.h,-v.w/2,0],[.07,v.h,v.w/2,0],[.04,v.h,0,0]].forEach(q=>g.add(X.malla(new THREE.BoxGeometry(q[0],q[1],.08),new THREE.MeshStandardMaterial({color:C(0x8d949a),roughness:.5}),v.x+q[2],v.y+q[3],-o.d/2+.09)))});
      es.add(g);return g},
    /* pantalla o cartel con dibujo propio: f(ctx,ancho,alto) ; devuelve {malla,pinta()} */
    lamina(w,h,px,f,x,y,z,brilla){const c=document.createElement('canvas');c.width=px;c.height=Math.round(px*h/w);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),brilla?new THREE.MeshBasicMaterial({map:t,toneMapped:false}):new THREE.MeshStandardMaterial({map:t,roughness:.8}));m.position.set(x||0,y||0,z||0);const o={malla:m,pinta(){f(c.getContext('2d'),c.width,c.height);t.needsUpdate=true}};o.pinta();es.add(m);return o},
    /* objeto que se toma con el dedo. q:{alt:altura del plano | frente:true, radio, alza, si:()=>bool, toma(), mueve(p), suelta(p)} */
    tomable(o,q){const e=Object.assign({o,alt:0,radio:36,alza:.12,dy:0},q);tomas.push(e);return e},
    sinTomables(){tomas.length=0},
    /* marca en el piso que late si on */
    marca(x,z,rad,col,y){const m=new THREE.Mesh(new THREE.RingGeometry(rad*.86,rad,40),new THREE.MeshBasicMaterial({color:C(col||0xe9a23b),transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,(y||0)+.03,z);es.add(m);m.userData.late=true;marcas.push(m);return m},
    /* desplaza o:{x,z} hacia (x,z) a v m/s; true si llegó */
    hacia(o,x,z,v,dt){const dx=x-o.x,dz=z-o.z,d=Math.hypot(dx,dz);if(d<v*dt+.02){o.x=x;o.z=z;return true}o.x+=dx/d*v*dt;o.z+=dz/d*v*dt;o.a=Math.atan2(dx,dz);return false},
    /* árboles con copa irregular: L=[[x,z,alto,y?],...] */
    arboles(L,col){const T=new THREE.CylinderGeometry(.09,.17,1,7),ma=new THREE.MeshStandardMaterial({color:C(0x8d7a66),roughness:1}),mt=new THREE.InstancedMesh(T,ma,L.length),o=new THREE.Object3D();L.forEach((q,i)=>{o.position.set(q[0],(q[3]||0)+q[2]*.3,q[1]);o.rotation.set(0,0,0);o.scale.set(1,q[2]*.62,1);o.updateMatrix();mt.setMatrixAt(i,o.matrix)});mt.castShadow=true;mt.frustumCulled=false;es.add(mt);
      (col||[0x56694a,0x677c58,0x4a5d42]).forEach((k,j)=>{const g=copaGeo(j),m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:C(k),map:ruidoTex('hoja','#c9c9c9',['#8f8f8f','#ffffff','#a8a8a8','#6f6f6f'],3),roughness:1}),L.length);L.forEach((q,i)=>{const w=q[2]*(.25-.03*j);o.position.set(q[0]+Math.sin(i+j*2)*.35,(q[3]||0)+q[2]*(.58+j*.15),q[1]+Math.cos(i*2+j)*.35);o.rotation.set(0,i+j,0);o.scale.set(w,w*.9,w);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;es.add(m)})},
    /* multitud que camina: pocas llamadas de dibujo. pon(i,x,y,z,ang,fase,alto,ver) y luego listo() */
    multitud(n,pal){pal=pal||[[0x35506b,0x2a2f38,0xb98260],[0x7a3b34,0x3a3a44,0xd0a078],[0x4a5a3c,0x2b303a,0x8a5a3e],[0x8a6a3f,0x303640,0xc08a64]];
      const var2=pal.map((c,k)=>[0,1].map(q=>{const f=figura({ropa:c[0],pant:c[1],piel:c[2],cabello:k%2?'largo':'corto',pelo:0x1c1613,bajo:true});f.userData.anda(q?Math.PI*1.5:Math.PI/2);const b=bake(f).children[0];f.traverse(z=>{if(z.material)z.material.dispose();if(z.geometry)z.geometry.dispose()});const m=new THREE.InstancedMesh(b.geometry,b.material,Math.ceil(n/pal.length));m.castShadow=true;m.frustumCulled=false;es.add(m);return m})),o=new THREE.Object3D();
      const ct=var2.map(()=>[0,0]);var2.forEach(v=>v.forEach(m=>{m.count=0}));return {pon(i,x,y,z,ang,fase,alto,ver){if(ver===false)return;const k=i%pal.length,c=Math.sin(fase)>0?1:0,j=ct[k][c]++;o.position.set(x,y+Math.abs(Math.sin(fase))*.03,z);o.rotation.set(0,ang,0);o.scale.setScalar((alto||1.7)/1.7);o.updateMatrix();var2[k][c].setMatrixAt(j,o.matrix)},listo(){var2.forEach((v,k)=>v.forEach((m,c)=>{m.count=ct[k][c];ct[k][c]=0;m.instanceMatrix.needsUpdate=true}))},vacia(){this.listo()}}},
    sol(col,int,pos,cielo,suelo,amb){const s=new THREE.DirectionalLight(col,int);s.position.set(...pos);s.castShadow=nivel<2;s.shadow.mapSize.setScalar(small()||nivel?1024:2048);Object.assign(s.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:90});s.shadow.bias=-.0005;s.shadow.normalBias=.04;es.add(s,s.target,new THREE.HemisphereLight(cielo,suelo,amb));return s},
    cielo(a,b,c){const m=new THREE.Mesh(new THREE.SphereGeometry(280,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:C(a)},b:{value:C(b)},c:{value:C(c)}},vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b,c;varying vec3 d;void main(){float h=max(0.,d.y);vec3 k=mix(c,b,smoothstep(0.,.16,h));k=mix(k,a,smoothstep(.1,.7,h));gl_FragColor=vec4(pow(k,vec3(.4545)),1.);}'}));es.add(m);return m},
    informe(I){if(fin)return;fin=true;sfx('win');E.classList.add('con-inf');const d=document.createElement('div');d.className='sim-inf';const mal=I.filas.some(f=>f[3]==='mal'),ojo=I.filas.some(f=>f[3]==='ojo'),est=mal?0:ojo?2:3;d.innerHTML='<div class="sim-est" role="img" aria-label="'+(est?est+' de 3 estrellas':'Todavía sin estrellas')+'">'+[0,1,2].map(i=>'<i class="'+(i<est?'si':'')+'" style="--d:'+(i*.22+.15)+'s"><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5L2.5 9.4l6.6-.8z"/></svg></i>').join('')+'<b>'+(est===3?'¡Perfecto!':est===2?'¡Lo lograste!':'Casi: ajusta y prueba otra vez')+'</b></div><small>Informe del simulador</small><h2></h2><table><thead><tr><th>Dato</th><th>Tu resultado</th><th>Se pedía</th></tr></thead><tbody></tbody></table><p></p><div><button type="button" data-k="otra">Probar otra solución</button><button type="button" class="main" data-k="fin">Continuar</button></div>';
      d.querySelector('h2').textContent=I.titulo;d.querySelector('p').textContent=I.lectura;I.filas.forEach(f=>{const r=document.createElement('tr');r.dataset.e=f[3]||'';f.slice(0,3).forEach(x=>{const c=document.createElement('td');c.textContent=x;r.append(c)});d.querySelector('tbody').append(r)});
      d.querySelector('[data-k=otra]').onclick=()=>{d.remove();fin=false;E.classList.remove('con-inf');I.otra&&I.otra()};d.querySelector('[data-k=fin]').onclick=()=>{const l=!I.filas.some(f=>f[3]==='mal');api.fin(I.resumen||D.resultado,l,l?X.foto(I.titulo):null)};E.append(d);d.querySelector('[data-k=fin]').focus({preventScroll:true})},
    get terminado(){return fin}
  };
  const pos=e=>[e.clientX,e.clientY];
  const tomaEn=(x,y)=>{let k=null,d=1e9;tomas.forEach(e=>{if(e.si&&!e.si())return;const v=new THREE.Vector3();e.o.getWorldPosition(v);v.y+=e.dy;const a=X.pantalla(v);if(a.z>1)return;const w=Math.hypot(a.x-x,a.y-y);if(w<e.radio&&w<d){d=w;k=e}});return k};
  const lugar=(e,x,y)=>e.frente?X.enFrente(x,y,e.v0):X.enPlano(x,y,e.alt);
  const bajaT=(x,y)=>{const e=tomaEn(x,y);if(!e)return false;tom=e;e.v0=e.o.position.clone();const p=lugar(e,x,y);agarre=p&&!e.frente?e.o.position.clone().sub(p).setY(0):new THREE.Vector3();if(agarre.length()>1.2)agarre.set(0,0,0);sfx('pop');e.toma&&e.toma();return true};
  const mueveT=(x,y)=>{const p=lugar(tom,x,y);if(!p)return;p.add(agarre);if(tom.frente)tom.o.position.copy(p);else tom.o.position.set(p.x,tom.alt+tom.alza,p.z);tom.mueve&&tom.mueve(tom.o.position)};
  const sueltaT=()=>{const e=tom;tom=null;if(!e.frente)e.o.position.y=e.alt;e.suelta&&e.suelta(e.o.position.clone(),e)};
  X.pistas=()=>tomas;
  const ev={
    pointerdown(e){dedos.set(e.pointerId,pos(e));if(dedos.size===2){const p=[...dedos.values()];pin=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]);if(tom)sueltaT();else if(mio&&G.suelta)G.suelta(-99,-99);mio=false;pid=null;return}pid=e.pointerId;ant=pos(e);mueve=0;try{gl.setPointerCapture(pid)}catch(_){}mio=!!(!fin&&G&&(bajaT(...ant)||(G.baja&&G.baja(...ant,e))))},
    pointermove(e){if(!dedos.has(e.pointerId)){return}dedos.set(e.pointerId,pos(e));if(dedos.size===2){const p=[...dedos.values()],n=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]);if(pin)meta.d=Math.max(meta.min,Math.min(meta.max,meta.d*pin/n));pin=n;return}if(e.pointerId!==pid)return;const p=pos(e),dx=p[0]-ant[0],dy=p[1]-ant[1];mueve+=Math.abs(dx)+Math.abs(dy);ant=p;if(tom)mueveT(...p);else if(mio)G.arrastra&&G.arrastra(...p);else{meta.az-=dx*.006;meta.el=Math.max(meta.elMin,Math.min(meta.elMax,meta.el+dy*.005))}},
    pointerup(e){dedos.delete(e.pointerId);if(e.pointerId!==pid)return;pid=null;const p=pos(e);if(tom)sueltaT();else if(mio)G.suelta&&G.suelta(...p);else if(mueve<9&&!fin&&G&&G.toca)G.toca(...p,e);mio=false},
    pointercancel(e){dedos.delete(e.pointerId);if(e.pointerId===pid){pid=null;if(tom)sueltaT();else if(mio&&G.suelta)G.suelta(-99,-99);mio=false}},
    wheel(e){e.preventDefault();meta.d=Math.max(meta.min,Math.min(meta.max,meta.d*(1+e.deltaY*.0009)))}};
  const para=e=>{e.stopImmediatePropagation();ev[e.type](e)};
  Object.keys(ev).forEach(k=>gl.addEventListener(k,para,{capture:true,passive:false}));
  const tecla=e=>{const m={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[e.key];if(m&&!e.target.closest('input')){meta.az+=m[0];meta.el=Math.max(meta.elMin,Math.min(meta.elMax,meta.el+m[1]))}};
  addEventListener('keydown',tecla);
  E.querySelector('[data-k=salir]').onclick=()=>dialogo('¿Saltar este simulador?','Pasarás al siguiente paso del caso. Lo que hiciste aquí no se guarda.','Saltar','Seguir jugando',()=>api.salir());
  E.querySelector('[data-k=paso]').onclick=()=>{const a=!fin&&G.auto&&G.auto();if(a)a();else X.avisar('Mira qué está pasando; enseguida puedes seguir.')};
  /* claridad: tarjeta «Cómo se juega», Eko dentro del simulador y pista si alguien se queda quieto */
  const GU=D.guia||null;let quieto=0,guiaAb=false;
  const guia=()=>{if(!GU||fin)return;guiaAb=true;X.pausa=true;const g=document.createElement('div');g.className='sim-guia';g.setAttribute('role','dialog');g.setAttribute('aria-label','Cómo se juega');
    g.innerHTML='<div><div class="sim-guia-cab"><small>Cómo se juega</small><button type="button" class="sim-voz" aria-label="Escuchar cómo se juega" title="Escuchar">'+(typeof VI==='string'?VI:'')+'<span>Escuchar</span></button></div><h2></h2><ol></ol><p class="gana"><b>Ganas si: </b><span></span></p><button type="button" class="main">¡A jugar!</button></div>';g.querySelector('h2').textContent=D.titulo;
    GU.pasos.forEach(q=>{const li=document.createElement('li');li.textContent=q;g.querySelector('ol').append(li)});g.querySelector('.gana span').textContent=GU.gana;
    const lee=D.titulo+'. '+GU.pasos.map((q,i)=>(i+1)+'. '+q).join(' ').replace(/[«»]/g,'')+' Ganas si: '+GU.gana,bv=g.querySelector('.sim-voz'),hay=typeof say==='function';bv.hidden=!hay;if(hay)bv.onclick=()=>{if(speaking&&spBtn===bv)stopSay();else say(lee,bv)};const cierra=()=>{if(hay&&spBtn===bv)stopSay();g.remove();guiaAb=false;X.pausa=false;quieto=0};g.querySelector('.main').onclick=cierra;E.append(g);g.querySelector('.main').focus();/* con «Voz sí» la guía se lee sola; el botón permite repetirla o callarla */if(hay&&auto&&touched&&!mudo)setTimeout(()=>{if(g.isConnected)say(lee,bv)},300)};
  X.contexto=()=>'El joven está dentro del simulador «'+D.titulo+'». En pantalla dice: '+E.querySelector('.sim-obj').textContent+(GU?' Cómo se juega: '+GU.pasos.join(' ')+' Gana si: '+GU.gana+' Si se atasca: '+GU.atasco:'')+' Indicadores: '+[...E.querySelectorAll('.sim-m')].map(m=>m.children[0].textContent+' '+m.children[1].textContent).join(', ')+'. Botones visibles: '+[...E.querySelectorAll('.sim-ctl button')].map(b=>b.textContent).join(', ')+'. También puede tocar «Ver un paso». Explica cómo jugar en pasos concretos sin resolverlo todo.';
  X.guiaTexto=()=>(GU?'Así se juega: '+GU.pasos.map((q,i)=>(i+1)+') '+q).join(' ')+' Ganas si '+GU.gana.charAt(0).toLowerCase()+GU.gana.slice(1)+' ':'')+'Ahora mismo: '+E.querySelector('.sim-obj').textContent+' Si te atascas, toca «Ver un paso».';
  E.querySelector('[data-k=guia]').onclick=guia;E.querySelector('[data-k=guia]').hidden=!GU;
  E.querySelector('[data-k=eko]').onclick=()=>{if(typeof openChat!=='function')return;S.topic='cómo jugar';resetChat();openChat()};
  E.addEventListener('pointerdown',()=>{quieto=0;E.querySelector('[data-k=paso]').classList.remove('late')},true);gl.addEventListener('pointerdown',()=>{quieto=0},true);
  X.quieto=dt=>{if(fin||guiaAb||document.body.classList.contains('talk'))return;quieto+=dt;if(quieto>15){quieto=-6;X.avisar((GU&&GU.atasco?GU.atasco+' ':'')+'Si quieres, toca «Ver un paso» o pregúntale a Eko.');if(!calm)E.querySelector('[data-k=paso]').classList.add('late')}};
  X.enMano=()=>tom;
  X.paso1=()=>{const a=!fin&&G.auto&&G.auto();if(a)a();return !!a};
  X.cuadro=(dt)=>{
    t+=dt;const s=calm?1:1-Math.pow(.002,dt);['az','el','d','tx','ty','tz'].forEach(k=>{O[k]+=(meta[k]-O[k])*s});
    O.an+=((meta.an||0)-O.an)*s;const d=Math.max(O.d*(cm.aspect<.8?1.2:1),O.an/(2*Math.tan(cm.fov*Math.PI/360)*cm.aspect)*O.d/(meta.d0||O.d));cm.position.set(O.tx+Math.sin(O.az)*Math.cos(O.el)*d,O.ty+Math.sin(O.el)*d,O.tz+Math.cos(O.az)*Math.cos(O.el)*d);cm.lookAt(O.tx,O.ty,O.tz);
    /* el centro útil queda entre la cabecera y el pie */
    const lado=pan&&innerWidth>=900&&!pan.hidden,pie=lado?0:E.querySelector('.sim-pie').offsetHeight,cab=lado?0:E.querySelector('.sim-cab').offsetHeight;cm.setViewOffset(innerWidth,innerHeight,lado?220:0,(pie-cab)*.5,innerWidth,innerHeight);
    if(avT>0&&(avT-=dt)<=0)E.querySelector('.sim-aviso').classList.remove('on');
    marcas.forEach(m=>{if(m.userData.late)m.scale.setScalar(1+(calm?0:Math.sin(t*4)*.05))});if(G&&G.paso)G.paso(dt,t);X.quieto(dt);cm.updateMatrixWorld();
    etqs.forEach(o=>{const p=X.pantalla(o.v),v=o.ver&&p.z<1&&(o.b.tagName==='BUTTON'||p.x>-40&&p.x<innerWidth+40);o.b.style.display=v?'':'none';if(!v)return;if(!o.an||o.tx!==o.b.textContent){o.tx=o.b.textContent;o.an=o.b.offsetWidth||60;o.al=o.b.offsetHeight||24}const m=o.an/2+4;p.x=Math.max(m,Math.min(innerWidth-m,p.x));for(let k=0;k<5;k++){const c=pues.find(q=>Math.abs(q.x-p.x)<(q.a+o.an)/2+2&&Math.abs(q.y-p.y)<(q.l+o.al)/2+1);if(!c)break;p.y=c.y-(c.l+o.al)/2-2}pues.push({x:p.x,y:p.y,a:o.an,l:o.al});o.b.style.transform='translate('+Math.round(p.x)+'px,'+Math.round(p.y)+'px) translate(-50%,-50%)'});pues.length=0;
    R.render(es,cm);
  };
  /* foto de la solución: lo que se ve entre la cabecera y el pie, reducido a 512 px */
  X.foto=tt=>{try{R.render(es,cm);const src=R.domElement,sw=src.width,sh=src.height,f=sh/innerHeight,cab=E.querySelector('.sim-cab').offsetHeight*f,pie=E.querySelector('.sim-pie').offsetHeight*f,y0=cab,y1=Math.max(cab+sh*.3,sh-pie),aw=sw*.94,ah=Math.min((y1-y0)*.94,aw*.78),w=512,h=Math.round(w*ah/aw),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(src,(sw-aw)/2,(y0+y1-ah)/2,aw,ah,0,0,w,h);return{c,tt}}catch(e){return null}};
  X.tam=()=>{cm.aspect=innerWidth/innerHeight;cm.updateProjectionMatrix()};addEventListener('resize',X.tam);
  X.destruir=()=>{if(muerto)return;muerto=true;if(typeof stopSay==='function')stopSay();Object.keys(ev).forEach(k=>gl.removeEventListener(k,para,{capture:true}));removeEventListener('keydown',tecla);removeEventListener('resize',X.tam);E.remove();document.body.classList.remove('en-sim');
    es.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)[].concat(o.material).forEach(m=>m.dispose())});if(simActual===X)simActual=null;R.toneMappingExposure=exp0};
  const exp0=R.toneMappingExposure;R.toneMappingExposure=1;X.exposicion=v=>{R.toneMappingExposure=v};
  simActual=X;G=SIMS[D.nombre](X,D);X.sim=G;Object.assign(O,meta);if(GU&&!api.sinGuia)guia();return X;
}
