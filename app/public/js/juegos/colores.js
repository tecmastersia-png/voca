/* Taller de señales: tinta, forma y marca se prueban por parejas. */
registrarJuego('colores',(J,D)=>{
  const tintas=['#e4545c','#32a979','#4267c9','#eebc35'];
  const filtradas=[['#a69a50','#a69a50','#5364ba','#dbce79'],['#888888','#aaaaaa','#777777','#cccccc'],['#f2a9ad','#9bd4bc','#a0b3e4','#f7dd9a']];
  const sitios=[[112,145],[212,145],[112,205],[212,205]], xs=[99,151,203,255], ys=[274,318,362];
  let ronda=0, botones=[], estado='edita', arrastre=null, vista=0, lente={x:282,y:184}, pares=[], paso=0, reloj=0, fallo=null, aviso='', hasta=0;
  const R=()=>D.rondas[ronda];
  function inicia(n){
    ronda=n;estado='edita';vista=R().vista;fallo=null;aviso='';
    botones=Array.from({length:R().cantidad},()=>({tinta:0,forma:0,marca:0,esc:1}));
    lente={x:282,y:184};J.meta(n,D.rondas.length);J.decir('Combina tinta, forma y marca.');
  }
  function distancia(a,b,v){
    const A=botones[a],B=botones[b],ca=filtradas[v][A.tinta],cb=filtradas[v][B.tinta];
    const rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
    const x=rgb(ca),y=rgb(cb),color=Math.hypot(...x.map((z,i)=>z-y[i]))>95;
    return Number(color)+Number(A.forma!==B.forma)+Number(A.marca!==B.marca);
  }
  function probar(){
    if(new Set(botones.map(b=>b.tinta)).size<2){aviso='Prueba otra tinta';hasta=J.t+3;J.decir(aviso);J.sfx('tense');return}
    pares=[];for(let v=0;v<3;v++)for(let a=0;a<botones.length;a++)for(let b=a+1;b<botones.length;b++)pares.push({a,b,v});
    estado='prueba';paso=0;reloj=0;vista=pares[0].v;fallo=null;J.sfx('stamp');J.decir('Mira cada pareja.');
  }
  function termina(){
    if(fallo){estado='edita';vista=fallo.v;aviso='Cambia dos pistas';hasta=J.t+4;J.error('Dos señales se parecen.',164,235);J.sfx('tense');return}
    estado='celebra';J.logro('¡Buen equipo!',164,228);J.sfx('warm');
    J.despues(1.3,()=>{if(ronda+1<D.rondas.length)inicia(ronda+1);else{J.meta(D.rondas.length,D.rondas.length);J.ganar()}});
  }
  function marca(c,k,x,y,s,col){
    c.save();c.translate(x,y);c.strokeStyle=col;c.fillStyle=col;c.lineWidth=2.7;c.lineCap='round';c.lineJoin='round';c.beginPath();
    if(k===0){c.arc(0,0,s*.34,0,Math.PI*2)}
    if(k===1){c.moveTo(0,-s*.4);c.lineTo(0,s*.4);c.moveTo(-s*.4,0);c.lineTo(s*.4,0)}
    if(k===2){c.moveTo(-s*.34,-s*.34);c.lineTo(s*.34,s*.34);c.moveTo(s*.34,-s*.34);c.lineTo(-s*.34,s*.34)}
    if(k===3){c.moveTo(-s*.4,-s*.27);c.lineTo(s*.4,-s*.27);c.moveTo(-s*.4,s*.27);c.lineTo(s*.4,s*.27)}
    c.stroke();c.restore();
  }
  function forma(c,k,x,y,w,h,color){
    c.save();c.translate(x,y);c.fillStyle=color;c.strokeStyle='#25385b';c.lineWidth=2.5;c.beginPath();
    if(k===0)c.roundRect(-w/2,-h/2,w,h,12);
    if(k===1){c.moveTo(0,-h/2);c.lineTo(w/2,h/2);c.lineTo(-w/2,h/2);c.closePath()}
    if(k===2)c.roundRect(-w/2,-h/2,w,h,3);
    if(k===3){c.moveTo(0,-h/2);c.lineTo(w/2,0);c.lineTo(0,h/2);c.lineTo(-w/2,0);c.closePath()}
    c.save();c.translate(0,4);c.fillStyle='#17294c55';c.fill();c.restore();c.fill();c.stroke();
    c.restore();
  }
  function boton(c,b,x,y,v,esc=1){
    c.save();c.translate(x,y);c.scale(esc,esc);forma(c,b.forma,0,0,76,44,v<0?tintas[b.tinta]:filtradas[v][b.tinta]);
    marca(c,b.marca,0,0,22,v===2?'#243759':'#fff');c.restore();
  }
  function fondo(c,t){
    c.fillStyle=DIB.grad(c,0,0,0,400,'#a8e0f6','#e8f8f5','#d49a71');c.fillRect(0,0,328,400);
    DIB.circ(c,270,48,26,'#fff0b0');
    DIB.poli(c,[[0,125],[45,72],[100,120],[157,77],[220,125],[278,83],[328,119],[328,245],[0,245]],'#9cc5c9');
    DIB.poli(c,[[0,160],[65,120],[130,157],[214,113],[328,155],[328,245],[0,245]],'#78b29f');
    DIB.caja(c,0,231,328,169,0,DIB.grad(c,0,231,0,400,'#eac39a','#b67d5e'));
    for(let i=0;i<7;i++)DIB.linea(c,[[0,245+i*24],[328,239+i*24]],'#bd8c6a',1);
    DIB.persona(c,29,238,{esc:.72,piel:2,peinado:3,ropa:'#ed5b73',mira:1,t,cara:estado==='celebra'?'feliz':'duda',brazoD:65});
    DIB.persona(c,299,238,{esc:.72,piel:0,peinado:1,ropa:'#5869c5',mira:-1,t:t+1,cara:estado==='celebra'?'feliz':'duda',brazoI:65});
    const rotulo=estado==='prueba'?'¿Se distinguen?':estado==='celebra'?'¡Lo lograron!':aviso&&J.t<hasta?aviso:['Combina las tres piezas','Ahora mira en gris','Diseña bajo el sol'][ronda];
    DIB.caja(c,22,12,284,36,18,'#fff9ef');DIB.texto(c,rotulo,164,30,{t:14,ancho:266});
  }
  function pantalla(c,modo){
    DIB.caja(c,63,66,202,166,17,DIB.grad(c,0,66,0,232,'#f9fdff','#d5eafa'));
    botones.forEach((b,i)=>boton(c,b,...sitios[i],modo,b.esc));
  }
  function lupa(c){
    const x=lente.x,y=lente.y,r=29, sx=J.lim(x,99,229),sy=J.lim(y,125,210);
    DIB.linea(c,[[x+19,y+20],[x+29,y+30]],'#263e63',9);
    c.save();c.beginPath();c.arc(x,y,r-3,0,Math.PI*2);c.clip();
    c.translate(x-sx*1.25,y-sy*1.25);c.scale(1.25,1.25);pantalla(c,vista);c.restore();
    DIB.circ(c,x,y,r,null,'#243b61',5);DIB.circ(c,x-11,y-12,4,'#ffffffaa');
  }
  function pieza(c,tipo,k,x,y){
    DIB.ficha(c,x-20,y-17,40,34,10,'#fff','#cad7e2');
    if(tipo===0){c.save();c.translate(x,y);c.fillStyle=tintas[k];c.beginPath();c.moveTo(0,-12);c.bezierCurveTo(3,-6,9,-1,9,4);c.arc(0,4,9,0,Math.PI);c.bezierCurveTo(-9,-1,-3,-6,0,-12);c.fill();c.restore();DIB.circ(c,x-3,y+1,2,'#ffffffaa')}
    if(tipo===1)forma(c,k,x,y,25,20,'#dae4f1');
    if(tipo===2){DIB.circ(c,x,y,13,'#315cba');marca(c,k,x,y,19,'#fff')}
  }
  function mano(c,x,y){
    DIB.linea(c,[[x+15,y+25],[x+8,y+12],[x+5,y-4]],'#8c5b45',10);
    DIB.linea(c,[[x+15,y+25],[x+8,y+12],[x+5,y-4]],'#f2c5a1',7);
    DIB.circ(c,x+5,y-4,4,'#f2c5a1');
  }
  inicia(0);
  return {
    paso(dt){
      if(estado!=='prueba')return;reloj+=dt;
      if(reloj>=.65){reloj=0;const p=pares[paso];vista=p.v;
        if(distancia(p.a,p.b,p.v)<2){fallo=p;termina();return}
        J.sfx('pop');paso++;if(paso>=pares.length)termina();else vista=pares[paso].v;
      }
    },
    abajo(x,y){
      if(estado!=='edita')return;
      if(x>230&&y>53&&y<87){probar();return}
      if(Math.hypot(x-lente.x,y-lente.y)<31){arrastre={tipo:'lente',x,y,ox:x,oy:y};return}
      for(let t=0;t<3;t++)for(let k=0;k<4;k++)if(Math.abs(x-xs[k])<23&&Math.abs(y-ys[t])<19){arrastre={tipo:t,k,x,y};J.sfx('pop');return}
    },
    mueve(x,y){if(!arrastre)return;arrastre.x=x;arrastre.y=y;if(arrastre.tipo==='lente'){lente.x=J.lim(x,34,294);lente.y=J.lim(y,87,205)}},
    arriba(x,y){
      if(!arrastre)return;const a=arrastre;arrastre=null;
      if(a.tipo==='lente'){if(Math.hypot(x-a.ox,y-a.oy)<12){vista=(vista+1)%3;J.sfx('clue')}return}
      let i=-1,d=J.calm?54:46;sitios.slice(0,botones.length).forEach((p,k)=>{const z=Math.hypot(x-p[0],y-p[1]);if(z<d){d=z;i=k}});
      if(i<0){J.sfx('tense');J.decir('Suelta sobre un botón.');return}
      botones[i][['tinta','forma','marca'][a.tipo]]=a.k;botones[i].esc=.8;J.anima(botones[i],{esc:1},.35,'rebote');
      fallo=null;J.sfx('stamp');J.particulas(x,y,{n:7,fuerza:45,colores:[tintas[a.k],'#fff']});
    },
    pista(){
      if(estado!=='edita')return null;
      for(let i=0;i<botones.length;i++)for(let t=0;t<3;t++)if(botones[i][['tinta','forma','marca'][t]]!==i)return {t:'arrastra',puntos:[[xs[i],ys[t]],sitios[i]],seg:.8};
      return {t:'toca',x:278,y:70};
    },
    dibuja(c){
      const t=J.calm?0:J.t;fondo(c,t);
      DIB.sombra(c,164,236,108,.2);DIB.ficha(c,56,58,216,181,22,'#293959','#15213b');pantalla(c,-1);
      DIB.caja(c,137,69,54,5,3,'#304563');
      if(estado==='prueba'&&pares[paso]){const p=pares[paso];for(const i of [p.a,p.b]){const q=sitios[i];DIB.circ(c,q[0]+32,q[1]-17,9,'#fff','#28425f',2);DIB.texto(c,'?',q[0]+32,q[1]-17,{t:13})}mano(c,sitios[p.a][0]+20,sitios[p.a][1]+5)}
      if(estado==='edita'&&fallo)for(const i of [fallo.a,fallo.b]){const q=sitios[i];DIB.circ(c,q[0],q[1],32,null,'#ed7354',3)}
      lupa(c);
      DIB.caja(c,11,252,306,143,18,'#fff9ef');
      ['TINTA','FORMA','MARCA'].forEach((s,i)=>{DIB.texto(c,s,46,ys[i],{t:11,peso:800});for(let k=0;k<4;k++)pieza(c,i,k,xs[k],ys[i])});
      DIB.ficha(c,231,53,88,34,12,'#285ccc');DIB.poli(c,[[240,62],[240,78],[251,70]],'#fff');DIB.texto(c,'Probar',287,70,{t:13,color:'#fff'});
      if(arrastre&&arrastre.tipo!=='lente'){pieza(c,arrastre.tipo,arrastre.k,arrastre.x,arrastre.y);mano(c,arrastre.x+10,arrastre.y+5)}
    }
  };
});
