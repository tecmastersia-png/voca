registrarJuego('campana',(J,D)=>{
  const T=D.textos, CX=175, CY=243;
  let r=0, fase='', arrastre=null, celdas=[], presion=0, avance=0, alisado=0;
  let herramienta={x:54,y:345,e:1}, venda={x:272,y:346,e:1}, apoyo={x:60,y:342,e:1};
  let fijo=false, pulsado=false, ultimo=null, aviso=0, celebrando=false, gesto=0;
  const ronda=()=>D.rondas[r];
  const centro=()=>({x:CX+Math.sin(J.t*(r===2?2.4:1.4))*(J.calm?2:r===2&&fase==='juego'?9:4),y:CY+Math.sin(J.t*1.5)*2});
  const cerca=(x,y,a,b,d)=>Math.hypot(x-a,y-b)<=d;
  const cambia=f=>{fase=f;J.decir(T[f]);};
  function empieza(k){
    r=k; celdas=[];presion=avance=alisado=0;fijo=false;pulsado=false;celebrando=false;
    herramienta={x:54,y:345,e:1};venda={x:272,y:346,e:1};apoyo={x:60,y:342,e:1};
    for(let y=-40;y<=40;y+=10)for(let x=-40;x<=40;x+=10){
      if(x*x+y*y<=1600)celdas.push({x:CX+x,y:CY+y,limpia:false});
    }
    J.meta(r,D.rondas.length);cambia(r===2?'juego':'pregunta');
  }
  function premio(txt,x,y){
    J.sfx('warm');J.logro(txt,62,300);J.particulas(x,y,{n:9,forma:'chispa',grav:30,fuerza:60});
  }
  function rebota(o,x,y){J.anima(o,{x,y},.4,'rebote');}
  function fallo(txt,x,y){aviso=1;J.sfx('tense');J.error(txt,x,y);}
  function frota(x,y){
    const p=ultimo||[x,y],dist=Math.hypot(x-p[0],y-p[1]),n=Math.max(1,Math.ceil(dist/6));
    for(let i=0;i<=n;i++){
      const a=i/n,xx=p[0]+(x-p[0])*a,yy=p[1]+(y-p[1])*a;
      celdas.forEach(q=>{if(cerca(xx,yy,q.x,q.y,J.calm?20:17))q.limpia=true});
    }
    ultimo=[x,y];
    if(celdas.every(q=>q.limpia)){pulsado=false;premio(T.limpio,CX,CY);cambia('aplica');ultimo=null;}
  }
  function completa(){
    celebrando=true;J.meta(r+1,D.rondas.length);premio(T.listo,175,188);
    J.despues(1,()=>{if(r+1<D.rondas.length)empieza(r+1);else J.ganar();});
  }
  function abajo(x,y){
    if(celebrando)return;
    if(fase==='pregunta'&&cerca(x,y,apoyo.x,apoyo.y,35)){
      arrastre={tipo:'pregunta',o:apoyo};J.sfx('pop');return;
    }
    if((fase==='juego'||fase==='cartilla')&&cerca(x,y,apoyo.x,apoyo.y,34)){
      arrastre={tipo:'apoyo',o:apoyo};J.sfx('pop');return;
    }
    if(fase==='limpia'){
      if(cerca(x,y,CX,CY,65)){pulsado=true;ultimo=null;J.sfx('pop');frota(x,y);}
      return;
    }
    if(fase==='aplica'){
      const z=centro();
      if(fijo&&cerca(x,y,z.x,z.y,J.calm?48:37)){pulsado=true;J.sfx('pop');return;}
      if(cerca(x,y,herramienta.x,herramienta.y,38)){arrastre={tipo:'aplica',o:herramienta};J.sfx('pop');}
      return;
    }
    if(fase==='venda'&&cerca(x,y,venda.x,venda.y,38)){arrastre={tipo:'venda',o:venda};J.sfx('pop');return;}
    if(fase==='alisa'&&cerca(x,y,CX,CY,65)){pulsado=true;ultimo=[x,y];J.sfx('pop');}
  }
  function mueve(x,y){
    if(arrastre){arrastre.o.x=x;arrastre.o.y=y;return;}
    if(!pulsado)return;
    if(fase==='limpia')frota(x,y);
    if(fase==='alisa'){
      if(Math.abs(y-CY)>30||x< CX-55||x> CX+55){pulsado=false;alisado=0;fallo(T.falloAlisa,x,y);return;}
      alisado=Math.max(0,alisado+x-ultimo[0]);ultimo=[x,y];
      if(alisado>65){pulsado=false;completa();}
    }
    if(fase==='aplica'){
      const z=centro();if(!cerca(x,y,z.x,z.y,J.calm?52:40))pulsado=false;
    }
  }
  function arriba(x,y){
    if(arrastre){
      const a=arrastre;arrastre=null;const z=centro();
      if(a.tipo==='pregunta'){
        if(cerca(x,y,250,152,55)){premio(T.acepta,250,160);apoyo.x=60;apoyo.y=342;if(r===1)cambia('cartilla');else cambia('limpia');}
        else{fallo(T.falloObjeto,x,y);rebota(apoyo,60,342);}
      }else if(a.tipo==='apoyo'){
        if(cerca(x,y,247,164,80)){
          premio(fase==='juego'?T.juega:T.calma,247,150);
          if(fase==='juego'){apoyo.x=60;apoyo.y=342;cambia('pregunta');}else cambia('limpia');
        }else{fallo(T.falloObjeto,x,y);rebota(apoyo,60,342);}
      }else if(a.tipo==='aplica'){
        if(cerca(x,y,z.x,z.y,J.calm?52:40)){
          fijo=true;herramienta.x=z.x;herramienta.y=z.y;J.sfx('stamp');J.decir(T.aplica);
        }else{fallo(T.falloAlinea,x,y);rebota(herramienta,54,345);}
      }else if(cerca(x,y,CX,CY,55)){
        venda.x=CX;venda.y=CY;J.sfx('stamp');cambia('alisa');
      }else{fallo(T.falloVenda,x,y);rebota(venda,272,346);}
    }
    if(pulsado&&fase==='limpia'&&!celdas.every(q=>q.limpia)){
      if(celdas.some(q=>q.limpia))fallo(T.falloLimpia,x,y);
    }
    if(pulsado&&fase==='alisa'&&alisado<65&&alisado>3)fallo(T.falloAlisa,x,y);
    if(pulsado&&fase==='aplica')presion=0;
    pulsado=false;ultimo=null;
  }
  function paso(dt){
    aviso=Math.max(0,aviso-dt);gesto+=dt;
    if(fase==='aplica'){
      presion=J.lim(presion+(pulsado?.8:-1.05)*dt,0,1);
      if(pulsado&&presion>=.25&&presion<=.83)avance+=dt;
      if(pulsado&&presion>.9){pulsado=false;fallo(T.falloPresion,CX,CY);}
      if(avance>1.45){pulsado=false;premio(T.listo,CX,CY);cambia('venda');}
    }
  }
  function pista(){
    if(celebrando)return null;
    if(fase==='pregunta')return {t:'arrastra',puntos:[[apoyo.x,apoyo.y],[250,152]],seg:1};
    if(fase==='juego'||fase==='cartilla')return {t:'arrastra',puntos:[[apoyo.x,apoyo.y],[247,164]],seg:1};
    if(fase==='limpia'){
      const puntos=[];for(let i=0;i<=100;i++){
        const a=i/100*Math.PI*8,rad=40*i/100;puntos.push([CX+Math.cos(a)*rad,CY+Math.sin(a)*rad]);
      }
      return {t:'arrastra',puntos,seg:4.5};
    }
    if(fase==='aplica'){
      const z=centro();if(!fijo)return {t:'arrastra',puntos:[[herramienta.x,herramienta.y],[z.x,z.y]],seg:1};
      return {t:'manten',x:z.x,y:z.y,seg:.72};
    }
    if(fase==='venda')return {t:'arrastra',puntos:[[venda.x,venda.y],[CX,CY]],seg:1};
    return {t:'arrastra',puntos:[[CX-38,CY],[CX+38,CY]],seg:1};
  }
  function pulso(c,x,y,rad){
    const a=J.calm?0:Math.sin(J.t*5)*3;
    DIB.circ(c,x,y,rad+5+a,'#ffffff44','#ffffff',2);
  }
  function objeto(c,o,tipo){
    c.save();c.translate(o.x,o.y);const e=o.e*(J.calm?1:1+Math.sin(J.t*4)*.035);c.scale(e,e);
    DIB.sombra(c,0,22,26,.2);
    if(tipo==='pregunta'){
      DIB.ficha(c,-23,-20,46,40,12,'#ffffff','#88bcb4');DIB.texto(c,'?',0,0,{t:24,peso:800,color:'#248c80'});
    }else if(tipo==='juego'){
      DIB.linea(c,[[0,5],[4,26],[0,34]],'#8b6d59',2);
      DIB.elipse(c,0,-8,18,23,'#ff7193');DIB.elipse(c,-6,-16,5,8,'#ffd8dc');
      DIB.poli(c,[[-4,13],[4,13],[0,18]],'#d34970');
    }else if(tipo==='cartilla'){
      DIB.ficha(c,-22,-24,44,48,7,'#fcf1d2','#e3c78e');DIB.caja(c,-14,-16,28,6,2,'#5fb89d');
      DIB.linea(c,[[-13,-3],[12,-3]],'#8095a4',2);DIB.linea(c,[[-13,5],[7,5]],'#8095a4',2);
      DIB.circ(c,9,12,5,'#ffc55c');
    }else if(tipo==='aplica'){
      c.rotate(-.6);DIB.ficha(c,-11,-28,22,51,8,'#f9ffff','#93bdd2');
      DIB.caja(c,-7,-20,14,26,4,'#8dded5');DIB.caja(c,-15,-32,30,8,4,'#487fa9');
      DIB.caja(c,-7,20,14,10,5,'#6ca5c0');DIB.linea(c,[[-4,-10],[4,-10]],'#fff',2);
    }else{
      DIB.ficha(c,-34,-14,68,28,10,'#f3c98f','#d99d68');DIB.caja(c,-12,-11,24,22,5,'#fff1d9');
      for(let i=-1;i<=1;i++)DIB.circ(c,i*7,0,1.5,'#d2ae87');
    }
    c.restore();
  }
  function dibuja(c){
    const t=J.t,q=ronda(),z=centro(),mov=J.calm?.25:1;
    c.fillStyle=DIB.grad(c,0,0,0,400,'#bfe9e7','#eaf6eb','#d8e6cf');c.fillRect(0,0,328,400);
    DIB.circ(c,46,73,33,'#fff5cf');DIB.poli(c,[[0,137],[46,97],[95,137],[140,105],[190,142],[328,100],[328,190],[0,190]],'#a5cfc4');
    DIB.poli(c,[[0,159],[54,130],[112,161],[180,128],[240,160],[328,125],[328,195],[0,195]],'#83b7a5');
    DIB.linea(c,[[12,85],[319,85]],'#e78770',3);
    for(let i=0;i<9;i++){
      const x=16+i*35,y=86+Math.sin(t*2+i)*2*mov;
      DIB.poli(c,[[x,y],[x+25,y],[x+12,y+13]],i%2?'#ffffff':'#ef8179');
    }
    DIB.caja(c,8,144,312,232,20,'#f4f4e9');DIB.caja(c,14,151,300,215,16,'#e4f1e8');
    DIB.caja(c,20,169,87,116,15,'#9bcfc6');DIB.caja(c,27,175,73,102,10,'#d9f0ea');
    DIB.linea(c,[[64,176],[64,276]],'#9bcfc6',4);DIB.linea(c,[[28,226],[99,226]],'#9bcfc6',4);
    DIB.caja(c,190,206,105,105,23,'#6f9eaa');DIB.caja(c,201,196,86,86,22,'#a8d1cf');
    DIB.persona(c,260+(fase==='juego'?Math.sin(t*5)*2*mov:0),284,{esc:1.75,piel:q.piel,pelo:q.pelo,peinado:q.peinado,ropa:q.ropa,t:t*mov,
      cara:aviso?'sorpresa':fase==='cartilla'?'duda':'feliz',mira:-.7,brazoI:60,brazoD:fase==='juego'?100:35});
    DIB.persona(c,66,213,{esc:.65,piel:2,peinado:2,ropa:'#43a999',bata:true,t:t*mov,
      cara:aviso?'sorpresa':'feliz',mira:1,brazoD:90});
    DIB.globo(c,celebrando?T.listo:fase==='aplica'&&fijo?'Mantén en verde':T[fase],163,52,220,250,144,{f:'#ffffff'});
    DIB.sombra(c,151,301,135,.18);
    DIB.caja(c,22,265,147,37,18,'#6eaaa9');DIB.caja(c,26,261,139,31,15,'#b6e2da');
    const piel=['#f3c4a3','#eab08a','#bc805f','#89573f'][q.piel%4];
    c.save();c.beginPath();c.moveTo(253,204);c.bezierCurveTo(240,199,225,203,218,215);c.bezierCurveTo(207,226,199,237,188,240);c.bezierCurveTo(170,242,133,239,111,243);c.bezierCurveTo(100,245,96,252,100,260);c.bezierCurveTo(107,270,120,273,138,272);c.bezierCurveTo(165,270,185,273,204,270);c.bezierCurveTo(225,266,238,254,252,244);c.closePath();c.fillStyle=piel;c.fill();c.lineWidth=2;c.strokeStyle='#a87359';c.stroke();c.restore();
    DIB.elipse(c,170,250,46,5,'#ffffff33');DIB.elipse(c,204,264,22,4,'#8b563b33');
    DIB.caja(c,224,201,34,28,10,q.ropa);DIB.linea(c,[[224,225],[247,232]],'#ffffff99',5);
    DIB.elipse(c,102,257,24,13,piel);for(let i=0;i<4;i++)DIB.linea(c,[[84+i*7,255],[77+i*7,265]],'#a87359',2);
    if(fase==='limpia'){
      DIB.circ(c,CX,CY,50,'#c4886533','#fff8ed',3);
      celdas.forEach(p=>{if(!p.limpia)DIB.circ(c,p.x,p.y,5.5,'#a77a5e66');});
      DIB.linea(c,[[CX-8,CY],[CX,CY-8],[CX+13,CY],[CX+8,CY+16]],'#ffffffaa',3);
      pulso(c,CX,CY,48);
      if(pulsado&&ultimo){DIB.circ(c,ultimo[0],ultimo[1],17,'#ffffff');DIB.circ(c,ultimo[0]-4,ultimo[1]-5,6,'#e5f5fb');}
    }
    if(fase==='aplica'){
      DIB.circ(c,z.x,z.y,25,'#ffffff99','#ffffff',3);DIB.circ(c,z.x,z.y,13,null,'#327f87',3);
      DIB.linea(c,[[z.x-19,z.y],[z.x+19,z.y]],'#327f87',2);DIB.linea(c,[[z.x,z.y-19],[z.x,z.y+19]],'#327f87',2);
      if(fijo){herramienta.x=z.x;herramienta.y=z.y;}
      pulso(c,fijo?z.x:herramienta.x,fijo?z.y:herramienta.y,29);objeto(c,herramienta,'aplica');
      DIB.caja(c,218,207,28,90,12,'#ffffff','#557f88',2);
      DIB.caja(c,224,214,16,76,8,'#f1a69b');DIB.caja(c,224,231,16,42,5,'#55c78a');
      DIB.circ(c,232,286-presion*68,8,'#243d69','#fff',2);
      DIB.caja(c,210,302,48,7,3,'#cadcdd');DIB.caja(c,210,302,48*Math.min(1,avance/1.45),7,3,'#328e78');
    }
    if(fase==='venda'){pulso(c,venda.x,venda.y,37);objeto(c,venda,'venda');}
    if(fase==='alisa'||celebrando){objeto(c,venda,'venda');if(!celebrando)pulso(c,CX,CY,38);}
    DIB.caja(c,8,318,312,76,14,'#c08d68');DIB.caja(c,8,316,312,13,6,'#e7bd90');
    DIB.sombra(c,139,360,22,.15);DIB.circ(c,135,350,11,'#fff');DIB.circ(c,145,350,11,'#f8ffff');DIB.circ(c,140,342,10,'#fff');
    DIB.ficha(c,183,337,34,39,5,'#fff5da','#d8bd8b');DIB.linea(c,[[190,349],[210,349]],'#6ea998',2);DIB.linea(c,[[190,356],[207,356]],'#98a7a7',2);
    if(fase==='pregunta'||fase==='juego'||fase==='cartilla'){pulso(c,apoyo.x,apoyo.y,32);objeto(c,apoyo,fase);}
    if(fase!=='venda'&&fase!=='alisa'&&!celebrando)objeto(c,venda,'venda');
    if(fase==='aplica'){objeto(c,herramienta,'aplica');}
    if(fase==='limpia'){
      DIB.caja(c,91,333,146,12,6,'#ffffff');
      DIB.caja(c,94,336,140*celdas.filter(p=>p.limpia).length/celdas.length,6,3,'#45b698');
    }
  }
  empieza(0);
  return {paso,dibuja,abajo,mueve,arriba,pista};
});
