/* CEL: una cinta de hechos, pruebas con hora y una frase que se contrasta. */
registrarJuego('cel',(J,D)=>{
  const T=D.textos, P=D.pruebas, X=[48,125,203,280], Y=240, bandeja=355;
  let ronda=0, fase='cinta', tiempo=0, indice=0, piezas=[], mano=null, trazo=null, espera=0;
  let claridad=0, reaccion=0, balanza=0, aviso='', avisoTiempo=0;
  const relatos=[
    {frase:'La caja salió intacta.', prueba:'Foto: caja golpeada'},
    {frase:'Nadie avisó del camino.', prueba:'Mensaje: voy en camino'},
    {frase:'La pantalla nunca se rompió.', prueba:'Aviso: pantalla rota'}
  ];
  const actual=()=>D.rondas[ronda];
  const poner=()=>{
    piezas=actual().orden.map((id,i)=>({id,x:X[i],y:bandeja,origen:X[i],puesta:false,esc:1}));
    fase='cinta';tiempo=0;indice=0;claridad=0;reaccion=0;balanza=0;mano=null;trazo=null;
    J.meta(ronda,D.rondas.length);J.decir(actual().dice);
  };
  const texto=(c,s,x,y,o={})=>DIB.texto(c,s,x,y,Object.assign({t:13,color:PAL.tinta},o));
  const cercano=(x,y,a,b,r)=>Math.hypot(x-a,y-b)<=r;
  const nota=(s)=>{aviso=s;avisoTiempo=2.7;J.decir(s)};
  const rebote=(p)=>{p.x=p.origen;p.y=bandeja;p.esc=1};
  const acierto=(x,y)=>{
    reaccion=1;J.sfx('stamp');J.logro('¡Bien!',164,105);
    J.particulas(x,y,{n:12,colores:['#ffd25c','#58cfaa','#ffffff'],fuerza:100});
  };
  const finRonda=()=>{
    fase='espera';espera=2.5;reaccion=1;J.sfx('warm');J.logro('¡Lo lograste!',164,90);
    J.anima({v:0},{v:1},.3,'rebote');J.anima({v:0},{v:1},.3,'salida');
    J.anima({},{},.7,'salida',()=>{balanza=1});
  };
  function fondo(c){
    c.fillStyle=DIB.grad(c,0,0,0,400,'#b8e7fa','#f8e9d3','#d5a47e');c.fillRect(0,0,328,400);
    DIB.circ(c,269,62,27,'#fff2c2');
    DIB.poli(c,[[0,121],[46,87],[92,112],[139,78],[196,115],[248,88],[328,119],[328,176],[0,176]],'#bdd1dd');
    DIB.poli(c,[[0,145],[57,111],[113,141],[174,105],[230,143],[282,115],[328,139],[328,184],[0,184]],'#a3c3bf');
    DIB.caja(c,15,62,299,120,13,'#f9efd8','#d6b68d',3);
    DIB.caja(c,24,71,90,70,6,'#a8dce8','#8daeb2',3);
    DIB.linea(c,[[69,72],[69,140],[25,105],[113,105]],'#f8f6e7',3);
    DIB.poli(c,[[25,124],[42,108],[57,124],[73,105],[94,125],[113,115],[113,139],[25,139]],'#9ac3a4');
    DIB.caja(c,123,70,107,59,5,'#527b70','#d1aa78',4);
    DIB.linea(c,[[137,84],[210,84]],'#b3d8c6',2);DIB.linea(c,[[137,94],[192,94]],'#b3d8c6',2);
    for(let i=0;i<6;i++)DIB.caja(c,243+i*10,75+(i%2)*3,8,18,1,i%2?'#ed7a68':'#f5c64d');
    DIB.linea(c,[[243,72],[301,72]],'#ac8263',2);
    DIB.caja(c,0,172,328,50,0,'#c78d64');
    DIB.poli(c,[[0,198],[328,198],[328,400],[0,400]],'#e6bd8d');
    DIB.linea(c,[[0,199],[328,199]],'#a96e51',3);
    for(let i=0;i<6;i++)DIB.linea(c,[[i*70-15,201],[i*87-30,399]],'#d7a879',1);
    if(indice===1&&!balanza){
      DIB.caja(c,0,36,328,162,0,'#bde5f4');DIB.circ(c,270,60,22,'#fff1b9');
      DIB.poli(c,[[0,155],[55,106],[111,149],[175,98],[243,151],[328,110],[328,198],[0,198]],'#92c5aa');
      DIB.caja(c,0,177,328,21,0,'#d2b58d');
      for(let i=0;i<5;i++)DIB.circ(c,30+i*70,157,15,'#76ad89');
    }else if(indice>=2&&!balanza){
      DIB.caja(c,12,51,304,125,9,'#e8d6b9','#c9aa82',3);
      DIB.caja(c,25,64,68,89,5,'#8ab7be','#668b91',3);
      DIB.caja(c,235,61,58,114,5,'#ac8067','#805d50',3);DIB.circ(c,280,119,3,'#f5d47d');
    }
    const sol=J.calm?0:Math.sin(J.t*1.4)*2;
    DIB.circ(c,98+sol,91,5,'#fff9d1');DIB.circ(c,87+sol,84,2,'#fff');
  }
  function mochila(c,x,y){
    DIB.sombra(c,x,y+91,47,.2);DIB.linea(c,[[x-22,y],[x-27,y-11],[x+25,y-11],[x+21,y]],'#7e5269',8);
    DIB.ficha(c,x-38,y-2,76,91,25,'#dd6c65','#a94d55');
    DIB.caja(c,x-28,y+38,56,38,14,'#f08a76','#ac4e55',2);
    DIB.linea(c,[[x-20,y+45],[x+19,y+45]],'#ffd5ad',3);DIB.circ(c,x+18,y+45,3,'#fff2cb');
    DIB.caja(c,x-25,y+7,50,12,5,'#f6b08c');DIB.circ(c,x,y+13,4,'#fff0ca');
  }
  function telefono(c,x,y,roto){
    c.save();c.translate(x,y);c.rotate(-.13);DIB.sombra(c,2,38,20,.25);
    DIB.ficha(c,-20,-34,40,69,8,'#293c60','#182440');DIB.caja(c,-16,-28,32,55,4,'#a9e4ed');
    DIB.circ(c,0,-30,2,'#c2d5e9');DIB.caja(c,-7,29,14,2,1,'#d8e4ed');
    if(roto)DIB.linea(c,[[13,-24],[1,-9],[8,-2],[-5,8],[0,15],[-12,24]],'#496380',2);
    else {DIB.circ(c,0,-3,9,'#fbe5a4');DIB.linea(c,[[-9,16],[9,16]],'#6bb6bd',2)}c.restore();
  }
  function escena(c){
    const t=J.calm?0:J.t, salto=reaccion*(J.calm?1:2+Math.sin(t*8));
    DIB.persona(c,45,196,{esc:1.2,piel:1,pelo:0,peinado:1,ropa:'#597ad4',t,mira:1,
      paso:indice===1&&!balanza?t*4:0,cara:balanza?'feliz':reaccion?'sorpresa':'serio',brazoD:reaccion?90:35});
    DIB.persona(c,283,196,{esc:1.2,piel:2,pelo:1,peinado:3,ropa:'#43a68c',t:t+1,mira:-1,
      paso:indice===1&&!balanza?t*4+1:0,cara:balanza?'feliz':reaccion?'sorpresa':'habla',brazoI:reaccion?90:40});
    if(!balanza){
    DIB.sombra(c,163,196,57,.19);
    if(indice===0||indice===1)mochila(c,164,104);
    c.save();c.globalAlpha=.75+claridad*.25;
    if(indice===0){
      DIB.poli(c,[[132,132],[150,119],[194,120],[211,132],[207,167],[136,167]],'#dca66a');
      DIB.poli(c,[[132,132],[150,119],[194,120],[211,132],[170,143]],'#efc48a');
      DIB.linea(c,[[170,143],[170,166]],'#b77d4f',2);
      DIB.linea(c,[[188,125],[182,132],[190,136],[184,140]],'#935338',3);
    }else if(indice===1){
      DIB.caja(c,180,90,72,35,9,'#f8faf2','#75a99c',2);
      DIB.linea(c,[[190,101],[241,101]],'#73bfa5',3);DIB.linea(c,[[190,112],[229,112]],'#73bfa5',3);
    }else if(indice===2){
      DIB.poli(c,[[127,143],[145,126],[188,126],[205,143],[201,188],[131,188]],'#dca66a');
      DIB.poli(c,[[127,143],[145,126],[188,126],[205,143],[166,153]],'#efc48a');
      DIB.linea(c,[[166,153],[166,187]],'#ad784e',2);
    }else {DIB.poli(c,[[120,153],[139,135],[190,135],[209,153],[202,190],[127,190]],'#dca66a');telefono(c,164,144,true)}
    c.restore();
    }
    if(balanza){
      DIB.linea(c,[[164,109],[164,166]],'#6a4b40',5);DIB.linea(c,[[127,129],[201,129]],'#6a4b40',4);
      for(const x of [130,198]){DIB.linea(c,[[x,130],[x-12,153],[x+12,153],[x,130]],'#6a4b40',2);
        DIB.elipse(c,x,154,14,4,'#e8b44a')}
      DIB.circ(c,164,128,5,'#f7cd68');
    }
  }
  function icono(c,id,x,y,esc){
    c.save();c.translate(x,y);c.scale(esc,esc);
    if(id===0){
      DIB.caja(c,-15,-12,30,25,4,'#fff5df','#556a88',2);DIB.circ(c,8,-6,3,'#f4bc4b');
      DIB.poli(c,[[-12,9],[-4,-2],[1,4],[6,0],[13,9]],'#77b5a6');
    }else if(id===1){
      DIB.caja(c,-15,-11,30,21,5,'#e7fff7','#529885',2);DIB.poli(c,[[-8,9],[-3,15],[0,9]],'#e7fff7');
      DIB.linea(c,[[-9,-4],[8,-4]],'#529885',2);DIB.linea(c,[[-9,2],[4,2]],'#529885',2);
    }else{
      DIB.caja(c,-13,-15,26,30,4,'#fff8e9','#a77e5d',2);DIB.linea(c,[[-7,-6],[7,-6]],'#a77e5d',2);
      DIB.linea(c,[[-7,0],[7,0]],'#a77e5d',2);DIB.linea(c,[[-7,7],[-2,11],[8,2]],'#429b7e',2);
    }c.restore();
  }
  function cinta(c){
    DIB.caja(c,8,219,312,49,18,'#31445f','#1b2e4b',2);
    for(let i=0;i<12;i++)DIB.caja(c,15+i*25,224,11,4,2,'#a6b9c6');
    DIB.linea(c,[[X[0],Y],[X[3],Y]],'#dbe8e6',4);
    for(let i=0;i<4;i++){
      const activa=actual().piezas.includes(i), lista=piezas.some(p=>p.id===i&&p.puesta);
      DIB.circ(c,X[i],Y,activa?12:6,lista?'#74d9ad':activa?'#fff5d8':'#7993a3');
      if(lista)DIB.linea(c,[[X[i]-5,Y],[X[i]-1,Y+4],[X[i]+6,Y-4]],'#276958',2.5);
      else if(activa)DIB.circ(c,X[i],Y,5,'#f2b357');
      texto(c,P[i].hora,X[i],258,{t:11,color:'#fff',peso:700});
    }
    const cursor=X[0]+tiempo*(X[3]-X[0]);
    if(fase==='cinta')DIB.circ(c,cursor,Y,J.calm?16:16+Math.sin(J.t*5)*2,null,'#ffdd78',3);
    DIB.poli(c,[[cursor-7,214],[cursor+7,214],[cursor,223]],'#ffdd78');
  }
  function ficha(c,p){
    const q=P[p.id], pulso=J.calm?1:1+Math.sin(J.t*4+p.id)*.035;
    c.save();c.translate(p.x,p.y);c.scale(p.esc*(mano===p?1.12:pulso),p.esc*(mano===p?1.12:pulso));
    DIB.ficha(c,-34,-31,68,65,12,'#fffaf0','#d9b890');icono(c,q.icono,0,-15,.58);
    texto(c,q.nombre,0,4,{t:13,peso:800});texto(c,q.hora,0,21,{t:13,peso:700});c.restore();
  }
  function interfaz(c){
    cinta(c);
    DIB.caja(c,8,274,312,57,15,'#fffaf0','#e0c6a4',2);
    if(fase==='subraya'||fase==='espera'){
      texto(c,fase==='espera'?'Considera ambas versiones':T.subraya,164,285,{t:13,color:'#536380'});
      texto(c,relatos[ronda].frase,164,310,{t:15,peso:800});
      if(trazo)DIB.linea(c,[[trazo.inicio,320],[trazo.x,320]],'#ef865b',4);
      if(fase==='espera')DIB.linea(c,[[80,320],[248,320]],'#ef865b',4);
    }else{
      texto(c,fase==='cinta'?T.cinta:T.coloca,164,288,{t:14,peso:800});
      texto(c,fase==='cinta'?T.escenas[indice]:relatos[ronda].prueba,164,313,{t:13,color:'#6c5972'});
    }
    if(fase==='espera'){
      DIB.caja(c,16,342,296,44,15,'#fff9df');texto(c,T.final,164,364,{t:14,ancho:280});
    }else piezas.filter(p=>!p.puesta&&p!==mano).forEach(p=>ficha(c,p));
    if(mano)ficha(c,mano);
  }
  function busca(x,y){return piezas.find(p=>!p.puesta&&cercano(x,y,p.x,p.y,36))}
  function cambiaTiempo(x){
    tiempo=J.lim((x-X[0])/(X[3]-X[0]),0,1);indice=Math.min(3,Math.floor(tiempo*4));
    claridad=Math.max(.22,piezas.filter(p=>p.puesta).length/actual().piezas.length);
  }
  poner();
  return {
    paso(dt){
      reaccion=Math.max(0,reaccion-dt*.6);avisoTiempo=Math.max(0,avisoTiempo-dt);
      if(fase==='espera'){
        espera-=dt;
        if(espera<=0){if(ronda+1<D.rondas.length){ronda++;poner()}else{fase='fin';J.meta(D.rondas.length,D.rondas.length);J.ganar()}}
      }
    },
    dibuja(c){fondo(c);escena(c);interfaz(c)},
    abajo(x,y){
      if(fase==='espera'||fase==='fin')return;
      if(fase==='cinta'&&y>=210&&y<=270){trazo={tipo:'cinta',inicio:x,x};cambiaTiempo(x);J.sfx('pop');return}
      if(fase==='piezas'){
        const p=busca(x,y);if(p){if(p.anim)p.anim.cancelar();mano=p;p.esc=1.1;J.sfx('pop');return}
        if(y>=210&&y<=270){trazo={tipo:'ver',inicio:x,x};cambiaTiempo(x);J.sfx('clue');return}
      }
      if(fase==='subraya'&&y>=292&&y<=331){trazo={tipo:'frase',inicio:x,x};J.sfx('pop')}
    },
    mueve(x,y){
      if(mano){mano.x=J.lim(x,20,308);mano.y=J.lim(y,38,375)}
      if(trazo){trazo.x=x;if(trazo.tipo==='cinta'||trazo.tipo==='ver')cambiaTiempo(x)}
    },
    arriba(x,y){
      if(mano){
        const p=mano;mano=null;const destino=X[p.id], tolerancia=J.calm?38:30;
        if(cercano(x,y,destino,Y,tolerancia)){
          p.puesta=true;p.x=destino;p.y=Y;claridad=piezas.filter(a=>a.puesta).length/piezas.length;
          cambiaTiempo(destino);acierto(destino,Y);J.anima(p,{esc:1},.35,'rebote');
          if(piezas.every(a=>a.puesta)){fase='subraya';nota(T.subraya)}
        }else{
          rebote(p);J.sfx('tense');J.error(T.errorHora,x,y);nota(T.errorHora);reaccion=1;
        }return;
      }
      if(!trazo)return;
      const a=trazo;trazo=null;
      if(a.tipo==='cinta'){
        if(Math.abs(x-a.inicio)>60){fase='piezas';J.sfx('clue');nota(T.coloca)}
        else{J.sfx('tense');J.error(T.errorCinta,x,y);nota(T.errorCinta)}
      }else if(a.tipo==='frase'){
        if(Math.min(a.inicio,x)<110&&Math.max(a.inicio,x)>218){finRonda()}
        else{J.sfx('tense');J.error('Compara la frase con la prueba.',x,y);nota('Compara la frase con la prueba.')}
      }
    },
    pista(){
      if(fase==='cinta')return {t:'arrastra',puntos:[[48,Y],[280,Y]],seg:1.3};
      if(fase==='piezas'){
        const p=piezas.find(a=>!a.puesta);if(!p)return null;
        return {t:'arrastra',puntos:[[p.x,p.y],[p.x,300],[X[p.id],Y]],seg:1.5};
      }
      if(fase==='subraya')return {t:'arrastra',puntos:[[80,312],[164,312],[248,312]],seg:1.3};
      return null;
    }
  };
});
