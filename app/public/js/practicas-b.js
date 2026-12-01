/* ---------- mecánicas de las prácticas: componer, graduar, girar, tiempos ---------- */

/* COMPONER: elegir por categoría con vista previa viva; «Probar» comprueba y explica */
registrarPractica('componer',(caja,D,api)=>{
  const e={v:D.grupos.map(g=>g.empieza||0),prueba:0},L=paLienzo(caja,ARTEP[D.dibujo],D.titulo);L.pinta(e);let t=0,hecho=false;
  D.grupos.forEach((g,k)=>{const f=paE('div','pa-grupo');f.append(paE('b','',g.n));const r=paE('div','pa-ops');g.op.forEach((o,i)=>{const b=paB(o,()=>{if(hecho)return;e.v[k]=i;e.prueba=0;clearInterval(t);sfx('pop');[...r.children].forEach((x,j)=>x.setAttribute('aria-pressed',j===i));L.pinta(e);api.avisar('')});b.setAttribute('aria-pressed',i===e.v[k]);r.append(b)});f.append(r);caja.append(f)});
  const b=paB(D.boton||'Probar',()=>{if(hecho)return;b.disabled=true;clearInterval(t);const mal=D.reglas.find(r=>!r.si.every(([k,ok])=>ok.includes(e.v[k])));e.falla=!!mal;const fin=()=>{b.disabled=false;e.prueba=1;L.pinta(e);if(mal){api.casi();api.avisar(mal.dice)}else{hecho=true;b.remove();e.fin=true;L.pinta(e);api.listo(D.resultado)}};
    if(api.calm){fin();return}e.prueba=0;t=setInterval(()=>{e.prueba=Math.min(1,e.prueba+.04);L.pinta(e);if(e.prueba>=1){clearInterval(t);fin()}},40)},'main');caja.append(b);
  return ()=>clearInterval(t)});

/* GRADUAR: una o más palancas; el dibujo reacciona y se logra al quedar en rango */
registrarPractica('graduar',(caja,D,api)=>{
  const e={v:D.palancas.map(p=>p.empieza),prueba:0},L=paLienzo(caja,ARTEP[D.dibujo],D.titulo),lect=paE('p','pa-lectura','');let hecho=false;
  const ver=()=>{L.pinta(e);const s=e.v.reduce((a,b)=>a+b,0);lect.textContent=D.total?'Repartido: '+s+' de '+D.total:''};
  D.palancas.forEach((p,k)=>{const f=paE('label','pa-palanca');f.append(paE('b','',p.n));const r=paE('input');r.type='range';r.min=0;r.max=p.max||10;r.step=1;r.value=p.empieza;r.oninput=()=>{if(hecho){r.value=e.v[k];return}e.v[k]=+r.value;e.prueba=0;ver();api.avisar('')};f.append(r);caja.append(f)});
  caja.append(lect);const b=paB(D.boton||'Probar',()=>{const s=e.v.reduce((a,c)=>a+c,0);let m=D.total&&s!==D.total?(s>D.total?'Se pasa del total: baja alguna palanca.':'Todavía queda por repartir.'):'';if(!m)D.palancas.some((p,k)=>{if(e.v[k]<p.de){m=p.poco;return true}if(e.v[k]>p.a){m=p.mucho;return true}});e.prueba=1;e.falla=!!m;L.pinta(e);if(m){api.casi();api.avisar(m)}else{hecho=true;e.fin=true;b.remove();L.pinta(e);api.listo(D.resultado)}},'main');caja.append(b);ver()});

/* GIRAR: canaletas que se giran hasta llevar el agua */
registrarPractica('girar',(caja,D,api)=>{
  /* tipos: r recta, c codo; salidas 0 arriba,1 derecha,2 abajo,3 izquierda */
  const W=4,H=3,T=D.mapa,g=D.giros.slice(),cel=paE('div','pa-tubos');let hecho=false;
  const sal=i=>{const b=T[i]==='r'?[1,3]:T[i]==='c'?[1,2]:[];return b.map(x=>(x+g[i])%4)},DX=[0,1,0,-1],DY=[-1,0,1,0];
  const flujo=()=>{const m=new Set();let i=D.entra,ent=3,fin=false;while(i>=0){if(m.has(i)||!sal(i).includes(ent))break;m.add(i);const s=sal(i).find(x=>x!==ent),x=i%W+DX[s],y=Math.floor(i/W)+DY[s];if(i===D.sale&&s===1){fin=true;break}if(x<0||y<0||x>=W||y>=H)break;i=y*W+x;ent=(s+2)%4}return {m,fin}};
  const ver=()=>{const f=flujo();[...cel.children].forEach((b,i)=>{b.firstChild&&(b.firstChild.style.transform='rotate('+g[i]*90+'deg)');b.classList.toggle('agua',f.m.has(i))});if(f.fin&&!hecho){hecho=true;cel.classList.add('fin');api.listo(D.resultado)}};
  T.split('').forEach((t,i)=>{const b=paE('button','pa-tubo');b.type='button';if(t==='.'){b.disabled=true;b.setAttribute('aria-hidden','true')}else{b.setAttribute('aria-label','Canaleta '+(i+1)+', girar');b.innerHTML='<svg viewBox="0 0 60 60" aria-hidden="true">'+(t==='r'?'<path d="M0 30H60"/>':'<path d="M60 30H42Q30 30 30 42V60"/>')+'</svg>';b.onclick=()=>{if(hecho)return;g[i]=(g[i]+1);sfx('pop');ver()}}cel.append(b)});
  const m=paE('div','pa-agua');m.append(paE('span','pa-ini','Agua de la cancha'),cel,paE('span','pa-fin','Jardín'));caja.append(m);ver()});

/* TIEMPOS: tres preparaciones avanzan solas; se sacan en la zona verde */
registrarPractica('tiempos',(caja,D,api)=>{
  const e={v:D.ollas.map(()=>0),ok:D.ollas.map(()=>false),hum:D.ollas.map(()=>false)},L=paLienzo(caja,ARTEP[D.dibujo],D.titulo),fila=paE('div','pa-ollas');caja.append(fila);let t=0,corre=false;
  const bs=D.ollas.map((o,k)=>{const b=paB('Sacar '+o.n,()=>{if(!corre||e.ok[k])return;if(e.v[k]>=.6&&e.v[k]<=.86){e.ok[k]=true;b.disabled=true;api.bien();api.avisar(o.n+', en su punto.');L.pinta(e);if(e.ok.every(Boolean)){clearInterval(t);e.fin=true;L.pinta(e);api.listo(D.resultado)}}else{api.casi();api.avisar(e.v[k]<.6?o.n+' aún no está. Espera la zona verde.':o.n+' se pasó: vuelve a empezar.');if(e.v[k]>.86){e.v[k]=0}}},'chip');b.disabled=true;fila.append(b);return b});
  const go=paB('Encender la cocina',()=>{corre=true;go.remove();bs.forEach(b=>b.disabled=false);bs[0].focus();t=setInterval(()=>{D.ollas.forEach((o,k)=>{if(e.ok[k])return;e.v[k]+=o.vel*(api.calm?.6:1);if(e.v[k]>=1.12){e.v[k]=0;api.avisar(o.n+' se pasó: vuelve a empezar.')}});L.pinta(e)},80)},'main');caja.append(go);L.pinta(e);return ()=>clearInterval(t)});
