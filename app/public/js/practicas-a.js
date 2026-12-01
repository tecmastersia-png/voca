/* ---------- mecánicas de las prácticas: revisar, sostener, juicio, ordenar, mover ---------- */
const paE=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.textContent=h;return e};
const paB=(txt,f,c)=>{const b=paE('button',c||'chip',txt);b.type='button';b.onclick=f;return b};
/* dibujo que se repinta con el estado; los textos de los dibujos son fijos, nunca datos */
function paLienzo(caja,fn,alt){const d=paE('div','pa-lienzo');d.setAttribute('role','img');d.setAttribute('aria-label',alt);const c=paE('div','pa-svg');d.append(c);caja.append(d);const pinta=e=>{c.innerHTML='<svg viewBox="0 0 320 200" aria-hidden="true">'+fn(e||{})+'</svg>'};return {d,pinta}}
const paPasos=(caja,n)=>{const p=paE('div','pa-pasos');for(let i=0;i<n;i++)p.append(paE('i'));caja.append(p);return k=>[...p.children].forEach((x,i)=>x.classList.toggle('y',i<k))};

/* REVISAR: tocar las partes hasta hallar la que falla; luego, si hay «final», sostener para comprobar */
registrarPractica('revisar',(caja,D,api)=>{
  const e={vistas:[],falla:false,nivel:0},L=paLienzo(caja,ARTEP[D.dibujo],D.titulo);L.pinta(e);let fuera=()=>{};
  const z=paE('div','pa-zonas');L.d.append(z);
  const repinta=()=>L.pinta(e);
  const lect=paE('p','pa-lectura',D.inicio||'Toca una parte para revisarla.');caja.append(lect);
  D.partes.forEach((p,i)=>{const b=paE('button','pa-zona');b.type='button';b.style.left=p.x/3.2+'%';b.style.top=p.y/2+'%';b.setAttribute('aria-label','Revisar: '+p.n);b.append(paE('span','',p.n));
    b.onclick=()=>{if(e.falla)return;if(!e.vistas.includes(i))e.vistas.push(i);b.classList.add(p.falla?'mal':'ok');lect.textContent=p.n+': '+p.dice;if(p.falla){if(e.vistas.length<2&&D.partes.length>3){lect.textContent+=' Compara con otra parte para estar seguro.';b.classList.remove('mal');b.classList.add('duda');repinta();return}e.falla=true;api.bien();repinta();sigue()}else{sfx('pop');repinta()}};z.append(b)});
  function sigue(){if(!D.final){api.listo(D.resultado);return}
    api.avisar(D.final.avisa);const b=paSostener(caja,D.final.boton,n=>{e.nivel=n;repinta()},n=>{if(n>=.98){b.remove();api.listo(D.resultado)}else api.avisar('Casi. Mantén presionado hasta el final.')},()=>{b.remove();api.listo(D.resultado)});fuera=b.fuera}
  repinta();return ()=>fuera()});

/* botón de sostener: con dedo, ratón, Espacio o Enter */
function paSostener(caja,txt,mueve,suelta,lleno,vel){const b=paE('button','main pa-sos',txt);b.type='button';let n=0,t=0,on=false;
  const tic=()=>{n=Math.min(1,n+(vel||.018));mueve(n);if(n>=1&&lleno){fin();lleno()}},ini=ev=>{if(ev)ev.preventDefault();if(on)return;on=true;b.classList.add('on');t=setInterval(tic,40)},fin=()=>{if(!on)return false;on=false;b.classList.remove('on');clearInterval(t);return true},sol=()=>{if(fin()){suelta(n);n=0;mueve(0)}};
  b.addEventListener('pointerdown',ini);['pointerup','pointercancel','pointerleave'].forEach(k=>b.addEventListener(k,sol));
  b.addEventListener('keydown',ev=>{if((ev.key===' '||ev.key==='Enter')&&!ev.repeat)ini(ev);else if(ev.key===' '||ev.key==='Enter')ev.preventDefault()});b.addEventListener('keyup',ev=>{if(ev.key===' '||ev.key==='Enter')sol()});b.addEventListener('click',ev=>ev.preventDefault());b.addEventListener('contextmenu',ev=>ev.preventDefault());
  b.fuera=()=>{on=false;clearInterval(t)};caja.append(b);return b}

/* SOSTENER: varias rondas; se suelta dentro de la zona verde (o se llena del todo) */
registrarPractica('sostener',(caja,D,api)=>{
  const e={ronda:0,nivel:0,hechas:[]},L=paLienzo(caja,ARTEP[D.dibujo],D.titulo),marca=paPasos(caja,D.rondas.length),lect=paE('p','pa-lectura','');caja.append(lect);let b=null;
  const ronda=()=>{const r=D.rondas[e.ronda];e.nivel=0;L.pinta(e);lect.textContent=r.pide;if(b)b.remove();const ok=()=>{e.hechas.push(e.ronda);api.bien();lect.textContent=r.bien;marca(e.hechas.length);b.fuera();b.remove();b=null;if(e.hechas.length===D.rondas.length){e.fin=true;L.pinta(e);api.listo(D.resultado)}else{const n=paB('Siguiente',()=>{n.remove();e.ronda++;ronda()},'main');caja.append(n);n.focus();L.pinta(Object.assign(e,{nivel:1}))}};
    b=paSostener(caja,r.boton,n=>{e.nivel=n;L.pinta(e)},n=>{if(r.hasta?n>=.97:(n>=r.de&&n<=r.a))ok();else api.avisar(n<(r.de||.97)?'Un poco más: suelta en la zona verde.':'Te pasaste. Inténtalo otra vez con calma.')},r.hasta?ok:null,r.vel)};
  ronda();return ()=>b&&b.fuera()});

/* JUICIO: la jueza da la palabra; a cada dicho se responde con lo que corresponde y la balanza se mueve */
registrarPractica('juicio',(caja,D,api)=>{
  const e={turno:0,balanza:D.parte||-.5,habla:0},L=paLienzo(caja,ARTEP.sala,'Sala de audiencia con una balanza'),marca=paPasos(caja,D.turnos.length),dice=paE('p','pa-dice'),op=paE('div','opts');caja.append(dice,op);
  const ver=()=>{const t=D.turnos[e.turno];e.habla=t.habla;L.pinta(e);dice.replaceChildren(paE('b','',t.quien+': '),'«'+t.dice+'»');op.replaceChildren(...t.op.map(o=>{const b=paE('button','opt');b.type='button';b.append(paE('b','',o[0]),paE('span','',o[1]));b.onclick=()=>{if(o[2]){e.turno++;e.balanza=(D.parte||-.5)*(1-e.turno/D.turnos.length);marca(e.turno);api.bien();api.avisar(o[3]);if(e.turno<D.turnos.length){ver();op.firstChild.focus({preventScroll:true})}else{e.balanza=0;e.fin=true;L.pinta(e);op.replaceChildren();dice.textContent='Jueza: «Escuché a todas las partes. Ahora pueden acordar.»';api.listo(D.resultado)}}else{b.disabled=true;api.casi();api.avisar(o[3])}};return b}))};
  ver()});

/* ORDENAR: tocar las tarjetas en el orden correcto; se comprueba paso a paso al final */
registrarPractica('ordenar',(caja,D,api)=>{
  const e={n:0,fin:false},L=paLienzo(caja,ARTEP[D.dibujo],D.titulo),fila=paE('ol','pa-fila'),mazo=paE('div','pa-mazo');L.pinta(e);caja.append(mazo,fila);const pk=[];
  const pinta=()=>{fila.replaceChildren(...D.pasos.map((_,i)=>{const li=paE('li');if(pk[i]!==undefined){const b=paB(D.pasos[pk[i]],()=>{if(e.fin)return;pk.splice(i,1);pinta()},'pa-carta');b.setAttribute('aria-label','Quitar: '+D.pasos[pk[i]]);li.append(b)}return li}));
    mazo.replaceChildren(...D.mezcla.filter(i=>!pk.includes(i)).map(i=>paB(D.pasos[i],()=>{pk.push(i);sfx('pop');pinta();if(pk.length===D.pasos.length)prueba()},'pa-carta')))};
  const prueba=()=>{let k=0;while(k<pk.length&&pk[k]===k)k++;e.n=k;L.pinta(e);if(k===pk.length){e.fin=true;L.pinta(e);api.listo(D.resultado);return}
    api.casi();api.avisar((k?'Los primeros '+k+' van bien. ':'')+(D.pistas[k]||'Prueba otro orden.'));const li=fila.children[k];if(li)li.classList.add('mal');mazo.replaceChildren(paB('Reordenar desde ahí',()=>{pk.length=k;pinta();mazo.firstChild&&mazo.firstChild.focus()},'main'))};
  pinta()});

/* MOVER: tocar una ficha y luego su lugar (también arrastrando) */
registrarPractica('mover',(caja,D,api)=>{
  const puesto={},fichas=paE('div','pa-fichas'),sitios=paE('div','pa-sitios');let sel=null,drag=null;
  if(D.dibujo){var L=paLienzo(caja,ARTEP[D.dibujo],D.titulo);L.pinta({n:0,total:D.fichas.length,puesto})}
  caja.append(fichas,sitios);
  const faltan=()=>D.fichas.filter((_,i)=>puesto[i]===undefined).length;
  const poner=(i,s)=>{const f=D.fichas[i];if(f.va!==s){api.casi();api.avisar(f.pista||'Prueba en otro lugar.');sel=null;pinta();return}puesto[i]=s;sel=null;api.bien();api.avisar(f.bien||'');pinta();if(L)L.pinta({n:Object.keys(puesto).length,total:D.fichas.length,puesto});if(!faltan())api.listo(D.resultado);else{const q=fichas.querySelector('button');q&&q.focus({preventScroll:true})}};
  const ficha=(f,i)=>{const b=paE('button','pa-ficha'+(sel===i?' sel':''));b.type='button';b.innerHTML=ICOP[f.ico]?'<svg viewBox="0 0 40 40" aria-hidden="true">'+ICOP[f.ico]+'</svg>':'';b.append(paE('span','',f.n));b.setAttribute('aria-pressed',sel===i);b.onclick=()=>{sel=sel===i?null:i;sfx('pop');pinta();if(sel!==null){api.avisar('Ahora toca su lugar.');}};
    b.addEventListener('pointerdown',ev=>{drag={i,x:ev.clientX,y:ev.clientY,b,id:ev.pointerId,m:false}});return b};
  const pinta=()=>{fichas.replaceChildren(...D.fichas.map((f,i)=>puesto[i]===undefined?ficha(f,i):null).filter(Boolean));
    sitios.replaceChildren(...D.sitios.map((s,k)=>{const b=paE('button','pa-sitio'+(sel!==null?' abre':''));b.type='button';b.dataset.k=k;b.append(paE('b','',s.n),paE('small','',s.d||''));const c=paE('span','pa-dentro');Object.keys(puesto).filter(i=>puesto[i]===k).forEach(i=>{const q=paE('i');q.title=D.fichas[i].n;q.innerHTML=ICOP[D.fichas[i].ico]?'<svg viewBox="0 0 40 40" aria-hidden="true">'+ICOP[D.fichas[i].ico]+'</svg>':'';if(!q.innerHTML)q.textContent=D.fichas[i].n;c.append(q)});b.append(c);b.onclick=()=>{if(sel===null){api.avisar('Primero toca una ficha.');return}poner(sel,k)};return b}))};
  const mv=ev=>{if(!drag||drag.id!==ev.pointerId)return;const dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;if(!drag.m&&Math.hypot(dx,dy)<9)return;drag.m=true;drag.b.style.transform='translate('+dx+'px,'+dy+'px) scale(1.05)';drag.b.style.zIndex=9};
  const up=ev=>{if(!drag||drag.id!==ev.pointerId)return;const d=drag;drag=null;d.b.style.transform='';if(!d.m)return;d.b.style.pointerEvents='none';const q=document.elementFromPoint(ev.clientX,ev.clientY),s=q&&q.closest('.pa-sitio');d.b.style.pointerEvents='';d.b.addEventListener('click',x=>{x.stopImmediatePropagation();x.preventDefault()},{capture:true,once:true});if(s)setTimeout(()=>poner(d.i,+s.dataset.k),0);else setTimeout(pinta,0)};
  document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
  pinta();return ()=>{document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up)}});
