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
/* figura humana con proporción adulta (1,70 m), sin rasgos de caricatura */
function figura(o){
  o=Object.assign({ropa:0x35506b,pant:0x2a2f38,piel:0xb98260,pelo:0x1c1613,alto:1.7},o);
  const g=new THREE.Group(),k=o.alto/1.7,m=(c,r)=>new THREE.MeshStandardMaterial({color:C(c),roughness:r||.8}),M=(geo,ma,x,y,z)=>{const q=new THREE.Mesh(geo,ma);q.position.set(x,y,z);q.castShadow=true;g.add(q);return q};
  const ro=m(o.ropa),pa=m(o.pant),pi=m(o.piel,.65),pe=m(o.pelo,.9);
  const tor=M(new THREE.CylinderGeometry(.19,.14,.52,10),ro,0,1.18,0);tor.scale.z=.62;M(new THREE.SphereGeometry(.19,10,6),ro,0,1.42,0).scale.set(1.05,.42,.62);
  M(new THREE.CylinderGeometry(.145,.15,.16,10),pa,0,.88,0).scale.z=.68;M(new THREE.CylinderGeometry(.05,.058,.1,8),pi,0,1.5,0);
  const ca=M(new THREE.SphereGeometry(.108,14,12),pi,0,1.62,.005);ca.scale.set(.88,1.14,1);const pl=M(new THREE.SphereGeometry(.114,14,10,0,6.3,0,1.62),pe,0,1.638,-.012);pl.scale.set(.92,1.1,1.02);pl.rotation.x=-.5;
  const miembro=(x,y,l1,l2,r,ma,mb)=>{const p=new THREE.Group();p.position.set(x,y,0);const a=new THREE.Mesh(new THREE.CylinderGeometry(r,r*.82,l1,8),ma);a.position.y=-l1/2;a.castShadow=true;const c=new THREE.Group();c.position.y=-l1;const b=new THREE.Mesh(new THREE.CylinderGeometry(r*.8,r*.6,l2,8),mb);b.position.y=-l2/2;b.castShadow=true;c.add(b);p.add(a,c);p.userData.c=c;g.add(p);return p};
  const pI=miembro(-.085,.82,.4,.42,.08,pa,pa),pD=miembro(.085,.82,.4,.42,.08,pa,pa),bI=miembro(-.225,1.42,.28,.27,.05,ro,pi),bD=miembro(.225,1.42,.28,.27,.05,ro,pi);
  [pI,pD].forEach(p=>{const z=new THREE.Mesh(new THREE.BoxGeometry(.09,.07,.24),m(0x22242a));z.position.set(0,-.4,.05);z.castShadow=true;p.userData.c.add(z)});
  g.scale.setScalar(k);g.userData={pI,pD,bI,bD,ca};
  g.userData.anda=f=>{const s=Math.sin(f),c=Math.cos(f);pI.rotation.x=s*.5;pD.rotation.x=-s*.5;pI.userData.c.rotation.x=Math.max(0,c)*.7;pD.userData.c.rotation.x=Math.max(0,-c)*.7;bI.rotation.x=-s*.4;bD.rotation.x=s*.4;bI.userData.c.rotation.x=bD.userData.c.rotation.x=-.3};
  return g;
}
function crearSim(D,api){
  const E=document.createElement('section');E.className='sim';E.setAttribute('aria-label',D.titulo);
  E.innerHTML='<header class="sim-cab"><div><small>Simulador</small><h1></h1><p class="sim-obj"></p></div><div class="sim-acc"><button type="button" data-k="paso">Ver un paso</button><button type="button" data-k="salir">Saltar</button></div></header><div class="sim-etq" aria-hidden="true"></div><p class="sim-aviso" role="status" aria-live="polite"></p><footer class="sim-pie"><div class="sim-med"></div><div class="sim-ctl"></div></footer>';
  E.querySelector('h1').textContent=D.titulo;document.body.append(E);document.body.classList.add('en-sim');
  const es=new THREE.Scene(),cm=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,.1,600),gl=$('#gl'),obs=[],me2={};
  const O={az:.5,el:.28,d:24,tx:0,ty:0,tz:0,an:0,min:8,max:46,elMin:-.05,elMax:1.2},meta=Object.assign({},O);
  let G=null,t=0,muerto=false,fin=false,ant=null,pid=null,mueve=0,mio=false,dedos=new Map(),pin=0,avT=0,etqs=[];
  const X={escena:es,cam:cm,orbita:meta,calm,get t(){return t},
    objetivo(s){E.querySelector('.sim-obj').textContent=s},
    avisar(s,tipo){const a=E.querySelector('.sim-aviso');a.textContent=s;a.dataset.tipo=tipo||'';a.classList.add('on');avT=tipo==='mal'?6:4.2;if(tipo==='mal')sfx('tense')},
    /* indicador vivo: estado 'ok' | 'mal' | 'ojo' | '' */
    medida(k,nombre,valor,estado){let m=me2[k];if(!m){m=me2[k]=document.createElement('div');m.className='sim-m';m.innerHTML='<span></span><b></b><i></i>';m.children[0].textContent=nombre;E.querySelector('.sim-med').append(m)}if(m.children[1].textContent!==valor)m.children[1].textContent=valor;m.dataset.e=estado||'';m.children[2].textContent=estado==='ok'?'✓':estado==='mal'?'✕':estado==='ojo'?'!':''},
    sinMedidas(){Object.keys(me2).forEach(k=>{me2[k].remove();delete me2[k]})},
    /* fila de controles: [{n:'texto',f:()=>{},on:bool,main:bool,off:bool,sub:'detalle'}] */
    controles(L){const c=E.querySelector('.sim-ctl');c.replaceChildren();L.forEach(q=>{if(!q)return;const b=document.createElement('button');b.type='button';b.className=q.main?'main':'';const n=document.createElement('span');n.textContent=q.n;b.append(n);if(q.sub){const s=document.createElement('small');s.textContent=q.sub;b.append(s)}if(q.on!=null)b.setAttribute('aria-pressed',!!q.on);b.disabled=!!q.off;b.onclick=()=>{sfx('pop');q.f()};c.append(b)})},
    /* etiqueta anclada a un punto 3D; devuelve {v:Vector3,texto(s,estado),quita()} */
    etiqueta(v,s,clase,f){const b=document.createElement(f?'button':'span');b.className='sim-e '+(clase||'');b.textContent=s;if(f){b.type='button';b.onclick=f}E.querySelector('.sim-etq').append(b);if(f)E.querySelector('.sim-etq').removeAttribute('aria-hidden');const o={v,b,ver:true,texto(x,k){if(b.textContent!==x)b.textContent=x;if(k!=null)b.dataset.e=k},quita(){b.remove();etqs=etqs.filter(z=>z!==o)}};etqs.push(o);return o},
    pantalla(v){const p=v.clone().project(cm);return {x:(p.x*.5+.5)*innerWidth,y:(-.5*p.y+.5)*innerHeight,z:p.z}},
    rayo(x,y){const r=new THREE.Raycaster();r.setFromCamera(new THREE.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),cm);return r},
    elige(x,y,L){const h=X.rayo(x,y).intersectObjects(L,true)[0];return h||null},
    /* o: {tx,ty,tz,az,el,d,an}; an = ancho en metros que debe caber en pantalla */
    camara(o,ya){Object.assign(meta,{an:0},o);if(o.d)meta.d0=o.d;if(ya)Object.assign(O,meta)},
    malla(g,m,x,y,z){const o=new THREE.Mesh(g,m);o.position.set(x||0,y||0,z||0);o.castShadow=o.receiveShadow=true;return o},
    /* barra entre dos puntos */
    barra(m,a,b,r){m.position.copy(a).add(b).multiplyScalar(.5);m.scale.set(r,a.distanceTo(b),r);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize())},
    sol(col,int,pos,cielo,suelo,amb){const s=new THREE.DirectionalLight(col,int);s.position.set(...pos);s.castShadow=nivel<2;s.shadow.mapSize.setScalar(small()||nivel?1024:2048);Object.assign(s.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:90});s.shadow.bias=-.0005;s.shadow.normalBias=.04;es.add(s,s.target,new THREE.HemisphereLight(cielo,suelo,amb));return s},
    cielo(a,b,c){const m=new THREE.Mesh(new THREE.SphereGeometry(280,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:C(a)},b:{value:C(b)},c:{value:C(c)}},vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b,c;varying vec3 d;void main(){float h=max(0.,d.y);vec3 k=mix(c,b,smoothstep(0.,.16,h));k=mix(k,a,smoothstep(.1,.7,h));gl_FragColor=vec4(pow(k,vec3(.4545)),1.);}'}));es.add(m);return m},
    informe(I){if(fin)return;fin=true;sfx('win');E.classList.add('con-inf');const d=document.createElement('div');d.className='sim-inf';d.innerHTML='<small>Informe del simulador</small><h2></h2><table><thead><tr><th>Dato</th><th>Tu resultado</th><th>Se pedía</th></tr></thead><tbody></tbody></table><p></p><div><button type="button" data-k="otra">Probar otra solución</button><button type="button" class="main" data-k="fin">Continuar</button></div>';
      d.querySelector('h2').textContent=I.titulo;d.querySelector('p').textContent=I.lectura;I.filas.forEach(f=>{const r=document.createElement('tr');r.dataset.e=f[3]||'';f.slice(0,3).forEach(x=>{const c=document.createElement('td');c.textContent=x;r.append(c)});d.querySelector('tbody').append(r)});
      d.querySelector('[data-k=otra]').onclick=()=>{d.remove();fin=false;E.classList.remove('con-inf');I.otra&&I.otra()};d.querySelector('[data-k=fin]').onclick=()=>api.fin(I.resumen||D.resultado);E.append(d);d.querySelector('[data-k=fin]').focus({preventScroll:true})},
    get terminado(){return fin}
  };
  const pos=e=>[e.clientX,e.clientY];
  const ev={
    pointerdown(e){dedos.set(e.pointerId,pos(e));if(dedos.size===2){const p=[...dedos.values()];pin=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]);if(mio&&G.suelta)G.suelta(-99,-99);mio=false;pid=null;return}pid=e.pointerId;ant=pos(e);mueve=0;try{gl.setPointerCapture(pid)}catch(_){}mio=!!(!fin&&G&&G.baja&&G.baja(...ant,e))},
    pointermove(e){if(!dedos.has(e.pointerId)){return}dedos.set(e.pointerId,pos(e));if(dedos.size===2){const p=[...dedos.values()],n=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]);if(pin)meta.d=Math.max(meta.min,Math.min(meta.max,meta.d*pin/n));pin=n;return}if(e.pointerId!==pid)return;const p=pos(e),dx=p[0]-ant[0],dy=p[1]-ant[1];mueve+=Math.abs(dx)+Math.abs(dy);ant=p;if(mio)G.arrastra&&G.arrastra(...p);else{meta.az-=dx*.006;meta.el=Math.max(meta.elMin,Math.min(meta.elMax,meta.el+dy*.005))}},
    pointerup(e){dedos.delete(e.pointerId);if(e.pointerId!==pid)return;pid=null;const p=pos(e);if(mio)G.suelta&&G.suelta(...p);else if(mueve<9&&!fin&&G&&G.toca)G.toca(...p,e);mio=false},
    pointercancel(e){dedos.delete(e.pointerId);if(e.pointerId===pid){pid=null;if(mio&&G.suelta)G.suelta(-99,-99);mio=false}},
    wheel(e){e.preventDefault();meta.d=Math.max(meta.min,Math.min(meta.max,meta.d*(1+e.deltaY*.0009)))}};
  const para=e=>{e.stopImmediatePropagation();ev[e.type](e)};
  Object.keys(ev).forEach(k=>gl.addEventListener(k,para,{capture:true,passive:false}));
  const tecla=e=>{const m={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[e.key];if(m&&!e.target.closest('input')){meta.az+=m[0];meta.el=Math.max(meta.elMin,Math.min(meta.elMax,meta.el+m[1]))}};
  addEventListener('keydown',tecla);
  E.querySelector('[data-k=salir]').onclick=()=>api.salir();
  E.querySelector('[data-k=paso]').onclick=()=>{const a=!fin&&G.auto&&G.auto();if(a)a();else X.avisar('Mira qué está pasando; enseguida puedes seguir.')};
  X.paso1=()=>{const a=!fin&&G.auto&&G.auto();if(a)a();return !!a};
  X.cuadro=(dt)=>{
    t+=dt;const s=calm?1:1-Math.pow(.002,dt);['az','el','d','tx','ty','tz'].forEach(k=>{O[k]+=(meta[k]-O[k])*s});
    O.an+=((meta.an||0)-O.an)*s;const d=Math.max(O.d*(cm.aspect<.8?1.2:1),O.an/(2*Math.tan(cm.fov*Math.PI/360)*cm.aspect)*O.d/(meta.d0||O.d));cm.position.set(O.tx+Math.sin(O.az)*Math.cos(O.el)*d,O.ty+Math.sin(O.el)*d,O.tz+Math.cos(O.az)*Math.cos(O.el)*d);cm.lookAt(O.tx,O.ty,O.tz);
    /* el centro útil queda entre la cabecera y el pie */
    const pie=E.querySelector('.sim-pie').offsetHeight,cab=E.querySelector('.sim-cab').offsetHeight;cm.setViewOffset(innerWidth,innerHeight,0,(pie-cab)*.5,innerWidth,innerHeight);
    if(avT>0&&(avT-=dt)<=0)E.querySelector('.sim-aviso').classList.remove('on');
    if(G&&G.paso)G.paso(dt,t);cm.updateMatrixWorld();
    etqs.forEach(o=>{const p=X.pantalla(o.v),v=o.ver&&p.z<1&&p.x>-40&&p.x<innerWidth+40;o.b.style.display=v?'':'none';if(v)o.b.style.transform='translate('+Math.round(p.x)+'px,'+Math.round(p.y)+'px) translate(-50%,-50%)'});
    R.render(es,cm);
  };
  X.tam=()=>{cm.aspect=innerWidth/innerHeight;cm.updateProjectionMatrix()};addEventListener('resize',X.tam);
  X.destruir=()=>{if(muerto)return;muerto=true;Object.keys(ev).forEach(k=>gl.removeEventListener(k,para,{capture:true}));removeEventListener('keydown',tecla);removeEventListener('resize',X.tam);E.remove();document.body.classList.remove('en-sim');
    es.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)[].concat(o.material).forEach(m=>m.dispose())});if(simActual===X)simActual=null;R.toneMappingExposure=exp0};
  const exp0=R.toneMappingExposure;R.toneMappingExposure=1;X.exposicion=v=>{R.toneMappingExposure=v};
  simActual=X;G=SIMS[D.nombre](X,D);X.sim=G;Object.assign(O,meta);return X;
}
