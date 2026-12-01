/* Recreo: observar, medir y cuidar en un patio escolar ficticio. */
registrarJuego('recreo',(J,D)=>{
  const T=D.textos, puntos=[[38,190],[112,206],[210,191],[287,218],
    [43,294],[117,325],[209,302],[287,326]];
  const colores=['#ee7661','#56a8d5','#eaa937','#9d78cf','#51b995','#e77fa0','#6d97d8','#ee9c5c'];
  const objetos=['sombra','agua','pano'];
  const origen=[64,164,264];
  let ronda=0, estado='busca', objetivo=-1, atendidos=[], hechos=[], lectura=0;
  let arrastre=null, pulso=0, descanso=0, quieto=false, mensaje='', aviso=0;
  let enfermera={x:164,y:390,esc:1}, pieza={x:0,y:0}, salto={v:0}, bienestar=0;
  const R=()=>D.rondas[ronda];
  const pendiente=()=>R().afectados.find(i=>!atendidos.includes(i));
  const posicion=(i,t=J.t)=>{const p=puntos[i],m=J.calm?.55:1;return [p[0]+Math.sin(t*.7+(i===5?6.8:i*1.7))*(i===4||i===5?17:8)*m,p[1]+Math.cos(t*.8+i)*4*m]};
  const destino=()=>posicion(objetivo);
  const d=(x,y,a,b)=>Math.hypot(x-a,y-b);
  const centro=(t=J.t)=>[164+Math.sin(t*1.8)*(J.calm?18:22),179+Math.cos(t*1.8)*(J.calm?18:22)];
  function texto(s){mensaje=s;aviso=2.7;J.decir(s)}
  function rebotar(o,x,y){o.x=x;o.y=y}
  function falla(s,x,y){J.sfx('tense');J.error(s,x,y);texto(s)}
  function empieza(k){
    ronda=k;estado='busca';objetivo=-1;atendidos=[];hechos=[];lectura=0;
    enfermera.x=164;enfermera.y=390;J.meta(k,D.rondas.length);texto(T.busca);
  }
  function siguiente(){
    atendidos.push(objetivo);bienestar++;estado='celebra';descanso=1.1;salto.v=0;
    J.anima(salto,{v:1},.25,'salida',()=>J.anima(salto,{v:0},.55,'rebote'));
    J.logro(T.bien,164,290);J.sfx('warm');
  }
  function icono(c,t,x,y,s){
    c.save();c.translate(x,y);c.scale(s,s);DIB.sombra(c,0,25,27,.2);
    if(t==='agua'){
      DIB.caja(c,-13,-23,26,47,8,'#8bd9f5','#2579ae',2);
      DIB.caja(c,-8,-29,16,8,3,'#286fa9');DIB.caja(c,-9,-4,18,19,4,'#d7f6ff');
      DIB.poli(c,[[0,-1],[-5,8],[0,13],[5,8]],'#259bd4');
    }else if(t==='sombra'){
      DIB.linea(c,[[0,-7],[0,25],[7,25]],'#775437',4);
      DIB.poli(c,[[-31,-7],[-24,-20],[-12,-27],[0,-30],[12,-27],[24,-20],[31,-7]],'#ed745b');
      DIB.poli(c,[[-12,-7],[-8,-23],[0,-30],[8,-23],[12,-7]],'#fff2d0');
      DIB.linea(c,[[-31,-7],[31,-7]],'#a74842',3);
    }else{
      DIB.poli(c,[[-25,-18],[20,-21],[27,16],[-19,21]],'#91d9e7');
      DIB.poli(c,[[-19,-14],[15,-16],[20,10],[-16,14]],'#d9f6f2');
      DIB.linea(c,[[-12,-8],[12,-10]],'#76c4d5',3);
      DIB.circ(c,12,4,4,'#64bcd2');
    }
    c.restore();
  }
  function patio(c){
    c.fillStyle=DIB.grad(c,0,0,0,400,'#91d8f5','#fce9b1','#e2ad75');c.fillRect(0,0,328,400);
    DIB.circ(c,281,55,23,'#fff0a8');
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3+J.t*.08;DIB.linea(c,[[281+Math.cos(a)*28,55+Math.sin(a)*28],
        [281+Math.cos(a)*34,55+Math.sin(a)*34]],'#ffe68b',3);
    }
    DIB.poli(c,[[0,96],[38,65],[84,84],[140,60],[192,88],[232,72],[328,97],[328,145],[0,145]],'#9fbba3');
    DIB.caja(c,0,91,328,38,2,'#f5d6a0');DIB.caja(c,0,89,328,8,2,'#c67455');
    for(let i=0;i<8;i++){
      DIB.caja(c,12+i*42,102,21,19,3,'#79b5bf');DIB.linea(c,[[22+i*42,102],[22+i*42,121]],'#f8e4b5',2);
    }
    c.fillStyle=DIB.grad(c,0,130,0,400,'#e5bf8d','#d69b6f');c.fillRect(0,130,328,270);
    DIB.poli(c,[[0,155],[328,146],[328,275],[0,286]],'#eac99b');
    DIB.linea(c,[[5,171],[321,164],[321,255],[6,265],[5,171]],'#fff2d1',2);
    DIB.elipse(c,161,217,62,25,null);DIB.circ(c,162,218,23,null,'#fff2d1',2);
    for(let i=0;i<7;i++)DIB.elipse(c,22+i*49,281+(i%2)*10,14,3,'#c6936d');
    DIB.caja(c,8,65,65,18,5,'#e87a60');
    for(let i=0;i<5;i++)DIB.poli(c,[[10+i*12,83],[16+i*12,91],[22+i*12,83]],i%2?'#fff0cf':'#ed765c');
    DIB.elipse(c,43,158,47,12,'#8eaa7899');
    DIB.caja(c,20,90,13,57,5,'#966a42');
    DIB.circ(c,20,91,22,'#539d64');DIB.circ(c,42,81,28,'#64b879');DIB.circ(c,61,94,20,'#449c65');
    DIB.caja(c,250,91,65,49,5,'#e1a56d','#b67950',2);
    DIB.caja(c,257,105,51,25,3,'#f5dcad');DIB.caja(c,245,87,75,11,4,'#e96e5e');
    for(let i=0;i<6;i++)DIB.poli(c,[[247+i*12,98],[253+i*12,106],[259+i*12,98]],i%2?'#fff3d6':'#ed765c');
    DIB.elipse(c,160,149,19,6,'#ad845f');DIB.caja(c,150,124,20,25,5,'#9baeb5');
    DIB.elipse(c,160,124,15,5,'#ccebf1');DIB.linea(c,[[159,123],[159,113],[166,113]],'#6d919b',3);
    DIB.circ(c,167,118,2,'#66c8e8');
  }
  function estudiantes(c){
    const a=posicion(0),b=posicion(1),f=(1-Math.cos(J.t*2))/2;
    DIB.circ(c,a[0]+(b[0]-a[0])*f,a[1]-42+(b[1]-a[1])*f-Math.sin(f*Math.PI)*30,7,'#f77e53','#fff',2);
    const s=posicion(6);c.save();c.strokeStyle='#a76b45';c.lineWidth=3;c.beginPath();c.ellipse(s[0],s[1]-35,26,Math.abs(Math.sin(J.t*4))*35+4,0,0,Math.PI*2);c.stroke();c.restore();
    DIB.elipse(c,120,300,27,8,null,'#f7e9c8',2);
    puntos.forEach((_,i)=>{const [x,y]=posicion(i);
      const enfermo=R().afectados.includes(i)&&!atendidos.includes(i);
      const mov=J.calm ? .35 : 1, descansando=false;
      const paso=enfermo||descansando ? null : J.t*3*mov+i;
      const dy=enfermo||descansando ? 0 : -Math.abs(Math.sin(J.t*(i===6?4:3)+i))*(i===6?9:3)*mov;
      DIB.persona(c,x,y+dy,{esc:.78,piel:i%4,pelo:i%4,peinado:i%5,ropa:colores[i],
        cara:enfermo?'calor':descansando?'serio':'feliz',brazoI:enfermo?105+Math.sin(J.t*5)*25:55,
        brazoD:enfermo?35:55,mira:enfermo?0:Math.sin(J.t+i),paso,t:J.t+i});
      if(enfermo){DIB.circ(c,x+19,y-64+(J.t*9)%12,3,'#6ac7e9');DIB.circ(c,x+24,y-60+(J.t*7)%10,2,'#6ac7e9');}
    });
  }
  function enfermeraDibujo(c,x,y,esc){
    DIB.persona(c,x,y,{esc,piel:2,pelo:0,peinado:2,ropa:'#4b9c9a',bata:true,
      cara:'feliz',mira:objetivo>=0?Math.sign(destino()[0]-x):0,brazoI:45,brazoD:65,t:J.t});
    DIB.caja(c,x-8*esc,y-89*esc,16*esc,8*esc,3,'#fff');
    DIB.linea(c,[[x,y-88*esc],[x,y-82*esc]],'#e96868',2);
    DIB.linea(c,[[x-3*esc,y-85*esc],[x+3*esc,y-85*esc]],'#e96868',2);
  }
  function medirDibujo(c){
    c.fillStyle=DIB.grad(c,0,0,0,400,'#94d7ee','#e3ecd2','#dca976');c.fillRect(0,0,328,400);
    c.save();c.globalAlpha=.35;DIB.elipse(c,46,160,90,36,'#77b998');DIB.elipse(c,280,166,95,42,'#e8c594');c.restore();
    DIB.persona(c,164,354,{esc:2.25,piel:objetivo%4,pelo:objetivo%4,peinado:objetivo%5,
      ropa:colores[objetivo],cara:'calor',brazoI:55,brazoD:45,t:J.t});
    const [x,y]=centro();DIB.circ(c,x,y,29,'#dbf5ed99','#5bab99',3);
    DIB.circ(c,x,y,22+Math.sin(J.t*4)*2,null,'#278b79',2);
    DIB.ficha(c,86,355,156,38,15,'#fffaf0','#d4b698');
    DIB.texto(c,T.lectura+' '+(36.5+lectura*2.4).toFixed(1).replace('.',',')+'°',155,374,{t:15});
    DIB.circ(c,219,374,11,lectura>.6?'#ffbd8b':'#ffe29a');DIB.circ(c,215,372,1.5,'#26355f');DIB.circ(c,223,372,1.5,'#26355f');DIB.linea(c,[[215,378],[219,lectura>.6?376:379],[223,378]],'#7a2f2a',1.5);
    termometro(c,pieza.x,pieza.y);
  }
  function termometro(c,x,y){
    c.save();c.translate(x,y);c.rotate(.55);
    DIB.caja(c,-10,-43,20,70,10,'#f9fcff','#6b8f9a',2);
    DIB.caja(c,-3,-34,6,48,3,'#f18a6f');DIB.circ(c,0,21,8,'#e75d56');
    DIB.linea(c,[[4,-27],[7,-27],[4,-18],[7,-18],[4,-9],[7,-9]],'#7a9ca4',1.5);c.restore();
  }
  function cuidadosDibujo(c){
    DIB.caja(c,12,121,304,185,24,'#fff8e9','#ccab85',3);
    R().cuidados.filter(o=>!hechos.includes(o)).forEach((o,i)=>{const x=45+i*42;DIB.circ(c,x,146,18,'#fff','#b4d7c5',2);icono(c,o,x,146,.43)});
    if(hechos.includes('sombra'))icono(c,'sombra',164,163,2.25);
    DIB.persona(c,164,275-salto.v*8,{esc:1.35,piel:objetivo%4,peinado:objetivo%5,
      ropa:colores[objetivo],cara:hechos.length?'feliz':'calor',brazoI:hechos.length?110:65,
      brazoD:hechos.length ? 100 : 55,mira:arrastre ? Math.sign(arrastre.x-164) : 0,t:J.t});
    if(hechos.includes('agua'))icono(c,'agua',211,249,.42);
    if(hechos.includes('pano'))icono(c,'pano',163,173,.38);
    DIB.caja(c,13,318,302,72,18,'#f8f6eb','#c8aa84',2);
    objetos.forEach((o,i)=>{
      const activo=!hechos.includes(o), x=origen[i], y=350;
      if(activo)DIB.circ(c,x,y,27+Math.sin(J.t*4+i)*2,'#ffffff','#d9e7dd',2);
      if(activo&&(!arrastre||arrastre.tipo!==o))icono(c,o,x,y,.8);
      if(!activo){DIB.circ(c,x,y,22,'#c8e9d7');DIB.linea(c,[[x-8,y],[x-2,y+6],[x+9,y-7]],'#27845b',4)}
      DIB.texto(c,T[o],x,381,{t:13});
    });
    if(arrastre&&objetos.includes(arrastre.tipo))icono(c,arrastre.tipo,arrastre.x,arrastre.y,.85);
  }
  empieza(0);
  return {
    paso(dt){
      pulso+=dt;aviso=Math.max(0,aviso-dt);
      if(estado==='mide'&&quieto){
        const [x,y]=centro();
        if(d(pieza.x,pieza.y,x,y)<(J.calm?16:14))lectura=Math.min(1,lectura+dt/3.8);
        else lectura=Math.max(0,lectura-dt*.12);
        if(lectura>=1){quieto=false;arrastre=null;estado='cuida';J.sfx('clue');texto(T.cuida)}
      }
      if(estado==='celebra'){
        descanso-=dt;
        if(descanso<=0){
          if(pendiente()!==undefined){estado='busca';objetivo=-1;hechos=[];rebotar(enfermera,164,390);texto(T.busca)}
          else if(ronda+1<D.rondas.length)empieza(ronda+1);
          else{estado='fin';J.meta(D.rondas.length,D.rondas.length);J.ganar()}
        }
      }
    },
    abajo(x,y){
      if(estado==='busca'&&d(x,y,enfermera.x,enfermera.y-34)<48){
        arrastre={tipo:'enfermera',x,y};J.sfx('pop');
      }else if(estado==='mide'&&d(x,y,pieza.x,pieza.y)<40){
        arrastre={tipo:'medidor',x,y};quieto=true;J.sfx('pop');
      }else if(estado==='cuida'){
        const i=origen.findIndex((a,k)=>d(x,y,a,350)<36&&!hechos.includes(objetos[k]));
        if(i>=0){arrastre={tipo:objetos[i],x,y};J.sfx('pop')}
      }
    },
    mueve(x,y){
      if(!arrastre)return;arrastre.x=x;arrastre.y=y;
      if(arrastre.tipo==='enfermera'){enfermera.x=x;enfermera.y=y+34}
      if(arrastre.tipo==='medidor'){pieza.x=x;pieza.y=y}
    },
    arriba(x,y){
      if(!arrastre)return;const tipo=arrastre.tipo;arrastre=null;
      if(tipo==='enfermera'){
        const i=puntos.findIndex((_,k)=>{const [a,b]=posicion(k);return d(x,y,a,b-20)<32});
        if(i>=0&&R().afectados.includes(i)&&!atendidos.includes(i)){
          objetivo=i;estado='mide';lectura=0;{const [cx,cy]=centro();pieza={x:cx,y:cy}}J.sfx('clue');texto(T.mide);
        }else{falla(T.errorPersona,x,y);rebotar(enfermera,164,390)}
      }else if(tipo==='medidor'){
        quieto=false;if(lectura<1){falla(T.errorMedida,x,y);rebotar(pieza,...centro())}
      }else{
        if(d(x,y,164,220)>90){falla(T.errorLugar,x,y);return}
        if(!R().cuidados.includes(tipo)){falla(T.errorObjeto,x,y);return}
        hechos.push(tipo);J.sfx('stamp');J.particulas(x,y,{n:12,colores:['#68cfae','#fff2c5','#8acdf2']});
        if(R().cuidados.every(o=>hechos.includes(o)))siguiente();else J.logro(T.bien,164,300)
      }
    },
    pista(){
      if(estado==='busca'){
        const i=pendiente(), p=posicion(i,J.t+1);
        return {t:'arrastra',puntos:[[enfermera.x,enfermera.y-34],[p[0],p[1]-20]],seg:1};
      }
      if(estado==='mide'){const pts=[[pieza.x,pieza.y]];for(let i=1;i<=22;i++)pts.push(centro(J.t+i*.2));return {t:'arrastra',puntos:pts,seg:4.4}}
      if(estado==='cuida'){
        const o=R().cuidados.find(t=>!hechos.includes(t)),i=objetos.indexOf(o);
        return {t:'arrastra',puntos:[[origen[i],350],[164,220]],seg:.9};
      }
      return null;
    },
    dibuja(c){
      patio(c);estudiantes(c);
      if(estado==='busca'){
        DIB.circ(c,enfermera.x,enfermera.y-30,30+Math.sin(J.t*4)*2,'#ffffffbb');
        enfermeraDibujo(c,enfermera.x,enfermera.y,.68);
      }
      if(estado==='mide')medirDibujo(c);
      if(estado==='cuida'||estado==='celebra')cuidadosDibujo(c);
      const titulo=aviso>0&&mensaje.startsWith('Prueba')?mensaje:estado==='mide'?T.mide:estado==='cuida'?T.cuida:estado==='celebra'?T.espera:T.busca;
      DIB.caja(c,16,32,296,35,16,'#fff9ed');DIB.texto(c,titulo,164,50,{t:13,ancho:276});
      DIB.caja(c,14,74,110,10,5,'#fff8e5');DIB.caja(c,16,76,106*bienestar/4,6,3,'#43b68c');
    }
  };
});
