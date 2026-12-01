registrarJuego('cocina',(J,D)=>{
  const T=D.textos, X=[92,236], B={x:164,y:340}, P={x:275,y:345};
  let ronda=0, platos=[], activo=0, gesto=null, espera=0, sonrisa=0;
  let pieza={x:B.x,y:B.y,e:1}, mano={x:0,y:0}, burbujas=0;
  const actual=()=>platos[activo], distancia=(x,y,a,b)=>Math.hypot(x-a,y-b);
  const olla=i=>X[i%2], en=(x,y,a,b,r=30)=>distancia(x,y,a,b)<r;
  const etapa=p=>p.corte<2?'corta':!p.dentro?'lleva':p.vueltas<1?'remueve':!p.bajo?'fuego':'sirve';
  const rebota=()=>{pieza.x=B.x;pieza.y=B.y;pieza.e=.82;J.anima(pieza,{e:1},.38,'rebote')};
  const celebra=(x,y)=>{J.sfx('stamp');J.logro(T.listo,x,y);sonrisa=2};
  function inicia(n){
    ronda=n;activo=0;gesto=null;espera=0;
    platos=D.rondas[n].pedidos.map((nombre,i)=>({nombre,i,corte:0,dentro:false,vueltas:0,bajo:false,
      servido:false,calor:0,pegado:false,avisado:false,angulo:0}));
    pieza={x:B.x,y:B.y,e:1};J.meta(n,D.rondas.length);J.decir(D.rondas[n].dice);
  }
  function siguiente(){
    const p=actual();p.servido=true;celebra(olla(activo),260);
    activo=platos.findIndex(q=>!q.servido);
    if(activo<0){espera=1.1;return}
    rebota();J.decir(D.rondas[ronda].dice);
  }
  function falla(texto,x,y){J.sfx('tense');J.error(texto,x,y);sonrisa=-1.2}
  function fase(){return espera?'espera':etapa(actual())}
  function marca(x,y,t){
    const pulso=J.calm?0:Math.sin(J.t*5)*2;
    DIB.circ(t,x,y,24+pulso,null,'#fff9d9',3);
    DIB.circ(t,x,y,28+pulso,null,'#c95b29',1.5);
  }
  function fondo(c){
    c.fillStyle=DIB.grad(c,0,0,0,400,'#f8d8a4','#fbead0','#cb7444');c.fillRect(0,0,328,400);
    DIB.caja(c,0,90,328,116,0,'#f5e8cb');
    for(let y=96;y<200;y+=22)for(let x=0;x<328;x+=32){
      DIB.caja(c,x+(y%44?0:16),y,30,20,2,'#fff3db','#eac9a5',1);
    }
    DIB.caja(c,0,188,328,26,3,'#b57149');
    DIB.caja(c,0,206,328,194,0,DIB.grad(c,0,206,0,400,'#e5ab6f','#b66b3d'));
    DIB.caja(c,0,291,328,109,0,'#a65f38');
    DIB.caja(c,0,292,328,10,2,'#eec18b');
    for(let i=0;i<8;i++)DIB.linea(c,[[i*50,305],[i*50-15,400]],'#bc794d',1);
  }
  function gente(c){
    const t=J.t*(J.calm ? .35 : 1);
    platos.forEach((p,i)=>{
      const x=platos.length===1?164:platos.length===2?90+i*148:53+i*111;
      const cara=p.servido||sonrisa>0?'feliz':p.pegado?'sorpresa':p.calor>15?'duda':'habla';
      DIB.persona(c,x,198,{esc:.94,piel:[2,1,3][i],peinado:[2,4,3][i],
        ropa:['#e97951','#5d9c8c','#ddad4d'][i],cara,mira:0,
        brazoD:p.servido?145:25,t:t+i});
      comanda(c,p,x);
      DIB.caja(c,x-22,186,44,6,3,'#e8cab1');
      DIB.caja(c,x-22,186,Math.max(2,44*(p.servido?1:1-Math.min(1,p.calor/(J.calm?36:27)))),6,3,p.pegado?'#d75b40':'#65b992');
    });
  }
  function comanda(c,p,x){
    c.save();c.translate(0,-45);
    DIB.poli(c,[[x-7,144],[x+7,144],[x,151]],'#fff9e7');
    DIB.sombra(c,x,145,25,.12);DIB.caja(c,x-23,109,46,36,12,'#fff9e7','#e2b68c',2);
    if(p.nombre.toLowerCase().includes('arroz')){
      DIB.elipse(c,x,129,17,10,'#ddd2ac');DIB.elipse(c,x,126,15,7,'#fff');
      for(let i=0;i<7;i++)DIB.linea(c,[[x-10+i*3,125],[x-8+i*3,122]],'#d6cba8',1.5);
    }else if(p.nombre.toLowerCase().includes('sopa')){
      DIB.elipse(c,x,129,17,10,'#d9e9e3');DIB.elipse(c,x,125,15,7,'#e1a647');
      DIB.circ(c,x-5,124,3,'#6b9d54');DIB.circ(c,x+5,127,3,'#ed7049');
    }else{
      DIB.elipse(c,x,128,17,10,'#e9eee5');DIB.elipse(c,x-3,128,9,6,'#a74d36');
      DIB.circ(c,x+8,124,5,'#79a55b');DIB.circ(c,x+9,132,4,'#ec9c4b');
    }
    c.restore();
  }
  function hornilla(c,i,p){
    const x=X[i],ocupada=p&&!p.servido, calor=ocupada&&p.dentro;
    DIB.sombra(c,x,283,67,.19);DIB.elipse(c,x,270,63,17,'#644c42');
    DIB.elipse(c,x,266,51,12,'#303f48');
    if(calor){
      for(let k=0;k<7;k++){
        const h=(p.bajo?5:11)+(J.calm?0:Math.sin(J.t*8+k)*2);
        DIB.poli(c,[[x-36+k*12,267],[x-31+k*12,267-h],[x-26+k*12,267]],p.bajo?'#7ccbd5':'#f4a44b');
      }
    }
    DIB.linea(c,[[x-57,225],[x-47,225]],'#536c70',8);
    DIB.linea(c,[[x+47,225],[x+57,225]],'#536c70',8);
    DIB.caja(c,x-48,222,96,43,13,DIB.grad(c,x-48,0,x+48,0,'#748f91','#e1edef','#6c8587'));
    DIB.elipse(c,x,222,48,16,'#49646a');DIB.elipse(c,x,219,43,12,calor?'#dc9b50':'#a3b4ae');
    if(calor){
      for(let k=0;k<5;k++){
        const a=k*1.25+J.t*(J.calm?.2:.6), xx=x+Math.cos(a)*27, yy=219+Math.sin(a)*7;
        DIB.circ(c,xx,yy,3,['#ed7148','#78a95a','#f7d488'][k%3]);
      }
      for(let k=0;k<(p.bajo?2:5);k++){
        const z=(J.t*(p.bajo?7:18)+k*11)%32;
        c.save();c.globalAlpha=(1-z/32)*.7;DIB.circ(c,x-20+k*10+Math.sin(z/8)*3,205-z,2+z/15,p.pegado?'#77716d':'#fff');c.restore();
      }
      for(let k=0;k<(p.bajo?2:5);k++)DIB.circ(c,x-25+k*11,219+Math.sin(J.t*5+k)*4,2+(p.bajo?0:1),null,'#fff2c8',1);
    }
    DIB.circ(c,x,282,18,'#344b50','#e8d4b2',3);
    const ang=ocupada&&p.bajo?-2.3:-.4;
    DIB.linea(c,[[x,282],[x+Math.cos(ang)*12,282+Math.sin(ang)*12]],'#fff2d0',4);
    if(ocupada&&p.pegado)DIB.texto(c,'!',x+39,246,{t:17,color:'#923a2c',filo:'#fff'});
  }
  function alimento(c,x,y,p){
    c.save();c.translate(x,y);c.scale(pieza.e,pieza.e);
    const sep=p.corte*7;
    DIB.sombra(c,0,18,43,.2);
    const tipo=(ronda+p.i)%4;
    const colores=['#d795b5','#d5ad70','#ef8a3e','#e65e47'];
    if(tipo===2){DIB.poli(c,[[-35,-15],[35,-15],[23,16],[-26,16]],colores[tipo],'#b86032',2);DIB.linea(c,[[-18,-7],[16,-7]],'#ffc37a',2)}
    else {DIB.elipse(c,0,0,36,20,colores[tipo],'#a35f4d',2);DIB.elipse(c,-8,-8,19,6,'#ffffff55')}
    if(tipo===0)DIB.linea(c,[[-7,-17],[0,-27],[7,-17]],'#9a6086',2);
    if(tipo===1){DIB.circ(c,-14,3,2,'#a77b4e');DIB.circ(c,12,-5,2,'#a77b4e')}
    if(tipo===2||tipo===3)DIB.poli(c,[[-12,-17],[-6,-28],[0,-20],[7,-28],[13,-17]],'#568b55');
    if(sep)for(let i=0;i<p.corte;i++)DIB.linea(c,[[-12+i*24,-18],[-12+i*24,18]],'#fff1d7',3);
    if(p.corte<2){
      for(let i=p.corte;i<2;i++)DIB.linea(c,[[-12+i*24,-24],[-12+i*24,24]],'#fff6dc',3,[4,4]);
    }
    c.restore();
  }
  function mesa(c){
    DIB.sombra(c,164,366,83,.17);DIB.ficha(c,83,307,162,68,15,'#dfae75','#a46840');
    for(let i=0;i<4;i++)DIB.linea(c,[[98,320+i*12],[229,320+i*12]],'#c99362',1);
    DIB.elipse(c,P.x,P.y+5,40,24,'#a05b39');DIB.elipse(c,P.x,P.y,40,24,'#faf5e5');
    DIB.elipse(c,P.x,P.y,30,16,'#dcece6');DIB.elipse(c,P.x,P.y-2,26,12,'#fffdf3');
  }
  inicia(0);
  return {
    paso(dt){
      burbujas+=dt;sonrisa=sonrisa>0?Math.max(0,sonrisa-dt):Math.min(0,sonrisa+dt);
      if(espera){espera-=dt;if(espera<=0){if(ronda+1<D.rondas.length)inicia(ronda+1);else{J.meta(3,3);J.ganar()}}return}
      platos.forEach(p=>{
        if(!p.dentro||p.servido)return;
        p.calor+=dt*(p.bajo?.15:1);
        if(p.calor>(J.calm?36:27)&&!p.pegado&&!p.bajo){
          p.pegado=true;p.vueltas=0;p.avisado=true;falla(T.pega,olla(p.i),220);
        }
      });
    },
    abajo(x,y){
      if(espera)return;
      const otra=platos.findIndex(q=>!q.servido&&q.dentro&&q.i!==activo&&en(x,y,olla(q.i),219,48));
      if(otra>=0){activo=otra;J.sfx('clue');return}
      const p=actual(),f=fase(),ox=olla(activo);
      let tipo=null;
      if((f==='corta'||f==='lleva')&&en(x,y,pieza.x,pieza.y,55))tipo=f;
      else if(f==='remueve'&&en(x,y,ox,219,49))tipo=f;
      else if(f==='fuego'&&en(x,y,ox,282,28))tipo=f;
      else if(f==='sirve'&&en(x,y,ox,225,55))tipo=f;
      if(!tipo)return;
      gesto={tipo,x,y,iniX:x,iniY:y,dist:0,giro:0,ang:Math.atan2(y-(tipo==='fuego'?282:219),x-ox)};
      mano={x,y};J.sfx('pop');
    },
    mueve(x,y){
      if(!gesto)return;const g=gesto,p=actual(),ox=olla(activo);
      g.dist+=distancia(x,y,g.x,g.y);g.x=x;g.y=y;mano={x,y};
      if(g.tipo==='lleva'||g.tipo==='sirve'){pieza.x=x;pieza.y=y}
      if(g.tipo==='remueve'||g.tipo==='fuego'){
        const cy=g.tipo==='fuego'?282:219,a=Math.atan2(y-cy,x-ox);
        let d=a-g.ang;if(d>Math.PI)d-=2*Math.PI;if(d< -Math.PI)d+=2*Math.PI;
        if(en(x,y,ox,cy,g.tipo==='fuego'?40:53))g.giro+=d;g.ang=a;
      }
    },
    arriba(x,y){
      if(!gesto||espera)return;const g=gesto,p=actual(),ox=olla(activo);gesto=null;
      if(g.tipo==='corta'){
        const marcaX=B.x-12+p.corte*24;
        if(Math.abs(g.iniX-marcaX)<12&&Math.abs(x-marcaX)<16&&g.iniY<330&&y>350){
          p.corte++;J.sfx('clue');J.particulas(B.x,B.y,{n:7,colores:['#f5b16e','#e66a4d'],fuerza:45});
          pieza.e=.9;J.anima(pieza,{e:1},.3,'rebote');
        }else falla(T.corteError,x,y);
      }else if(g.tipo==='lleva'){
        if(en(x,y,ox,219,J.calm?65:52)){
          p.dentro=true;p.calor=0;J.sfx('warm');J.particulas(ox,219,{n:8,colores:['#f8cc68','#79b76a']});rebota();
          const otro=platos.findIndex(q=>!q.servido&&!q.dentro&&q.i%2!==p.i%2&&!platos.some(z=>z.dentro&&!z.servido&&z.i%2===q.i%2));
          if(otro>=0)activo=otro;else activo=platos.findIndex(q=>!q.servido&&q.dentro);
        }else{falla(T.ollaError,x,y);rebota()}
      }else if(g.tipo==='remueve'){
        if(Math.abs(g.giro)>(J.calm?3.8:4.8)){
          p.vueltas=1;p.pegado=false;p.calor=0;J.sfx('warm');J.particulas(ox,219,{n:6,colores:['#f8cc68','#79b76a']});
        }else falla(T.giroError,x,y);
      }else if(g.tipo==='fuego'){
        if(Math.abs(g.giro)>(J.calm?.9:1.3)){
          p.bajo=true;J.sfx('clue');
        }else falla(T.fuegoError,x,y);
      }else if(g.tipo==='sirve'){
        if(en(x,y,P.x,P.y,J.calm?54:43)){J.particulas(P.x,P.y,{n:12,colores:['#f8cc68','#79b76a']});siguiente()}
        else{falla(T.platoError,x,y);rebota()}
      }
    },
    pista(){
      if(espera)return null;const p=actual(),f=fase(),x=olla(activo);
      if(f==='corta'){const a=B.x-12+p.corte*24;return {t:'arrastra',puntos:[[a,315],[a,365]],seg:.8}}
      if(f==='lleva')return {t:'arrastra',puntos:[[pieza.x,pieza.y],[x,219]],seg:1};
      if(f==='remueve')return {t:'arrastra',puntos:[[x+24,219],[x,243],[x-24,219],[x,195],[x+24,219]],seg:1.5};
      if(f==='fuego')return {t:'arrastra',puntos:[[x+18,282],[x,264],[x-18,282]],seg:.8};
      return {t:'arrastra',puntos:[[x,225],[P.x,P.y]],seg:1};
    },
    dibuja(c){
      fondo(c);gente(c);const p=espera?null:actual(),f=espera?'espera':fase();
      for(let i=0;i<2;i++)hornilla(c,i,platos.find(q=>!q.servido&&q.i%2===i));
      mesa(c);
      if(p&&(f==='corta'||f==='lleva'))alimento(c,pieza.x,pieza.y,p);
      if(gesto&&gesto.tipo==='sirve'){
        DIB.elipse(c,mano.x,mano.y,36,16,'#dcebea');DIB.elipse(c,mano.x,mano.y-3,28,11,'#db9d55');
      }
      if(p){
        const x=olla(activo);
        if(f==='corta'||f==='lleva')marca(pieza.x,pieza.y,c);
        if(f==='remueve')marca(x,219,c);
        if(f==='fuego')marca(x,282,c);
        if(f==='sirve')marca(x,225,c);
        DIB.caja(c,52,31,224,34,13,'#fff8e9','#d9a078',2);
        DIB.texto(c,p.pegado?T.pega:T[f],164,48,{t:14,ancho:206,color:'#603d31'});
      }
    }
  };
});
