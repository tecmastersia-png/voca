/* ================= RESULTADOS VISUALES ================= */
const AC_={'Tecnología':['#2f5fe0','<path d="M4 5h16v11H4zM9 20h6M12 16v4"/>','tec'],'Ingeniería':['#b85c00','<path d="M3 20h18M6 20V8l6-4 6 4v12M10 20v-6h4v6"/>','ing'],'Salud':['#0d8069','<path d="M12 5v14M5 12h14"/><circle cx="12" cy="12" r="9.500"/>','sal'],'Negocios':['#8a6500','<path d="M4 19h16M6 16l4-5 4 3 5-8"/>','neg'],'Sociales y comunicación':['#5b34d6','<path d="M4 5h16v11H10l-5 4v-4H4z"/>','soc'],'Arte y diseño':['#c21f5c','<path d="M4 20l3-8 9-9 5 5-9 9-8 3zM14 5l5 5"/>','art'],'Industria':['#42607c','<circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2 2M16.400 16.400l2 2M18.400 5.600l-2 2M7.600 16.400l-2 2"/>','ind'],'Servicios':['#bf4524','<path d="M5 11a7 7 0 0 1 14 0zM3 11h18M12 4V2M6 15h12v5H6z"/>','ser']};
const svg3=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
const IC={ok:svg3('<path d="M5 12l5 5 9-10"/>'),ask:svg3('<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.300-1 .8-1 1.700M12 17h0"/>'),warn:svg3('<path d="M12 4l9 16H3zM12 10v4M12 17h0"/>'),door:svg3('<path d="M6 21V4h10v17M4 21h16M13 12h0"/>')};
const area3=c=>AC_[c.a]||AC_['Servicios'];
const ico=c=>'<span class="ic" style="--c:'+area3(c)[0]+'">'+svg3(area3(c)[1])+'</span>';
const soles=n=>'S/ '+n.toLocaleString('es-PE');
/* tres portales: el avatar queda enmarcado en el que elige */
let gates=[];
function portales(cs){if(!ok)return;gates.forEach(g=>{scene.remove(g);soltar(g)});gates=[];if(!cs)return;
  cs.forEach((x,i)=>{const g=new THREE.Group(),col=new THREE.Color(area3(x.c)[0]).getHex(),s=new THREE.Group();
    s.add(cyl(.95,1.05,.16,0xffffff,0,.08,0,36),tor(.92,.13,col,0,1.35,0),cyl(.1,.12,.5,col,-.75,.4,0,12),cyl(.1,.12,.5,col,.75,.4,0,12));
    if(typeof emblema==='function'){const e=emblema(area3(x.c)[2]);e.scale.setScalar(.72);e.position.y=2.35;s.add(e)}
    g.add(bake(s));const p=new THREE.Mesh(new THREE.CircleGeometry(.84,40),new THREE.MeshBasicMaterial({color:C(col),transparent:true,opacity:.34,side:THREE.DoubleSide}));p.position.y=1.35;g.add(p);g.userData.p=p;
    g.position.set([-2.15,0,2.15][i],.1,9.3);g.rotation.y=[.1,0,-.1][i];scene.add(g);gates.push(g)});}
function brillo(t){gates.forEach((g,i)=>{const on=i===sel;g.userData.p.material.opacity=on?.6+.2*Math.sin(t*3):.22;const s=on?1.32:.86;if(on){const A=avatar.position,k=calm?1:.09;A.x+=(g.position.x-A.x)*k;A.z+=(9.9-A.z)*k}g.scale.lerp(new THREE.Vector3(s,s,s),.1)})}
function coincide(x){const I=ints();return '<div class="match">'+x.c.i.map(i=>'<span class="'+(I.includes(i)?'y':'')+'">'+(I.includes(i)?IC.ok:'')+i+'</span>').join('')+'</div>'}
function anios(c){return '<div class="yrs" role="img" aria-label="'+c.d+' años">'+Array.from({length:7},(_,i)=>'<i class="'+(i<c.d?'f':'')+'">'+(i+1)+'</i>').join('')+'</div>'}
function pago(c){const M=4500,p=n=>Math.min(100,n/M*100),b=typeof V.bud==='number'?V.bud:null,mid=Math.max(16,Math.min(84,(p(c.mn)+p(c.mx))/2)),my=b?Math.max(12,Math.min(88,p(b))):0;
  return '<div class="pay" role="img" aria-label="Pensión de referencia entre '+c.mn+' y '+c.mx+' soles al mes'+(b?'. Dijiste hasta '+b+' soles':V.bud==='mas1500'?'. Dijiste más de 1500 soles':'')+'"><span class="tx t" style="left:'+mid+'%;transform:translateX(-'+mid+'%)">'+soles(c.mn)+' a '+soles(c.mx)+' al mes</span><div class="ax"><span class="rg" style="left:'+p(c.mn)+'%;width:'+(p(c.mx)-p(c.mn))+'%"></span>'+(b?'<span class="me" style="left:'+p(b)+'%"></span>':'')+'</div>'+(b?'<span class="tx b" style="left:'+my+'%;transform:translateX(-'+my+'%)">Lo que dijiste: '+soles(b)+'</span>':V.bud==='mas1500'?'':'<span class="tx b" style="left:0">'+soles(0)+'</span><span class="tx b" style="right:0">'+soles(M)+'</span>')+(V.bud==='mas1500'?'<span class="tx b" style="left:0">Lo que dijiste: más de S/ 1,500</span>':'')+'</div>'}
/* de dónde sale cada cifra: la fila exacta de la base del reto y dónde comprobarla */
const PEC='https://ponteencarrera.minedu.gob.pe/pec-portal-web/';
function fte(c,extra,corta){return '<p class="fte">'+IC.ask+'<span><b>Fuente:</b> '+(EJEMPLO?'datos de ejemplo, inventados (falta la base del reto)':corta?'la misma base, fila '+c.id:'base de carreras de Manantial para HACK[CIS] UNI 2026, fila '+c.id+', revisada el 28-nov-2026')+'. '+extra+'</span></p>'}
function paths(i){fase=3;cards=top3();sel=Math.min(i,2);const x=cards[sel],c=x.c;S.scene='avatar';S.face=0;nav(1);const nuevo=S.gk!==cards.map(y=>y.c.id).join();S.gk=cards.map(y=>y.c.id).join();S.suit=c.id==='C21'?'terno':(AREA_SUIT[c.a]||'blazer');
  if(ok){dressUp();stand();if(nuevo||!gates.length)portales(cards)}if(nuevo){sfx('win');if(ok)confetti(0,3,6)}else sfx('pop');
  S.topic=c.n;S.sugs='¿Qué se hace en '+c.n+'?';S.ctx='El joven mira tres caminos: '+cards.map(y=>y.c.n+' ('+y.c.id+')').join(', ')+'. Ficha abierta: '+c.id+' '+c.n+'.';resetChat();
  const pr=pairOf(c)[0],li=(a,ic)=>a.map(d=>'<li>'+ic+'<span>'+d+'</span></li>').join('');
  el({tag:'Tres carreras para explorar · tú decides',t:c.n,eko:1,res:1,wide:1,tall:1,hint:small()?'':'¿Qué te gustaría preguntarle a alguien que ya trabaja en esto?',
    body:'<div class="tabs3">'+cards.map((y,j)=>'<button class="tab3" data-c="'+j+'" style="--c:'+area3(y.c)[0]+'" aria-pressed="'+(j===sel)+'">'+ico(y.c)+y.c.n+'<small>'+(y.ex?'para explorar':y.m.length+(y.m.length>1?' coincidencias':' coincidencia'))+'</small></button>').join('')+'</div>'
    +'<h2>¿Por qué te la mostramos?</h2>'+coincide(x)+'<div class="why" id="why" aria-live="polite">'+porQue(x)+'</div>'
    +'<h2>'+tname(c)+': '+c.d+' años</h2>'+anios(c)+fte(c,'La duración puede variar según la institución y el plan de estudios.')+'<h2>Dónde podrías trabajar</h2><div class="outs">'+c.s.map(s=>'<div>'+IC.door+s+'</div>').join('')+'</div>'
    +'<h2>Qué te piden</h2><ul class="steps3">'+li(c.r,IC.ok)+'</ul>'+fte(c,'Cada institución fija sus requisitos y fechas de admisión: confírmalos en su web oficial.',1)+'<h2>Pensión de referencia</h2>'+pago(c)+fte(c,'Es un rango referencial, no el precio de una institución. <a href="'+PEC+'" target="_blank" rel="noopener">Compara costos reales en Ponte en Carrera (Minedu)</a>.',1)
    +'<p>Cursos relacionados: '+c.k.map(k=>k+(V.pf&&V.pf.n[k]?' ('+V.pf.n[k]+')':'')).join(', ')+'.'+(pr?' También existe como '+tname(pr).toLowerCase()+': <b>'+pr.n+'</b>, '+pr.d+' años.':'')+'</p>'
    +'<h2>En qué fijarte</h2><ul class="steps3 w" id="dud">'+li(dudas(x),IC.warn)+'</ul><h2>Qué averiguar</h2><ul class="steps3">'+li(learn(x),IC.ask)+'</ul>'
    +'<h2>¿Te ves ahí?</h2><div class="see">'+['Me veo','No sé','No me gusta','No es para alguien como yo'].map((f,j)=>'<button data-v="'+j+'" aria-pressed="'+((V.see||{})[c.id]===j)+'">'+f+'</button>').join('')+'</div>'
    +'<div class="row act"><button class="main" id="fa">Ver mi plan</button><button class="chip" id="wi">Cambiar mis gustos</button><button class="chip" id="mp">'+'Jugar más'+'</button></div>',
    read:tname(c)+', '+c.d+' años. '+reasons(x).replace(/<[^>]+>/g,'')+' Podrías trabajar en '+c.s.join(', ')+'.'});
  explicarIA();on('[data-c]',b=>paths(+b.dataset.c));
  on('[data-v]',b=>{const j=+b.dataset.v;V.see=V.see||{};V.see[c.id]=j;if(j===2){V.no.push(c.id);toast('Bajó de tu lista. Puedes recuperarla en «Cambiar mis gustos».');return paths(sel)}Q.querySelectorAll('[data-v]').forEach(q=>q.setAttribute('aria-pressed',q===b));toast(['¡Guardado!','Está bien no saber.','','No la quitamos. Puedes conversarlo con Eko o en casa.'][j])});
  on('#fa',()=>{portales();sheet()});on('#wi',()=>{portales();whatif()});on('#mp',()=>{portales();mapView()})}
