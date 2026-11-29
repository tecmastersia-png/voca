/* ================= CHAT ================= */
let chatLog=[],busy=null,lastBot='';
$('#eko').innerHTML=EI;$('#ci').innerHTML=EI;$('#cv').innerHTML=VI;
function bubble(t,me){const d=document.createElement('div');d.className='m'+(me?' me':'');d.textContent=t;$('#log').append(d);$('#log').scrollTop=1e6;return d}
function resetChat(){if(busy){busy.abort();busy=null}chatLog=[];$('#log').replaceChildren();lastBot=EKO.saludo;bubble(lastBot)}
function openChat(){$('#nud').hidden=true;document.body.classList.add('talk');$('#chat').hidden=false;$('#ct').textContent=S.topic;if(!$('#log').children.length)resetChat();sug();if(!small())$('#ti').focus()}
function closeChat(){document.body.classList.remove('talk');$('#chat').hidden=true;if(spBtn===$('#cv'))stopSay()}
function sug(){const a=[['¿Qué pensaría el otro lado?','otro'],['¿Qué me falta saber?','falta'],[S.sugs||'¿Así trabaja un abogado?','oficio']];$('#sug').replaceChildren(...a.map(q=>{const b=document.createElement('button');b.type='button';b.textContent=q[0];b.onclick=()=>send(q[0],q[1]);return b}))}
function prep(k,t){if(k)return PREP[k];if(/otr[oa]|lado|vecin|persona/i.test(t))return PREP.otro;if(/falta|saber|prueba|cierto|dato/i.test(t))return PREP.falta;if(/abogad|trabaj|carrera|derecho|profesi/i.test(t))return PREP.oficio;return PREP.duda}
async function pedir(ruta,cuerpo,signal){const r=await fetch(ruta,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(cuerpo),signal});const o=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(o.error||'error'),{code:r.status});return o}
async function send(t,k){
  t=t.trim();if(!t||busy)return;S.asked=true;bubble(t,true);chatLog.push({role:'user',content:t});const d=bubble('…');d.setAttribute('aria-busy','true');
  const ac=busy=new AbortController();let r='';
  try{const o=await pedir('/api/eko',{mensajes:chatLog.slice(-8),contexto:'Tema: '+S.topic+'. '+(S.ctx||'')},ac.signal);r=o.texto}catch(e){if(ac.signal.aborted)return;if(e.code===429)r='Vamos muy rápido. Espera un momento y seguimos.'}
  if(busy!==ac)return;busy=null;if(!r)r=prep(k,t);
  d.removeAttribute('aria-busy');d.textContent=r;lastBot=r;chatLog.push({role:'assistant',content:r});$('#log').scrollTop=1e6}
$('#say').addEventListener('submit',e=>{e.preventDefault();const t=$('#ti').value;$('#ti').value='';send(t)});
$('#eko').onclick=openChat;$('#cx').onclick=()=>{closeChat();$('#eko').focus()};$('#cv').onclick=e=>say(lastBot,$('#cv'));
