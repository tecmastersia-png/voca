/* Tablero de juguete: caminos en rejilla, carga por línea y turnos. */
registrarJuego('carga',(J,D)=>{
 const X=76,Y=140,S=20,TX=[140,200,260],FU=[160,240],COL=['#2879df','#e17a29'];
 let r=0,cables=[],medidas=[],turnos=[],trazo=null,mano=null,estado='arma',reloj=0;
 let calor=[0,0],salto=0,flash=0,rebote={v:1},lectura=-1,disparo=-1;
 const q=()=>D.rondas[r],txt=D.textos,origen=i=>[X,FU[i]],destino=i=>[256,TX[i]];
 const cerca=(x,y,p,d=26)=>Math.hypot(x-p[0],y-p[1])<d;
 const carga=(linea,turno)=>cables.reduce((n,c)=>n+(c.linea===linea&&turnos[c.equipo]===turno?q().consumos[c.equipo]:0),0);
 const exceso=()=>[0,1].some(l=>[0,1].some(t=>carga(l,t)>q().limite));
 const completo=()=>cables.length===q().equipos;
 function inicia(n){
  r=n;cables=[];medidas=[false,false];turnos=Array(q().equipos).fill(0);estado='arma';
  calor=[0,0];lectura=-1;disparo=-1;trazo=null;mano=null;J.meta(r,D.rondas.length);J.decir(q().dice);
 }
 function punto(x,y){return [J.lim(Math.round((x-X)/S),0,9),J.lim(Math.round((y-Y)/S),0,6)]}
 const xy=p=>[X+p[0]*S,Y+p[1]*S],igual=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 function extiende(x,y){
  if(!trazo)return;let fin=punto(x,y),p=trazo.nodos[trazo.nodos.length-1],lim=0;
  while(!igual(p,fin)&&lim++<18){
   let siguiente=[p[0]+Math.sign(fin[0]-p[0]),p[1]];
   if(p[0]===fin[0])siguiente=[p[0],p[1]+Math.sign(fin[1]-p[1])];
   const anterior=trazo.nodos[trazo.nodos.length-2];
   if(anterior&&igual(siguiente,anterior))trazo.nodos.pop();
   else if(!trazo.nodos.some(n=>igual(n,siguiente)))trazo.nodos.push(siguiente);
   else break;
   p=trazo.nodos[trazo.nodos.length-1];
  }
  trazo.x=x;trazo.y=y;
 }
 function cruza(nodos,linea){
  return cables.some(c=>nodos.some((p,i)=>c.nodos.some((v,j)=>igual(p,v)&&!(i===0&&j===0&&linea===c.linea))));
 }
 function falla(m,x,y){flash=1;J.sfx('tense');J.error(m,x,y);J.particulas(x,y,{n:9,forma:'chispa',colores:['#ffc53d','#ff8a3d'],grav:50})}
 function terminarCable(x,y){
  extiende(x,y);const a=trazo;trazo=null;const e=TX.findIndex((v,i)=>i<q().equipos&&cerca(x,y,destino(i),J.calm?34:27));
  if(e<0||cables.some(c=>c.equipo===e)){falla(txt.destino,x,y);return}
  const final=punto(...destino(e)),ultimo=a.nodos[a.nodos.length-1];
  if(!igual(final,ultimo))a.nodos.push(final);
  if(cruza(a.nodos,a.linea)){falla(txt.cruce,x,y);return}
  cables.push({linea:a.linea,equipo:e,nodos:a.nodos});J.sfx('stamp');J.decir(completo()?txt.listo:txt.cables);
  J.particulas(x,y,{n:8,colores:['#fff2a6',COL[a.linea]],fuerza:65});J.anima(rebote,{v:1},.35,'rebote');
 }
 function quitar(x,y){
  let elegido=null,dist=19;
  cables.forEach(c=>c.nodos.slice(1,-1).forEach(p=>{const z=xy(p),d=Math.hypot(x-z[0],y-z[1]);if(d<dist){dist=d;elegido=c}}));
  if(elegido){cables.splice(cables.indexOf(elegido),1);J.sfx('pop');J.decir(txt.retira);return true}return false;
 }
 function probar(){
  if(!completo())return;estado='prueba';reloj=0;disparo=-1;J.sfx('warm');J.decir(txt.probando);
 }
 function celebra(){
  estado='espera';J.sfx('stamp');J.logro(txt.bien,164,205);salto=1;
  J.anima({v:1},{v:0},1.3,'salida',()=>{salto=0;if(r<2)inicia(r+1);else{J.meta(3,3);J.ganar()}});
 }
 function linea(c,p,col,w){DIB.linea(c,p,col,w)}
 function fondo(c,T){
  c.fillStyle=DIB.grad(c,0,0,0,400,'#b9e9f6','#fff0cf','#91c9bd');c.fillRect(0,0,328,400);
  DIB.circ(c,270,66,25,'#fff0af');
  DIB.poli(c,[[0,105],[38,71],[70,98],[111,61],[150,101],[208,72],[260,103],[328,78],[328,140],[0,140]],'#9fc6cf');
  DIB.poli(c,[[0,117],[55,93],[108,119],[175,91],[230,115],[281,94],[328,108],[328,155],[0,155]],'#78ad9f');
  for(let i=0;i<5;i++){let x=12+i*68;DIB.caja(c,x,94,37,29,3,['#e9b985','#edcba2','#e8a08f'][i%3]);
   DIB.poli(c,[[x-3,94],[x+18,83],[x+40,94]],'#b65c4d');DIB.caja(c,x+7,100,8,9,2,'#81bdce')}
  DIB.caja(c,0,117,328,283,0,'#86ad9e');
  DIB.persona(c,30,151,{esc:.65,piel:2,peinado:1,ropa:'#ea775d',mira:1,t:T,cara:flash?'sorpresa':'feliz',brazoD:salto?150:65});
  DIB.persona(c,300,151,{esc:.65,piel:1,peinado:4,ropa:'#3b95a1',mira:-1,t:T+1,cara:flash?'sorpresa':'feliz',brazoI:salto?150:65});
  DIB.sombra(c,164,321,151,.2);DIB.ficha(c,24,115,292,202,20,'#e8f1ef','#77999b');
  DIB.caja(c,36,126,268,177,13,DIB.grad(c,42,126,250,303,'#244666','#172c4c'));
  for(let i=0;i<10;i++)for(let j=0;j<7;j++)DIB.circ(c,X+i*S,Y+j*S,2,'#8eb4bd');
  const rotulo=estado==='prueba'?txt.probando:estado==='espera'?txt.exito:!medidas.every(Boolean)?txt.mide:!completo()?txt.cables:exceso()?(r===2?txt.horario:txt.repara):txt.listo;
  DIB.caja(c,35,32,258,29,14,'#ffffffed');DIB.texto(c,rotulo,164,47,{t:14,ancho:245});
 }
 function cable(c,o,T){
  const p=o.nodos.map(xy);linea(c,p.map(a=>[a[0]+1,a[1]+3]),'#0a1a30',12);linea(c,p,COL[o.linea],8);
  linea(c,p,'#ffffff77',2.5);
  if(p.length>1){const t=(T*(J.calm?1.8:3))%(p.length-1),i=Math.floor(t),f=t-i;
   const x=p[i][0]+(p[i+1][0]-p[i][0])*f,y=p[i][1]+(p[i+1][1]-p[i][1])*f;DIB.circ(c,x,y,8,'#fff2a455');DIB.circ(c,x,y,5,'#fff7bd')}
 }
 function interruptor(c,i,T){
  const y=FU[i],v=Math.min(1,calor[i]),pulse=estado==='arma'?1+Math.sin(T*4+i)*.09:1;
  const dy=disparo===i&&flash?-9:0;DIB.caja(c,45,y-18+dy,26,36,7,'#dee9e9','#6d888c',2);DIB.caja(c,50,y-12+dy,8,24,4,'#354e5a');
  DIB.caja(c,51,y+7-20*v,6,5+20*v,3,v>.8?'#ed674c':'#55b69d');
  DIB.circ(c,X,y,12*pulse,'#fff',COL[i],3);DIB.circ(c,X,y,5,COL[i]);
  if(disparo===i&&flash){linea(c,[[48,y-16],[38,y-24],[44,y-30]],'#ffca37',4);DIB.estrella(c,55,y-25,7,'#ffdb55');}
  if(medidas[i])DIB.circ(c,57,y-23,5,'#36bd86','#fff',2);
 }
 function equipo(c,i,T){
  const x=256,y=TX[i],on=cables.some(v=>v.equipo===i),pulse=!on&&medidas.every(Boolean)?Math.sin(T*5+i)*2:0;
  DIB.circ(c,x,y,13+pulse,on?'#ffe685':'#edfaff','#193554',3);DIB.circ(c,x,y,6,on?'#f49e32':'#91b2bd');
  if(i===0){DIB.caja(c,272,y-13,25,19,5,'#e7ad3c','#9c6527',2);DIB.caja(c,277,y-20,16,10,3,'#f7d36e');DIB.caja(c,279,y-18,11,6,2,'#83cce5');DIB.circ(c,277,y+8,5,'#22384b');DIB.circ(c,294,y+8,5,'#22384b');DIB.poli(c,[[284,y-9],[281,y-2],[285,y-2],[283,y+3],[290,y-5],[286,y-5],[288,y-9]],'#fff4a3')}
  if(i===1){DIB.caja(c,274,y-21,23,42,5,'#e7f4f4','#91a9b3',2);DIB.caja(c,277,y-18,17,15,3,'#fff');DIB.caja(c,277,y,17,17,3,'#d5e9ed');linea(c,[[290,y-13],[290,y-8]],'#6294a2',2);linea(c,[[290,y+4],[290,y+9]],'#6294a2',2)}
  if(i===2){DIB.poli(c,[[271,y-10],[284,y-20],[298,y-10]],'#f5bf62');DIB.caja(c,273,y-10,23,29,3,'#dce7e8','#91a9b3',2);DIB.caja(c,277,y-5,15,24,2,'#638ba0');linea(c,[[280,y],[289,y],[289,y+13],[280,y+13]],'#d8f0ee',2)}
  if(r===2){DIB.circ(c,269,y-19,9,'#fff','#294561',1);DIB.texto(c,String(i+1),269,y-19,{t:12});}
 }
 function panelInferior(c,T){
  DIB.ficha(c,9,324,310,67,15,'#fff9e9','#b6cfc9');
  if(r===2&&medidas.every(Boolean)){
   [0,1].forEach(t=>{const x=18+t*149;DIB.caja(c,x,330,140,53,8,'#e4eeee');DIB.texto(c,t?txt.turno2:txt.turno1,x+70,339,{t:12});
    [0,1].forEach(l=>{const v=carga(l,t),w=Math.min(1,v/q().limite)*62;DIB.caja(c,x+70,350+l*13,62,9,4,'#bccdd0');if(w)DIB.caja(c,x+70,350+l*13,w,9,4,v>q().limite?'#e45440':COL[l]);});
   });
   for(let i=0;i<q().equipos;i++){let x=27+turnos[i]*149+i*19,y=359;if(mano&&mano.tipo==='turno'&&mano.i===i){x=mano.x-8;y=mano.y-9}
    DIB.caja(c,x,y,17,19,4,['#e5a746','#7cb9d4','#a98ccb'][i],'#fff',1);DIB.texto(c,String(i+1),x+8,y+10,{t:12});}
  }else if(!medidas.every(Boolean)){
   const mx=mano&&mano.tipo==='medidor'?mano.x:44,my=mano&&mano.tipo==='medidor'?mano.y:356;
   DIB.caja(c,19,338,50,37,9,'#f2bb49','#9d752f',2);DIB.circ(c,mx,my,10*rebote.v,'#fff6c8','#8c5a20',3);linea(c,[[mx+5,my-5],[mx+15,my-15]],'#384e60',3);
   DIB.texto(c,txt.medidor,127,356,{t:14});
  }else {DIB.texto(c,txt.unidad+': '+(lectura<0?0:carga(lectura,0))+' / '+q().limite,164,357,{t:14});}
  if(completo()){
   DIB.ficha(c,211,73,103,34,12,estado==='arma'?'#258c72':'#8caaa3');
   DIB.poli(c,[[221,83],[221,97],[232,90]],'#fff');DIB.texto(c,txt.enciende,246,90,{t:13,color:'#fff',al:'left'});
  }
 }
 inicia(0);
 return {
  paso(dt){
   flash=Math.max(0,flash-dt);if(estado!=='prueba')return;reloj+=dt;
   for(let i=0;i<2;i++){const max=Math.max(carga(i,0),carga(i,1))/q().limite;calor[i]+=(max-calor[i])*Math.min(1,dt*2)}
   if(exceso()&&reloj>1.7){estado='arma';disparo=[0,1].find(l=>[0,1].some(t=>carga(l,t)>q().limite));falla(txt.carga,55,FU[disparo]);}
   else if(!exceso()&&reloj>2.6)celebra();
  },
  abajo(x,y){
   if(estado!=='arma')return;
   if(completo()&&J.dentro(x,y,211,73,103,34)){probar();return}
   if(r===2&&medidas.every(Boolean)&&y>348&&y<383){let i=turnos.findIndex((v,k)=>J.dentro(x,y,27+v*149+k*19,359,17,19,0));
    if(i>=0){mano={tipo:'turno',i,x,y};J.sfx('pop');return}}
   if(!medidas.every(Boolean)&&cerca(x,y,[44,356],26)){mano={tipo:'medidor',x,y};J.sfx('pop');return}
   if(!medidas.every(Boolean))return;
   const l=FU.findIndex(v=>cerca(x,y,[X,v],27));
   if(l>=0){trazo={linea:l,nodos:[punto(X,FU[l])],x,y};J.sfx('pop');return}
   quitar(x,y);
  },
  mueve(x,y){if(trazo)extiende(x,y);if(mano){mano.x=x;mano.y=y}},
  arriba(x,y){
   if(trazo){terminarCable(x,y);return}if(!mano)return;
   if(mano.tipo==='medidor'){
    const l=FU.findIndex(v=>cerca(x,y,[X,v],J.calm?36:29));
    if(l>=0){medidas[l]=true;lectura=l;J.sfx('clue');J.particulas(X,FU[l],{n:6,colores:['#fff2a6',COL[l]],fuerza:45});J.decir(medidas.every(Boolean)?txt.cables:txt.mide);}
    else J.sfx('pop');
   }else if(mano.tipo==='turno'){
    const antes=turnos[mano.i];turnos[mano.i]=x>164?1:0;J.sfx('stamp');
    if(antes!==turnos[mano.i])J.particulas(x,y,{n:7,fuerza:55});
   }
   mano=null;rebote.v=.8;J.anima(rebote,{v:1},.35,'rebote');
  },
  pista(){
   if(estado!=='arma')return null;
   const m=medidas.findIndex(v=>!v);if(m>=0)return {t:'arrastra',puntos:[[44,356],origen(m)],seg:1.1};
   if(r===2){const i=turnos.findIndex((v,k)=>v!==(k===2?1:0));if(i>=0)return {t:'arrastra',puntos:[[35+turnos[i]*149+i*19,369],[35+(i===2?149:0)+i*19,369]],seg:1.1};}
   const planes=[[[76,160],[96,160],[96,140],[256,140]],[[76,240],[116,240],[116,200],[256,200]],
    [[76,240],[76,260],[256,260]]];
   const lineas=[0,1,1];
   for(let i=0;i<q().equipos;i++){
    const c=cables.find(v=>v.equipo===i);
    if(c&&c.linea!==lineas[i]){const p=xy(c.nodos[Math.floor(c.nodos.length/2)]);return {t:'toca',x:p[0],y:p[1]}}
   }
   for(let i=0;i<q().equipos;i++)if(!cables.some(v=>v.equipo===i)){
    const nodos=[];for(let j=0;j<planes[i].length-1;j++){
     let a=punto(...planes[i][j]),b=punto(...planes[i][j+1]);if(!j)nodos.push(a);
     while(!igual(a,b)){a=[a[0]+Math.sign(b[0]-a[0]),a[1]+Math.sign(b[1]-a[1])];nodos.push(a)}
    }
    const bloqueo=cables.find(c=>nodos.some((p,k)=>c.nodos.some((v,j)=>igual(p,v)&&!(k===0&&j===0&&lineas[i]===c.linea))));
    if(bloqueo){const p=xy(bloqueo.nodos[Math.floor(bloqueo.nodos.length/2)]);return {t:'toca',x:p[0],y:p[1]}}
    return {t:'arrastra',puntos:planes[i],seg:2};
   }
   return {t:'toca',x:259,y:90};
  },
  dibuja(c){
   const T=J.t;fondo(c,T);cables.forEach(v=>cable(c,v,T));
   if(trazo){linea(c,trazo.nodos.map(xy),COL[trazo.linea],6);linea(c,[xy(trazo.nodos[trazo.nodos.length-1]),[trazo.x,trazo.y]],'#ffffffaa',3)}
   FU.forEach((_,i)=>interruptor(c,i,T));for(let i=0;i<q().equipos;i++)equipo(c,i,T);
   if(lectura>=0){const v=Math.max(carga(lectura,0),carga(lectura,1)),w=Math.min(1,v/q().limite)*105;
    DIB.caja(c,95,279,151,25,10,'#eef8f4');DIB.caja(c,102,286,105,11,5,'#c3d4d0');if(w)DIB.caja(c,102,286,w,11,5,v>q().limite?'#e45440':COL[lectura]);
    DIB.texto(c,v+'/'+q().limite,226,291,{t:12});}
   panelInferior(c,T);
  }
 };
});

