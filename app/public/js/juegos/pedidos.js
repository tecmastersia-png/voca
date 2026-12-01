/* Cada carga se clasifica y se acomoda en una rejilla de doce casillas. */
registrarJuego('pedidos',(J,D)=>{
  const T=D.textos, colores=['#ed7659','#4c91d8','#70aa80'];
  const puntos=[[53,142],[164,142],[275,142]], gx=104,gy=142,s=30;
  const formas=[[[0,0],[0,1],[1,1]],[[0,0],[1,0]],[[0,0]]];
  let ronda=0,indice=0,pieza=0,fase='ruta',ocupadas=[],mano=null;
  let caja=null,espera=0,ruedas=0,aviso='',avisoTiempo=0,tiempo=0,sacudida=0;
  const conf=()=>D.rondas[ronda], pedido=()=>conf().cajas[indice];
  const distancia=(x,y,a,b)=>Math.hypot(x-a,y-b);
  function celdas(tipo,giro){
    let a=formas[tipo].map(p=>p.slice());
    for(let i=0;i<giro;i++)a=a.map(([x,y])=>[-y,x]);
    const mx=Math.min(...a.map(p=>p[0])),my=Math.min(...a.map(p=>p[1]));
    return a.map(([x,y])=>[x-mx,y-my]);
  }
  function dimensiones(a){return [Math.max(...a.map(p=>p[0]))+1,Math.max(...a.map(p=>p[1]))+1]}
  function disponible(a,x,y){return a.every(([dx,dy])=>x+dx>=0&&x+dx<4&&y+dy>=0&&y+dy<3&&!ocupadas.some(p=>p.x===x+dx&&p.y===y+dy))}
  const destinosPieza=[[0,0],[2,0],[3,2]];
  function solucion(){
    const a=celdas(pieza,caja.giro),objetivo=celdas(pieza,0),[w,h]=dimensiones(a);
    if(a.some(([x,y])=>!objetivo.some(([u,v])=>u===x&&v===y)))return null;
    return {x:destinosPieza[pieza][0],y:destinosPieza[pieza][1],w,h};
  }
  function nuevaPieza(){caja={x:164,y:318,giro:pieza===2?0:(indice+pieza+1)%4};mano=null;tiempo=0}
  function nuevaCarga(){fase='ruta';pieza=0;ocupadas=[];nuevaPieza();J.meta(ronda,D.rondas.length);J.decir(T.ruta)}
  function error(s){
    aviso=s;avisoTiempo=2.2;sacudida=1;J.error(s,caja.x,caja.y);J.sfx('tense');
    caja.x=164;caja.y=318;mano=null;
  }
  function siguiente(){
    indice++;
    if(indice>=conf().cajas.length){ronda++;indice=0}
    if(ronda>=D.rondas.length){ronda--;fase='fin';J.meta(D.rondas.length,D.rondas.length);J.ganar();return}
    nuevaCarga();
  }
  function icono(c,id,x,y,esc=1){
    c.save();c.translate(x,y);c.scale(esc,esc);
    if(id===0){DIB.poli(c,[[-12,-3],[0,-13],[12,-3]],'#17345a');DIB.caja(c,-9,-3,18,14,2,'#17345a');DIB.caja(c,-2,3,4,8,1,'#fff')}
    else if(id===1){DIB.caja(c,-11,-8,22,19,3,'#17345a');DIB.caja(c,-7,-12,14,5,2,'#17345a');DIB.linea(c,[[-6,-2],[6,-2]],'#fff',2);DIB.linea(c,[[-6,3],[6,3]],'#fff',2)}
    else{DIB.poli(c,[[-12,-5],[0,-12],[12,-5],[12,10],[-12,10]],'#17345a');DIB.caja(c,-3,0,6,10,1,'#fff')}
    c.restore();
  }
  function camion(c,x,y,id,esc){
    c.save();c.translate(x,y);c.scale(esc,esc);DIB.sombra(c,0,25,50,.2);
    DIB.ficha(c,-48,-27,67,42,6,colores[id]);DIB.caja(c,-43,-23,57,31,4,'#fff5df');
    DIB.caja(c,19,-16,28,32,6,colores[id]);DIB.poli(c,[[22,-13],[35,-13],[43,-2],[22,-2]],'#ccefff');
    DIB.caja(c,-49,12,97,7,3,'#34526b');[-27,30].forEach(a=>{DIB.circ(c,a,21,9,'#263749');DIB.circ(c,a,21,4,'#d8e7ed')});
    DIB.circ(c,44,6,3,'#ffe29a');icono(c,id,-15,-7,.8);c.restore();
  }
  function bloque(c,x,y,tam,color){
    DIB.caja(c,x+2,y+4,tam-2,tam-2,3,'#9d683d');DIB.caja(c,x,y,tam-2,tam-2,3,color,'#a56c3c',1.5);
    DIB.linea(c,[[x+3,y+3],[x+tam-6,y+3]],'#ffe1a9',2);DIB.linea(c,[[x+tam/2,y+3],[x+tam/2,y+tam-5]],'#edc187',3);
  }
  function paquete(c,x,y,tipo,giro,esc,especial){
    const a=celdas(tipo,giro),[w,h]=dimensiones(a),u=28*esc;
    c.save();c.translate(x-(w*u)/2,y-(h*u)/2);DIB.sombra(c,w*u/2,h*u+4,w*u*.6,.18);
    a.forEach(([dx,dy])=>bloque(c,dx*u,dy*u,u,['#e8b478','#e5a668','#efc48a'][tipo]));
    if(especial){
      const cx=w*u/2,cy=h*u/2;DIB.circ(c,cx,cy,10*esc,'#fff9e9');
      if(especial.frio){DIB.linea(c,[[cx-2*esc,cy-6*esc],[cx-2*esc,cy+4*esc]],'#329bc6',3*esc);DIB.circ(c,cx-2*esc,cy+5*esc,3*esc,'#329bc6')}
      if(especial.fragil){DIB.texto(c,'!',cx+(especial.frio?5:0)*esc,cy,{t:12,color:'#c54a35'})}
      if(!especial.frio&&!especial.fragil)icono(c,especial.destino,cx,cy,.45*esc);
    }
    c.restore();
  }
  function fondo(c){
    c.fillStyle=DIB.grad(c,0,0,0,400,'#bce9f5','#edf5df','#e4bd98');c.fillRect(0,0,328,400);
    DIB.circ(c,286,61,22,'#fff2bc');
    DIB.poli(c,[[0,130],[52,83],[91,120],[140,78],[199,125],[255,91],[328,130],[328,190],[0,190]],'#a8c9c9');
    DIB.poli(c,[[0,150],[52,117],[105,146],[164,111],[230,148],[280,117],[328,145],[328,195],[0,195]],'#83b99b');
    for(let i=0;i<6;i++){const x=5+i*57;DIB.caja(c,x,150,46,35,3,['#f3c898','#efae87','#e3cbe0'][i%3]);DIB.poli(c,[[x-3,150],[x+23,138],[x+49,150]],'#bd735f');DIB.caja(c,x+9,158,9,12,1,'#a9d9e4');DIB.caja(c,x+29,158,9,12,1,'#a9d9e4')}
    DIB.caja(c,0,188,328,212,0,'#e4c19d');for(let i=0;i<8;i++)DIB.linea(c,[[0,205+i*27],[328,205+i*27]],'#d5ad8a',1);
    DIB.caja(c,12,194,304,89,12,'#b97850');DIB.caja(c,18,200,292,77,9,'#f7dcad');
    DIB.caja(c,13,350,302,35,16,'#34485a');DIB.caja(c,19,355,290,24,12,'#637c83');
    for(let i=0;i<11;i++){const x=25+((i*28+ruedas*18)%278);DIB.linea(c,[[x,357],[x-7,375]],'#a6b6ae',3)}
    DIB.caja(c,16,385,296,9,4,'#a46d50');
  }
  function dibuja(c){
    fondo(c);const q=pedido(),t=J.t;
    DIB.persona(c,35,277,{esc:.83,piel:2,pelo:0,peinado:2,ropa:'#e66e56',t,mira:1,cara:sacudida?'sorpresa':'feliz',brazoD:45});
    DIB.persona(c,293,277,{esc:.83,piel:1,pelo:1,peinado:4,ropa:'#3c8bac',t:t+1,mira:-1,cara:sacudida?'duda':'feliz',brazoI:45});
    if(fase==='ruta'){
      for(let i=0;i<conf().destinos;i++){camion(c,puntos[i][0],puntos[i][1],i,.86);DIB.circ(c,puntos[i][0],103,15,'#fff','#4c7181',2);icono(c,i,puntos[i][0],103,.62)}
    }else{
      camion(c,164+(fase==='salida'?Math.min(220,espera*190):0),102,q.destino,.95);
      if(fase!=='salida'){
        DIB.ficha(c,95,132,138,108,8,'#a8734e');DIB.caja(c,101,139,126,96,4,'#5b534b');
        for(let y=0;y<3;y++)for(let x=0;x<4;x++){DIB.caja(c,gx+x*s,gy+y*s,27,27,3,'#dfc9a8','#b59a7b',1)}
        formas.forEach((forma,i)=>forma.forEach(([x,y])=>{const p=destinosPieza[i];DIB.caja(c,gx+(x+p[0])*s,gy+(y+p[1])*s,27,27,3,['#f7deb4','#f6d3a2','#fff0ca'][i],'#c59b6c',1)}));
        ocupadas.forEach(p=>bloque(c,gx+p.x*s,gy+p.y*s,28,p.color));
      }
    }
    if(fase!=='salida'&&fase!=='fin'){
      for(let i=2;i>pieza;i--)paquete(c,270-(i-pieza-1)*34,330,i,0,.46,null);
      const tem=q.fragil?(mano?Math.min(5,mano.vel/45):.8)*Math.sin(t*45):0;
      paquete(c,caja.x+tem,caja.y,pieza,caja.giro,1,q);
      if(q.frio){DIB.caja(c,102,389,124,5,2,'#ede7d5');DIB.caja(c,102,389,124*Math.max(0,1-tiempo/(J.calm?45:35)),5,2,'#55b4dc')}
    }
    const rotulo=avisoTiempo>0?aviso:fase==='ruta'?T.ruta:fase==='salida'?T.salida:pieza===0?T.encaja:pieza===1?T.siguiente:T.ultima;
    DIB.caja(c,42,34,244,38,15,'#fffdf2','#d8e5db',2);DIB.texto(c,rotulo,164,53,{t:14,ancho:224,peso:800});
  }
  nuevaCarga();
  return {
    paso(dt){
      ruedas+=dt*(J.calm?.5:1.5);sacudida=Math.max(0,sacudida-dt*2);avisoTiempo=Math.max(0,avisoTiempo-dt);
      if(mano){mano.duracion+=dt;mano.vel=Math.max(0,mano.vel-dt*80)}
      if(fase!=='salida'&&fase!=='fin'&&pedido().frio){tiempo+=dt;if(tiempo>(J.calm?45:35)){tiempo=0;error(T.calor)}}
      if(fase==='salida'){espera+=dt;if(espera>1.15)siguiente()}
    },
    dibuja,
    abajo(x,y){if(fase==='salida'||fase==='fin')return;if(distancia(x,y,caja.x,caja.y)<53){mano={x,y,dist:0,duracion:0,vel:0};J.sfx('pop')}},
    mueve(x,y){if(!mano)return;const d=distancia(x,y,mano.x,mano.y);mano.dist+=d;mano.vel=d*60;mano.x=x;mano.y=y;caja.x=J.lim(x,28,300);caja.y=J.lim(y,90,330)},
    arriba(x,y){
      if(!mano)return;const m=mano;mano=null;const q=pedido();
      if(m.dist<12){caja.giro=(caja.giro+1)%4;J.sfx('clue');J.decir(T.gira);return}
      if(q.fragil&&m.dist/Math.max(.08,m.duracion)>(J.calm?290:230)){error(T.fragil);return}
      if(fase==='ruta'){
        let k=-1,mejor=52;for(let i=0;i<conf().destinos;i++){const d=distancia(x,y,...puntos[i]);if(d<mejor){mejor=d;k=i}}
        if(k!==q.destino){error(k<0?T.acerca:T.destino);return}
        fase='encaja';caja.x=164;caja.y=318;J.sfx('stamp');J.decir(T.encaja);return;
      }
      const a=celdas(pieza,caja.giro),[w,h]=dimensiones(a),col=Math.round((x-gx-w*s/2)/s),fila=Math.round((y-gy-h*s/2)/s);
      const correcto=solucion();
      if(!correcto||col!==correcto.x||fila!==correcto.y||!disponible(a,col,fila)||distancia(x,y,gx+(col+w/2)*s,gy+(fila+h/2)*s)>23){error(T.forma);return}
      a.forEach(([dx,dy])=>ocupadas.push({x:col+dx,y:fila+dy,color:['#e8b478','#e5a668','#efc48a'][pieza]}));
      J.sfx('stamp');J.particulas(x,y,{n:8,fuerza:45});pieza++;
      if(pieza===3){fase='salida';espera=0;J.logro(T.listo,164,275);J.decir(T.salida)}else{nuevaPieza();J.decir(pieza===1?T.siguiente:T.ultima)}
    },
    pista(){
      if(fase==='salida'||fase==='fin'||J.ganado)return null;
      if(fase==='ruta')return {t:'arrastra',puntos:[[caja.x,caja.y],puntos[pedido().destino]],seg:pedido().fragil?1.8:1};
      const p=solucion();if(!p)return {t:'toca',x:caja.x,y:caja.y};
      return {t:'arrastra',puntos:[[caja.x,caja.y],[gx+(p.x+p.w/2)*s,gy+(p.y+p.h/2)*s]],seg:pedido().fragil?1.8:1};
    }
  };
});
