registrarJuego('agua',(J,D)=>{
  const T=D.textos, puntos=[[50,170],[125,185],[203,190],[278,170]];
  const rios=['#96dce5','#87d5dc','#b5a06b','#a58c5e'];
  let fase=0, indice=0, muestras=[false,false,false,false], etapa=0;
  let agarrado=null, pausa=0, aviso=0, reaccion=0, alegria=0, cambio=0;
  let ficha={x:164,y:200}, frascos=[], bandera={x:164,y:360}, cartas=[], caida=0;
  const distancia=(x,y,a,b)=>Math.hypot(x-a,y-b);
  const texto=(c,s,x,y,w=140)=>DIB.texto(c,s,x,y,{t:14,peso:800,ancho:w});
  const pulso=()=>J.calm?1:1+Math.sin(J.t*4)*.035;
  const salto=()=>{alegria=1;J.anima({v:1},{v:0},.5,'salida',()=>{alegria=0})};
  const inicio=()=>{
    J.meta(fase,3);
    J.decir(D.rondas[fase].titulo);
    if(fase===0){indice=0;ficha={x:164,y:200};caida=0}
    if(fase===1){muestras=[false,false,false,false];etapa=0;frascos=puntos.map((p,i)=>({x:50+i*76,y:363,i}));bandera={x:164,y:360}}
    if(fase===2){indice=0;pausa=1.2;cartas=D.alegato.map((a,i)=>({x:56+i*108,y:350,i}))}
  };
  const siguiente=()=>{
    J.sfx('warm');J.logro('¡Genial!',164,300);salto();
    fase++;
    if(fase===3){J.meta(3,3);J.ganar();return}
    inicio();
  };
  const fallo=(s,x,y)=>{
    reaccion=1;aviso=2.5;J.sfx('tense');J.error(s,x,y);
    J.despues(1.4,()=>{reaccion=0});
  };
  const rebote=(o,x,y)=>{o.x=x;o.y=y};
  const toma=(i)=>{
    if(muestras[i])return;
    muestras[i]=true;J.sfx('clue');J.logro('¡Bien!',50+i*76,330);
    J.particulas(puntos[i][0],puntos[i][1],{forma:'gota',n:10,colores:[rios[i],'#ffffff']});
    if(muestras.every(Boolean)){etapa=1;J.decir('¿Dónde cambia el agua?')}
  };
  const cielo=(c)=>{
    c.fillStyle=DIB.grad(c,0,0,0,400,'#b7e7f8','#f9e9bc','#8bbf91');c.fillRect(0,0,328,400);
    DIB.circ(c,270,63,27,'#fff0b5');
    DIB.poli(c,[[0,162],[57,83],[103,137],[154,76],[215,143],[268,90],[328,151],[328,250],[0,250]],'#9cbec8');
    DIB.poli(c,[[140,94],[154,76],[169,98],[157,92]],'#f9fcf5');
    DIB.poli(c,[[0,188],[63,137],[133,180],[225,139],[328,184],[328,272],[0,272]],'#83b895');
    for(let i=0;i<4;i++){
      const x=28+i*91+Math.sin(J.t*.3+i)*3;
      DIB.elipse(c,x,65+i*9,25,7,'#ffffffaa');
      DIB.elipse(c,x+12,60+i*9,13,8,'#ffffffaa');
    }
    DIB.poli(c,[[0,212],[66,195],[142,213],[226,194],[328,207],[328,400],[0,400]],'#70aa76');
    for(let i=0;i<5;i++){
      const x=12+i*68,y=202+(i%2)*8;
      DIB.caja(c,x,y-19,25,20,2,['#e5ac82','#f1d39b','#edc1a8'][i%3]);
      DIB.poli(c,[[x-4,y-19],[x+12,y-31],[x+29,y-19]],'#a95748');
      DIB.caja(c,x+9,y-11,7,11,1,'#6c6259');
    }
  };
  const personas=(c)=>{
    const cara=reaccion?'sorpresa':alegria?'feliz':'habla';
    DIB.persona(c,30,245,{esc:.57,piel:2,peinado:1,ropa:'#ef7657',cara,mira:1,t:J.t,brazoD:alegria?145:60});
    DIB.persona(c,298,245,{esc:.57,piel:1,peinado:4,ropa:'#387d96',cara,mira:-1,t:J.t+1,brazoI:alegria?140:40});
  };
  const agua=(c)=>{
    DIB.poli(c,[[0,257],[69,220],[254,220],[328,257],[328,400],[0,400]],'#458fa5');
    DIB.poli(c,[[0,280],[77,229],[252,229],[328,280],[328,400],[0,400]],'#78c9cf');
    for(let i=0;i<5;i++){
      const p=[];
      for(let x=0;x<=328;x+=16)p.push([x,255+i*29+Math.sin(x*.04+J.t*(J.calm?.3:1.5)+i)*3]);
      DIB.linea(c,p,'#d2f2e9aa',2);
    }
    for(let i=0;i<8;i++){
      const x=i%2?314:14,y=275+i*15;
      DIB.elipse(c,x,y,12,5,'#a88d67');
      DIB.linea(c,[[x,y],[x+(i%2?-5:5),y-17]],'#478857',3);
    }
  };
  const placa=(c,s,y)=>{
    DIB.caja(c,38,y-17,252,35,14,'#fffdf3','#c8d9d3',2);
    texto(c,s,164,y,235);
  };
  const papel=(c,x,y,w,h,s,col)=>{
    DIB.sombra(c,x,y+h/2,w*.44,.17);
    DIB.ficha(c,x-w/2,y-h/2,w,h,12,col||'#fff9e6','#d4ba91');
    DIB.linea(c,[[x-w/2+10,y-h/2+10],[x-w/2+24,y-h/2+10]],'#e9b663',3);
    texto(c,s,x,y+3,w-16);
  };
  const frascoD=(c,x,y,col,esc=1)=>{
    c.save();c.translate(x,y);c.scale(esc,esc);
    DIB.sombra(c,0,29,25,.17);
    DIB.caja(c,-20,-24,40,50,10,'#efffffe8','#456c78',3);
    if(col)DIB.caja(c,-16,-4,32,26,5,col);
    DIB.caja(c,-13,-32,26,10,3,'#e2b66a','#755c45',2);
    DIB.linea(c,[[-13,-17],[-13,10]],'#ffffffcc',3);
    if(col)DIB.elipse(c,0,-3,14,3,'#ffffff88');c.restore();
  };
  const mapa=(c)=>{
    DIB.caja(c,12,60,304,260,18,'#a8cd85','#729e6c',3);
    for(let i=0;i<5;i++){
      const x=20+i*60;
      DIB.poli(c,[[x,107],[x+43,107],[x+31,130],[x,133]],i%2?'#d7bf73':'#8daf63');
      DIB.linea(c,[[x+5,115],[x+35,115]],'#789c5b',2);
      DIB.linea(c,[[x+2,122],[x+31,122]],'#789c5b',2);
      DIB.poli(c,[[x,202],[x+44,199],[x+51,223],[x,223]],i%2?'#b9c978':'#d8ba74');
    }
    const cauce=[[17,160],[50,170],[85,177],[125,185],[165,180],[203,190],[240,190],[278,170],[311,160]];
    DIB.linea(c,cauce,'#478f8a',29);DIB.linea(c,cauce,'#72c9cf',22);
    DIB.linea(c,cauce.slice(4),'#b2a36d',17);DIB.linea(c,cauce,'#ffffff88',2);
    puntos.forEach((p,i)=>{
      DIB.circ(c,p[0],p[1],15,muestras[i]?'#fff7d6':'#ffffff','#3b7080',2);
      texto(c,String(i+1),p[0],p[1],20);
    });
  };
  const banderaD=(c,x,y)=>{
    DIB.sombra(c,x,y+22,21,.2);
    DIB.linea(c,[[x-8,y+20],[x-8,y-24]],'#75563d',4);
    DIB.poli(c,[[x-7,y-24],[x+22,y-18],[x+9,y-7],[x-7,y-10]],'#ff7757');
    DIB.linea(c,[[x-5,y-21],[x+15,y-17]],'#ffd9a8',2);
  };
  const audiencia=(c)=>{
    DIB.caja(c,0,202,328,198,0,'#cfab81');
    DIB.poli(c,[[0,275],[328,275],[328,400],[0,400]],'#a87551');
    DIB.caja(c,78,50,172,132,22,'#e8d4af','#a78360',3);
    DIB.circ(c,164,87,27,'#f9e8bb');
    DIB.linea(c,[[164,69],[164,103]],'#a77f4e',4);
    const inclina=reaccion?7:(3-indice)*2;
    DIB.linea(c,[[140,78+inclina],[188,78-inclina]],'#a77f4e',3);
    DIB.linea(c,[[144,78+inclina],[136,93+inclina],[152,93+inclina],[144,78+inclina]],'#a77f4e',2);
    DIB.linea(c,[[184,78-inclina],[176,93-inclina],[192,93-inclina],[184,78-inclina]],'#a77f4e',2);
    DIB.persona(c,164,218,{esc:1.3,piel:2,peinado:2,ropa:'#454772',cara:reaccion?'sorpresa':alegria?'feliz':'habla',t:J.t,brazoD:alegria?100:25});
    DIB.persona(c,18,220,{esc:.45,piel:0,ropa:'#b57062',t:J.t});
    DIB.persona(c,310,220,{esc:.45,piel:2,ropa:'#73946e',t:J.t});
    DIB.persona(c,30,295,{esc:.78,piel:1,peinado:1,ropa:'#e77c61',cara:reaccion?'duda':'habla',mira:1,t:J.t});
    DIB.persona(c,298,295,{esc:.78,piel:3,peinado:4,ropa:'#438c87',cara:reaccion?'sorpresa':'habla',mira:-1,t:J.t+1});
    DIB.ficha(c,72,208,184,59,12,'#a9663f','#6f452f');
    DIB.caja(c,85,215,158,9,4,'#e5b481');
    for(let i=0;i<indice;i++)DIB.caja(c,103+i*42,230,32,20,4,['#fff2c7','#cbf2ee','#f6d5a8'][i]);
  };
  inicio();
  return {
    paso(dt){
      pausa=Math.max(0,pausa-dt);aviso=Math.max(0,aviso-dt);
      if(fase===0&&!agarrado){
        ficha.y+=dt*(J.calm?7+indice*2:11+indice*3);
        ficha.x=164+Math.sin(J.t*1.3)*8;
        if(ficha.y>365){caida=1;ficha.y=200;J.sfx('pop');J.despues(.8,()=>{caida=0})}
      }
    },
    abajo(x,y){
      if(pausa>0)return;
      if(fase===0&&distancia(x,y,ficha.x,ficha.y)<60)agarrado={o:ficha,x:ficha.x,y:ficha.y};
      if(fase===1&&etapa===0){const o=frascos.find(a=>!muestras[a.i]&&distancia(x,y,a.x,a.y)<32);if(o)agarrado={o,x:o.x,y:o.y,etapa}}
      if(fase===1&&etapa===1&&distancia(x,y,bandera.x,bandera.y)<44)agarrado={o:bandera,x:164,y:360,etapa};
      if(fase===2){const o=cartas.find(a=>a.i>=indice&&distancia(x,y,a.x,a.y)<48);if(o)agarrado={o,x:o.x,y:o.y}}
      if(agarrado)J.sfx('pop');
    },
    mueve(x,y){
      if(!agarrado)return;
      agarrado.o.x=x;agarrado.o.y=y;
    },
    arriba(x,y){
      if(!agarrado)return;
      const a=agarrado;agarrado=null;
      if(fase===0){
        const lado=x<100?0:x>228?1:-1;
        if(lado>=0&&lado===D.testimonios[indice].lado){
          J.sfx('stamp');J.logro('¡Bien!',x,y);salto();indice++;
          if(indice===D.testimonios.length){siguiente();return}
          ficha={x:164,y:200};return;
        }
        if(lado>=0)fallo(T.errorTest,x,y);else if(distancia(x,y,a.x,a.y)>30)fallo(T.errorSoltar,x,y);
      }else if(fase===1){
        if(a.etapa===0){const p=puntos[a.o.i];if(distancia(x,y,p[0],p[1])<32)toma(a.o.i);else if(y<320)fallo('Busca el punto del frasco.',x,y)}
        if(a.etapa===1&&y>135&&y<230){
          if(x>145&&x<184){J.sfx('stamp');siguiente();return}
          fallo(T.errorMapa,x,y);
        }
      }else if(fase===2&&y>185&&y<280){
        if(a.o.i===indice){
          J.sfx('stamp');J.logro('¡Bien!',x,y);salto();indice++;pausa=1.2;
          if(indice===3){siguiente();return}
          J.decir(['Ahora presenta la prueba','Ahora presenta el pedido'][indice-1]);return;
        }
        fallo(T.errorMesa,x,y);
      }else if(fase===2&&distancia(x,y,a.x,a.y)>30)fallo(T.errorSoltar,x,y);
      rebote(a.o,a.x,a.y);
    },
    pista(){
      if(pausa>0||J.ganado)return null;
      if(fase===0){const x=D.testimonios[indice].lado?280:48;
        return {t:'arrastra',puntos:[[ficha.x,ficha.y],[x,306]],seg:2.2};}
      if(fase===1&&etapa===0){const i=muestras.findIndex(v=>!v),p=puntos[i],f=frascos[i];
        return {t:'arrastra',puntos:[[f.x,f.y],p],seg:2.2};}
      if(fase===1)return {t:'arrastra',puntos:[[bandera.x,bandera.y],[164,185]],seg:2.2};
      const a=cartas[indice];return {t:'arrastra',puntos:[[a.x,a.y],[164,237]],seg:2.2};
    },
    dibuja(c){
      cielo(c);
      if(fase===2){
        audiencia(c);
      }else{personas(c);agua(c)}
      if(fase===0){
        placa(c,['¿Lo viste o lo supones?','Distingue la siguiente frase','¿Observación o suposición?','Clasifica la última frase'][indice],48);
        DIB.poli(c,[[0,260],[38,270],[83,297],[94,336],[0,370]],'#caa875');
        DIB.poli(c,[[328,260],[290,270],[245,297],[234,336],[328,370]],'#b7a477');
        DIB.elipse(c,45,315,39,18,'#eee0b7');DIB.elipse(c,283,315,39,18,'#e4d5b9');
        texto(c,T.vi,45,315,75);texto(c,T.supongo,283,315,80);
        c.save();c.translate(ficha.x,ficha.y);c.rotate(Math.sin(J.t*2)*.06);c.scale(pulso(),pulso());
        papel(c,0,0,150,64,D.testimonios[indice].texto);c.restore();
        DIB.linea(c,[[130,367],[198,367],[207,400]],'#dffaff',8);
        if(caida)DIB.circ(c,164,377,13,'#ffffffaa');
        DIB.linea(c,[[95,230],[75,244],[60,263]],'#ffffff',3,[5,5]);
        DIB.linea(c,[[233,230],[253,244],[268,263]],'#ffffff',3,[5,5]);
      }else if(fase===1){
        mapa(c);placa(c,etapa?'¿Dónde cambia el agua?':'Lleva cada frasco a su punto',42);
        if(etapa){frascos.forEach((f,i)=>frascoD(c,50+i*76,284,rios[i],.7));banderaD(c,bandera.x,bandera.y)}
        else frascos.forEach((f,i)=>{frascoD(c,f.x,f.y,muestras[i]?rios[i]:null,.85);texto(c,String(i+1),f.x,f.y+2,20)});
      }else{
        placa(c,['Presenta el hecho','Presenta la prueba','Presenta el pedido'][Math.min(indice,2)],48);
        for(const a of cartas){
          if(a.i<indice)continue;
          c.save();c.translate(a.x,a.y);const k=agarrado&&agarrado.o===a?1:pulso();c.scale(k,k);
          DIB.ficha(c,-50,-39,100,78,12,['#fff2c7','#cbf2ee','#f6d5a8'][a.i],'#d4ba91');
          DIB.texto(c,D.alegato[a.i].tipo,0,-23,{t:13,peso:800,color:'#64523c'});
          DIB.texto(c,D.alegato[a.i].texto,0,8,{t:13,peso:800,ancho:88});c.restore();
        }
      }
    }
  };
});

