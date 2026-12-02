/* ---------- manos a la obra: en cada caso se prueba una tarea del oficio ----------
   registrarPractica(tipo, fn)  fn(caja, datos, api) dibuja dentro de «caja».
   api.listo(resumen)  se llama una vez, al lograr la tarea (resumen: frase corta en pasado).
   api.avisar(texto)   mensaje breve (también lo lee el lector de pantalla).
   api.bien() / api.casi()  sonido y gesto; un intento fallido nunca termina la tarea ni quita puntos.
   api.calm            true si la persona pidió menos movimiento.
   fn puede devolver una función para limpiar (temporizadores, eventos globales). */
const PRACTICAS={};
function registrarPractica(tipo,fn){PRACTICAS[tipo]=fn}
let limpiarPractica=null;
function practica(done){
  closeChat();clearB();if(limpiarPractica){limpiarPractica();limpiarPractica=null}
  const D=(ISLAS[islaActiva].PRACTICAS||{})[S.p.id],x=['Manos a la obra','pra',D?D.resultado:'Hiciste tu parte con el equipo.'];
  if(!D||!PRACTICAS[D.tipo]||(D.tipo==='juego'&&!JUEGOS[D.juego])){S.note='';return outro(x,done)}
  if(ok&&D.sim&&SIMS[D.sim.nombre]){try{const cerrar=(nota,logro,foto)=>{if(limpiarPractica){limpiarPractica();limpiarPractica=null}const P=S.pend=S.pend||{};S.foto=S.foto||{};if(foto)S.foto[S.p.id]=foto;else delete S.foto[S.p.id];if(!nota)P[S.p.id]='salto';else if(logro===false){P[S.p.id]='fallo';nota=''}S.note=nota||'';x[2]=nota||(P[S.p.id]==='fallo'?'Tu solución todavía no cumplió la meta. Puedes volver a intentarlo desde el mapa.':'Saltaste la práctica. Puedes jugarla desde el mapa.');outro(x,done)};stopSay();const X=crearSim(D.sim,{fin:(r,l,f)=>cerrar(r,l,f),salir:()=>cerrar('')});limpiarPractica=()=>X.destruir();return}catch(e){console.error(e);if(simActual)simActual.destruir()}}
  const N=cast();if(ok){rings.visible=false;const A=avatar.position,pts=N.map(n=>n.position).concat([A]),cx=pts.reduce((s,q)=>s+q.x,0)/4,cz=pts.reduce((s,q)=>s+q.z,0)/4;N.forEach(n=>n.userData.look=A);stage({look:new THREE.Vector3(cx,0,cz),dist:8.2,h:4.2,ang:bestAngle(pts,cx,cz,S.p.cam,8.2,4.2,N),skip:N,face:1})}
  S.ctx='Problema: '+S.p.s+' El joven practica una tarea de '+ISLAS[islaActiva].carrera+': '+D.titulo+'. '+D.instruccion;
  el({tag:'Paso 2 de 3 · Práctica',t:esc(D.titulo),tall:1,wide:1,eko:1,body:'<p class="pa-ins">'+esc(D.instruccion)+'</p><div class="practica" data-tipo="'+D.tipo+'"></div><p class="practica-aviso" role="status" aria-live="polite"></p><div class="row act" id="pact" hidden><button class="main" id="n" disabled>Terminar</button></div>',read:D.instruccion});document.body.classList.add('prac');document.body.classList.toggle('jugando',D.tipo==='juego');
  const sk=document.createElement('button');sk.className='chip';sk.id='sk';sk.textContent='Saltar';$('#sp').before(sk);
  const aviso=Q.querySelector('.practica-aviso');let hecho=false;
  const api={calm,avisar:t=>{aviso.textContent=t},bien:()=>{sfx('pop');if(ok)emote(N[0],'!')},casi:()=>sfx('tense'),otra:()=>{aviso.classList.remove('ok')},listo:r=>{aviso.textContent='¡Listo! '+r;aviso.classList.add('ok');if(hecho)return;hecho=true;S.note=r;aviso.textContent='¡Listo! '+r;aviso.classList.add('ok');$('#pact').hidden=false;$('#n').disabled=false;sk.hidden=true;sfx('warm');if(ok){N.forEach((n,i)=>later(()=>emote(n,'♥'),i*200));confetti(avatar.position.x,2.6,avatar.position.z)}$('#n').scrollIntoView({block:'nearest'})}};
  try{limpiarPractica=PRACTICAS[D.tipo](Q.querySelector('.practica'),D,api)||null}catch(e){console.error(e);api.listo(D.resultado)}
  const fin=()=>{document.body.classList.remove('prac','jugando');if(limpiarPractica){limpiarPractica();limpiarPractica=null}outro(x,done)};
  on('#n',fin);on('#sk',()=>{if(!hecho){S.note='';(S.pend=S.pend||{})[S.p.id]='salto';x[2]='Saltaste la práctica. Puedes jugarla desde el mapa.'}fin()})}
