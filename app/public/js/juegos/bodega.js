/* Una compra revela el recorrido; después se repara y se vuelve a probar. */
registrarJuego('bodega',(J,D)=>{
 const T=D.textos,W=328,H=400, repuestos=['sumar','pasar','cobrar'];
 let r=0, cliente=0, fase='compra', reparada=false, indice=0, avance=0;
 let cuenta=0, cobrado=0, vuelto=0, ciclos=0, lineas=[], arrastre=null, aviso='', tocada=-1, rebote=0;
 const compra={x:55,y:288}, pieza={x:0,y:0,k:0};
 const ronda=()=>D.rondas[r], estaciones=()=>ronda().estaciones;
 const falla=()=>estaciones().indexOf(ronda().fallo==='resta'?'restar':ronda().fallo);
 const arreglo=()=>ronda().fallo==='resta'?'sumar':'pasar';
 const vigente=i=>reparada&&i===falla()?arreglo():estaciones()[i];
 const pos=i=>({x:34+i*260/(estaciones().length-1),y:195});
 const rep=i=>({x:55+i*109,y:359});
 const precio=()=>ronda().precios[cliente], paga=()=>ronda().paga[cliente];
 const simbolo=k=>({leer:'▣',sumar:'+',restar:'−',cobrar:'S/',doble:'×2',vuelto:'↶',boleta:'≡',bucle:'↻',pasar:'→'})[k];
 const etiqueta=k=>({leer:'Lee',sumar:'Suma',restar:'Resta',cobrar:'Cobra',doble:'Doble',vuelto:'Vuelto',boleta:'Boleta',bucle:'Repite',pasar:'Sigue'})[k];
 function rotulo(s){aviso=s;J.decir(s)}
 function inicia(n){r=n;cliente=0;reparada=false;fase='compra';lineas=[];tocada=-1;J.meta(r,D.rondas.length);rotulo(T.prueba)}
 function empieza(){
  fase='recorre';indice=0;avance=0;cuenta=0;cobrado=0;vuelto=0;ciclos=0;lineas=[];
  rotulo(T.observa);J.sfx('stamp');
 }
 function opera(k){
  if(k==='sumar'){cuenta+=precio();lineas.push(['Suma',precio()])}
  if(k==='restar'){cuenta-=precio();lineas.push(['Resta',-precio()])}
  if(k==='cobrar'||k==='doble'){cobrado+=cuenta;lineas.push(['Cobro',cuenta])}
  if(k==='vuelto')vuelto=paga()-cobrado;
  if(k==='bucle'&&ciclos++<1){indice=0;return}
  indice++;
 }
 function termina(){
  if(!reparada){fase='reparar';tocada=-1;rotulo(T.fallos[ronda().fallo]);J.sfx('tense');return}
  fase='celebra';rotulo(T.lista);J.sfx('warm');J.logro(T.bien,164,310);
  if(++cliente<2)J.despues(1.2,()=>{fase='compra';tocada=-1;rotulo(T.otra)});
  else J.despues(1.4,()=>{if(r+1<D.rondas.length)inicia(r+1);else{J.meta(D.rondas.length,D.rondas.length);J.ganar()}});
 }
 function fondo(c){
  c.fillStyle=DIB.grad(c,0,0,0,H,'#ffe6a9','#ffe8c9','#ce8d6c');c.fillRect(0,0,W,H);
  DIB.circ(c,290,63,23,'#fff2bd');
  DIB.poli(c,[[0,125],[47,85],[98,121],[154,74],[225,121],[280,91],[328,115],[328,164],[0,164]],'#d79b80');
  DIB.caja(c,8,78,67,43,7,'#9c5947');DIB.caja(c,12,82,59,34,5,'#fff0c9');
  DIB.texto(c,T.titulo,41,92,{t:12,color:'#8e463e'});
  for(let i=0;i<4;i++)DIB.caja(c,17+i*13,101,9,9,2,['#e66c50','#58ae91','#e8ab45'][i%3]);
  DIB.caja(c,256,90,64,47,5,'#fff3de');for(let i=0;i<5;i++)DIB.caja(c,260+i*12,92,6,35,2,'#d9584e');
  DIB.caja(c,0,143,W,257,0,'#bc7655');DIB.caja(c,0,147,W,8,0,'#edb87f');
  DIB.caja(c,0,315,W,85,0,'#e9b780');DIB.linea(c,[[0,316],[328,316]],'#8c513c',4);
 }
 function personas(c){
  const cara=fase==='reparar'?'sorpresa':fase==='celebra'?'feliz':'habla';
  DIB.persona(c,112,150,{esc:1,piel:2,pelo:1,peinado:2,ropa:'#c85b4f',delantal:'#f1cb81',cara,mira:1,brazoD:fase==='celebra'?145:45,t:J.t});
  DIB.persona(c,211,150,{esc:1,piel:cliente?0:3,pelo:cliente?2:0,peinado:cliente?3:4,ropa:cliente?'#748bd1':'#399e9c',cara,mira:-1,brazoI:fase==='celebra'?145:35,t:J.t+1});
 }
 function producto(c,x,y,esc=1){
  c.save();c.translate(x,y);c.scale(esc,esc);DIB.sombra(c,0,23,18,.2);
  DIB.caja(c,-13,-20,26,40,7,'#e65d42','#9f3d32',2);DIB.caja(c,-9,-26,18,8,3,'#e9b73d');
  DIB.caja(c,-10,-5,20,13,4,'#fff1cf');DIB.circ(c,0,1,4,'#e9a835');DIB.linea(c,[[-8,-15],[-8,-9]],'#ffc0a2',2);c.restore();
 }
 function engranaje(c,x,y,k,activo){
  const salto=activo&&!J.calm?Math.sin(avance*Math.PI)*4+rebote*4:0;
  c.save();c.translate(x,y-salto);c.rotate(activo&&!J.calm?J.t*2:0);
  for(let j=0;j<8;j++){c.rotate(Math.PI/4);DIB.caja(c,-3,-18,6,8,2,'#a85d38')}
  DIB.circ(c,0,0,15,activo?'#ffd16a':'#f1b65f','#925438',2);DIB.circ(c,0,0,11,'#fff5d9');c.restore();
  DIB.texto(c,simbolo(k),x,y-salto,{t:15,peso:800,color:'#674435'});
 }
 function maquina(c){
  DIB.sombra(c,164,310,146,.23);
  DIB.ficha(c,10,153,308,155,20,'#d8794d','#974632');
  DIB.caja(c,17,160,294,140,14,'#f4b76f','#a65d3f',2);
  DIB.caja(c,23,224,282,44,12,'#633f37');
  DIB.caja(c,27,228,274,36,9,'#568e7d','#315f56',2);
  for(let i=0;i<10;i++){const x=33+i*27+(fase==='recorre'?(J.t*18)%27:0);if(x<295)DIB.linea(c,[[x,232],[x-6,260]],'#7fb7a3',3)}
  estaciones().forEach((k,i)=>{const p=pos(i),activo=fase==='recorre'&&indice===i;engranaje(c,p.x,p.y,vigente(i),activo)});
  const nombrada=fase==='recorre'?indice:tocada;
  if(nombrada>=0&&nombrada<estaciones().length)DIB.texto(c,etiqueta(vigente(nombrada)),164,166,{t:12,color:'#583a32'});
  DIB.caja(c,228,270,78,7,3,'#714337');
  DIB.poli(c,[[232,275],[302,275],[302,318],[296,315],[290,318],[284,315],[278,318],[272,315],[266,318],[260,315],[254,318],[248,315],[242,318],[232,315]],'#fff9e8');
  if(!lineas.length)DIB.texto(c,'BOLETA',267,285,{t:12,color:'#704834'});
  lineas.slice(-2).forEach((l,i)=>DIB.texto(c,l[0]+' '+l[1],267,282+i*12,{t:12,color:'#704834'}));
  DIB.texto(c,'S/ '+cobrado,267,309,{t:12,color:'#9c4933'});
  if(fase==='recorre'){
   const a=pos(Math.min(indice,estaciones().length-1)),b=pos(Math.min(indice+1,estaciones().length-1));
   producto(c,a.x+(b.x-a.x)*avance,245-(J.calm?0:Math.sin(avance*Math.PI)*3),.95);
  }
  if(fase==='compra'){
   DIB.ficha(c,111,275,100,29,9,'#b8dec9','#6fa891');
   DIB.texto(c,T.entrada,161,290,{t:14,color:'#285e53'});
   producto(c,compra.x,compra.y,.65);DIB.texto(c,'S/ '+precio(),85,303,{t:12,color:'#754734'});
  }
 }
 function ficha(c,x,y,k){
  DIB.ficha(c,x-33,y-23,66,43,10,'#4eae92','#277a6e');
  DIB.texto(c,simbolo(k),x,y-8,{t:16,color:'#fff'});DIB.texto(c,etiqueta(k),x,y+10,{t:12,color:'#fff'});
 }
 function dibuja(c){
  fondo(c);personas(c);maquina(c);
  DIB.caja(c,35,25,258,25,12,'#fff9e9','#d6ad7f',1);DIB.texto(c,aviso,164,38,{t:13,color:'#513b40'});
  DIB.caja(c,10,326,308,65,14,'#fff0d4','#c99065',2);
  repuestos.forEach((k,i)=>{if(!arrastre||arrastre.tipo!=='pieza'||arrastre.k!==i){const p=rep(i);ficha(c,p.x,p.y,k)}});
  if(arrastre&&arrastre.tipo==='pieza')ficha(c,pieza.x,pieza.y,repuestos[pieza.k]);
 }
 function abajo(x,y){
  if(fase==='compra'&&Math.hypot(x-compra.x,y-compra.y)<32)arrastre={tipo:'compra'};
  else if(fase==='reparar'){
   const i=repuestos.findIndex((_,k)=>Math.hypot(x-rep(k).x,y-rep(k).y)<36);
   if(i>=0){pieza.x=rep(i).x;pieza.y=rep(i).y;pieza.k=i;arrastre={tipo:'pieza',k:i}}
   else estaciones().forEach((_,k)=>{const p=pos(k);if(Math.hypot(x-p.x,y-p.y)<23){tocada=k;J.sfx('pop')}});
  }
  if(arrastre)J.sfx('pop');
 }
 function mueve(x,y){if(!arrastre)return;const p=arrastre.tipo==='compra'?compra:pieza;p.x=J.lim(x,24,304);p.y=J.lim(y,30,375)}
 function arriba(x,y){
  if(!arrastre)return;const a=arrastre;arrastre=null;
  if(a.tipo==='compra'){
   compra.x=55;compra.y=288;
   if(J.dentro(x,y,111,275,100,29,0))empieza();
   else{rotulo(T.destino);J.error(null,x,y);J.sfx('tense')}
   return;
  }
  let cerca=-1,dist=24;estaciones().forEach((_,i)=>{const p=pos(i),d=Math.hypot(x-p.x,y-p.y);if(d<dist){dist=d;cerca=i}});
  if(cerca===falla()&&repuestos[a.k]===arreglo()){
   reparada=true;fase='compra';rotulo(T.reparada);J.sfx('clue');J.particulas(x,y,{n:14});
  }else{rotulo(T.mal);J.error(null,x,y);J.sfx('tense')}
 }
 function pista(){
  if(arrastre)return null;
  if(fase==='compra')return {t:'arrastra',puntos:[[compra.x,compra.y],[161,290]],seg:.7};
  if(fase==='reparar'){const a=rep(repuestos.indexOf(arreglo())),b=pos(falla());return {t:'arrastra',puntos:[[a.x,a.y],[b.x,b.y]],seg:.8}}
  return null;
 }
 function paso(dt){
  rebote=Math.max(0,rebote-dt*3);
  if(fase!=='recorre')return;
  avance+=dt/(J.calm?1:.82);
  if(avance>=1){avance=0;opera(vigente(indice));rebote=1;J.sfx('pop');if(indice>=estaciones().length)termina()}
 }
 inicia(0);return {paso,dibuja,abajo,mueve,arriba,pista};
});
