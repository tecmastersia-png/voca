registrarJuego('biblioteca',(J,D)=>{
  const C=['#3188d5','#9a70d2','#f39a50','#42a984','#e7b839'];
  const S=['↑','↶','↷','▣','↻²'],dx=[1,0,-1,0],dy=[0,1,0,-1];
  let r=0,programa=[],arrastre=null,estado='edita',indice=-1,cola=[],reloj=0;
  let robot={},libros=0,lleva=0,entregados=0,marca=-1,gesto=0,salto={v:0},rebote=null,ruta=[],rotulo='';
  const q=()=>D.rondas[r], pos=(x,y)=>[164+(x-y)*37,116+(x+y)*18];
  const hueco=i=>[34+(i%5)*49,260+Math.floor(i/5)*48];
  const paleta=i=>[37+i*63,374];
  const cerca=(x,y,a,b,radio=23)=>Math.abs(x-a)<=radio&&Math.abs(y-b)<=radio;
  function reinicia(){
    robot={x:q().inicio[0],y:q().inicio[1],px:q().inicio[0],py:q().inicio[1],dir:0};
    libros=q().cantidad;lleva=0;entregados=0;indice=-1;cola=[];reloj=0;ruta=[[robot.x,robot.y]];
  }
  function ronda(n){
    r=n;programa=[];estado='edita';marca=-1;rotulo=q().dice;reinicia();J.meta(r,D.rondas.length);J.decir(rotulo);
  }
  function bloque(tipo){return {tipo,e:0}}
  function celebra(){
    estado='celebra';rotulo='¡Ruta completada!';J.sfx('warm');J.logro('¡Genial!',164,175);
    J.anima(salto,{v:1},.25,'rebote',()=>J.anima(salto,{v:0},.35,'salida'));
    J.despues(1.2,()=>{if(r+1<D.rondas.length)ronda(r+1);else{J.meta(D.rondas.length,D.rondas.length);J.ganar()}});
  }
  function falla(texto){
    estado='edita';marca=indice;gesto=1;rotulo='Revisa el paso marcado';J.sfx('tense');
    const p=pos(robot.x,robot.y);J.error(texto,p[0],p[1]-20);
    J.anima(salto,{v:.7},.16,'rebote',()=>J.anima(salto,{v:0},.3,'rebote'));
  }
  function ejecuta(tipo){
    if(tipo===0){
      const x=robot.x+dx[robot.dir],y=robot.y+dy[robot.dir];
      if(x<0||x>3||y<0||y>2||q().mesa.some(m=>m[0]===x&&m[1]===y)){falla(D.textos.choque);return}
      robot.px=robot.x;robot.py=robot.y;robot.x=x;robot.y=y;robot.f=0;ruta.push([x,y]);
      J.anima(robot,{f:1},.48,'ambas');J.sfx('pop');
    }else if(tipo===1||tipo===2){robot.dir=(robot.dir+(tipo===1?3:1))%4;J.sfx('clue')}
    else if(tipo===3){
      const en=(p)=>robot.x===p[0]&&robot.y===p[1];
      if(en(q().libro)&&libros>0){libros--;lleva++;J.sfx('pop')}
      else if(en(q().destino)&&lleva>0){lleva--;entregados++;J.sfx('stamp');J.logro('¡Bien!',164,175)}
      else{falla(D.textos.vacio);return}
      const p=pos(robot.x,robot.y);J.particulas(p[0],p[1]-25,{n:9,fuerza:65});
    }
  }
  function inicia(){
    if(!programa.length){J.decir(D.textos.ayuda);J.sfx('clue');return}
    reinicia();marca=-1;estado='corre';rotulo='¡En marcha!';reloj=.3;J.sfx('stamp');
  }
  function siguiente(){
    if(cola.length){ejecuta(cola.shift());return}
    indice++;
    if(indice>=programa.length){
      if(entregados===q().cantidad)celebra();
      else{indice=Math.max(0,programa.length-1);falla(D.textos.falta)}
      return;
    }
    const tipo=programa[indice].tipo;
    if(tipo===4){
      if(indice===0||programa[indice-1].tipo===4){falla(D.textos.repite);return}
      cola.push(programa[indice-1].tipo);ejecuta(cola.shift());
    }else ejecuta(tipo);
  }
  function ficha(c,x,y,tipo,e,activo,mal){
    c.save();c.translate(x,y);c.scale(e,e);
    if(activo)DIB.circ(c,0,0,24,'#fff4a8','#e6a327',3);
    DIB.ficha(c,-21,-19,42,38,10,C[tipo],DIB.tono(C[tipo],-.3));
    DIB.texto(c,S[tipo],0,0,{t:tipo===4?18:24,color:'#fff',peso:800});
    if(mal){DIB.circ(c,16,-15,9,'#c84235','#fff',2);DIB.texto(c,'!',16,-14,{t:13,color:'#fff'})}
    c.restore();
  }
  function libro(c,x,y,col){
    DIB.poli(c,[[x,y],[x+14,y-5],[x+14,y+8],[x,y+13]],'#75462f');
    DIB.poli(c,[[x,y-3],[x+14,y-8],[x+17,y-5],[x+3,y]],col);
    DIB.linea(c,[[x+3,y],[x+3,y+11]],'#fce9bd',2);
  }
  function escena(c){
    const T=J.t*(J.calm?.3:1),p=q();
    c.fillStyle=DIB.grad(c,0,0,0,400,'#a8d7e4','#f9e7c8','#d6ad83');c.fillRect(0,0,328,400);
    DIB.poli(c,[[0,73],[164,28],[328,73],[328,157],[164,111],[0,157]],'#ead6b5');
    DIB.poli(c,[[0,73],[164,28],[164,111],[0,157]],'#f4e5cb');
    DIB.caja(c,18,49,70,76,5,'#8c583b');DIB.caja(c,23,54,60,66,3,'#613f30');
    for(let y=0;y<3;y++){
      DIB.caja(c,23,72+y*20,60,5,1,'#ba8050');
      for(let x=0;x<7;x++)DIB.caja(c,25+x*8,56+y*20,6,16,1,C[(x+y)%5]);
    }
    DIB.caja(c,233,49,70,76,5,'#8c583b');DIB.caja(c,238,54,60,66,3,'#613f30');
    for(let y=0;y<3;y++){
      DIB.caja(c,238,72+y*20,60,5,1,'#ba8050');
      for(let x=0;x<7;x++)DIB.caja(c,240+x*8,56+y*20,6,16,1,C[(x+2*y)%5]);
    }
    DIB.poli(c,[[143,43],[164,37],[185,43],[164,50]],'#c45042');
    DIB.linea(c,[[150,43],[178,43]],'#fff4df',3);
    DIB.persona(c,20,207,{esc:.48,piel:2,peinado:2,ropa:'#dd6b55',t:T,mira:1,
      cara:gesto?'sorpresa':estado==='celebra'?'feliz':'habla',brazoD:estado==='celebra'?130:45});
    DIB.persona(c,308,207,{esc:.48,piel:1,peinado:3,ropa:'#648fc0',t:T+1,mira:-1,
      cara:gesto?'duda':'feliz',brazoI:estado==='celebra'?135:35});
    for(let y=0;y<3;y++)for(let x=0;x<4;x++){
      const [a,b]=pos(x,y),col=(x+y)%2?'#f2d5a6':'#ffe9c2';
      DIB.poli(c,[[a,b-18],[a+37,b],[a,b+18],[a-37,b]],col);
      DIB.linea(c,[[a-37,b],[a,b+18],[a+37,b]],'#d9b789',1);
    }
    if(ruta.length>1)DIB.linea(c,ruta.map(p=>pos(...p)),'#278f83',3,[4,5]);
    ruta.forEach((p,i)=>{if(i){const [x,y]=pos(...p);DIB.elipse(c,x-4,y,3,5,'#278f83');DIB.elipse(c,x+4,y-3,3,5,'#278f83')}});
    const [lx,ly]=pos(...p.libro),[tx,ty]=pos(...p.destino);
    DIB.elipse(c,lx,ly,20,10,'#b0d4a1');
    for(let i=0;i<libros;i++)libro(c,lx-10+i*5,ly-10-i*5,C[(i+1)%5]);
    DIB.elipse(c,tx,ty,24,12,'#ffe18a');
    DIB.caja(c,tx-17,ty-29,34,28,3,'#a66a42','#75462f',2);
    DIB.caja(c,tx-13,ty-25,26,19,2,'#704730');
    DIB.linea(c,[[tx-13,ty-14],[tx+13,ty-14]],'#e6af70',3);
    DIB.caja(c,tx-10,ty-23,5,8,1,'#ffd267');DIB.caja(c,tx-4,ty-23,5,8,1,'#67c9aa');DIB.caja(c,tx+2,ty-23,5,8,1,'#f48772');
    for(let i=0;i<entregados;i++)libro(c,tx-12+i*8,ty-25-i*4,C[i]);
    p.mesa.forEach(m=>{
      const [x,y]=pos(...m);DIB.linea(c,[[x-13,y],[x-13,y+15]],'#795138',4);
      DIB.linea(c,[[x+13,y],[x+13,y+15]],'#795138',4);
      DIB.poli(c,[[x,y-14],[x+23,y-3],[x,y+8],[x-23,y-3]],'#9d623d');
      DIB.poli(c,[[x,y-17],[x+23,y-6],[x,y+5],[x-23,y-6]],'#d79c65');
    });
    const f=robot.f==null?1:robot.f,rx=robot.px+(robot.x-robot.px)*f,ry=robot.py+(robot.y-robot.py)*f;
    const [x,y]=pos(rx,ry),b=estado==='corre'?Math.sin(f*Math.PI)*5:Math.sin(T*2)*1.2;
    DIB.sombra(c,x,y+5,15,.2);c.save();c.translate(x,y-b-salto.v*7);c.scale(.72,.72);
    DIB.circ(c,-12,-3,6,'#304762');DIB.circ(c,12,-3,6,'#304762');
    DIB.ficha(c,-18,-30,36,29,10,'#5daab5','#3a748d');
    DIB.caja(c,-21,-53,42,27,11,'#e9f8f0','#508595',2);
    DIB.caja(c,-16,-49,32,17,7,'#24465c');
    DIB.circ(c,-7+dx[robot.dir]*2,-41,3,'#b5f4dc');DIB.circ(c,7+dx[robot.dir]*2,-41,3,'#b5f4dc');
    DIB.linea(c,[[0,-53],[0,-60]],'#508595',2);DIB.circ(c,0,-62,4,'#efb54e');
    DIB.poli(c,[[0,-25],[7,-20],[0,-15],[-7,-20]],'#fff4bd');
    if(lleva)libro(c,13,-28,'#ee8563');c.restore();
    for(const z of [12,316]){
      DIB.caja(c,z-6,203,12,10,3,'#bd7751');
      for(let k=0;k<3;k++)DIB.linea(c,[[z,203],[z+(k-1)*6+Math.sin(T+k)*2,191-k*3]],'#47966d',3);
      DIB.elipse(c,z-5,193,4,7,'#6ebd83');DIB.elipse(c,z+5,190,4,7,'#4ca571');
    }
    DIB.caja(c,48,30,232,30,13,'#fff9eede');
    DIB.texto(c,rotulo,164,45,{t:13,ancho:216,peso:700});
  }
  ronda(0);
  return {
    paso(dt){
      gesto=Math.max(0,gesto-dt);if(estado!=='corre')return;
      reloj-=dt;if(reloj<=0){reloj=J.calm?.8:.65;siguiente()}
    },
    abajo(x,y){
      if(estado!=='edita')return;
      if(cerca(x,y,280,312,25)){inicia();return}
      for(let i=0;i<programa.length;i++){
        const [a,b]=hueco(i);if(cerca(x,y,a,b,23)){
          arrastre={tipo:programa[i].tipo,origen:i,x,y};J.sfx('pop');return;
        }
      }
      for(let i=0;i<5;i++){
        const [a,b]=paleta(i);if(cerca(x,y,a,b,26)){
          arrastre={tipo:i,origen:-1,x,y};J.sfx('pop');J.decir(D.textos.bloques[i]);return;
        }
      }
    },
    mueve(x,y){if(arrastre){arrastre.x=x;arrastre.y=y}},
    arriba(x,y){
      if(!arrastre)return;const a=arrastre;arrastre=null;
      let destino=-1;for(let i=0;i<8;i++){const p=hueco(i);if(cerca(x,y,p[0],p[1],25)){destino=i;break}}
      if(destino>=0){
        if(a.origen<0&&programa.length>=8){J.sfx('tense');J.decir(D.textos.lleno);return}
        if(a.origen>=0)programa.splice(a.origen,1);
        const b=bloque(a.tipo);programa.splice(Math.min(destino,programa.length),0,b);
        J.anima(b,{e:1},.28,'rebote');J.sfx('stamp');J.particulas(x,y,{n:5,fuerza:35});marca=-1;rotulo=q().dice;
      }else if(a.origen>=0){programa.splice(a.origen,1);marca=-1;J.sfx('pop')}
      else{const p=paleta(a.tipo);rebote={x,y,t:a.tipo,e:1};
        J.anima(rebote,{x:p[0],y:p[1],e:.8},.35,'rebote',()=>{rebote=null});J.sfx('clue')}
    },
    pista(){
      if(estado!=='edita')return null;
      const guia=q().guia;let i=0;while(i<programa.length&&i<guia.length&&programa[i].tipo===guia[i])i++;
      if(i<programa.length){const p=hueco(i);return {t:'arrastra',puntos:[p,[310,222]],seg:.55}}
      if(i<guia.length)return {t:'arrastra',puntos:[paleta(guia[i]),hueco(i)],seg:.7};
      return {t:'toca',x:280,y:312};
    },
    dibuja(c){
      escena(c);DIB.caja(c,8,215,312,120,16,'#fffaf1','#d8c4aa',2);
      DIB.texto(c,D.textos.cinta,18,225,{t:13,al:'left'});
      for(let i=0;i<8;i++){
        const [x,y]=hueco(i);DIB.caja(c,x-22,y-22,44,44,8,'#e9e3d8','#cbbfad',1);
        DIB.texto(c,String(i+1),x,y,{t:14,color:'#8d8275'});
        if(programa[i]&&(!arrastre||arrastre.origen!==i))
          ficha(c,x,y,programa[i].tipo,programa[i].e||1,estado==='corre'&&indice===i,marca===i);
      }
      DIB.ficha(c,253,290,54,44,13,estado==='edita'?'#268c78':'#9ca9a3');
      DIB.poli(c,[[273,301],[273,321],[289,311]],'#fff');
      DIB.caja(c,9,337,79,20,8,'#fffaf1');DIB.texto(c,D.textos.paleta,17,347,{t:13,al:'left'});
      for(let i=0;i<5;i++){
        const [x,y]=paleta(i),pulso=estado==='edita'&&!J.calm?1+Math.sin(J.t*4+i)*.035:1;
        ficha(c,x,y,i,pulso,false,false);
      }
      if(rebote)ficha(c,rebote.x,rebote.y,rebote.t,Math.max(.05,rebote.e),false,false);
      if(arrastre)ficha(c,arrastre.x,arrastre.y,arrastre.tipo,1.12,false,false);
    }
  };
});
