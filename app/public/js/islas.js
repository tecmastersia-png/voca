/* Escenas de las islas. Geometrías sencillas para mantener bajo el coste de bake(). */
function land(L,a){
  const c=a[1],k=a[3], white=0xf4f5f4, dark=0x26354b, wood=0xb17a50;
  const B=(w,h,d,col,x,y,z)=>L.add(me(G(['ib',w,h,d],()=>new THREE.BoxGeometry(w,h,d)),col,x,y,z));
  const Y=(r,h,col,x,y,z,n)=>L.add(cyl(r,r,h,col,x,y,z,n||8));
  const S=(r,col,x,y,z,n)=>L.add(sph(r,col,x,y,z,n||8));
  const light=(x,z)=>{Y(.045,1.35,dark,x,.68,z,6);L.add(me(G('island-light',()=>new THREE.SphereGeometry(.13,8,6)),glow(0xffe8aa),x,1.42,z));};
  const figure=(x,z,col)=>{Y(.18,.65,col,x,.68,z,8);S(.18,0xdca77e,x,1.25,z,8);Y(.055,.38,dark,x-.1,.19,z,6);Y(.055,.38,dark,x+.1,.19,z,6);};
  const table=(x,z,w,d)=>{B(w,.12,d,wood,x,.8,z);[-1,1].forEach(i=>[-1,1].forEach(j=>Y(.045,.74,dark,x+i*(w/2-.1),.39,z+j*(d/2-.1),6)));};
  const building=(x,z,w,d,h)=>{B(w,h,d,white,x,h/2,z);B(w+.18,.18,d+.18,c,x,h+.09,z);B(.75,1.35,.08,dark,x,h*.34,z+d/2+.05);L.add(win(.62,.7,x-w*.32,1.25,z+d/2+.04),win(.62,.7,x+w*.32,1.25,z+d/2+.04));};
  // El sendero llega desde el borde frontal hasta la actividad central.
  L.add(ribbon([[0,5],[0,3.5],[.2,2.3],[0,1.4]],.75,0xd7c8a7,.055));
  light(-.75,3.4);light(.95,3.2);
  if(k==='tec'){
    building(-1.35,-1.5,3.2,2,2.3);
    B(2.5,.15,.25,dark,-1.35,2.65,-1.5);Y(.045,1.1,dark,-1.35,3.2,-1.5,6);S(.18,c,-1.35,3.82,-1.5);
    table(1.5,-.8,1.7,.9);B(1,.65,.08,dark,1.5,1.35,-1.16);B(.83,.47,.03,glow(0x65dcff),1.5,1.35,-1.1);B(.5,.04,.3,0xcbd9df,1.5,.9,-.6);
    B(.55,.65,.4,c,2.4,.5,1);B(.6,.45,.42,white,2.4,1.05,1);S(.06,glow(0x65dcff),2.25,1.08,1.23,6);S(.06,glow(0x65dcff),2.55,1.08,1.23,6);figure(.5,1.6,c);
  }
  if(k==='ing'){
    // Puente en montaje con tablero, torres, cables y grúa.
    B(3.9,.22,1.15,0x8b9da5,-.8,1.15,-1.1);[-2.3,.7].forEach(x=>{B(.2,2.2,.22,c,x,1.45,-1.1);B(.3,.15,.4,dark,x,.42,-1.1);});
    [-1.9,-1.4,-.9,-.4,.1].forEach(x=>B(.04,.65,.04,0xd9e1e1,x,1.65,-1.1));B(3.2,.06,.06,dark,-.8,2.08,-1.1);
    B(.22,3.25,.22,c,2.1,1.63,-1.75);B(2.25,.16,.2,c,1.2,3.2,-1.75);B(.04,1.1,.04,dark,.35,2.63,-1.75);B(.55,.35,.55,wood,.35,1.93,-1.75);
    table(-1,1.4,1.5,.85);B(1.05,.025,.55,white,-1,.88,1.4);B(.5,.08,.2,c,-1,1,1.4);figure(1.65,1.25,c);
  }
  if(k==='sal'){
    building(-1.25,-1.55,3.2,2,2.4);B(.75,.23,.08,c,-1.25,2,-.49);B(.23,.75,.08,c,-1.25,2,-.49);
    B(1.65,.7,.9,white,1.8,.58,-.7);B(.8,.55,.85,white,1.45,1.18,-.7);B(.6,.28,.03,c,1.9,.65,-.23);B(.18,.5,.03,c,1.9,.65,-.23);[-1,1].forEach(i=>{const w=cyl(.23,.23,.12,dark,1.8+i*.52,.27,-.2,10);w.rotation.x=Math.PI/2;L.add(w)});
    B(.65,.45,.3,white,2.1,.36,1.25);B(.35,.08,.02,c,2.1,.4,1.42);B(.08,.3,.02,c,2.1,.4,1.42);
    B(1.25,.12,.6,wood,-2.3,.12,1.5);[-2.7,-2.3,-1.9].forEach((x,i)=>{Y(.12,.25,0x4eaf72,x,.29,1.5,7);S(.1,[0xff91aa,0xffd25e,0xffffff][i],x,.47,1.5,7)});figure(.3,1.45,c);
  }
  if(k==='neg'){
    // Feria: dos puestos, productos y panel de crecimiento sin texto.
    [-1.5,1.5].forEach((x,i)=>{B(1.75,.8,.85,wood,x,.4,-1.2);[-.7,.7].forEach(dx=>Y(.045,1.8,dark,x+dx,.9,-1.2,6));B(1.9,.16,1.05,i?c:0xf2bd65,x,1.85,-1.2);[-.5,0,.5].forEach((dx,j)=>B(.25,.25+j*.12,.25,[0xffcb62,0x6ec8a4,0xf08071][j],x+dx,.94+j*.06,-1.15));});
    B(1.55,1.15,.12,dark,0,2.5,-2.4);[.25,.5,.8].forEach((h,i)=>B(.25,h,.04,[0x8fe4b7,0xffd16a,c][i],-.5+i*.48,2.05+h/2,-2.32));
    table(-1.5,1.4,1.2,.7);B(.7,.035,.45,white,-1.5,.89,1.4);figure(1.4,1.35,c);
  }
  if(k==='art'){
    building(-1.55,-1.6,2.8,1.8,2.15);B(.58,.65,.04,0xffbd5b,-2.45,1.25,-.65);B(.48,.45,.04,0xf07397,-.65,1.25,-.65);
    B(1.8,.2,1.3,dark,1.7,.15,-1.65);B(1.55,1.1,.08,c,1.7,1.05,-2.2);Y(.035,1.15,0x4d5260,1.6,.83,-1.2,6);S(.1,0xccccd1,1.6,1.44,-1.2,8);
    [-.5,.5].forEach(dx=>{const leg=me(G('easel-leg',()=>new THREE.BoxGeometry(.07,1.55,.07)),wood,-.6+dx,.78,1);leg.rotation.z=dx*.3;L.add(leg)});B(1.1,.8,.08,white,-.6,1.15,1);B(.35,.35,.03,c,-.8,1.2,1.06);B(.3,.22,.03,0xffc75a,-.35,1.1,1.06);figure(1.2,1.3,c);
  }
  if(k==='ind'){
    building(-1.5,-1.6,2.9,2,2.2);B(1.1,1.25,.08,dark,-1.5,.67,-.56);B(1.2,.1,.15,c,-1.5,1.4,-.49);
    // Vehículo elevado en un par de soportes, con herramientas y engranaje.
    [-.1,2.5].forEach(x=>B(.15,1.1,.2,c,x,.55,-.8));B(2.9,.12,.25,dark,1.2,1.1,-.8);B(2,.48,.85,0x6494b2,1.2,1.52,-.8);B(1,.38,.72,0xbadbe2,1.15,1.94,-.8);[-1,1].forEach(i=>{const w=cyl(.25,.25,.12,dark,1.2+i*.65,1.32,-.31,10);w.rotation.x=Math.PI/2;L.add(w)});
    table(-1.35,1.35,1.35,.7);B(.6,.07,.08,0xb7c4ca,-1.35,.93,1.35);const gear=me(G('island-gear',()=>new THREE.TorusGeometry(.42,.12,5,10)),c,2.4,.55,1.45);L.add(gear);for(let i=0;i<8;i++){const t=me(G('gear-tooth',()=>new THREE.BoxGeometry(.18,.18,.16)),c,2.4+Math.cos(i*Math.PI/4)*.48,.55+Math.sin(i*Math.PI/4)*.48,1.45);t.rotation.z=i*Math.PI/4;L.add(t)}figure(.2,1.55,c);
  }
  if(k==='ser'){
    // Cocina abierta y comedor, con globo como silueta de hospitalidad y viajes.
    B(2.5,.8,1,white,-1.5,.4,-1.5);B(2.7,.12,1.15,c,-1.5,.85,-1.5);[-2.35,-.65].forEach(x=>Y(.05,1.9,dark,x,1,-1.5,6));B(2.8,.16,1.25,c,-1.5,1.98,-1.5);
    Y(.3,.12,dark,-1.9,.96,-1.5,10);Y(.22,.25,0xc2cbd0,-1.15,1.02,-1.5,10);Y(.24,.06,dark,-1.15,1.17,-1.5,10);
    table(-1.35,1.35,1.45,.85);[-1.7,-1].forEach(x=>Y(.2,.04,white,x,.9,1.35,10));
    B(.85,.55,.75,wood,2.05,1.65,-1.4);[-.3,.3].forEach(dx=>B(.035,1,.035,dark,2.05+dx,2.35,-1.4));const balloon=sph(1,c,2.05,3.45,-1.4,12);balloon.scale.y=1.2;L.add(balloon);figure(.3,1.45,c);
  }
}

/* Símbolos pequeños para portales: base en y=0 y máximo 1.2 por eje. */
function emblema(clave){
  const g=new THREE.Group(), colors={tec:0x42cbe8,ing:0xffad48,sal:0x4dc8a1,neg:0x6d85ed,soc:0xef9d83,art:0xe874ac,ind:0x8ba1b1,ser:0xf2b65b},c=colors[clave]||0x8ba1b1,d=0x293650;
  const b=(w,h,z,col,x,y,zz)=>g.add(me(G(['eb',w,h,z],()=>new THREE.BoxGeometry(w,h,z)),col,x,y,zz));
  const s=(r,col,x,y,z)=>g.add(sph(r,col,x,y,z,8));
  const y=(r,h,col,x,yy,z)=>g.add(cyl(r,r,h,col,x,yy,z,8));
  const ring=(r,t,col,x,yy,z)=>g.add(me(G(['er',r,t],()=>new THREE.TorusGeometry(r,t,5,12)),col,x,yy,z));
  if(clave==='tec'){b(.7,.65,.14,c,0,.55,0);b(.48,.4,.03,d,0,.55,.09);[-.3,0,.3].forEach(x=>{b(.06,.14,.1,d,x,.08,0);b(.06,.14,.1,d,x,1.02,0)});}
  if(clave==='ing'){b(.85,.13,.2,c,0,.4,0);[-.34,.34].forEach(x=>b(.12,.65,.16,d,x,.42,0));b(.75,.08,.1,c,0,.78,0);}
  if(clave==='sal'){b(.32,.95,.16,c,0,.52,0);b(.95,.32,.16,c,0,.52,0);}
  if(clave==='neg'){b(.18,.3,.15,c,-.3,.2,0);b(.18,.55,.15,c,0,.325,0);b(.18,.85,.15,c,.3,.475,0);}
  if(clave==='soc'){s(.19,c,-.26,.77,0);s(.19,c,.26,.77,0);y(.2,.38,d,-.26,.25,0);y(.2,.38,d,.26,.25,0);}
  if(clave==='art'){const p=me(G('em-palette',()=>new THREE.SphereGeometry(.46,10,7)),c,0,.53,0);p.scale.set(1,1,.25);g.add(p);s(.07,0xffd15b,-.2,.67,.12);s(.07,0x5ed8d0,.05,.79,.12);s(.07,0xffffff,.22,.55,.12);}
  if(clave==='ind'){ring(.32,.1,c,0,.55,0);for(let i=0;i<8;i++){const t=me(G('em-tooth',()=>new THREE.BoxGeometry(.16,.16,.15)),c,Math.cos(i*Math.PI/4)*.4,.55+Math.sin(i*Math.PI/4)*.4,0);t.rotation.z=i*Math.PI/4;g.add(t)}}
  if(clave==='ser'){y(.38,.12,c,0,.37,0);const dome=me(G('em-dome',()=>new THREE.SphereGeometry(.36,10,6,0,Math.PI*2,0,Math.PI/2)),c,0,.43,0);g.add(dome);s(.07,d,0,.83,0);b(.9,.08,.2,d,0,.25,0);}
  return g;
}
