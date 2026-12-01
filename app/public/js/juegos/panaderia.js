/* Panadería: composición directa y prueba de lectura en la calle. */
registrarJuego('panaderia',(J,D)=>{
  const T=D.textos, C=['#f5bd42','#233d79','#fff3d4','#b83c43'];
  let r=0, modo='edita', reloj=0, gesto=null, pintura=null, aviso='', gente=[], pulso={v:1};
  let fondo=0, tinta=1, simbolo=0, piezas=[], vista=0, fallo='', celebracion=0;
  const ronda=()=>D.rondas[r], limite=(v,a,b)=>Math.max(a,Math.min(b,v));
  const brillo=i=>[.55,.05,.88,.14][i];
  const dist=(x,y,a,b)=>Math.hypot(x-a,y-b);
  function inicio(n){
    r=n;modo='edita';reloj=0;fondo=0;tinta=1;simbolo=0;aviso='';fallo='';
    piezas=[{x:107,y:155,s:1,a:0,t:'simbolo'},{x:206,y:155,s:1,a:0,t:'nombre'}];
    gente=Array.from({length:4},(_,i)=>({x:-35-i*45,y:300+i%2*20,s:.38+i*.055,destino:0}));
    J.meta(r,D.rondas.length);J.decir(ronda().dice);
  }
  function error(m,x=164,y=180){
    aviso=m;J.error(m,x,y);J.sfx('tense');pulso.v=.85;J.anima(pulso,{v:1},.35,'rebote');
  }
  function prueba(){
    const a=piezas[0],b=piezas[1],q=ronda();
    fallo=Math.abs(brillo(fondo)-brillo(tinta))<(q.noche?.48:.35)?T.contraste:
      (b.s<(q.distancia===2?1.2:1.05)||a.s<(q.distancia===2?1.1:1))?T.pequeno:
      (simbolo===0&&fondo===0)?T.parecido:
      dist(a.x,a.y,b.x,b.y)<(38*a.s+38*b.s)?T.orden:
      Math.abs(b.a)>.38?T.inclinado:'';
    modo='calle';reloj=0;vista=0;gente.forEach((g,i)=>{g.x=-30-i*48;g.destino=fallo?70:245});
    J.sfx('stamp');J.decir(T.mirar);
  }
  function exito(){
    modo='celebra';celebracion=0;J.logro(T.bien,248,185);J.sfx('warm');
    J.particulas(245,210,{n:22,colores:['#ffd464','#ffffff','#ff8b61']});
    J.anima(pulso,{v:1.12},.25,'salida',()=>J.anima(pulso,{v:1},.4,'rebote'));
  }
  const asa=(p,t)=>t==='giro'?[p.x,p.y-46*p.s]:[p.x+44*p.s,p.y+31*p.s];
  function cajaColor(c,x,y,i){
    DIB.sombra(c,x,y+19,19,.16);DIB.elipse(c,x,y-11,18,7,'#e9e3d4');
    DIB.poli(c,[[x-17,y-10],[x-14,y+15],[x,y+20],[x+14,y+15],[x+17,y-10]],'#ede7d7');
    DIB.elipse(c,x,y-10,15,5,C[i]);DIB.linea(c,[[x-17,y-6],[x-21,y-20],[x,y-25],[x+21,y-20],[x+17,y-6]],'#735e55',2);
    DIB.circ(c,x,y+7,5,C[i],'#ffffff',1.5);
  }
  function pan(c,x,y,s){
    c.save();c.translate(x,y);c.scale(s,s);DIB.elipse(c,0,9,30,17,'#8e4b27');
    DIB.elipse(c,0,3,30,19,'#d98d3d');DIB.elipse(c,-5,-2,22,12,'#f2b966');
    [-13,0,13].forEach(k=>DIB.linea(c,[[k-3,-9],[k+3,-1]],'#fff0be',3));c.restore();
  }
  function marca(c,p,pequena=false){
    c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(p.s,p.s);
    if(p.t==='nombre'){
      DIB.texto(c,T.nombre,0,0,{t:17,peso:900,color:C[tinta],ancho:115});
    }else if(simbolo===0){pan(c,0,0,.6)}else{
      if(simbolo===1)DIB.estrella(c,0,0,21,C[tinta],C[tinta]);
      else{DIB.circ(c,0,0,20,C[tinta]);DIB.poli(c,[[-12,4],[0,-12],[12,4],[7,4],[7,13],[-7,13],[-7,4]],C[fondo])}
    }
    c.restore();
  }
  function letrero(c,x,y,esc){
    c.save();c.translate(x,y);c.scale(esc,esc);
    DIB.ficha(c,40,93,250,132,15,'#80563d','#5a3c30');
    DIB.caja(c,48,101,234,116,10,C[fondo]);
    DIB.linea(c,[[56,111],[274,111]],'#ffffff55',2);
    piezas.forEach(p=>marca(c,p));c.restore();
  }
  function paisaje(c,q){
    c.fillStyle=DIB.grad(c,0,0,0,400,q.noche?'#1b275b':'#8ad0ed',q.noche?'#a67ca2':'#ffe3af');c.fillRect(0,0,328,400);
    DIB.circ(c,276,55,19,q.noche?'#fff0bb':'#fff5c7');
    for(let i=0;i<4;i++){
      const x=(i*100+J.t*(J.calm?1:4))%430-55,y=57+i*12;
      c.globalAlpha=.35;DIB.elipse(c,x,y,30,8,'#ffffff');c.globalAlpha=1;
    }
    DIB.poli(c,[[0,161],[60,103],[108,145],[172,95],[236,148],[285,115],[328,155],[328,220],[0,220]],q.noche?'#555c84':'#b7bdc2');
    for(let i=0;i<9;i++){
      let x=i*42-12,h=36+(i%3)*10;
      DIB.caja(c,x,195-h,37,h,2,['#d4a481','#d2b699','#c6988f'][i%3]);
      DIB.caja(c,x+10,203-h,10,11,2,q.noche?'#ffe6a3':'#a9d4db');
    }
    c.fillStyle=DIB.grad(c,0,245,0,400,'#cba88d','#9a807b');c.fillRect(0,244,328,156);
    for(let i=0;i<5;i++)DIB.linea(c,[[0,270+i*30],[328,270+i*30]],'#ead0b466',1);
  }
  function calle(c){
    const q=ronda();paisaje(c,q);
    DIB.caja(c,0,143,105,163,5,'#ca8a66');DIB.caja(c,109,104,219,202,5,'#efbd87');
    DIB.caja(c,5,156,94,48,5,'#eab74c','#835c37',3);
    DIB.texto(c,T.vecino,52,172,{t:11,color:'#50361e'});pan(c,52,190,.3);
    DIB.caja(c,19,214,46,90,4,'#725442');DIB.caja(c,69,220,25,40,3,'#a8d8de');
    DIB.caja(c,147,219,67,87,5,'#76503b');DIB.caja(c,246,223,58,48,3,'#a5d7db');
    DIB.caja(c,117,210,204,9,3,'#fff5e4');
    for(let i=0;i<8;i++)DIB.poli(c,[[117+i*25,210],[130+i*25,210],[127+i*25,222],[114+i*25,222]],i%2?'#f3c065':'#fff5e4');
    letrero(c,91,42,.78);
    DIB.persona(c,290,310,{esc:.58,piel:2,peinado:2,ropa:'#de6573',delantal:'#fff3da',t:J.t,mira:-1,
      cara:modo==='celebra'?'feliz':fallo&&vista>2?'duda':'serio',brazoI:modo==='celebra'?130:20});
    gente.forEach((g,i)=>DIB.persona(c,g.x,g.y,{esc:g.s,piel:i%4,pelo:i%4,peinado:i%5,
      ropa:['#488baa','#d75c56','#77a777','#795c9b'][i],t:J.t+i,paso:J.calm?0:J.t*6+i,
      mira:1,cara:vista>2?(fallo?'duda':'feliz'):'serio',brazoD:vista>2&&!fallo?90:15}));
    if(vista>2){
      DIB.linea(c,[[Math.max(20,gente[0].x),gente[0].y-42],[185,170]],'#fff8c4aa',3,[5,5]);
      DIB.globo(c,fallo||'¡Vamos por pan!',164,45,248,175,92,{f:'#fff9ed'});
    }else DIB.globo(c,'¿Lo verán desde aquí?',164,45,248,175,92,{f:'#fff9ed'});
  }
  function taller(c){
    paisaje(c,ronda());
    DIB.caja(c,0,100,328,207,0,'#ddad83');
    for(let i=0;i<7;i++)DIB.linea(c,[[0,105+i*29],[328,105+i*29]],'#c58f6d',1);
    DIB.persona(c,36,308,{esc:.7,piel:2,peinado:2,ropa:'#db6470',delantal:'#fff3db',t:J.t,
      mira:1,cara:aviso?'duda':'feliz',brazoD:70});
    DIB.sombra(c,169,270,130,.2);letrero(c,0,0,1);
    piezas.forEach(p=>{
      const a=asa(p,'giro'),b=asa(p,'escala'),z=J.calm?0:Math.sin(J.t*4)*2;
      DIB.linea(c,[[p.x,p.y-23*p.s],a],'#ffffffbb',2);
      DIB.circ(c,a[0],a[1],11+z,'#fff','#38547b',2);DIB.texto(c,'↻',a[0],a[1],{t:16});
      DIB.circ(c,b[0],b[1],11+z,'#fff','#38547b',2);DIB.texto(c,'↗',b[0],b[1],{t:16});
    });
    if(pintura)cajaColor(c,pintura.x,pintura.y,pintura.i);
    DIB.caja(c,8,319,312,73,19,'#fff9ed');
    C.forEach((_,i)=>cajaColor(c,37+i*54,359,i));
    c.save();c.translate(270,356);c.scale(pulso.v,pulso.v);
    DIB.ficha(c,-40,-22,80,44,15,'#2563ff');DIB.poli(c,[[-33,-7],[-33,7],[-23,0]],'#fff');
    DIB.texto(c,T.probar,-9,0,{t:13,al:'left',color:'#fff'});c.restore();
    DIB.globo(c,aviso||ronda().dice,164,51,270,165,91,{f:'#fff9ed'});
  }
  inicio(0);
  return {
    paso(dt){
      if(modo==='calle'){
        reloj+=dt;vista=reloj;
        gente.forEach((g,i)=>{g.destino=fallo?105-i*25:236-i*41;g.y=350+i*10;g.s=.62;g.x=Math.min(g.destino,g.x+dt*(J.calm?50:60))});
        if(reloj>7){if(fallo){modo='edita';error(fallo)}else exito()}
      }else if(modo==='celebra'){
        celebracion+=dt;if(celebracion>1.5){if(r+1<D.rondas.length)inicio(r+1);else{J.meta(3,3);J.ganar()}}
      }
    },
    dibuja(c){if(modo==='edita')taller(c);else calle(c)},
    abajo(x,y){
      if(modo!=='edita')return;aviso='';
      if(y>333&&x>225){prueba();return}
      if(y>331&&y<391&&x<220){const i=limite(Math.round((x-37)/54),0,3);pintura={i,x,y};gesto={tipo:'pintura'};J.sfx('pop');return}
      for(const p of piezas.slice().reverse())for(const tipo of ['giro','escala']){
        const a=asa(p,tipo);if(dist(x,y,...a)<23){gesto={tipo,p,ox:x,oy:y,s:p.s,a:p.a};J.sfx('clue');return}
      }
      const p=piezas.slice().reverse().find(o=>dist(x,y,o.x,o.y)<40*o.s);
      if(p){gesto={tipo:'mover',p,dx:x-p.x,dy:y-p.y,ox:p.x,oy:p.y,inicioX:x,inicioY:y};J.sfx('pop')}
    },
    mueve(x,y){
      if(!gesto)return;const g=gesto,p=g.p;
      if(g.tipo==='pintura'){pintura.x=x;pintura.y=y}
      if(g.tipo==='mover'){p.x=x-g.dx;p.y=y-g.dy}
      if(g.tipo==='escala')p.s=limite(g.s+(x-g.ox+y-g.oy)/75,.7,p.t==='nombre'?1.25:1.4);
      if(g.tipo==='giro')p.a=limite(g.a+(x-g.ox)/60,-.7,.7);
    },
    arriba(x,y){
      if(!gesto)return;const g=gesto,p=g.p;gesto=null;
      if(g.tipo==='pintura'){
        if(x>48&&x<282&&y>101&&y<217){
          const nombre=piezas[1];if(dist(x,y,nombre.x,nombre.y)<46) tinta=pintura.i;else fondo=pintura.i;
          J.sfx('warm');J.particulas(x,y,{n:10,forma:'gota',colores:[C[pintura.i]],fuerza:60});
        }else{J.sfx('tense');J.decir(T.pintar)}pintura=null;return;
      }
      if(g.tipo==='mover'){
        if(p.t==='simbolo'&&dist(x,y,g.inicioX,g.inicioY)<8){simbolo=(simbolo+1)%3;J.sfx('clue');return}
        if(x<48||x>282||y<101||y>217){J.anima(p,{x:g.ox,y:g.oy},.35,'rebote');error(T.fuera,x,y);return}
        p.x=limite(p.x,p.t==='nombre'?125:85,p.t==='nombre'?207:245);p.y=limite(p.y,139,179);
      }
      if(g.tipo==='giro'&&Math.abs(p.a)<.15)p.a=0;
      J.sfx('stamp');J.particulas(p.x,p.y,{n:6,fuerza:40,colores:['#fff5d8','#f6ba5c']});
    },
    pista(){
      if(modo!=='edita')return null;
      const a=piezas[0],b=piezas[1],q=ronda();
      if(Math.abs(brillo(fondo)-brillo(tinta))<(q.noche?.48:.35))
        return {t:'arrastra',puntos:[[37+(brillo(fondo)>.4?1:2)*54,359],[b.x,b.y]],seg:.8};
      if(b.s<(q.distancia===2?1.2:1.05)){const h=asa(b,'escala');return {t:'arrastra',puntos:[h,[h[0]+20,h[1]+6]],seg:.8}}
      if(a.s<(q.distancia===2?1.1:1)){const h=asa(a,'escala');return {t:'arrastra',puntos:[h,[h[0]+15,h[1]+5]],seg:.8}}
      if(simbolo===0&&fondo===0)return {t:'toca',x:a.x,y:a.y};
      if(dist(a.x,a.y,b.x,b.y)<38*a.s+38*b.s){
        if(dist(a.x,a.y,b.x,b.y)<45){const destino=a.x<166?207:125;if(Math.abs(b.x-destino)>3)return {t:'arrastra',puntos:[[b.x,b.y],[destino,155]],seg:.8}}
        const destino=b.x<165?245:85;
        return {t:'arrastra',puntos:[[a.x,a.y],[destino,155]],seg:.8};
      }
      if(Math.abs(b.a)>.38){const h=asa(b,'giro');return {t:'arrastra',puntos:[h,[h[0]-b.a*60,h[1]]],seg:.8}}
      return {t:'toca',x:270,y:356};
    }
  };
});
