/* Simulación: cada acción ocupa 2 min ficticios. La espera es 2 × la
   posición del aviso; si no se incluye, queda pendiente (6 min). */
registrarSim('recreo',(X,D)=>{
 const es=X.escena,K=kitSim(X,D),V=K.V,T=D.textos;let fase='mirar',prueba=null,reloj=30,calor=30,agoto=false;
 K.cuarto({w:9,d:7,h:3,muro:0xd7cbb8,zocalo:0x8b7865,piso:MATS.concreto(),ventanas:[]});
 // Patio escolar: cancha, banca y zona techada.
 es.add(X.caja(8,.025,.06,0xeee5ce,0,.025,-2.65,.005),X.caja(.06,.025,5,0xeee5ce,-3.9,.025,-.2,.005),X.caja(.06,.025,5,0xeee5ce,3.9,.025,-.2,.005));
 const banco=K.grupo(-3.35,0,-2.55,X.caja(1.4,.12,.45,MATS.madera(),0,.48,0,.03),X.caja(1.4,.5,.09,MATS.madera(),0,.83,-.2,.02));
 [-.55,.55].forEach(x=>banco.add(X.caja(.09,.48,.32,0x536068,x,.24,0,.01)));
 const zona=K.grupo(2.65,0,-2.35,X.caja(2.2,.14,1.55,0x819f9e,0,2.2,0,.04),X.caja(2.2,.08,.1,0xe6e0ce,0,2.14,.73,.01));
 [-.98,.98].forEach(x=>[-.65,.65].forEach(z=>zona.add(X.cil(.035,.035,2.15,K.std(0x596e70,.6,.3),x,1.08,z,8))));
 X.lamina(2.6,.75,480,(g,w,h)=>{g.fillStyle='#d8b273';g.fillRect(0,0,w,h);K.txt(g,'PATIO COMPARTIDO',w/2,h/2,35,'#314d4b','center',700)},-2.4,2.2,-3.46);
 const P=D.personas.map((d,i)=>{const x=-2.45+i*2.3,p=K.persona(x,-1.65,0,{ropa:[0x688897,0x9b7569,0x718b6e][i],pant:0x364550,piel:d.piel,cabello:d.cabello,detalle:true});return {d,p,x}});
 const afectada=P[1].p;afectada.gesto='malestar';
 const marca=X.marca(P[1].x,-1.65,.56,0xd45d49),et=X.etiqueta(V(P[1].x,2,-1.65),T.espera,'mal');et.ver=false;
 const slots=[-2.25,0,2.25].map((x,i)=>({p:V(x,.22,.65),i,m:X.marca(x,.65,.62,0x7ba8af)}));
 const numeros=slots.map((z,i)=>{const e=X.etiqueta(V(z.p.x,.65,.12),String(i+1),'');e.ver=false;return e});
 const tarjetas=D.acciones.map((d,i)=>{const g=K.grupo(-2.85+i*1.9,.22,2.35,X.caja(1.65,.16,.75,[0xbe6f59,0x71969a,0xb7a47c,0x849a75][i],0,0,0,.05));
   const l=X.lamina(1.43,.53,512,(c,w,h)=>{c.fillStyle='#f3f0e7';c.fillRect(0,0,w,h);K.txt(c,d.corto,w/2,h/2,68,'#233c42','center',800)},0,.09,0);es.remove(l.malla);l.malla.rotation.x=-Math.PI/2;g.add(l.malla);g.visible=false;
   const e=X.etiqueta(V(0,0,0),d.n,'');e.ver=false;const q=K.pieza(g,{alt:.22,radio:54,lejos:1.05,si:()=>fase==='decidir',casas:()=>slots,al:actualiza,fuera:actualiza});return {d,g,e,q}});
 const cam={tx:0,ty:.5,tz:.15,az:0,el:.6,d:8.5,an:8.6,pv:{az:.12,el:.65,an:8.6},min:5,max:16};
 function actualiza(){if(fase!=='decidir')return;const n=slots.filter(s=>s.pieza).length;X.medida('n','Acciones ordenadas',n+' de 3','');X.controles([{n:T.probar,main:true,off:n<3,f:ensaya}])}
 function decide(){fase='decidir';X.sinMedidas();marca.visible=true;et.ver=true;numeros.forEach(e=>e.ver=true);tarjetas.forEach(t=>{t.g.visible=true;t.e.ver=true});X.objetivo(T.decidir);X.camara(cam);actualiza()}
 function reiniciaPersona(){afectada.quieta=true;afectada.f.position.set(P[1].x,0,-1.65);afectada.f.rotation.z=0;afectada.gesto='malestar'}
 function ensaya(){const a=slots.map(s=>tarjetas.find(t=>t.q===s.pieza));if(a.some(x=>!x))return;fase='ensayo';X.controles([]);X.sinMedidas();X.objetivo(T.ensayo);prueba={a,t:0,paso:0,aviso:-1,sombra:false,prev:false};reiniciaPersona();et.texto(T.espera,'mal');marca.material.color.set(C(0xd45d49));sfx('tense')}
 function informe(){const p=prueba,orden=p.aviso===0,espera=p.aviso<0?6:p.aviso*2,ok=orden&&p.sombra&&p.prev;fase='fin';X.informe({titulo:ok?T.cumple:T.observado,filas:[['Aviso',p.aviso<0?'pendiente':espera+' min','primero',orden?'ok':'mal'],['Acompañamiento a sombra',p.sombra?'incluido':'pendiente','incluido',p.sombra?'ok':'mal'],['Prevención',p.prev?'incluida':'pendiente','una medida',p.prev?'ok':'mal']],lectura:ok?T.leeBien:T.leeMal,resumen:D.resultado,otra:()=>{prueba=null;reiniciaPersona();et.texto(T.espera,'mal');marca.material.color.set(C(0xd45d49));decide()}})}
 const pistas=P.map((z,i)=>X.etiqueta(V(z.x,2.05,-1.65),D.pistas[i],i===1?'mal':''));
 X.camara(cam,true);decide();
 return {paso(dt,t){K.paso(dt,t);tarjetas.forEach(z=>z.e.v.copy(z.g.position).add(V(0,.55,0)));et.v.set(afectada.f.position.x,2,afectada.f.position.z);marca.position.x=afectada.f.position.x;marca.position.z=afectada.f.position.z;
   if(fase==='decidir'){reloj=Math.max(0,reloj-dt);calor=Math.min(40,calor+dt*.18);X.medida('r','Tiempo',Math.ceil(reloj)+' s',reloj<10?'mal':'');X.medida('c','Calor simulado',K.num(calor)+' °C',calor>35?'ojo':'');if(!reloj&&!agoto){agoto=true;X.avisar(T.tiempo,'mal');sfx('tense')}}
   if(!prueba||fase!=='ensayo')return;const p=prueba;p.t+=dt;const n=Math.min(3,Math.floor(p.t/7));while(p.paso<n){const i=p.paso++,a=p.a[i],id=tarjetas.indexOf(a);
     if(id===0){p.aviso=i;et.texto(T.avisada,'ok');marca.material.color.set(C(0x6cb58c));afectada.gesto='alivio';sfx('clue')}
     if(id===1){p.sombra=true;K.ve(afectada,2.35,-1.7);sfx('warm')}
     if(id>=2)p.prev=true;
     if(id!==0&&p.aviso<0){et.texto(T.espera,'mal');sfx('tense')}
     X.avisar(id!==0&&p.aviso<0?T.mal:a.d.dice,id!==0&&p.aviso<0?'mal':'ok')}
   X.medida('t','Tiempo simulado',Math.min(6,Math.floor(p.t/7)*2)+' min','');X.medida('a','Aviso',p.aviso<0?'pendiente':'enviado',p.aviso<0?'mal':'ok');
   if(p.aviso<0){afectada.f.rotation.z=Math.sin(t*3)*.08;marca.material.opacity=.45+.4*(.5+.5*Math.sin(t*5))}else{afectada.f.rotation.z*=.9;marca.material.opacity=.85}
   if(p.t>=29)informe()},auto(){if(fase!=='decidir')return null;for(let i=0;i<3;i++){const want=tarjetas[i];if(slots[i].pieza!==want.q){if(slots[i].pieza)return ()=>K.saca(slots[i].pieza);return ()=>K.pon(want.q,slots[i])}}return ensaya}};
});
