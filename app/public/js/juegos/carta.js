registrarJuego('carta',(J,D)=>{
  const T=D.textos, colores=['#e4a12c','#eee7d5','#e3c83e','#d95535'];
  const xs=[47,125,203,281], bases=[49,164,279], semillas=Array.from({length:18},(_,i)=>Math.abs(Math.sin(i*84.7)*999)%1);
  let ronda=0, fase='sazon', valores=[], frascos=[], piezas=[], mano=null, prueba=0, tiempo=0, gesto=0, brillo=0, mensaje='', aviso=0, reaccion='feliz';
  const R=()=>D.rondas[ronda], zona=()=>J.calm?.19:.15;
  function iniciar(n){
    ronda=n;fase='sazon';valores=[0,0,0,0];mano=null;prueba=0;gesto=0;mensaje='';aviso=0;
    frascos=xs.map((x,i)=>({x,y:349,ox:x,oy:349,a:0,i,esc:1}));
    piezas=bases.map((x,i)=>({x,y:350,ox:x,oy:350,i,puesta:false,esc:1,vy:0}));
    J.meta(n,D.rondas.length);J.decir(R().frase);
  }
  function vuelve(o){o.volviendo=true;o.retorno=J.anima(o,{x:o.ox,y:o.oy,a:0,esc:1},.48,'rebote',()=>{o.volviendo=false})}
  function explica(s,x,y){mensaje=s;aviso=2.5;gesto=1.5;J.error(s,x,y);J.sfx('tense')}
  function catar(){
    if(fase!=='sazon'||mano)return;
    J.sfx('warm');prueba=1.5;gesto=1.5;
    const exceso=valores.findIndex((v,i)=>i<R().cantidad&&v>R().gustos[i]+zona());
    if(exceso>=0){reaccion='calor';valores[exceso]=Math.max(0,R().gustos[exceso]-.12);explica(T.exceso,245,225);return}
    if(valores.some((v,i)=>i<R().cantidad&&v<R().gustos[i]-zona())){reaccion='duda';explica(T.falta,245,225);return}
    reaccion='feliz';fase='emplata';J.logro(T.listo,164,300);J.particulas(164,233,{n:16,colores:colores});
    J.decir(T.emplata);J.sfx('clue');
  }
  function celebrar(){
    fase='celebra';J.sfx('warm');J.logro(T.servir,164,300);J.meta(ronda+1,D.rondas.length);
    J.despues(1.5,()=>{if(ronda+1<D.rondas.length)iniciar(ronda+1);else J.ganar()});
  }
  function platoY(i){return 267-i*25}
  function contar(){return piezas.filter(p=>p.puesta).length}
  function toma(x,y){
    if(prueba>0)return;
    if(fase==='sazon'){
      if(Math.hypot(x-276,y-242)<30){catar();return}
      const f=frascos.find(q=>q.i<R().cantidad&&Math.hypot(x-q.x,y-q.y)<34);
      if(f){if(f.retorno)f.retorno.cancelar();f.volviendo=false;mano={o:f,dx:f.x-x,dy:f.y-y,tipo:'frasco'};J.sfx('pop');J.anima(f,{esc:1.1},.2,'rebote')}
    }else if(fase==='emplata'){
      if(piezas.some(q=>q.cayendo))return;
      const p=piezas.find(q=>!q.puesta&&Math.hypot(x-q.x,y-q.y)<36);
      if(p){if(p.retorno)p.retorno.cancelar();p.volviendo=false;mano={o:p,dx:p.x-x,dy:p.y-y,tipo:'pieza'};J.sfx('pop');J.anima(p,{esc:1.08},.2,'rebote')}
    }
  }
  function desplaza(x,y){
    if(!mano)return;const o=mano.o;o.x=J.lim(x+mano.dx,20,308);o.y=J.lim(y+mano.dy,55,380);
    if(mano.tipo==='frasco')o.a=-J.lim((o.x-164)/38,-1,1)*1.05;
  }
  function suelta(){
    if(!mano)return;const {o,tipo}=mano;mano=null;
    if(tipo==='frasco'){vuelve(o);J.sfx('pop');return}
    const n=contar(), centro=n?piezas.find(p=>p.puesta&&p.orden===n-1).x:164;
    if(o.y<190||o.y>315||Math.abs(o.x-164)>79){explica(T.fuera,o.x,o.y);vuelve(o);return}
    if(Math.abs(o.x-centro)>(J.calm?38:29)){explica(T.inestable,o.x,o.y);vuelve(o);return}
    o.puesta=true;o.orden=n;o.vy=0;o.objX=J.lim(o.x,centro-20,centro+20);o.objY=platoY(n);o.cayendo=true;
    o.y=Math.min(o.y,o.objY-24);J.sfx('pop');
  }
  function fondo(c,t){
    c.fillStyle=DIB.grad(c,0,0,0,400,'#fff3d5','#f5cf9a','#ca875b');c.fillRect(0,0,328,400);
    DIB.caja(c,13,42,110,99,9,'#a15d43');DIB.caja(c,19,48,98,86,6,'#8ac9d2');
    DIB.circ(c,94,65,12,'#fff3bb');DIB.poli(c,[[19,111],[48,75],[72,102],[91,83],[117,112],[117,134],[19,134]],'#8ab79b');
    DIB.poli(c,[[19,124],[51,101],[80,123],[101,105],[117,117],[117,134],[19,134]],'#679780');
    DIB.linea(c,[[68,48],[68,134]],'#fff1db',5);DIB.linea(c,[[19,91],[117,91]],'#fff1db',5);
    DIB.caja(c,135,54,178,8,4,'#a65c3d');
    for(let i=0;i<5;i++){const x=147+i*34;DIB.caja(c,x,37+i%2*3,20,17-i%2*3,4,['#dfa45c','#81ae89','#eec987'][i%3]);DIB.caja(c,x+3,33+i%2*3,14,5,2,'#fff2d5')}
    DIB.poli(c,[[0,180],[328,180],[328,400],[0,400]],'#e8b77f');
    for(let i=0;i<9;i++){const x=i*42-10;DIB.linea(c,[[x,181],[x+30,228]],'#d69d6d',1)}
    DIB.caja(c,0,274,328,126,0,'#89533f');DIB.caja(c,0,269,328,16,3,'#e1ae79');
    for(let i=0;i<8;i++)DIB.linea(c,[[i*46,288],[i*46+18,400]],'#a86d4e',1);
    DIB.caja(c,10,145,79,29,8,'#fbebcb');DIB.linea(c,[[17,158],[82,158]],'#e35f43',3);
    for(let i=0;i<5;i++)DIB.poli(c,[[18+i*13,159],[24+i*13,168],[30+i*13,159]],i%2?'#e9744e':'#5ea592');
    DIB.persona(c,49,190,{esc:1.4,piel:[2,1,3][ronda],pelo:[3,0,1][ronda],peinado:[2,0,3][ronda],
      ropa:['#cc6652','#578d9d','#a7709d'][ronda],delantal:ronda===0?'#fff0cf':null,t:J.calm?0:t,
      mira:1,cara:aviso>0?'duda':prueba>0||fase==='celebra'?'feliz':'serio',
      brazoI:prueba>0?155:45,brazoD:fase==='celebra'?145:35});
    if(prueba>0){DIB.linea(c,[[74,111],[85,90]],'#8297a0',4);DIB.elipse(c,87,86,5,7,'#f8f8ee')}
  }
  function plato(c){
    DIB.sombra(c,164,284,108,.24);DIB.elipse(c,164,263,103,39,'#b9cbd0');
    DIB.elipse(c,164,257,103,38,'#fffaf0');DIB.elipse(c,164,257,86,27,'#e1edf0');
    DIB.elipse(c,164,254,76,22,'#fffdf7');
    for(let i=0;i<9;i++){const a=i*Math.PI*2/9;DIB.circ(c,164+95*Math.cos(a),257+32*Math.sin(a),2,'#d45d43')}
  }
  function olla(c,t){
    DIB.sombra(c,162,280,95,.22);DIB.caja(c,60,217,209,19,9,'#573c35');
    DIB.caja(c,67,224,195,51,22,'#a85d45');DIB.caja(c,73,220,183,50,21,DIB.grad(c,0,220,0,275,'#f2a66a','#b85c3c'));
    DIB.elipse(c,164,223,92,27,'#6d3b2b');DIB.elipse(c,164,220,83,21,'#c67945');
    for(let i=0;i<9;i++){const x=99+semillas[i]*130,y=214+semillas[i+9]*13;DIB.elipse(c,x,y,6,3,i%2?'#e6ad57':'#82a453')}
    for(let i=0;i<3;i++){const s=J.calm?0:Math.sin(t*2+i)*5;DIB.linea(c,[[132+i*27,205],[128+i*27+s,191],[136+i*27+s,179]],'#ffffff99',3)}
  }
  function frasco(c,o,t){
    c.save();c.translate(o.x,o.y);c.rotate(o.a);c.scale(o.esc,o.esc);
    DIB.sombra(c,0,27,24,.18);DIB.caja(c,-21,-23,42,51,10,'#fff6de','#b98c64',2);
    DIB.caja(c,-17,-7,34,29,7,colores[o.i]);DIB.caja(c,-14,-30,28,10,3,['#b7762c','#ac9e89','#70a452','#a93f2b'][o.i]);
    DIB.caja(c,-13,-16,7,25,3,'#ffffff88');DIB.circ(c,9,4,5,'#ffffff99');
    if(!mano&&o.i<R().cantidad){c.globalAlpha=.5;DIB.circ(c,0,0,29+(J.calm?0:Math.sin(t*4+o.i)*2),null,'#fff',2)}
    c.restore();
  }
  function comida(c,p,t){
    c.save();c.translate(p.x,p.y);c.scale(p.esc*1.2,p.esc*1.2);DIB.sombra(c,0,14,30,.2);
    if(p.i===0){DIB.elipse(c,0,2,31,15,'#e9d6ae');for(let i=0;i<15;i++)DIB.elipse(c,(semillas[i]-.5)*48,(semillas[17-i]-.5)*14,4,2,'#fff9e9')}
    if(p.i===1){DIB.elipse(c,0,1,28,14,'#9a4e2c');DIB.elipse(c,-2,-4,26,12,'#c8753c');for(let i=0;i<7;i++)DIB.circ(c,(semillas[i]-.5)*40,(semillas[i+7]-.5)*12,3,i%2?'#f2b457':'#7ca455')}
    if(p.i===2){for(let i=0;i<5;i++){const a=i*1.25;DIB.elipse(c,Math.cos(a)*12,Math.sin(a)*7,9,5,i%2?'#62a45c':'#82bd65')}DIB.circ(c,0,0,3,'#f6db69')}
    if(!p.puesta&&!mano){c.globalAlpha=.7;DIB.circ(c,0,0,34+(J.calm?0:Math.sin(t*4+p.i)*2),null,'#fff',2)}c.restore();
  }
  function medidores(c){
    DIB.caja(c,177,94,140,93,12,'#fff9edee','#d7b08a',1);
    for(let i=0;i<4;i++){
      const x=215,y=109+i*21,v=valores[i],g=R().gustos[i],activo=i<R().cantidad;
      c.save();if(!activo)c.globalAlpha=.27;
      if(i===0){DIB.caja(c,185,y-7,16,14,3,'#f5d49a','#ad7944',1);DIB.linea(c,[[188,y-4],[197,y-4]],'#fff4d9',2)}
      if(i===1){DIB.caja(c,188,y-6,12,13,3,'#eff4f2','#95a8a7',1);DIB.caja(c,190,y-9,8,4,1,'#81999a');DIB.circ(c,194,y,1,'#9aa8a6')}
      if(i===2){DIB.elipse(c,194,y,9,7,'#e9d34c');DIB.linea(c,[[190,y-2],[198,y+2]],'#fff8ba',2)}
      if(i===3){DIB.poli(c,[[185,y-5],[200,y-6],[199,y+2],[194,y+7],[188,y+6]],'#e45a3c');DIB.linea(c,[[198,y-6],[202,y-9]],'#568a4c',2)}
      DIB.caja(c,x,y-6,90,12,6,'#e3ded2');
      if(activo){DIB.caja(c,x+Math.max(0,g-zona())*90,y-6,Math.min(1,g+zona())*90-Math.max(0,g-zona())*90,12,6,'#81c994');
        DIB.linea(c,[[x+v*90,y-8],[x+v*90,y+8]],'#263b3a',3);DIB.circ(c,x+v*90,y,3,'#fff9ed')}
      c.restore();
    }
  }
  function primerPlano(c){
    DIB.caja(c,64,103,200,195,24,'#fff4df','#bd7854',3);
    c.save();c.beginPath();c.rect(67,106,194,189);c.clip();
    DIB.persona(c,164,350,{esc:2.55,piel:[2,1,3][ronda],pelo:[3,0,1][ronda],peinado:[2,0,3][ronda],ropa:['#cc6652','#578d9d','#a7709d'][ronda],cara:reaccion,t:J.calm?0:tiempo,brazoI:80,brazoD:80});
    c.restore();
    if(reaccion==='calor'){DIB.poli(c,[[228,170],[237,147],[240,163],[249,154],[246,177]],'#ff9850');DIB.circ(c,220,185,4,'#73cce5')}
    if(reaccion==='feliz'){DIB.estrella(c,229,155,10,'#ffc53d');DIB.estrella(c,100,175,7,'#ffc53d')}
    if(reaccion==='duda'){DIB.circ(c,231,159,12,'#d7eef0');DIB.circ(c,226,154,4,'#fff')}
  }
  iniciar(0);
  return {
    paso(dt){
      tiempo+=dt;aviso=Math.max(0,aviso-dt);prueba=Math.max(0,prueba-dt);gesto=Math.max(0,gesto-dt);brillo+=dt;
      if(mano&&mano.tipo==='frasco'){
        const o=mano.o, inclina=Math.abs(o.a), dentro=o.y>175&&o.y<245&&o.x>100&&o.x<225;
        if(dentro&&inclina>.35){valores[o.i]=Math.min(1,valores[o.i]+dt*inclina*.6);if(Math.sin(tiempo*15)>0.8)J.particulas(164,215,{n:1,colores:[colores[o.i]],forma:'gota',fuerza:20,vida:.4,tam:3})}
      }
      for(const p of piezas)if(p.puesta&&p.cayendo){p.vy+=650*dt;p.y+=p.vy*dt;p.x+=(p.objX-p.x)*Math.min(1,dt*5);if(p.y>=p.objY){p.y=p.objY;p.vy=0;p.cayendo=false;J.sfx('stamp');J.logro(T.puesto,164,300);J.particulas(p.x,p.y,{n:8,colores:['#f9d876','#e9723f','#73b967'],fuerza:55});if(contar()===3)J.despues(.9,celebrar)}}
    },
    abajo:toma,mueve:desplaza,arriba:suelta,
    pista(){
      if(prueba>0||fase==='celebra'||(fase==='emplata'&&contar()===3))return null;
      if(fase==='sazon'){
        if(valores.some((v,i)=>i<R().cantidad&&v>R().gustos[i]+zona()))return {t:'toca',x:276,y:242};
        const i=valores.findIndex((v,k)=>k<R().cantidad&&v<R().gustos[k]-zona());
        if(i>=0){const o=frascos[i];if(o.volviendo)return null;return {t:'arrastra',puntos:[[o.x,o.y],[200,212]],seg:.85}}
        return {t:'toca',x:276,y:242};
      }
      if(piezas.some(o=>o.cayendo))return null;
      const p=piezas.find(o=>!o.puesta),n=contar(),anterior=n?piezas.find(o=>o.puesta&&o.orden===n-1):null;
      if(p.volviendo)return null;return {t:'arrastra',puntos:[[p.x,p.y],[anterior?anterior.x:164,platoY(n)]],seg:1.1};
    },
    dibuja(c){
      const t=J.t;fondo(c,t);
      const rotulo=aviso>0?mensaje:prueba>0?'¡Mmm, qué sabor!':fase==='sazon'?(valores.some((v,i)=>i<R().cantidad&&(v<R().gustos[i]-zona()||v>R().gustos[i]+zona()))?(Math.floor(t/3)%2?R().frase:T.sazon):T.probar):fase==='emplata'?T.emplata:'¡A la mesa!';
      DIB.globo(c,rotulo,206,75,204,89,105,{f:'#fffaf0'});
      if(fase==='sazon'){
        olla(c,t);medidores(c);
        DIB.circ(c,276,242,27+(J.calm?0:Math.sin(t*4)*1.5),'#fff8e6','#a46243',2);
        DIB.linea(c,[[268,253],[281,232]],'#6a8090',4);DIB.elipse(c,283,228,6,8,'#d6e3e4');
        frascos.forEach(o=>{if(o.i<R().cantidad&&(!mano||mano.o!==o))frasco(c,o,t)});
        if(mano&&mano.tipo==='frasco'){
          const o=mano.o;
          if(o.y>175&&o.y<245&&Math.abs(o.a)>.35){
            for(let i=0;i<7;i++){const u=((t*2+i/7)%1),boca=o.x+Math.sin(o.a)*30,x=boca+(164-boca)*u,y=o.y-Math.cos(o.a)*30+(220-o.y+Math.cos(o.a)*30)*u*u;
              DIB.circ(c,x,y,2.5,colores[o.i])}
          }
          frasco(c,o,t);
        }
        frascos.forEach(o=>{if(o.i<R().cantidad)DIB.texto(c,D.ingredientes[o.i],o.ox,390,{t:13,filo:'#fbe3be',filoAncho:4})});
      }else{
        plato(c);piezas.filter(p=>p.puesta).sort((a,b)=>a.orden-b.orden).forEach(p=>comida(c,p,t));
        piezas.filter(p=>!p.puesta&&(!mano||mano.o!==p)).forEach(p=>comida(c,p,t));
        if(mano&&mano.tipo==='pieza')comida(c,mano.o,t);
        piezas.forEach(p=>{if(!p.puesta)DIB.texto(c,D.piezas[p.i],p.ox,390,{t:13,filo:'#fbe3be',filoAncho:4})});
      }
      if(prueba>0)primerPlano(c);
    }
  };
});
