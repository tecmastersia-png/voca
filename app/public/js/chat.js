/* ================= CHAT ================= */
let chatLog=[],busy=null,lastBot='',pendiente='';
$('#eko').innerHTML=EI;$('#ci').innerHTML=EI;$('#cv').innerHTML=VI;
function bubble(t,me){const d=document.createElement('div');d.className='m'+(me?' me':'');d.textContent=t;$('#log').append(d);$('#log').scrollTop=1e6;return d}
function resetChat(){if(busy){busy.abort();busy=null;chatWait(false);if(!$('#ti').value)$('#ti').value=pendiente;pendiente=''}chatLog=[];$('#log').replaceChildren();lastBot=S.p?guia():EKO.saludo;bubble(lastBot)}
/* lo que Eko sabe del caso: se usa para saludar, para responder sin IA y para dar contexto a la IA */
const fase3=()=>S.k===1?'la práctica':S.k===2?'el acuerdo':'entender el problema';
function ahora(){const t=Q.querySelector('h1'),b=[...Q.querySelectorAll('.opt,.doc .chip strong,.main:not(:disabled)')].map(x=>x.textContent.trim()).filter(Boolean).slice(0,8);return {t:t?t.textContent:'',b}}
function guia(){const p=S.p,q=ahora();return 'Caso: «'+p.n+'». La meta es '+p.mi+'. '+(q.t&&q.t!==p.n?'Ahora: '+q.t+' ':'')+'Pregúntame por las personas, las pistas o qué cambia con cada opción.'}
function contexto(){const p=S.p,si=typeof simActual!=='undefined'&&simActual&&simActual.contexto?simActual.contexto()+' ':'';if(!p)return si+(S.ctx||'');if(si)return si+'Caso: '+p.n+'. '+p.s+' Carrera: '+ISLAS[islaActiva].carrera+'.';const D=SC[p.id],pr=(ISLAS[islaActiva].PRACTICAS||{})[p.id],q=ahora(),v=S.clues[p.id]||[];return ['Carrera: '+ISLAS[islaActiva].carrera,'Caso: '+p.n+'. '+p.s,'Meta: '+p.mi,'Personas y lo que dicen: '+p.it.map(x=>p.c[x[0]]+': «'+x[1]+'»').join(' '),'Pistas que ya encontró: '+(D.c.map((t,i)=>v.includes(t[0])?t[0]+' ('+(((D.pv||[])[i]||{}).dice||'')+')':'').filter(Boolean).join(' ')||'ninguna todavía; hay tres por encontrar si elige investigar en el paso 1'),'Ya escuchó: '+(v.filter(t=>D.v.includes(t)).join(' ')||'a nadie todavía'),'Práctica: '+(pr?pr.titulo+'. '+pr.instruccion:'') ,'Acuerdo final: '+D.a.map(a=>a[0]+' '+a[1].map((o,j)=>o+((a[2]||[])[j]?' ('+a[2][j]+')':'')).join(' / ')).join(' '),S.path?'Su rol: '+S.path.n+'. Ayuda a: '+p.c[S.client]:'','Paso actual: '+(S.path?fase3():'presentación del caso'),'Pantalla ahora: '+q.t+' Opciones visibles: '+q.b.join(' / ')].filter(Boolean).join('. ').replace(/\.\./g,'.')}
function openChat(){$('#nud').hidden=true;document.body.classList.add('talk');$('#chat').hidden=false;$('#ct').textContent=S.topic;if(!chatLog.length&&!busy)resetChat();sug();if(busy)chatWait(true);if(!small())$('#ti').focus()}
function closeChat(){document.body.classList.remove('talk');$('#chat').hidden=true;if(spBtn===$('#cv'))stopSay()}
function sug(){const enSim=typeof simActual!=='undefined'&&simActual;const a=[...(enSim?[['¿Cómo se juega?','ahora'],['¿Qué hago ahora?','ahora'],['¿Qué aprendo con esto?','oficio']]:S.p?[['¿Qué hago ahora?','ahora'],['¿Qué quiere cada persona?','otro'],['¿Qué dicen las pistas?','falta']]:[['¿Para qué sirve esto?','duda']]),...(enSim?[]:[[(!S.p&&S.sugs)||(ISLAS[islaActiva].sug||'¿Así se trabaja en '+ISLAS[islaActiva].carrera+'?'),'oficio']])];$('#sug').replaceChildren(...a.map(q=>{const b=document.createElement('button');b.type='button';b.textContent=q[0];b.onclick=()=>send(q[0],q[1]);return b}))}
function prep(k,t){if(typeof simActual!=='undefined'&&simActual&&simActual.guiaTexto&&k!=='oficio')return simActual.guiaTexto();
  if(!k){if(/otr[oa]|lado|vecin|persona/i.test(t))k='otro';else if(/falta|saber|prueba|cierto|dato/i.test(t))k='falta';else if(/abogad|trabaj|carrera|derecho|profesi|taller|mecatr|mecánic/i.test(t))k='oficio';else k='duda'}
  if(S.p){const p=S.p,D=SC[p.id],q=ahora(),v=S.clues[p.id]||[];if(/ahora|hago|empiezo|toca/i.test(t))k='ahora';if(k==='otro')return p.it.map(x=>p.c[x[0]]+': «'+x[1]+'»').join('\n');if(k==='falta'){const L=D.c.map((x,i)=>v.includes(x[0])&&((D.pv||[])[i]||{}).dice?x[0]+': '+D.pv[i].dice:'').filter(Boolean);return L.length?L.join('\n'):'Todavía no viste pistas. En el paso 1 puedes elegir una opción de investigar.'}if(k==='oficio'){const pr=(ISLAS[islaActiva].PRACTICAS||{})[p.id];return 'En '+ISLAS[islaActiva].carrera+' se hacen tareas como esta: '+(pr?pr.titulo+'.':S.path?S.path.d+'.':p.mi+'.')}return 'Estás en '+(S.path?fase3():'la presentación del caso')+'. '+q.t+(q.b.length?'\nPuedes tocar: '+q.b.join(' · '):'')}
  if(islaActiva!=='social')return {otro:'Piensa en lo que necesita la otra persona.',falta:'Busca la información que falta para entender el problema.',oficio:'Explora las opciones de este caso. ¿Qué te gustaría probar?',duda:'¿Qué te gustaría entender mejor?'}[k];
  return PREP[k];
}
/* una red colgada no deja a Eko esperando para siempre */
function plazo(s){const a=new AbortController(),t=setTimeout(()=>a.abort(),35000);if(s)s.addEventListener('abort',()=>{clearTimeout(t);a.abort()});return a.signal}
async function pedir(ruta,cuerpo,signal){const r=await fetch(ruta,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(cuerpo),signal:plazo(signal)});const o=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(o.error||'error'),{code:r.status});return o}
const CRISIS=/suicid|matarme|me (voy a|quiero|quisiera|podría|gustaría) matar|quitarme la vida|(acabar|terminar) con mi vida|ya no quiero (estar (aquí|acá|viv[oa])|existir)|dejar de existir|no quiero (seguir )?existir|me hago daño|me corto(?! (el|un) (pelo|cabello|dedo))|me quiero (cortar|lastimar|ahorcar)|ahorcarme|no quiero (seguir )?vivi(r|endo)|(me quiero|quiero|quisiera) morir|no vale la pena vivir|mejor (estar )?muert[oa]|sin mí estarían mejor|nadie me extrañaría|autolesi|lastimarme|hacerme daño|me golpea|me pega|abus[oa]|violar|cortarme|desaparecer para siempre/i;
const CUIDADO='Lo que cuentas importa más que el juego. Por favor, habla ahora con un adulto de confianza o con un servicio de emergencia de tu zona. No tienes que pasar por esto a solas. ¿Hay alguien cerca a quien puedas avisar?';
let cuidando=false,avance=false,salir=false;
function cuidado(texto){
  if(cuidando)return;cuidando=true;gen++;if(busy){busy.abort();busy=null;chatWait(false)}stopSay();cur=null;clearTimeout(nt);if(AC&&AC.state==='running')AC.suspend().catch(()=>{});if(conf)conf.visible=false;
  const d=document.createElement('dialog');d.className='cuidado';d.setAttribute('aria-labelledby','cuidado-t');d.innerHTML='<h2 id="cuidado-t">Tomemos una pausa</h2><p></p><div class="row act"><button class="main">Volver cuando quieras</button><button class="chip">Cerrar</button></div>';
  d.querySelector('p').textContent=texto||CUIDADO;document.body.append(d);d.addEventListener('cancel',e=>e.preventDefault());
  const b=d.querySelectorAll('button');b[0].onclick=()=>{cuidando=false;d.close();d.remove()};b[1].onclick=()=>{salir=true;location.reload()};d.showModal();b[0].focus();
}
function chatWait(v){$('#ti').disabled=v;$('#say button').disabled=v;document.querySelectorAll('#sug button, .chat-retry').forEach(b=>b.disabled=v)}
addEventListener('beforeunload',e=>{if(avance&&!salir){e.preventDefault();e.returnValue=''}});
document.addEventListener('click',e=>{if(e.target.closest('#q button, #chat button'))avance=true});
document.addEventListener('input',e=>{if(e.target.closest('#q, #chat'))avance=true});
addEventListener('load',()=>{if(!ok){const n=document.createElement('span');n.className='sin3d';n.textContent='Modo sin 3D';document.querySelector('.top').append(n)}});
async function send(t,k,retry){
  t=t.trim();if(!t||busy||cuidando)return;if(CRISIS.test(t)){cuidado();return}S.asked=true;
  let d;if(!retry)document.querySelectorAll('.chat-retry').forEach(b=>b.remove());if(retry){d=retry;d.replaceChildren()}else{bubble(t,true);chatLog.push({role:'user',content:t});d=bubble('')}
  d.textContent='Pensando…';d.setAttribute('aria-busy','true');chatWait(true);
  const ac=busy=new AbortController();pendiente=t;let o;
  try{o=await pedir('/api/eko',{mensajes:chatLog.slice(-8),contexto:'Tema: '+S.topic+'. '+(V.int.length?'Intereses que confirmó: '+V.int.concat(V.game).join(', ')+'. ':'')+contexto()},ac.signal)}catch(e){if(ac.signal.aborted)return;o={texto:e.code===429?'Vamos muy rápido. Espera un momento y seguimos.':'',modo:'preparado'}}
  if(busy!==ac)return;busy=null;pendiente='';chatWait(false);d.removeAttribute('aria-busy');
  if(o.modo==='cuidado'){const u=d.previousElementSibling;if(u&&u.classList.contains('me'))u.remove();d.remove();chatLog.pop();cuidado(o.texto);return}
  const r=o.texto||prep(k,t);d.textContent=r;lastBot=r;
  chatLog.push({role:'assistant',content:r});
  if(o.modo!=='ia'){const label=document.createElement('small');label.className='chat-meta';label.textContent='Respuesta preparada';d.append(label);const b=document.createElement('button');b.type='button';b.className='chat-retry';b.textContent='Reintentar';b.onclick=()=>{if(busy)return;if(chatLog.at(-1)?.role==='assistant')chatLog.pop();send(t,k,d)};d.append(b)}
  if(Array.isArray(o.fichas))for(const f of o.fichas){
    const card=document.createElement('details');card.className='chat-ficha';card.open=o.fichas.length===1;
    const title=document.createElement('summary');title.textContent='Ficha de '+f.nombre;card.append(title);
    const dl=document.createElement('dl');
    for(const [nombre,valor] of [['Duración',f.duracion_anios+' años'],['Requisitos',(f.requisitos||[]).join(', ')||'No indicados'],['Salidas',(f.salidas||[]).join(', ')||'No indicadas'],['Pensión mensual referencial','S/ '+f.pension_referencial_soles[0]+' a S/ '+f.pension_referencial_soles[1]]]){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=nombre;dd.textContent=valor;dl.append(dt,dd)}
    card.append(dl);if(f.pension_referencial_soles[0]===0){const nota=document.createElement('small');nota.textContent='El 0 no significa que sea gratis.';card.append(nota)}d.append(card);
  }
  if(o.modo==='ia'&&o.verificacion){const detalles=document.createElement('details');detalles.className='chat-traza';const resumen=document.createElement('summary');resumen.textContent=o.verificacion;detalles.append(resumen);const lista=document.createElement('ul');for(const paso of o.pasos||[]){const item=document.createElement('li');item.textContent=paso;lista.append(item)}if(!lista.children.length){const item=document.createElement('li');item.textContent='Respondió sin consultar herramientas en este turno.';lista.append(item)}detalles.append(lista);d.append(detalles)}const u=d.previousElementSibling||d;$('#log').scrollTop=Math.max(0,u.offsetTop-$('#log').offsetTop-8)}
$('#say').addEventListener('submit',e=>{e.preventDefault();const input=$('#ti'),t=input.value;if(!t.trim()||busy||cuidando)return;if(CRISIS.test(t)){input.value='';cuidado();return}input.value='';send(t)});
$('#eko').onclick=openChat;$('#cx').onclick=()=>{closeChat();$('#eko').focus()};$('#cv').onclick=e=>say(lastBot,$('#cv'));
