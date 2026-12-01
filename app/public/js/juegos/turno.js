registrarJuego('turno',(J,D)=>{
  const T=D.textos, centros=[78,164,250], tipos=['abrigo','agua','despierta'];
  let ronda=0,camas=[],fase='buscar',actual=-1,mano=null,luz={x:96,y:357},reloj=0,espera=0;
  let fichas=[],relevo=0,onda=0,ciclo=0,ultimo=-1;
  const dist=(x,y,a,b)=>Math.hypot(x-a,y-b);
  const camaX=i=>centros[camas.length===1?1:camas.length===2?i*2:i];
  const cerca=(x,y,a,b,r=32)=>dist(x,y,a,b)<=r+(J.calm?9:0);
  const sonido=n=>J.sfx(n);
  function inicia(n){
    ronda=n;fase='buscar';actual=-1;mano=null;onda=0;espera=0;relevo=0;luz={x:96,y:357};
    camas=D.rondas[n].map((tipo,i)=>({tipo,vista:false,pulso:0,lista:false,entregada:false,esc:1,i}));
    fichas=[];J.meta(n,D.rondas.length);J.decir(T.busca);
  }
  function efecto(o){o.esc=.8;J.anima(o,{esc:1},.35,'rebote')}
  function falla(s,x,y){sonido('tense');J.error(s,x,y)}
  function avanza(){
    if(camas.every(a=>a.lista)){
      fase='relevo';relevo=0;
      fichas=camas.map((a,i)=>({tipo:a.tipo,dueno:i,x:164+(i-(camas.length-1)/2)*92,y:350,ox:164+(i-(camas.length-1)/2)*92,oy:350,esc:1,hecha:false}));
      sonido('warm');J.decir(T.relevo);
    }else {fase='buscar';actual=-1;luz={x:96,y:357};J.decir(T.busca)}
  }
  function final(){
    fase='espera';espera=1.2;sonido('warm');J.logro(T.ronda,164,260);
    J.meta(ronda+1,D.rondas.length);
  }
  function icono(c,t,x,y,s=1){
    c.save();c.translate(x,y);c.scale(s,s);
    if(t==='abrigo'){
      DIB.caja(c,-19,-13,38,26,7,'#f48e77','#a94750',2);
      DIB.linea(c,[[-13,-5],[13,-5]],'#fff3d4',3);
      DIB.linea(c,[[-9,3],[9,3]],'#fff3d4',2);
    }else if(t==='agua'){
      DIB.poli(c,[[-13,-14],[13,-14],[9,15],[-9,15]],'#d9f6ff');
      DIB.poli(c,[[-10,0],[10,0],[7,12],[-7,12]],'#55bfe9');
      DIB.linea(c,[[-13,-14],[13,-14],[9,15],[-9,15],[-13,-14]],'#42759b',2);
    }else{
      DIB.circ(c,0,0,15,'#ffd887','#af6a37',2);
      DIB.circ(c,-5,-2,2,'#563650');DIB.circ(c,5,-2,2,'#563650');
      DIB.linea(c,[[-5,6],[0,8],[5,6]],'#a34f50',2);
    }
    c.restore();
  }
  function cabecera(c,s){
    DIB.caja(c,18,35,292,38,15,'#fff9ed');
    DIB.texto(c,s,164,54,{t:14,ancho:270,color:'#25375a'});
  }
  function fondo(c,amanecer){
    c.fillStyle=DIB.grad(c,0,0,0,400,amanecer?'#e9a88f':'#1b2a56',amanecer?'#ffdcac':'#395276','#8190a3');
    c.fillRect(0,0,328,400);
    DIB.caja(c,20,80,100,100,12,'#253c64','#94a8bf',4);
    DIB.caja(c,27,87,86,86,6,amanecer?'#ffd7aa':'#233e6d');
    DIB.circ(c,91,108,13,amanecer?'#ffed9b':'#f9eaca');
    DIB.poli(c,[[28,156],[45,132],[59,145],[77,124],[96,147],[112,137],[112,172],[28,172]],amanecer?'#b88899':'#4a6485');
    DIB.linea(c,[[69,88],[69,171]],'#879bb5',3);DIB.linea(c,[[28,132],[112,132]],'#879bb5',3);
    // Un visitante curioso asoma por el alféizar.
    DIB.elipse(c,49,160,16,10,'#596078');
    DIB.poli(c,[[35,151],[37,139],[44,146],[51,145],[58,139],[59,154]],'#596078');
    DIB.circ(c,42,150,1.5,'#ffe8a8');DIB.circ(c,52,150,1.5,'#ffe8a8');
    DIB.caja(c,207,83,88,72,8,'#9cb4bc');DIB.caja(c,214,90,74,58,4,'#d5ded1');
    DIB.linea(c,[[223,105],[279,105]],'#b1796b',3);DIB.linea(c,[[223,116],[271,116]],'#a4b1a4',3);
    DIB.linea(c,[[223,127],[275,127]],'#a4b1a4',3);
    DIB.poli(c,[[0,265],[328,265],[328,400],[0,400]],amanecer?'#d0ab94':'#607181');
    for(let i=0;i<6;i++)DIB.linea(c,[[0,281+i*25],[328,281+i*25]],'#ffffff17',1);
    DIB.caja(c,0,254,328,9,2,'#a5b5b5');
    for(let i=0;i<6;i++)DIB.circ(c,22+i*56,259,2,i%2?'#db806e':'#f3d393');
  }
  function dibujaCama(c,a,i){
    const x=camaX(i),y=180,respira=Math.sin(J.t*2+i)*(J.calm ? .5 : 1.5);
    const piel=['#f3c29e','#d99570','#a96950','#e7b28b'][(i+ronda)%4];
    const pelo=['#39304a','#533b37','#2a293c'][i%3];
    DIB.sombra(c,x+3,292,42,.24);
    DIB.caja(c,x-39,y+5,78,116,18,'#405c70','#c9dedc',3);
    DIB.caja(c,x-35,y,70,112,16,'#edf1e8','#6b8d9a',2);
    DIB.caja(c,x-29,y+8,58,33,12,'#ffffff','#d4e1df',2);
    DIB.elipse(c,x,y+25,17,18,pelo);
    DIB.elipse(c,x,y+29,14,15,piel);
    DIB.elipse(c,x,y+18,14,6,pelo);
    DIB.linea(c,[[x-9,y+29],[x-5,y+30]],'#51404a',1.5);
    DIB.linea(c,[[x+5,y+30],[x+9,y+29]],'#51404a',1.5);
    DIB.linea(c,[[x-3,y+36],[x+3,y+36]],'#a85d59',1.5);
    DIB.caja(c,x-30,y+43-respira,60,61+respira,11,a.lista?'#72bfae':'#df9686','#aa7774',2);
    DIB.linea(c,[[x-26,y+49-respira],[x,y+52-respira],[x+26,y+49-respira]],'#fff1d1',2);
    DIB.linea(c,[[x-22,y+91],[x+18,y+91]],'#ffffff66',2);
    if(a.vista)icono(c,a.tipo,x,y+72,.55);
    if(a.entregada){DIB.circ(c,x+26,y+12,9,'#fff9df','#4b9e82',2);DIB.linea(c,[[x+22,y+12],[x+25,y+15],[x+30,y+9]],'#238769',2)}
  }
  function foco(c){
    c.save();
    c.fillStyle='rgba(5,12,35,.65)';c.fillRect(0,72,328,228);
    c.globalCompositeOperation='screen';
    const g=c.createRadialGradient(luz.x,luz.y,2,luz.x,luz.y,90);
    g.addColorStop(0,'rgba(255,239,174,.9)');g.addColorStop(.35,'rgba(255,225,150,.48)');g.addColorStop(1,'rgba(255,220,150,0)');
    c.fillStyle=g;c.fillRect(0,72,328,228);c.restore();
  }
  function panelPulso(c){
    DIB.caja(c,15,278,298,112,20,'#fdf9ea');
    DIB.caja(c,28,308,188,60,12,'#244764');
    const p=[];for(let k=0;k<=36;k++){
      const z=(k/36*3-onda+30)%1, pico=Math.max(0,1-Math.abs(z-.5)*16);
      p.push([34+k*4.9,339-pico*19-Math.sin(z*6.28)*2]);
    }
    DIB.linea(c,p,'#a8efc5',2.5);
    const listo=Math.abs(onda-.5)<(J.calm?.22:.14);
    DIB.circ(c,261,339,27+Math.sin(J.t*6)*(J.calm?0:2),listo?'#fb8780':'#e3afaa','#fff',3);
    DIB.texto(c,'♥',261,339,{t:25,color:'#fff'});
    for(let i=0;i<4;i++)DIB.circ(c,83+i*22,376,6,i<camas[actual].pulso?'#38aa83':'#cbd5d0');
  }
  function panelGesto(c){
    const a=camas[actual],x=camaX(actual);
    DIB.caja(c,15,298,298,92,18,'#fff9e9');
    DIB.circ(c,77,353,26+Math.sin(J.t*4)*(J.calm?0:2),'#ffe8bb','#e2a86b',2);
    const q=mano&&mano.tipo==='cuidado'?mano:{x:77,y:353};icono(c,a.tipo,q.x,q.y,1);
    DIB.linea(c,[[117,353],[196,353]],'#6b8ca0',3,[5,5]);
    DIB.poli(c,[[194,346],[207,353],[194,360]],'#6b8ca0');
    DIB.circ(c,248,353,25,null,'#4f9b82',3);icono(c,a.tipo,248,353,.55);
    DIB.circ(c,x,248,12,null,'#fff3a8',2);
  }
  function panelRelevo(c){
    DIB.caja(c,12,302,304,88,18,'#fff9e9');
    fichas.forEach(f=>{
      if(f.hecha)return;
      const p=mano&&mano.f===f?mano:f;
      DIB.circ(c,p.x,p.y,28*f.esc,'#fff','#d4b994',3);
      icono(c,f.tipo,p.x,p.y,.85*f.esc);
    });
  }
  inicia(0);
  return {
    paso(dt){
      reloj+=dt;onda+=dt/(J.calm?1.15:.85);
      if(onda>=1){onda-=1;ciclo++}
      if(fase==='espera'){
        espera-=dt;
        if(espera<=0){if(ronda+1<D.rondas.length)inicia(ronda+1);else J.ganar()}
      }
    },
    abajo(x,y){
      if(fase==='buscar'){
        if(cerca(x,y,luz.x,luz.y,32)){mano={tipo:'luz',x,y,inicioX:x,inicioY:y};sonido('pop')}return;
      }
      if(fase==='pulso'&&cerca(x,y,261,339,30)){
        if(Math.abs(onda-.5)<(J.calm?.22:.14)&&ultimo!==ciclo){
          ultimo=ciclo;camas[actual].pulso++;sonido('pop');J.particulas(261,339,{n:5,colores:['#ff9c91','#fff2bd'],fuerza:45});
          if(camas[actual].pulso===4){fase='cuidado';sonido('clue');J.decir(T[camas[actual].tipo])}
        }else falla(T.falloPulso,261,339);
        return;
      }
      if(fase==='cuidado'&&cerca(x,y,77,353,32)){
        mano={tipo:'cuidado',x,y,inicioX:x,inicioY:y};sonido('pop');return;
      }
      if(fase==='relevo'){
        const f=fichas.find(q=>!q.hecha&&cerca(x,y,q.x,q.y,32));
        if(f){mano={tipo:'ficha',f,x,y};sonido('pop')}
      }
    },
    mueve(x,y){
      if(!mano)return;mano.x=x;mano.y=y;
      if(mano.tipo==='luz'){luz.x=x;luz.y=y}
    },
    arriba(x,y){
      if(!mano)return;
      const m=mano;mano=null;
      if(m.tipo==='luz'){
        const i=camas.findIndex((a,k)=>!a.lista&&cerca(x,y,camaX(k),225,38));
        if(i>=0&&dist(m.inicioX,m.inicioY,x,y)>45){actual=i;camas[i].vista=true;fase='pulso';onda=0;ciclo=0;ultimo=-1;sonido('clue');J.decir(T.pulso)}
        else {luz={x:96,y:357};falla(T.falloLuz,x,y)}
      }else if(m.tipo==='cuidado'){
        if(cerca(x,y,248,353,35)&&dist(m.inicioX,m.inicioY,x,y)>90){
          const a=camas[actual];a.lista=true;efecto(a);sonido('stamp');J.logro(T.bien,camaX(actual),260);avanza();
        }else falla(T.falloGesto,x,y);
      }else{
        const f=m.f,i=camas.findIndex((a,k)=>cerca(x,y,camaX(k),225,37));
        if(i===f.dueno){
          f.hecha=true;camas[i].entregada=true;sonido('stamp');J.logro(T.nota,camaX(i),260);
          if(fichas.every(q=>q.hecha))final();
        }else{
          f.x=f.ox;f.y=f.oy;
          falla(i>=0?T.falloNota:T.falloLugar,x,y);
        }
      }
    },
    pista(){
      if(fase==='espera')return null;
      if(fase==='buscar'){
        const i=camas.findIndex(a=>!a.lista);
        return {t:'arrastra',puntos:[[luz.x,luz.y],[camaX(i),225]],seg:.6};
      }
      if(fase==='pulso')return ultimo!==ciclo&&Math.abs(onda-.5)<(J.calm?.18:.1)?{t:'toca',x:261,y:339}:null;
      if(fase==='cuidado')return {t:'arrastra',puntos:[[77,353],[248,353]],seg:.6};
      const f=fichas.find(q=>!q.hecha);
      return {t:'arrastra',puntos:[[f.x,f.y],[camaX(f.dueno),225]],seg:.7};
    },
    dibuja(c){
      const dia=fase==='relevo'||fase==='espera';fondo(c,dia);
      camas.forEach((a,i)=>dibujaCama(c,a,i));
      if(!dia)foco(c);
      if(fase==='buscar')cabecera(c,T.busca);
      if(fase==='pulso'){cabecera(c,T.pulso);panelPulso(c)}
      if(fase==='cuidado'){cabecera(c,T[camas[actual].tipo]);panelGesto(c)}
      if(fase==='relevo'){cabecera(c,T.relevo);panelRelevo(c)}
      if(fase==='espera')cabecera(c,T.observa);
      if(fase==='buscar'){
        DIB.caja(c,65,331,198,52,18,'#fff9e9');
        DIB.circ(c,luz.x,luz.y,16,'#e5ad48','#8c6947',2);
        DIB.linea(c,[[luz.x-8,luz.y+6],[luz.x-20,luz.y+17]],'#c68d42',9);
      }
    }
  };
});
