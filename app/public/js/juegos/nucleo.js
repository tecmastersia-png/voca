/* ---------- núcleo de los juegos de práctica (lienzo 2D, 328 x 400) ----------
   registrarJuego('nombre', (J, D) => juego)   J: este núcleo; D: datos del nivel (practicas.json → nivel)
   juego.paso(dt)      avanza la lógica (dt en segundos, máx. 0.05; ya es 0 si está en pausa)
   juego.dibuja(c)     dibuja todo el cuadro en el contexto c
   juego.abajo(x,y) / juego.mueve(x,y,abajo) / juego.arriba(x,y)   un solo puntero, en coordenadas lógicas
   juego.pista()       siguiente gesto útil según el estado, o null si hay que esperar:
                       {t:'toca',x,y} · {t:'arrastra',puntos:[[x,y],...],seg} · {t:'manten',x,y,seg}
                       La usan la mano fantasma, el botón «Ayuda» y el robot de pruebas. Repetir pista() siempre debe terminar el juego.
   Terminar: J.ganar(resumen?) una sola vez. Error: J.error(texto,x,y). Logro parcial: J.logro(texto,x,y). */
const JUEGOS={};
function registrarJuego(n,f){JUEGOS[n]=f}
let juegoActual=null;
const PAL={tinta:'#12235a',tinta2:'#4a5a8c',azul:'#2563ff',cielo:'#4fb6ff',menta:'#38c9a0',verde:'#23a86c',sol:'#ffc53d',naranja:'#ff8a3d',coral:'#ff6d4a',rosa:'#ff5f8f',lila:'#7448ff',crema:'#fff6e6',papel:'#ffffff',noche:'#16224f',gris:'#c8d2e8',
  piel:['#f4cfae','#e0ac85','#c98b5e','#8a4f2f'],pelo:['#1d1411','#3a2418','#5b3620','#8b8b95']};
const CURVA={lineal:t=>t,salida:t=>1-Math.pow(1-t,3),entrada:t=>t*t*t,ambas:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,rebote:t=>{const s=1.9;return 1+(s+1)*Math.pow(t-1,3)+s*Math.pow(t-1,2)}};
/* herramientas de dibujo: todas reciben el contexto primero */
const DIB={
  caja(c,x,y,w,h,r,f,borde,ancho){c.beginPath();r=Math.min(r,w/2,h/2);c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();if(f){c.fillStyle=f;c.fill()}if(borde){c.strokeStyle=borde;c.lineWidth=ancho||2;c.stroke()}},
  /* caja con volumen: sombra, canto inferior y brillo. Úsala para fichas, botones y piezas que se tocan */
  ficha(c,x,y,w,h,r,f,canto){c.save();c.globalAlpha*=.18;DIB.caja(c,x+1,y+7,w,h,r,'#0b1f4b');c.restore();DIB.caja(c,x,y+4,w,h,r,canto||DIB.tono(f,-.28));DIB.caja(c,x,y,w,h,r,f);c.save();c.globalAlpha*=.3;DIB.caja(c,x+4,y+3,w-8,Math.min(7,h*.25),4,'#fff');c.restore()},
  circ(c,x,y,r,f,borde,ancho){c.beginPath();c.arc(x,y,Math.max(0,r),0,7);if(f){c.fillStyle=f;c.fill()}if(borde){c.strokeStyle=borde;c.lineWidth=ancho||2;c.stroke()}},
  elipse(c,x,y,a,b,f){c.beginPath();c.ellipse(x,y,Math.max(0,a),Math.max(0,b),0,0,7);c.fillStyle=f;c.fill()},
  /* puntos: [[x,y],...] */
  linea(c,puntos,color,ancho,guion){c.beginPath();puntos.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=color;c.lineWidth=ancho||3;c.lineCap=c.lineJoin='round';c.setLineDash(guion||[]);c.stroke();c.setLineDash([])},
  poli(c,puntos,f){c.beginPath();puntos.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=f;c.fill()},
  grad(c,x0,y0,x1,y1,...colores){const g=c.createLinearGradient(x0,y0,x1,y1);colores.forEach((k,i)=>g.addColorStop(i/(colores.length-1||1),k));return g},
  /* texto en una o varias líneas, centrado en x. Tamaño mínimo 12. Devuelve el alto usado */
  texto(c,s,x,y,o){o=Object.assign({t:14,color:PAL.tinta,peso:700,al:'center',ancho:0,lin:1.2},o);o.t=Math.max(12,o.t);c.font=o.peso+' '+o.t+'px Outfit, "Plus Jakarta Sans", system-ui, sans-serif';c.textAlign=o.al;c.textBaseline='middle';c.fillStyle=o.color;let L=[String(s)];if(o.ancho){L=[];let a='';String(s).split(' ').forEach(w=>{const b=a?a+' '+w:w;if(a&&c.measureText(b).width>o.ancho){L.push(a);a=w}else a=b});L.push(a)}const al=o.t*o.lin,y0=y-(L.length-1)*al/2;L.forEach((l,i)=>{if(o.filo){c.lineWidth=o.filoAncho||4;c.lineJoin='round';c.strokeStyle=o.filo;c.strokeText(l,x,y0+i*al)}c.fillText(l,x,y0+i*al)});return L.length*al},
  /* color #rrggbb más claro (k>0) u oscuro (k<0) */
  tono(h,k){const n=parseInt(h.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)));return '#'+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('')},
  sombra(c,x,y,a,k){c.save();c.globalAlpha*=k||.16;DIB.elipse(c,x,y,a,a*.3,'#0b1f4b');c.restore()},
  /* globo de diálogo con punta hacia (px,py). Alto automático */
  globo(c,s,x,y,w,px,py,o){o=o||{};c.font='600 13px Outfit, system-ui, sans-serif';const n=Math.max(1,Math.ceil(c.measureText(String(s)).width/(w-26)*1.12)),h=n*16+16;c.save();c.globalAlpha*=.14;DIB.caja(c,x-w/2,y-h/2+4,w,h,14,'#0b1f4b');c.restore();DIB.poli(c,[[x-9,y+(py>y?h/2-2:-h/2+2)],[x+9,y+(py>y?h/2-2:-h/2+2)],[px,py]],o.f||'#fff');DIB.caja(c,x-w/2,y-h/2,w,h,14,o.f||'#fff');DIB.texto(c,s,x,y,{t:13,peso:600,ancho:w-20,color:o.color||PAL.tinta});return h},
  estrella(c,x,y,r,f,borde){c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.46:r;c[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.lineJoin='round';if(borde){c.strokeStyle=borde;c.lineWidth=4;c.stroke()}c.fillStyle=f;c.fill()},
  /* persona de cuerpo entero, pies en (x,y). Alto = 92*esc.
     o:{esc,piel:0-3,pelo:0-3,peinado:0 corto,1 largo,2 moño,3 rulos,4 gorra,5 calvo, ropa:'#',pant:'#',cara:'serio|feliz|triste|duda|sorpresa|calor|habla', mira:-1..1, brazoI, brazoD (grados: 0 abajo, 90 al lado, 180 arriba), paso:0..2π para caminar, t: tiempo para parpadear y respirar, lentes:bool, delantal:'#', bata:bool} */
  persona(c,x,y,o){o=Object.assign({esc:1,piel:0,pelo:0,peinado:0,ropa:PAL.azul,pant:'#2b3a6b',cara:'feliz',mira:0,brazoI:12,brazoD:12,t:0},o);const P=PAL.piel[o.piel%4],H=PAL.pelo[o.pelo%4],T=o.t||0,res=Math.sin(T*2.4)*.8;c.save();DIB.sombra(c,x,y,19*o.esc);c.translate(x,y);c.scale(o.esc,o.esc);
    const an=o.paso!=null?Math.sin(o.paso)*8:0;DIB.linea(c,[[-7,-26],[-7+an,-4]],o.pant,10);DIB.linea(c,[[7,-26],[7-an,-4]],o.pant,10);DIB.caja(c,-14+an,-7,13,7,4,'#22305e');DIB.caja(c,1-an,-7,13,7,4,'#22305e');
    const br=(s,g)=>{const a=g*Math.PI/180,hx=s*(14+Math.sin(a)*19),hy=-46+Math.cos(a)*19+res;DIB.linea(c,[[s*13,-47+res],[hx,hy]],DIB.tono(o.bata?'#eef4ff':o.ropa,-.12),9);DIB.circ(c,hx,hy,5.5,P)};br(-1,o.brazoI);br(1,o.brazoD);
    if(o.peinado===1)DIB.caja(c,-22,-90+res,44,44,18,H);DIB.caja(c,-17,-54+res,34,32,13,o.bata?'#f7faff':o.ropa);if(o.bata){DIB.caja(c,-5,-53+res,10,28,4,o.ropa);DIB.linea(c,[[-6,-52+res],[-6,-24]],'#c9d6f2',1.5);DIB.linea(c,[[6,-52+res],[6,-24]],'#c9d6f2',1.5)}if(o.delantal){DIB.caja(c,-12,-44+res,24,22,6,o.delantal)}
    DIB.caja(c,-5,-60+res,10,10,4,DIB.tono(P,-.14));const hy=-74+res;if(o.peinado===2)DIB.circ(c,0,hy-22,9,H);DIB.circ(c,-19,hy+2,4.5,P);DIB.circ(c,19,hy+2,4.5,P);DIB.caja(c,-19,hy-18,38,38,18,P);
    if(o.peinado===3)for(let i=0;i<7;i++){const a=Math.PI+i*Math.PI/6;DIB.circ(c,Math.cos(a)*18,hy-4+Math.sin(a)*16,8,H)}else if(o.peinado!==5){c.save();c.beginPath();c.rect(-24,hy-24,48,18);c.clip();DIB.caja(c,-20,hy-21,40,40,19,o.peinado===4?o.ropa:H);c.restore();if(o.peinado===4)DIB.caja(c,o.mira<0?-28:0,hy-8,28,5,3,DIB.tono(o.ropa,-.2))}
    const m=o.mira*4,cierra=(T%3.7)>3.58;[-7,7].forEach(q=>{if(cierra)DIB.linea(c,[[q+m-3,hy+1],[q+m+3,hy+1]],PAL.noche,2);else{DIB.elipse(c,q+m,hy+1,2.7,o.cara==='sorpresa'?4.4:3.4,PAL.noche);DIB.circ(c,q+m+.9,hy-.3,1,'#fff')}if(o.lentes)DIB.circ(c,q+m,hy+1,6.5,null,'#26355f',1.6)});
    c.strokeStyle='#7a2f2a';c.lineWidth=2.2;c.lineCap='round';c.beginPath();if(o.cara==='feliz'){c.arc(m,hy+7,5.5,.2,Math.PI-.2)}else if(o.cara==='triste'){c.arc(m,hy+14,5,Math.PI+.4,-.4)}else if(o.cara==='duda'){c.moveTo(m-4,hy+11);c.quadraticCurveTo(m,hy+8,m+5,hy+12)}else if(o.cara==='sorpresa'||(o.cara==='habla'&&Math.sin(T*14)>0)){c.ellipse(m,hy+11,3.4,4.2,0,0,7);c.fillStyle='#7a2f2a';c.fill()}else{c.moveTo(m-4,hy+11);c.lineTo(m+4,hy+11)}c.stroke();
    c.save();c.globalAlpha=o.cara==='calor'?.65:.25;DIB.circ(c,-12+m,hy+8,4,'#ff6d4a');DIB.circ(c,12+m,hy+8,4,'#ff6d4a');c.restore();if(o.cara==='calor'){const g=(T*14)%12;DIB.circ(c,20,hy-10+g,2.6,PAL.cielo)}if(o.cara==='duda'||o.cara==='triste'){DIB.linea(c,[[-11+m,hy-6],[-5+m,hy-8]],H,2);DIB.linea(c,[[5+m,hy-8],[11+m,hy-6]],H,2)}c.restore()}
};
function crearNucleo(caja,D,api){
  const W=328,H=400,lien=document.createElement('canvas'),ctx=lien.getContext('2d');
  lien.className='jg-lienzo';lien.tabIndex=0;lien.setAttribute('role','application');lien.setAttribute('aria-label',D.titulo+'. Mueve el cursor con las flechas, barra espaciadora para tomar o soltar y Enter para tocar.');
  let G=null,raf=0,ult=0,muerto=false,ganado=false,pulsa=false,qX=164,qY=200,kb=false,ocio=0,tiembla=0,lento=0,mano=null,auto=null,dest=0,ayudas=0,cierre=null;
  let PT=[],AN=[],FL=[];
  const J={W,H,t:0,calm:!!api.calm,errores:0,progreso:0,
    sfx(n){if(!muerto)sfx(n)}, /* 'pop' 'clue' 'stamp' 'warm' 'tense' 'win' */
    azar(a,b){return a+Math.random()*(b-a)},
    /* frase corta bajo el lienzo; también la lee el lector de pantalla. No llamar en cada cuadro */
    decir(t){api.avisar(t)},
    /* o:{n,colores,fuerza,forma:'punto|papel|gota|humo|chispa',grav,vida,tam} */
    particulas(x,y,o){o=Object.assign({n:14,colores:[PAL.sol,PAL.rosa,PAL.azul,PAL.menta],fuerza:130,forma:'papel',grav:260,vida:.9,tam:5},o);const n=J.calm?Math.ceil(o.n/3):o.n;for(let i=0;i<n&&PT.length<220;i++){const a=J.azar(0,6.283),f=o.fuerza*J.azar(.35,1);PT.push({x,y,vx:Math.cos(a)*f,vy:Math.sin(a)*f-(o.grav>0?o.fuerza*.4:0),c:o.colores[i%o.colores.length],g:o.grav,v:0,vida:o.vida*J.azar(.7,1.2),f:o.forma,s:o.tam*J.azar(.6,1.3),a,w:J.azar(-9,9)})}},
    /* anima(obj,{x:10,esc:1},seg,'rebote',fin,espera) devuelve {cancelar} */
    anima(o,m,seg,curva,fin,espera){const k={o,m,de:null,seg:Math.max(.001,seg),t:-(espera||0),cu:CURVA[curva||'salida'],fin};AN.push(k);return {cancelar(){k.no=true}}},
    despues(seg,f){return J.anima({},{},seg,'lineal',f)},
    temblor(p){if(!J.calm)tiembla=Math.max(tiembla,p||5)},
    lento(seg){if(!J.calm)lento=Math.max(lento,seg||.5)},
    flota(s,x,y,color){FL=FL.filter(f=>f.s!==s);const m=Math.min(150,String(s).length*4.6+12);FL.push({s,x:Math.max(m,Math.min(W-m,x)),y:Math.max(70,y+FL.length*22),c:color||PAL.tinta,t:0})},
    error(s,x,y){if(ganado)return;J.errores++;api.casi();J.temblor(6);if(s)J.decir(s);if(x!=null)J.particulas(x,y,{n:8,forma:'humo',colores:['#8c97b5','#b9c3d8'],grav:-30,fuerza:60})},
    logro(s,x,y){api.bien();if(x!=null){J.particulas(x,y,{n:16});if(s)J.flota(s,x,y-16,'#0e7a4c')}else if(s)J.decir(s)},
    meta(hechos,total){J.progreso=total?hechos/total:0;J.hechos=hechos;J.total=total},
    estrellas(){return Math.max(1,(J.errores<=1?3:J.errores<=3?2:1)-(ayudas>2?1:0))},
    ganar(r){if(ganado)return;ganado=true;auto=null;mano=null;J.progreso=1;J.sfx('win');J.lento(.5);for(let i=0;i<4;i++)J.anima({},{},.01,'lineal',()=>J.particulas(J.azar(50,W-50),J.azar(60,200),{n:22,fuerza:190,vida:1.4}),i*.22);cierre={y:-160,e:[0,0,0]};J.anima(cierre,{y:0},.6,'rebote',null,.7);const n=J.estrellas();for(let i=0;i<n;i++)((k)=>J.despues(1.1+k*.28,()=>{J.sfx('clue');const o={v:0};cierre.e[k]=o;J.anima(o,{v:1},.35,'rebote')}))(i);J.despues(1.4,()=>api.listo(r||D.resultado,n))},
    /* ¿el punto está en el rectángulo? con margen para el dedo */
    dentro(px,py,x,y,w,h,m){m=m==null?6:m;return px>=x-m&&px<=x+w+m&&py>=y-m&&py<=y+h+m},
    lim(v,a,b){return Math.max(a,Math.min(b,v))},mezcla(a,b,t){return a+(b-a)*t},dist(a,b,c2,d){return Math.hypot(a-c2,b-d)},
    get ganado(){return ganado},get pulsado(){return pulsa}
  };
  const fin=()=>{G=null;PT=[];AN=[];FL=[];auto=null;mano=null;cierre=null};
  const arma=()=>{fin();J.t=0;J.errores=0;J.progreso=0;J.hechos=J.total=0;ganado=false;pulsa=false;ocio=3.5;lento=0;tiembla=0;ayudas=0;api.avisar('');G=JUEGOS[D.juego](J,D.nivel||{})};
  const baja=(x,y)=>{if(ganado)return;pulsa=true;ocio=0;mano=null;G.abajo&&G.abajo(x,y)},mue=(x,y)=>{if(ganado)return;G.mueve&&G.mueve(x,y,pulsa)},sube=(x,y)=>{if(!pulsa)return;pulsa=false;ocio=0;if(!ganado&&G.arriba)G.arriba(x,y)};
  const punto=(p,f)=>{const L=p.puntos||[[p.x,p.y]];let tot=0;for(let i=1;i<L.length;i++)tot+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);let d=tot*f;for(let i=1;i<L.length;i++){const s=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);if(d<=s||i===L.length-1)return s?[L[i-1][0]+(L[i][0]-L[i-1][0])*Math.min(1,d/s),L[i-1][1]+(L[i][1]-L[i-1][1])*Math.min(1,d/s)]:L[i];d-=s}return L[0]};
  const dura=p=>p.t==='toca'?.12:Math.max(.15,p.seg||(p.t==='arrastra'?.7:1));
  /* la ayuda hace el gesto de verdad, con la mano a la vista */
  J.ayuda=()=>{if(ganado||auto||pulsa||!G)return false;const p=G.pista&&G.pista();if(!p){J.decir('Espera un momento y mira qué pasa.');return false}ayudas++;auto={p,t:-.35,d:dura(p),on:false};return true};
  J.robot=()=>{if(ganado||auto||pulsa||!G)return false;const p=G.pista&&G.pista();if(!p)return false;auto={p,t:0,d:dura(p),on:false};return true};
  J.tick=dt0=>{const real=Math.min(.05,Math.max(0,dt0));let dt=real;if(lento>0){lento-=real;dt*=.35}J.t+=dt;
    if(auto){const a=auto;a.t+=real;const f=Math.max(0,Math.min(1,a.t/a.d)),q=punto(a.p,f);mano={x:q[0],y:q[1],ab:a.t>0,k:1};if(a.t>0&&!a.on){a.on=true;baja(...punto(a.p,0));auto=a;mano={x:q[0],y:q[1],ab:true,k:1}}if(a.on&&a.p.puntos)mue(q[0],q[1]);if(a.t>=a.d){auto=null;mano=null;sube(q[0],q[1])}}
    else if(!ganado&&!pulsa){ocio+=real;if(ocio>5){const p=G.pista&&G.pista();if(p){const c=(ocio-5)%(dura(p)+1.2),f=Math.max(0,Math.min(1,(c-.35)/dura(p))),q=punto(p,f);mano={x:q[0],y:q[1],ab:c>.3&&f<1,k:Math.min(1,c*4,(dura(p)+1.2-c)*4)}}else mano=null}}
    for(const k of AN.slice()){if(k.no)continue;k.t+=dt;if(k.t<0)continue;if(!k.de){k.de={};for(const z in k.m)k.de[z]=k.o[z]==null?0:k.o[z]}const f=Math.min(1,k.t/k.seg),u=k.cu(f);for(const z in k.m)k.o[z]=k.de[z]+(k.m[z]-k.de[z])*u;if(f>=1){k.no=true;k.fin&&k.fin()}}AN=AN.filter(k=>!k.no);
    for(const p of PT){p.v+=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-1.6*dt;p.a+=p.w*dt}PT=PT.filter(p=>p.v<p.vida);for(const f of FL)f.t+=dt;FL=FL.filter(f=>f.t<1.3);tiembla=Math.max(0,tiembla-real*22);if(G&&G.paso)G.paso(dt)};
  J.pinta=()=>{const c=ctx;c.save();c.clearRect(0,0,W,H);if(tiembla>0)c.translate(Math.sin(J.t*70)*tiembla*.5,Math.cos(J.t*61)*tiembla*.5);c.fillStyle='#cfe4ff';c.fillRect(0,0,W,H);if(G)G.dibuja(c);
    for(const p of PT){c.save();c.globalAlpha=Math.max(0,1-p.v/p.vida);if(p.f==='papel'){c.translate(p.x,p.y);c.rotate(p.a);c.fillStyle=p.c;c.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66)}else if(p.f==='chispa')DIB.linea(c,[[p.x,p.y],[p.x-p.vx*.04,p.y-p.vy*.04]],p.c,2.4);else if(p.f==='humo')DIB.circ(c,p.x,p.y,p.s*(1+p.v*3),p.c);else DIB.circ(c,p.x,p.y,p.s*.6,p.c);c.restore()}
    for(const f of FL){c.save();c.globalAlpha=f.t>.9?(1.3-f.t)/.4:1;DIB.texto(c,f.s,f.x,f.y-CURVA.salida(Math.min(1,f.t))*26,{t:15,peso:800,color:f.c,filo:'#fff',filoAncho:5});c.restore()}c.restore();
    if(J.total&&!cierre){const n=J.total,w=n>8?14:20,x0=W/2-(n*w)/2;c.save();c.globalAlpha=.9;DIB.caja(c,x0-8,6,n*w+16,18,9,'#ffffffdd');c.restore();for(let i=0;i<n;i++)DIB.circ(c,x0+w/2+i*w,15,i<J.hechos?6:4.5,i<J.hechos?PAL.menta:'#c8d2e8')}
    if(mano){c.save();c.globalAlpha=.95*mano.k;if(mano.ab)DIB.circ(c,mano.x,mano.y,17+Math.sin(J.t*9)*3,null,'#2563ffaa',3);c.translate(mano.x-4,mano.y+(mano.ab?0:8));const mo=[[0,0],[9,0],[9,17],[14,15],[22,17],[25,26],[22,40],[6,40],[-7,25],[-4,21],[0,24]];DIB.poli(c,mo,'#fff');DIB.linea(c,mo.concat([mo[0]]),PAL.noche,2.6);c.restore()}
    if(kb&&!ganado){DIB.circ(c,qX,qY,pulsa?11:15,pulsa?'#2563ff66':null,'#fff',6);DIB.circ(c,qX,qY,pulsa?11:15,null,PAL.azul,3)}
    if(cierre){c.save();c.globalAlpha=Math.min(.5,.5+cierre.y/320);c.fillStyle='#0b1f4b';c.fillRect(0,0,W,H);c.restore();c.save();c.translate(0,cierre.y);DIB.ficha(c,38,120,252,136,26,'#ffffff','#c8d2e8');DIB.texto(c,J.estrellas()===3?'¡Excelente!':J.estrellas()===2?'¡Muy bien!':'¡Lo lograste!',W/2,150,{t:22,peso:800});[0,1,2].forEach(i=>{const x=W/2-66+i*66,y=i===1?198:204,o=cierre.e[i];DIB.estrella(c,x,y,25,'#e4eaf6');if(o&&o.v)DIB.estrella(c,x,y,25*o.v,PAL.sol,'#e79b12')});c.restore()}};
  const pos=e=>{const r=lien.getBoundingClientRect();return [Math.max(0,Math.min(W,(e.clientX-r.left)/(r.width||1)*W)),Math.max(0,Math.min(H,(e.clientY-r.top)/(r.height||1)*H))]};
  let pid=null;
  const ev={pointerdown(e){if(pid!==null||auto)return;pid=e.pointerId;kb=false;try{lien.setPointerCapture(pid)}catch(_){}e.preventDefault();lien.focus({preventScroll:true});baja(...pos(e))},pointermove(e){if(pid!==null&&e.pointerId!==pid)return;if(auto)return;mue(...pos(e))},pointerup(e){if(e.pointerId!==pid)return;pid=null;sube(...pos(e))},pointercancel(e){if(e.pointerId!==pid)return;pid=null;sube(...pos(e))},
    keydown(e){const k=e.key,p=e.shiftKey?30:10,m={ArrowLeft:[-p,0],ArrowRight:[p,0],ArrowUp:[0,-p],ArrowDown:[0,p]}[k];if(auto)return;if(m){e.preventDefault();kb=true;qX=J.lim(qX+m[0],2,W-2);qY=J.lim(qY+m[1],2,H-2);mue(qX,qY)}else if(k===' '){e.preventDefault();kb=true;pulsa?sube(qX,qY):baja(qX,qY)}else if(k==='Enter'){e.preventDefault();kb=true;baja(qX,qY);sube(qX,qY)}}};
  Object.keys(ev).forEach(k=>lien.addEventListener(k,ev[k]));
  const tam=()=>{const r=caja.clientWidth||328,alto=Math.max(250,innerHeight-(innerWidth<820?212:310)),w=Math.min(r,alto*W/H,520);lien.style.width=Math.round(w)+'px';lien.style.height=Math.round(w*H/W)+'px';const k=Math.min(3,(window.devicePixelRatio||1)*w/W);lien.width=Math.round(W*k);lien.height=Math.round(H*k);ctx.setTransform(k,0,0,k,0,0)};
  const ciclo=t=>{if(muerto)return;const dt=ult?(t-ult)/1000:0;ult=t;if(!document.hidden){J.tick(dt);J.pinta()}raf=requestAnimationFrame(ciclo)};
  caja.append(lien);const fila=document.createElement('div');fila.className='jg-fila';
  const bt=(t,f)=>{const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=t;b.onclick=f;fila.append(b);return b};
  bt('Ayuda',()=>J.ayuda());bt('Empezar de nuevo',()=>{arma();api.otra&&api.otra()});caja.append(fila);
  window.addEventListener('resize',tam);tam();arma();raf=requestAnimationFrame(ciclo);
  J.lienzo=lien;J.destruir=()=>{if(muerto)return;muerto=true;cancelAnimationFrame(raf);window.removeEventListener('resize',tam);Object.keys(ev).forEach(k=>lien.removeEventListener(k,ev[k]));fin();if(juegoActual===J)juegoActual=null};
  juegoActual=J;return J}
registrarPractica('juego',(caja,D,api)=>{const J=crearNucleo(caja,D,api);return ()=>J.destruir()});
