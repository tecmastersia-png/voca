/* Taller de frenos: cada gesto modifica una parte de la reparación. */
registrarJuego('mototaxi',(J,D)=>{
  const T=D.textos, B=[[143,204],[184,221],[145,244]], R=D.rondas;
  let fase='gata', hechos=0, bombeos=0, pernos=[0,0,0], giro=0, ang=0, elegido=-1;
  let arr=null, rueda={x:164,y:225}, espuma=0, conexion=0, purgas=0, presion=0;
  let aire=1, fuga=1, grifo=0, auto=0, velocidad=0, distancia=0, frena=false, fallo=0;
  let rebote={v:1}, retorno=null, burbujas=[], choque=0;
  const cerca=(x,y,a,b,r=28)=>Math.hypot(x-a,y-b)<=r;
  const texto=()=>fase==='purga'?(grifo?(purgas>=D.purgas?T.cierraAhora:T.abierto):T.purga):fase==='manguera'?(conexion?'Conecta el otro extremo':T.manguera):fase==='pista'?(frena?T.frenando:T.pista):fase==='choque'?T.tarde:T[fase];
  const suena=(n,x,y)=>{J.sfx(n);if(x!=null)J.particulas(x,y,{n:8,fuerza:55,vida:.6})};
  function cambia(f){fase=f;arr=null;J.decir(texto());J.anima(rebote,{v:1},.35,'rebote')}
  function logra(s,x=164,y=180){J.logro(s,164,327);suena('stamp',x,y)}
  function error(s,x,y){fallo=1.3;J.sfx('tense');J.error(s,x,y)}
  function ronda(n){hechos=n;J.meta(n,R.length);J.decir(R[n].dice)}
  function burbuja(x,y){burbujas.push({x,y,v:0});if(burbujas.length>20)burbujas.shift()}
  function empiezaPrueba(){
    fase='pista';auto=40;velocidad=D.velocidad;distancia=0;frena=false;arr=null;
    J.decir(T.pista);J.sfx('warm');
  }
  function termina(){
    if(auto<=D.linea){logra(T.paro,auto,270);J.meta(3,3);fase='fin';J.despues(1.1,()=>J.ganar())}
    else choca();
  }
  function choca(){fase='choque';choque=0;auto=286;velocidad=0;arr=null;error(T.tarde,286,276)}
  function abajo(x,y){
    if(fase==='fin')return;
    if(fase==='gata'&&cerca(x,y,70,297,38)){arr={tipo:'gata',y,ultimo:y};suena('pop');return}
    if(fase==='pernos'||fase==='aprieta'){
      elegido=B.findIndex((p,i)=>!pernos[i]&&cerca(x,y,p[0],p[1],27));
      if(elegido>=0){const p=B[elegido];ang=Math.atan2(y-p[1],x-p[0]);giro=0;arr={tipo:'perno'};suena('pop')}
      return;
    }
    if(fase==='rueda'&&cerca(x,y,rueda.x,rueda.y,76)){if(retorno)retorno.cancelar();arr={tipo:'rueda',dx:x-rueda.x,dy:y-rueda.y};suena('pop');return}
    if(fase==='espuma'&&cerca(x,y,179,371,28)){arr={tipo:'espuma',x,y};suena('pop');return}
    if(fase==='manguera'&&cerca(x,y,conexion?206:246,conexion?302:370,30)){
      arr={tipo:'manguera',x,y};suena('pop');return;
    }
    if(fase==='purga'&&cerca(x,y,251,228,35)){
      grifo=grifo?0:1;suena('clue');J.decir(grifo?T.abierto:T.cerrado);
      if(!grifo&&purgas>=D.purgas){logra(T.sinAire,250,200);cambia('armar')}
      else if(!grifo)error(T.aunAire,251,228);return;
    }
    if(fase==='purga'&&cerca(x,y,75,308,40)){arr={tipo:'purga',y,ultimo:y};suena('pop');return}
    if(fase==='armar'&&cerca(x,y,rueda.x,rueda.y,72)){if(retorno)retorno.cancelar();arr={tipo:'armar',dx:x-rueda.x,dy:y-rueda.y};suena('pop');return}
    if(fase==='pista'&&!frena&&cerca(x,y,270,354,48)){arr={tipo:'freno'};suena('pop')}
  }
  function mueve(x,y){
    if(!arr)return;
    if(arr.tipo==='gata'||arr.tipo==='purga'){
      if(Math.abs(y-arr.ultimo)>24){
        const dir=Math.sign(y-arr.ultimo);
        if(dir!==arr.dir){arr.dir=dir;arr.ultimo=y;suena('pop');
          if(arr.tipo==='gata'){bombeos++;if(bombeos>=D.bombeos){logra(T.subio,70,270);cambia('pernos')}}
          else if(grifo&&purgas<D.purgas){purgas++;aire=Math.max(0,1-purgas/D.purgas);presion=Math.min(1,presion+.32);
            burbuja(250,210);if(purgas>=D.purgas)J.decir(T.cierraAhora)}
          else if(grifo){error(T.cierraAhora,251,228);arr=null}
          else{error(T.abrePrimero,75,290);arr=null}
        }
      }
    }else if(arr.tipo==='perno'){
      const p=B[elegido],a=Math.atan2(y-p[1],x-p[0]);let d=a-ang;
      if(d>Math.PI)d-=2*Math.PI;if(d< -Math.PI)d+=2*Math.PI;
      if(Math.hypot(x-p[0],y-p[1])>7)giro+=Math.abs(d);ang=a;
    }else if(arr.tipo==='rueda'||arr.tipo==='armar'){
      rueda.x=J.lim(x-arr.dx,65,265);rueda.y=J.lim(y-arr.dy,150,325);
    }else if(arr.tipo==='espuma'){
      arr.x=x;arr.y=y;if(cerca(x,y,208,195,34)){espuma+=.045;burbuja(x,y);}
    }else if(arr.tipo==='manguera'){arr.x=x;arr.y=y}
  }
  function arriba(x,y){
    if(!arr)return;const a=arr;arr=null;
    if(a.tipo==='perno'){
      if(giro>Math.PI*(J.calm?1:1.4)){pernos[elegido]=1;logra(fase==='aprieta'?T.ajustado:T.suelto,...B[elegido]);
        if(pernos.every(Boolean)){if(fase==='aprieta'){ronda(2);empiezaPrueba()}else cambia('rueda')}}
      else error(T.giraMas,...B[elegido]);
    }else if(a.tipo==='rueda'){
      if(rueda.x>225){rueda.x=250;rueda.y=299;logra(T.fuera,232,260);cambia('espuma')}
      else{error(T.desliza,rueda.x,rueda.y);retorno=J.anima(rueda,{x:164,y:225},.45,'rebote')}
    }else if(a.tipo==='espuma'){
      if(espuma>.25){logra(T.encontro,208,195);ronda(1);cambia('manguera')}
      else{espuma=0;error(T.busca,208,195)}
    }else if(a.tipo==='manguera'){
      const destino=conexion?[237,211]:[103,224];
      if(cerca(x,y,...destino,36)){
        conexion++;suena('stamp',x,y);if(conexion===2){fuga=0;logra(T.conecto,164,199);cambia('purga')}
      }else error(T.encaja,x,y);
    }else if(a.tipo==='armar'){
      if(cerca(rueda.x,rueda.y,164,225,38)){rueda.x=164;rueda.y=225;logra(T.armado);pernos=[0,0,0];cambia('aprieta')}
      else{error(T.coloca,rueda.x,rueda.y);retorno=J.anima(rueda,{x:250,y:299},.4,'rebote')}
    }else if(a.tipo==='freno'){
      frena=true;suena('warm');J.decir(T.frenando);
    }
  }
  function pista(){
    const drag=(p,seg)=>({t:'arrastra',puntos:p,seg});
    if(fase==='gata')return drag([[70,297],[70,263],[70,300],[70,263],[70,300]],2.4);
    if(fase==='pernos'||fase==='aprieta'){
      const p=B[pernos.findIndex(v=>!v)],q=[];
      for(let i=0;i<=12;i++){const a=i*Math.PI/4;q.push([p[0]+18*Math.cos(a),p[1]+18*Math.sin(a)])}
      return drag(q,2.1);
    }
    if(fase==='rueda')return drag([[rueda.x,rueda.y],[250,299]],1.3);
    if(fase==='espuma')return drag([[179,371],[160,235],[208,195],[192,195],[215,195],[195,195]],2.2);
    if(fase==='manguera')return drag([conexion?[206,302]:[246,370],conexion?[237,211]:[103,224]],1.4);
    if(fase==='purga')return grifo&&purgas<D.purgas?drag([[75,308],[75,274],[75,310],[75,274],[75,310]],2.4):{t:'toca',x:251,y:228};
    if(fase==='armar')return drag([[rueda.x,rueda.y],[164,225]],1.4);
    if(fase==='pista'&&!frena){
      if(auto<D.punto)return null;
      return {t:'manten',x:270,y:354,seg:.35};
    }
    return null;
  }
  function paso(dt){
    fallo=Math.max(0,fallo-dt);
    burbujas.forEach(b=>{b.v+=dt;b.y-=dt*13});burbujas=burbujas.filter(b=>b.v<1.4);
    if(fase==='choque'){choque+=dt;if(choque>2){auto=40;velocidad=D.velocidad;distancia=0;frena=false;cambia('pista')}return}
    if(fase==='pista'){
      auto+=velocidad*dt;distancia+=velocidad*dt;
      if(frena){velocidad=Math.max(0,velocidad-(D.fuerza*(1-fuga*.6)*(1-aire*.55))*dt);if(!velocidad)termina()}
      else if(auto>D.linea+12)choca();
    }
  }
  function fondo(c){
    c.fillStyle=DIB.grad(c,0,0,0,400,'#bfe7ef','#f4dfb9','#c89469');c.fillRect(0,0,328,400);
    DIB.poli(c,[[0,152],[43,105],[85,145],[136,96],[192,148],[247,110],[328,153],[328,205],[0,205]],'#9db6aa');
    DIB.caja(c,0,150,328,132,0,'#f1d2a1');DIB.caja(c,0,158,328,8,0,'#b87950');
    for(let i=0;i<7;i++){DIB.linea(c,[[i*52,170],[i*52,265]],'#dfb78e',1);DIB.linea(c,[[0,185+i*17],[328,185+i*17]],'#e5c39c',1)}
    DIB.caja(c,13,163,55,51,5,'#7d5445');DIB.caja(c,18,168,45,40,3,'#c8e8e8');
    DIB.linea(c,[[40,168],[40,208]],'#8f725d',3);DIB.linea(c,[[18,188],[63,188]],'#8f725d',3);
    DIB.caja(c,255,164,62,56,5,'#bd7953');for(let i=0;i<3;i++)DIB.caja(c,261+i*17,174,12,20,3,['#d6edf0','#f7e0a3','#d3e8c4'][i]);
    c.fillStyle=DIB.grad(c,0,275,0,400,'#c4936b','#8f684f');c.fillRect(0,278,328,122);
    for(let i=0;i<6;i++)DIB.linea(c,[[0,291+i*23],[328,291+i*23]],'#a9795a',1);
    DIB.poli(c,[[10,148],[58,126],[99,149]],'#d98966');DIB.caja(c,16,149,77,6,2,'#895946');
    DIB.caja(c,24,130,8,14,2,'#f7f2de');DIB.caja(c,32,130,8,14,2,'#d9514d');DIB.caja(c,40,130,8,14,2,'#f7f2de');
  }
  function persona(c){
    const feliz=fallo<=0&&(fase==='armar'||fase==='pista'||fase==='fin');
    DIB.persona(c,299,282,{esc:.72,piel:2,pelo:0,peinado:2,ropa:'#dd704e',delantal:'#567e87',
      cara:fallo>0?'duda':feliz?'feliz':'habla',mira:-1,brazoI:feliz?135:65,brazoD:fallo>0?90:25,t:J.t});
    DIB.persona(c,28,279,{esc:.52,piel:1,pelo:1,peinado:4,ropa:'#398b91',cara:fallo>0?'sorpresa':'feliz',mira:1,brazoD:70,t:J.t+.5});
  }
  function aro(c,x,y,r){
    DIB.sombra(c,x,y+r+6,r*.9);DIB.circ(c,x,y,r,'#253141','#121c2d',4);DIB.circ(c,x,y,r*.78,'#465364');
    DIB.circ(c,x,y,r*.67,'#c6d4d5','#71858a',4);DIB.circ(c,x,y,r*.46,'#93a7a9');
    for(let i=0;i<8;i++){const a=i*Math.PI/4;DIB.linea(c,[[x,y],[x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62]],'#e6eeee',3)}
    DIB.circ(c,x,y,r*.2,'#6e8185','#e1eaea',3);
  }
  function motito(c,x,y,s){
    c.save();c.translate(x,y);c.scale(s,s);
    DIB.sombra(c,0,3,53);DIB.circ(c,-32,-9,8,'#203447');DIB.circ(c,-24,-7,9,'#203447');DIB.circ(c,37,-7,9,'#203447');
    DIB.caja(c,-43,-48,64,35,9,'#c94438');DIB.caja(c,-37,-43,25,16,4,'#b1e5e8');DIB.caja(c,-8,-43,20,16,4,'#b1e5e8');
    DIB.poli(c,[[19,-40],[35,-30],[42,-14],[19,-14]],'#a72e29');DIB.caja(c,-47,-54,72,7,3,'#ffc762');DIB.circ(c,37,-27,4,'#fff1ac');
    [[-32,-9],[-24,-7],[37,-7]].forEach(([a,b])=>DIB.circ(c,a,b,4,'#d4e4e3'));c.restore();
  }
  function taller(c){
    const levantada=Math.min(1,bombeos/D.bombeos),y=112-levantada*14;
    DIB.sombra(c,163,301,125);DIB.caja(c,53,y,191,100,24,'#c74639');DIB.caja(c,61,y+8,114,45,12,'#e65c48');
    DIB.caja(c,72,y+14,58,28,7,'#9ed7dc');DIB.caja(c,137,y+14,30,28,6,'#b8e5e5');
    DIB.linea(c,[[77,y+17],[93,y+17],[79,y+29]],'#e5ffff',3);DIB.caja(c,47,y-8,200,11,5,'#f6bd54');
    DIB.poli(c,[[213,y+30],[251,y+50],[260,y+89],[219,y+89]],'#a7322d');DIB.circ(c,248,y+65,9,'#ffecad','#b97a39',3);
    DIB.linea(c,[[55,208],[80,194],[235,194]],'#573d35',8);DIB.circ(c,164,225,54,'#827e74','#e6c99c',4);
    DIB.circ(c,164,225,39,'#b9beb3','#6d7771',4);DIB.circ(c,164,225,17,'#758b88');
    const tubo=conexion===2?'#38a788':'#b85f4e';DIB.linea(c,[[103,224],[120,188],[167,178],[208,195],[237,211]],'#6e4b42',13);
    DIB.linea(c,[[103,224],[120,188],[167,178],[208,195],[237,211]],tubo,8);
    if(fuga&&fase!=='gata'&&fase!=='pernos'){DIB.circ(c,208,195,5,'#81d6ee');DIB.circ(c,211,205+Math.sin(J.t*3)*3,3,'#81d6ee')}
    if(!['espuma','manguera','purga'].includes(fase))aro(c,rueda.x,rueda.y,65);
    else aro(c,250,304,42);
    if(fase==='pernos'||fase==='aprieta')B.forEach((p,i)=>{if(!pernos[i]){DIB.circ(c,p[0],p[1],8,'#f5e9ca','#495b62',3);DIB.linea(c,[[p[0]-4,p[1]],[p[0]+4,p[1]]],'#495b62',2)}});
    DIB.poli(c,[[35,335],[77,335],[90,324],[65,317],[48,322]],'#e7ae45');DIB.linea(c,[[63,320],[70,297],[70,266]],'#4c6070',7);
    DIB.circ(c,70,297,11,'#f4ca67','#82603e',3);DIB.linea(c,[[43,335],[87,335]],'#72523d',5);
    if(fase==='espuma'||fase==='manguera'||fase==='purga'){
      DIB.caja(c,43,302,58,30,12,'#f4c664','#aa783c',3);DIB.caja(c,50,305,44,10,5,'#fff0bd');
      if(fase==='manguera'&&conexion){DIB.linea(c,[[103,224],[130,285],[172,318],[206,302]],'#248f78',10);DIB.circ(c,206,302,9,'#e0e9d7','#52776c',3)}
      DIB.circ(c,251,228,15,grifo?'#4cbb94':'#e6a048','#fff3d0',3);DIB.linea(c,[[241,228],[261,228]],'#624a3f',4);
    }
    if(arr&&arr.tipo==='espuma'){DIB.circ(c,arr.x,arr.y,19,'#fff8db','#e8c378',3);DIB.circ(c,arr.x-5,arr.y-4,6,'#fff')}
    if(arr&&arr.tipo==='manguera')DIB.linea(c,[[conexion?103:246,conexion?224:370],[arr.x,arr.y]],'#2ca98b',10);
    burbujas.forEach(b=>DIB.circ(c,b.x,b.y,4+b.v*4,'#dffaffaa','#ffffff',1.5));
    DIB.ficha(c,15,355,298,34,7,'#a66a42','#78492f');
    DIB.linea(c,[[38,371],[65,371]],'#dce8e5',6);DIB.circ(c,36,371,7,null,'#dce8e5',3);
    DIB.linea(c,[[100,370],[123,370]],'#d6e4df',5);DIB.caja(c,120,365,17,10,4,'#e7a942');
    DIB.caja(c,165,362,28,18,5,'#f2c462','#fff1c7',2);DIB.linea(c,[[228,370],[255,370],[264,365]],'#42ae92',6);
    DIB.caja(c,214,92,102,53,10,'#fff7e5','#ddc9a2',2);motito(c,264,140,.75);
    DIB.linea(c,[[216,148],[204,160]],'#fff4d7',3,[4,4]);
  }
  function carretera(c){
    DIB.caja(c,0,268,328,92,0,'#636f7b');DIB.caja(c,0,268,328,6,0,'#e9d8a1');
    for(let i=0;i<8;i++){const x=((i*55-distancia*.75)%440+440)%440-55;DIB.caja(c,x,317,30,4,2,'#f5e9c9')}
    for(let i=0;i<3;i++){const x=J.lim(auto-45-i*17,4,320);DIB.linea(c,[[x-12,260+i*8],[x,260+i*8]],'#fff1c5',2)}
    DIB.linea(c,[[D.linea,269],[D.linea,356]],'#ffffff',5,[8,6]);
    DIB.caja(c,D.linea-16,235,32,27,7,'#fff8e8');DIB.texto(c,T.linea,D.linea,248,{t:13});
    motito(c,auto,291, .72);
    if(fase==='choque'){for(let i=0;i<5;i++){const x=287+(i%3)*13,y=289-Math.floor(i/3)*15;DIB.circ(c,x,y,10,'#263846','#91a7aa',3);DIB.circ(c,x,y,4,'#d7ddd0')}DIB.texto(c,'¡Boing!',278,230,{t:15,color:'#ba4a31',filo:'#fff',filoAncho:4})}
    DIB.caja(c,12,341,147,36,12,'#fff8e8');DIB.texto(c,Math.round(distancia)+' m  ·  '+Math.round(velocidad)+' km/h',86,359,{t:13});
    DIB.circ(c,270,354,28,arr?'#cd7054':'#f7bd57','#fff3d7',4);DIB.linea(c,[[259,354],[281,354]],'#73503c',5);
  }
  function dibuja(c){
    fondo(c);persona(c);if(fase==='pista'||fase==='fin'||fase==='choque')carretera(c);else taller(c);
    const pulso=J.calm?0:Math.sin(J.t*5)*2;
    let p=null;if(fase==='gata')p=[70,297];if(fase==='pernos'||fase==='aprieta'){const k=pernos.findIndex(v=>!v);if(k>=0)p=B[k]}
    if(fase==='rueda'||fase==='armar')p=[rueda.x,rueda.y];if(fase==='espuma')p=[179,371];
    if(fase==='manguera')p=conexion?[206,302]:[246,370];if(fase==='purga')p=grifo&&purgas<D.purgas?[75,308]:[251,228];
    if(fase==='pista'&&!frena&&auto>=D.punto)p=[270,354];
    if(p){DIB.circ(c,p[0],p[1],25+pulso,null,'#fff7d8',3);DIB.circ(c,p[0],p[1],29+pulso,null,'#238d86',2)}
    DIB.caja(c,12,37,304,50,16,'#fffaf0','#d3b68d',2);DIB.texto(c,texto()||T.pista,164,62,{t:14,ancho:280});
    if(fase==='purga'){DIB.caja(c,108,335,112,10,5,'#fff7e4');DIB.caja(c,111,338,106*aire,4,2,'#48bba0')}
  }
  ronda(0);J.decir(T.gata);
  return {paso,dibuja,abajo,mueve,arriba,pista};
});
