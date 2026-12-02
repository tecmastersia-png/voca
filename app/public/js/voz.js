/* ================= VOZ ================= */
let speaking=false,spBtn=null,sayN=0,auto=true,touched=false,lastRead='',cur=null;
function setSp(v){speaking=v;if(spBtn)spBtn.classList.toggle('on',v);if(!v)spBtn=null}
function say(txt,btn){
  stopSay();spBtn=btn;
  native(txt,btn)}
let mudo=false;function sinVoz(){if(mudo)return;mudo=true;auto=false;const v=$('#bVoz');if(v){v.firstChild.textContent='Voz no';v.style.opacity=.55;v.setAttribute('aria-pressed',false)}toast('Este dispositivo no lee en voz alta: el texto queda en pantalla.')}
function native(txt,btn){if(mudo||!('speechSynthesis'in window)){setSp(false);sinVoz();return}
  const u=new SpeechSynthesisUtterance(txt),v=speechSynthesis.getVoices().filter(x=>/^es/i.test(x.lang));u.lang='es-PE';u.voice=v.find(x=>/es-(PE|MX|CO|US|419)/i.test(x.lang))||v[0]||null;u.rate=.98;u.onend=()=>setSp(false);u.onerror=e=>{setSp(false);if(e.error!=='interrupted'&&e.error!=='canceled')sinVoz()};spBtn=btn;setSp(true);speechSynthesis.speak(u)}
function stopSay(){sayN++;try{speechSynthesis.cancel()}catch(_){}setSp(false)}
/* la voz arranca sola con cada pregunta; el navegador exige un primer toque */
function autoSay(txt){cur=txt;if(txt===lastRead)return;if(!auto||!touched)return;lastRead=txt;setTimeout(()=>{const b=$('#sp');if(cur===txt&&b&&auto)say(txt,b)},380)}
addEventListener('pointerdown',()=>{if(touched)return;touched=true;const c=cur;setTimeout(()=>{if(cur===c&&c)autoSay(c)},260)},true);
addEventListener('keydown',()=>{if(!touched){touched=true;if(cur)autoSay(cur)}},true);
$('#bVoz').onclick=()=>{auto=!auto;$('#bVoz').firstChild.textContent=auto?'Voz sí':'Voz no';$('#bVoz').style.opacity=auto?1:.55;$('#bVoz').setAttribute('aria-pressed',auto);if(auto&&cur){lastRead='';autoSay(cur)}else stopSay()};
let tw;function toast(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(tw);tw=setTimeout(()=>e.hidden=true,3200)}
