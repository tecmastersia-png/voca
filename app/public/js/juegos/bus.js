/* Diagnóstico visual del bus: las señales responden a cada reparación. */
registrarJuego('bus',(J,D)=>{
  const P=[[71,219],[164,219],[257,219]],base={x:53,y:350},perilla={x:269,y:350};
  let r=0,estado='abre',vistos=[],sonda={x:53,y:350},agarre='',pieza={x:70,y:276},
    lectura=-1,polvo=0,angulo=-1.7,antes=0,reaccion=0,espera=0,fallo=0;
  const ronda=()=>D.rondas[r], malo=()=>ronda().malo;
  const texto=()=>D.textos[estado]||D.textos.gira;
  const cerca=(x,y,a,b,d)=>Math.hypot(x-a,y-b)<=d;
  const avisa=()=>J.decir(texto());
  const rebota=(o,x,y)=>{o.x=x;o.y=y};
  const inicia=()=>{
    estado='mide';vistos=[false,false,false];lectura=-1;polvo=0;angulo=-1.7;
    pieza={x:70,y:276};sonda={x:base.x,y:base.y};agarre='';fallo=0;
    J.meta(r,D.rondas.length);avisa();
  };
  const celebra=()=>{
    estado='espera';espera=1.5;reaccion=1;J.sfx('warm');J.logro(D.textos.bien,164,173);
    J.anima({v:0},{v:1},.4,'rebote');
  };
  function onda(x,i){
    const fase=(x-20)*.065-J.t*(J.calm?1.1:2.2);
    const k=Math.max(0,lectura), forma=(f)=>k===0?Math.sin(f)*10:k===1?Math.sin(f*1.6)*7:Math.sin(f)*8+Math.sin(f*2)*4;
    if(i===0)return forma(fase);
    let des=lectura===malo()?ronda().desfase:0;
    if(estado==='gira')des*=Math.max(0,1-(angulo+1.7)/3.4);
    if(estado==='espera')des=0;
    return forma(fase+des)+(lectura===malo()&&r===1&&estado!=='espera'?Math.sin(fase*3)*3*(estado==='gira'?Math.max(0,1-(angulo+1.7)/3.4):1):0);
  }
  function seleccion(k){
    lectura=k;J.sfx('clue');
    if(estado==='mide'){
      vistos[k]=true;J.particulas(P[k][0],P[k][1],{n:5,colores:['#67d8ff','#ffffff'],fuerza:45});
      if(vistos.every(Boolean)){estado='elige';avisa()}
    }else if(k===malo()){
      estado=r===0?'saca':r===1?'ajusta':'gira';reaccion=1;
      J.sfx('stamp');J.logro('',P[k][0],P[k][1]);avisa();
    }else{
      fallo=1;J.sfx('tense');J.error(D.textos.error,P[k][0],P[k][1]);
    }
  }
  function soltar(x,y){
    if(agarre==='sonda'){
      const k=P.findIndex(p=>cerca(x,y,p[0],p[1],J.calm?38:30));
      if(k>=0)seleccion(k);else if(Math.hypot(x-base.x,y-base.y)>35){J.sfx('tense');J.error(D.textos.fuera,x,y)}
      rebota(sonda,base.x,base.y);
    }else if(agarre==='pieza'){
      if(pieza.x>145){pieza.x=164;pieza.y=276;estado='limpia';J.sfx('stamp');avisa()}
      else{J.sfx('tense');J.error(D.textos.fuera,x,y);rebota(pieza,70,276)}
    }else if(agarre==='conector'){
      if(x>190){estado='gira';J.sfx('stamp');J.logro('',210,276);avisa()}
      else{J.sfx('tense');J.error(D.textos.fuera,x,y);rebota(pieza,70,276)}
    }else if(agarre==='perilla'){
      if(angulo>1.35){angulo=1.7;celebra()}
      else if(angulo>-1.4){J.sfx('tense');J.error(D.textos.calibra,269,350)}
    }
    agarre='';
  }
  J.meta(0,D.rondas.length);avisa();
  return {
    paso(dt){
      reaccion=Math.max(0,reaccion-dt);fallo=Math.max(0,fallo-dt);
      if(estado==='espera'){
        espera-=dt;
        if(espera<=0){if(r+1<D.rondas.length){r++;inicia()}else{estado='fin';J.meta(D.rondas.length,D.rondas.length);J.ganar()}}
      }
    },
    abajo(x,y){
      if(estado==='abre'&&x>190&&y>140&&y<300){inicia();J.sfx('pop');
      }else if((estado==='mide'||estado==='elige')&&cerca(x,y,sonda.x,sonda.y,32)){
        agarre='sonda';sonda.x=x;sonda.y=y;J.sfx('pop');
      }else if(estado==='saca'&&cerca(x,y,pieza.x,pieza.y,38)){
        agarre='pieza';J.sfx('pop');
      }else if(estado==='limpia'&&cerca(x,y,pieza.x,pieza.y,50)){
        agarre='frota';antes=x;J.sfx('pop');
      }else if(estado==='ajusta'&&cerca(x,y,70,276,45)){
        agarre='conector';pieza.x=x;pieza.y=y;J.sfx('pop');
      }else if(estado==='gira'&&cerca(x,y,perilla.x,perilla.y,42)){
        agarre='perilla';antes=Math.atan2(y-perilla.y,x-perilla.x);J.sfx('pop');
      }
    },
    mueve(x,y){
      if(agarre==='sonda'){sonda.x=x;sonda.y=y}
      if(agarre==='pieza'||agarre==='conector'){pieza.x=J.lim(x,35,240);pieza.y=J.lim(y,250,300)}
      if(agarre==='frota'){
        const d=Math.abs(x-antes);antes=x;
        if(d>1&&cerca(x,y,pieza.x,pieza.y,65)){
          polvo+=d;J.particulas(x,y,{n:2,colores:['#bda37e','#e6d6b7'],forma:'humo',fuerza:35,grav:-20});
          if(polvo>260){estado='gira';agarre='';J.sfx('warm');J.logro('',164,276);avisa()}
        }
      }
      if(agarre==='perilla'){
        const a=Math.atan2(y-perilla.y,x-perilla.x);let delta=a-antes;
        if(delta>Math.PI)delta-=Math.PI*2;if(delta< -Math.PI)delta+=Math.PI*2;
        angulo=J.lim(angulo+delta,-1.7,1.7);antes=a;
      }
    },
    arriba(x,y){soltar(x,y)},
    pista(){
      if(estado==='espera'||estado==='fin')return null;
      if(estado==='abre')return {t:'toca',x:250,y:225};
      if(estado==='mide'||estado==='elige'){
        const k=estado==='mide'?vistos.indexOf(false):malo();
        return {t:'arrastra',puntos:[[sonda.x,sonda.y],P[k]],seg:1.35};
      }
      if(estado==='saca')return {t:'arrastra',puntos:[[pieza.x,pieza.y],[164,276]],seg:1.4};
      if(estado==='ajusta')return {t:'arrastra',puntos:[[70,276],[210,276]],seg:1.4};
      if(estado==='limpia')return {t:'arrastra',puntos:[[130,276],[198,276],[130,276],[198,276],[130,276],[198,276]],seg:3};
      const puntos=[];for(let i=0;i<=12;i++){
        const a=angulo+((1.7-angulo)*i/12);puntos.push([269+30*Math.cos(a),350+30*Math.sin(a)]);
      }
      return {t:'arrastra',puntos,seg:2.5};
    },
    dibuja(c){
      const t=J.t,mov=J.calm?.25:1,q=ronda();
      c.fillStyle=DIB.grad(c,0,0,0,400,'#bce9fa','#eef6ed','#efd1a3');c.fillRect(0,0,328,400);
      if(estado==='abre'){
        DIB.caja(c,0,286,328,114,0,'#d9c8a8');
        DIB.sombra(c,164,295,144,.2);
        DIB.caja(c,19,145,276,122,20,'#e8a83f','#935c31',3);
        DIB.caja(c,30,154,244,53,8,'#f9ca6c');
        for(let i=0;i<4;i++)DIB.caja(c,38+i*46,160,39,38,5,'#7dc9da','#477986',2);
        DIB.caja(c,224,160,42,41,5,'#7dc9da','#477986',2);
        DIB.poli(c,[[230,145],[259,104],[294,111],[281,145]],'#e9a43e');
        DIB.linea(c,[[230,145],[259,104],[294,111],[281,145]],'#8b5c35',3);
        DIB.caja(c,229,211,55,43,7,'#354e50');
        for(let i=0;i<3;i++)DIB.circ(c,240+i*17,230,6,'#a6c7bd');
        for(const x of [72,254]){DIB.circ(c,x,267,24,'#263b46','#d6b879',3);DIB.circ(c,x,267,11,'#9bb3b3','#e2ebdf',2)}
        DIB.circ(c,256,229,30+Math.sin(t*4)*2*mov,null,'#ffffff',3);
        DIB.caja(c,55,324,218,46,14,'#ffffff');DIB.texto(c,texto(),164,347,{t:15,ancho:200});
        return;
      }
      DIB.poli(c,[[0,126],[45,77],[91,115],[145,67],[205,113],[260,80],[328,123],[328,177],[0,177]],'#a7c7c6');
      DIB.poli(c,[[0,145],[66,112],[128,143],[207,103],[328,145],[328,190],[0,190]],'#7fa8a4');
      DIB.caja(c,11,85,67,50,5,'#efbd77');DIB.caja(c,17,93,25,20,3,'#83c5dc');
      DIB.caja(c,250,80,65,55,5,'#e6a477');DIB.caja(c,264,91,27,19,3,'#a6ddec');
      DIB.persona(c,26,187,{esc:.62,piel:2,peinado:4,ropa:'#d68b39',mira:1,t:t*mov,
        cara:fallo?'duda':reaccion?'sorpresa':'feliz',brazoD:reaccion?130:55});
      DIB.persona(c,302,187,{esc:.63,piel:1,peinado:2,ropa:'#278e83',mira:-1,t:t*mov,
        cara:fallo?'duda':'feliz',brazoI:reaccion?145:65});
      DIB.caja(c,57,35,214,102,16,'#173254','#88aac0',3);
      DIB.caja(c,64,42,200,80,10,'#092b39');
      for(let i=0;i<4;i++)DIB.linea(c,[[68,52+i*16],[260,52+i*16]],'#245361',1);
      for(let i=0;i<10;i++)DIB.linea(c,[[72+i*20,46],[72+i*20,119]],'#245361',1);
      for(let i=0;i<2;i++){
        const puntos=[];for(let x=72;x<=256;x+=3)puntos.push([x,91+onda(x,i)]);
        DIB.linea(c,puntos,i?'#ffd35c':'#96eff2',i?3:2,i?[]:[5,4]);
      }
      DIB.texto(c,D.textos.guia,76,58,{t:12,color:'#a9f8f5',al:'left'});
      DIB.texto(c,D.textos.senal,206,58,{t:12,color:'#ffe18a',al:'left'});
      DIB.caja(c,25,146,278,162,25,'#284d5c','#b9d4c8',3);
      DIB.caja(c,34,154,260,145,18,DIB.grad(c,0,154,0,300,'#9cbdc0','#597e87'));
      DIB.caja(c,45,170,238,78,12,'#466a73');
      DIB.caja(c,55,158,117,31,8,'#d1d8c7','#5b7b78',2);
      for(let i=0;i<4;i++){
        const dy=Math.sin(t*4*mov+i*Math.PI)*5*mov;
        DIB.linea(c,[[68+i*30,179],[68+i*30,195+dy]],'#c6dad0',5);
        DIB.caja(c,58+i*30,190+dy,21,13,4,'#e1e5c9','#6d8a83',2);
      }
      DIB.linea(c,[[200,169],[260,169],[267,187],[259,203],[201,203],[193,187],[200,169]],'#263e48',7);
      DIB.circ(c,202,186,12,'#779b99','#d2e3d9',3);
      DIB.circ(c,258,186,12,'#779b99','#d2e3d9',3);
      DIB.circ(c,202,186,4,'#e5bd5c');DIB.circ(c,258,186,4,'#e5bd5c');
      DIB.circ(c,238,184,24,'#344d50','#b4c9be',4);DIB.circ(c,238,184,11,'#95b4aa','#e0e8d4',2);
      DIB.linea(c,[[219,173],[201,195],[219,211],[257,198],[257,173],[238,160],[219,173]],'#253e40',5);
      for(let i=0;i<3;i++){
        const [x,y]=P[i],v=Math.sin(t*(J.calm?2:5)+i)*mov;
        DIB.circ(c,x,y,23+v,'#203c49','#c2d7d2',3);
        DIB.circ(c,x,y,15,'#89aab0');
        for(let k=0;k<4;k++){const a=t*mov*2+k*Math.PI/2;DIB.linea(c,[[x,y],[x+Math.cos(a)*12,y+Math.sin(a)*12]],'#426c74',3)}
        DIB.circ(c,x,y,7,vistos[i]?'#6be0c1':'#f5ca5b','#fff',2);
        if((estado==='mide'&&!vistos[i])||estado==='elige')DIB.circ(c,x,y,27+Math.sin(t*4)*2*mov,null,'#fff9',2);
      }
      DIB.caja(c,54,253,219,46,12,'#385a61');
      for(let i=0;i<7;i++){const fase=i%2&&r===2?Math.max(0,1-(angulo+1.7)/3.4)*q.desfase:0;
        const vaiven=Math.sin(t*4*mov+fase)*3*mov;DIB.caja(c,61+i*29,259+vaiven,20,33,7,i%2?'#719397':'#86a5a3')}
      if(estado==='saca'||estado==='limpia'||(r===0&&estado==='gira')){
        DIB.ficha(c,pieza.x-35,pieza.y-17,70,34,7,'#f4d47c','#bd8a49');
        for(let i=0;i<7;i++)DIB.linea(c,[[pieza.x-27+i*9,pieza.y-12],[pieza.x-27+i*9,pieza.y+12]],'#b68343',2);
        if(estado!=='gira')for(let i=0;i<9;i++)DIB.circ(c,pieza.x-25+i*6,pieza.y+Math.sin(i*4)*7,2.5,'#8b7459');
      }
      if(estado==='ajusta'){
        DIB.linea(c,[[34,276],[pieza.x, pieza.y]],'#e5ba52',7);
        DIB.ficha(c,pieza.x-19,pieza.y-12,38,24,6,'#ffd66c','#bc8639');
        DIB.circ(c,210,276,13,null,'#fff',3);
      }
      DIB.caja(c,8,315,312,77,19,'#f7f2df','#b0c9c4',2);
      c.beginPath();c.moveTo(93,360);c.bezierCurveTo(80,390,sonda.x+35,sonda.y+35,sonda.x,sonda.y);c.strokeStyle='#35536c';c.lineWidth=4;c.lineCap='round';c.stroke();
      DIB.circ(c,sonda.x,sonda.y,23+Math.sin(t*4)*mov,'#d9edec','#416b75',2);
      DIB.linea(c,[[sonda.x-10,sonda.y+10],[sonda.x+12,sonda.y-12]],'#284458',8);
      DIB.circ(c,sonda.x+12,sonda.y-12,5,'#fbc95d');
      DIB.circ(c,perilla.x,perilla.y,29,'#31515e','#a7c4c0',3);
      DIB.circ(c,perilla.x,perilla.y,21,'#e5b752','#fff0b2',2);
      DIB.linea(c,[[269,350],[269+17*Math.cos(angulo),350+17*Math.sin(angulo)]],'#354955',4);
      if(estado==='gira')DIB.circ(c,269,350,34+Math.sin(t*4)*mov,null,'#fff',2);
      DIB.caja(c,93,323,128,54,12,'#ffffff');
      DIB.texto(c,texto(),157,350,{t:13,ancho:116,color:'#173254'});
    }
  };
});
