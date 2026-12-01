/* La losa: escucha, contrasta y ensaya un acuerdo entre vecinos. */
registrarJuego('losa',(J,D)=>{
  const T=D.textos, X=[68,164,260], Y=266, IN=[88,240];
  let r=0,fase='escucha',oidos=[false,false],sujeto=-1,tiempo=0,espera=[0,0];
  let pieza=null,retorno=null,vuelo=null,puestos=[-1,-1],reloj=0,rebote={v:1},impacto=0,animo=0;
  const ronda=()=>D.rondas[r], pulso=()=>J.calm?0:Math.sin(J.t*5)*2;
  const texto=(c,s,x,y,w)=>DIB.texto(c,s,x,y,{t:13,peso:700,ancho:w||100});
  function inicia(n){
    r=n;fase='escucha';oidos=[false,false];sujeto=-1;tiempo=0;espera=[0,0];
    puestos=[-1,-1];pieza=null;retorno=null;vuelo=null;reloj=0;impacto=0;animo=0;
    J.meta(r,D.rondas.length);J.decir(ronda().dice);
  }
  function golpe(s,x,y){
    J.sfx('tense');J.error(s,x,y);animo=1;J.anima(rebote,{v:1},.4,'rebote');
  }
  function acierto(s,x,y){
    J.sfx('stamp');J.logro(s,x,y);animo=0;impacto=1;
    J.anima(rebote,{v:1},.4,'rebote');
  }
  function devuelve(){
    if(!pieza)return;
    const p=pieza;pieza=null;retorno=p;
    J.anima(p,{x:IN[p.i],y:350},.42,'rebote',()=>{if(retorno===p)retorno=null});
  }
  function pasa(){
    fase='simula';reloj=0;J.sfx('warm');J.decir(T.simula);
  }
  function fondo(c){
    c.fillStyle=DIB.grad(c,0,0,0,400,'#d9edff','#fef1d9','#d7a77b');c.fillRect(0,0,328,400);
    DIB.caja(c,14,28,300,164,15,'#fbe8ce','#d7b590',3);
    DIB.caja(c,25,49,67,83,6,'#a9d6ee','#fff9ed',5);
    DIB.poli(c,[[29,115],[44,92],[57,105],[71,79],[88,107],[88,129],[29,129]],'#8fb8a5');
    DIB.linea(c,[[58,50],[58,130]],'#fff9ed',4);
    DIB.caja(c,243,49,61,80,5,'#f4ce91','#cda67b',3);
    for(let i=0;i<4;i++)DIB.linea(c,[[251,61+i*15],[296,61+i*15]],'#ba815f',2);
    DIB.caja(c,102,49,124,67,7,'#fffaf0','#d2ac80',3);
    DIB.linea(c,[[111,59],[217,59]],'#e7caa3',3);
    for(let i=0;i<6;i++){
      const x=18+i*53,dy=Math.sin(J.t*(J.calm?.5:1.6)+i)*2;
      DIB.poli(c,[[x,39],[x+20,39],[x+10,49+dy]],i%2?'#fff2d0':'#e97c6b');
    }
    for(let i=0;i<7;i++) DIB.persona(c,22+i*47,185,{esc:.42,piel:i%4,peinado:i%4,ropa:['#e89b67','#75aaa9','#b699c9'][i%3],t:J.t+i});
    DIB.poli(c,[[0,192],[328,192],[328,400],[0,400]],'#d8a47b');
    DIB.poli(c,[[0,214],[328,214],[328,400],[0,400]],DIB.grad(c,0,214,0,400,'#eac29b','#ba805d'));
    for(let i=0;i<5;i++)DIB.linea(c,[[0,237+i*39],[328,237+i*39]],'#bf8e70',1);
  }
  function balanza(c){
    const inclinacion=(oidos[0]?1:0)-(oidos[1]?1:0),a=inclinacion*.13+Math.sin(J.t*2)*.015;
    c.save();c.translate(164,208);c.rotate(a);
    DIB.linea(c,[[-39,0],[39,0]],'#91673f',6);DIB.circ(c,0,0,6,'#ffca52');
    for(const s of [-1,1]){
      DIB.linea(c,[[s*33,0],[s*33,17]],'#a4784e',2);
      DIB.elipse(c,s*33,19,15,4,'#e3a84d');
    }
    c.restore();DIB.linea(c,[[164,208],[164,235]],'#91673f',5);
    DIB.elipse(c,164,235,18,4,'#91673f');
  }
  function personas(c){
    const calma=J.calm?.25:1,habla=fase==='escucha'&&sujeto>=0;
    [0,1].forEach(i=>{
      const x=i?278:50,imp=espera[i]>3&&!oidos[i],activo=habla&&sujeto===i;
      DIB.persona(c,x,229,{esc:1.08,piel:i?2:1,pelo:i?0:1,peinado:i?2:3,
        ropa:i?'#df7d60':'#3c83bc',pant:'#344b6b',t:J.t*calma+i,mira:i?-1:1,
        cara:animo?'sorpresa':activo?'habla':imp?'duda':oidos[i]?'feliz':'serio',
        brazoI:activo?95:imp?55:18,brazoD:activo?80:imp?70:18});
      if(fase==='escucha'&&!oidos[i]){
        DIB.circ(c,x,168,32+pulso(),null,'#ffffffaa',3);
        if(activo){c.beginPath();c.arc(x,168,35,-Math.PI/2,-Math.PI/2+Math.min(1,tiempo/1.5)*6.28);
          c.strokeStyle='#328b77';c.lineWidth=5;c.stroke()}
      }
    });
    DIB.persona(c,164,246,{esc:.96,piel:3,peinado:1,ropa:'#6e5ba8',t:J.t*calma,
      cara:animo?'sorpresa':fase==='simula'?'feliz':'serio',mira:sujeto===0?-1:sujeto===1?1:0,
      brazoI:fase==='simula'?110:30,brazoD:fase==='simula'?110:30});
    DIB.sombra(c,164,253,70,.18);
    DIB.ficha(c,104,235,120,23,6,'#d99e60','#96623e');
    balanza(c);
  }
  function cancha(c){
    DIB.sombra(c,164,316,142,.18);
    DIB.ficha(c,17,225,294,96,16,'#458a7c','#285e58');
    DIB.caja(c,27,235,274,76,8,'#6bad91','#d8f4d8',2);
    DIB.linea(c,[[118,235],[118,311]],'#d8f4d8',2);
    DIB.linea(c,[[210,235],[210,311]],'#d8f4d8',2);
    DIB.circ(c,164,273,20,null,'#d8f4d8',2);
    X.forEach((x,i)=>{
      DIB.circ(c,x,245,8,i===2?'#485b87':'#f9ce61');
      if(i===2)DIB.circ(c,x+3,242,7,'#6bad91');
      texto(c,i===2?T.noche:T.tarde,x,305,80);
    });
    puestos.forEach((v,i)=>{if(v>=0)bloque(c,X[v],Y,i,true)});
    if(fase==='simula'){
      const k=Math.min(2,Math.floor(reloj/1.3)),x=X[k];
      DIB.circ(c,x,273,32,'#ffffff44','#fff9',2);
      if(k===2){DIB.circ(c,x,258,11,'#f8e8a8');DIB.circ(c,x+5,254,9,'#6bad91');
        DIB.texto(c,T.ruido,x,285,{t:12,peso:800,color:'#344b6b'});
      }else for(let i=0;i<3;i++){
        const dx=(i-1)*17,dy=J.calm?0:Math.sin(reloj*8+i)*3;
        DIB.circ(c,x+dx,266+dy,6,['#ffce73','#83cce0','#df7d60'][i],'#fff',1);
        DIB.linea(c,[[x+dx-5,277+dy],[x+dx,270+dy],[x+dx+5,277+dy]],'#305e62',3);
      }
    }
  }
  function bloque(c,x,y,i,colocado){
    const k=colocado?1:1+pulso()*.012;c.save();c.translate(x,y);c.scale(k,k);
    DIB.ficha(c,-40,-20,80,40,12,i?'#ffce73':'#83cce0',i?'#b98242':'#458eaa');
    DIB.circ(c,-28,0,6,i?'#a35c48':'#397ca8');
    if(i)DIB.linea(c,[[-31,0],[-25,0]],'#fff',2);
    else DIB.linea(c,[[-30,0],[-26,0]],'#fff',2);
    DIB.texto(c,ronda().turnos[i],7,0,{t:13,ancho:59});c.restore();
  }
  function carta(c,x,y,i){
    c.save();c.translate(x,y);c.rotate(i?-.04:.04);DIB.ficha(c,-62,-23,124,46,10,'#fff8e7','#caaa80');
    DIB.caja(c,-54,-14,19,27,3,i?'#e6b4a0':'#a8d5df');
    DIB.linea(c,[[-50,-8],[-39,-8]],'#ffffff',2);
    DIB.texto(c,ronda().pruebas[i],14,0,{t:13,ancho:84});c.restore();
  }
  function dibujo(c){
    fondo(c);personas(c);
    const q=ronda();
    if(fase==='escucha'){
      const i=sujeto>=0?sujeto:!oidos[0]?0:1;
      DIB.globo(c,q.hablan[i],164,75,198,i?278:50,143);
      DIB.caja(c,42,285,244,61,17,'#fffaf0');texto(c,T.escucha,164,305,218);
      DIB.linea(c,[[89,329],[239,329]],'#d6dfdc',7);
      DIB.linea(c,[[89,329],[89+150*(oidos.filter(Boolean).length/2),329]],'#4eac8d',7);
    }else if(fase==='prueba'||fase==='vuelo'){
      DIB.globo(c,q.frase,164,75,220,164,130,{f:'#fff8e7'});
      DIB.linea(c,[[104,91],[224,91]],'#e9a337',3);
      DIB.caja(c,34,270,260,39,14,'#fffaf0');texto(c,T.prueba,164,290,238);
      for(let i=0;i<2;i++)if((!pieza||pieza.i!==i)&&(!retorno||retorno.i!==i)&&(!vuelo||vuelo.i!==i))carta(c,IN[i],344,i);
      if(retorno)carta(c,retorno.x,retorno.y,retorno.i);
      if(pieza){DIB.linea(c,[[IN[pieza.i],344],[pieza.x, pieza.y]],'#ffffffbb',3,[6,6]);
        carta(c,pieza.x,pieza.y,pieza.i)}
      if(vuelo){const f=Math.min(1,vuelo.t/.65),x=vuelo.x+(164-vuelo.x)*f,y=vuelo.y+(75-vuelo.y)*f-55*Math.sin(Math.PI*f);carta(c,x,y,vuelo.i)}
    }else{
      cancha(c);
      DIB.caja(c,40,32,248,34,13,'#fffaf0');
      texto(c,fase==='simula'?T.simula:T.horario,164,49,230);
      if(fase==='horario'){
        for(let i=0;i<2;i++)if(puestos[i]<0&&(!pieza||pieza.i!==i)&&(!retorno||retorno.i!==i))bloque(c,IN[i],350,i,false);
        if(retorno)bloque(c,retorno.x,retorno.y,retorno.i,false);
        if(pieza)bloque(c,pieza.x,pieza.y,pieza.i,false);
      }
    }
    if(impacto>0&&fase==='horario')DIB.estrella(c,164,120,12+impacto*25,'#ffe888','#fff',2);
  }
  inicia(0);
  return {
    paso(dt){
      impacto=Math.max(0,impacto-dt);animo=Math.max(0,animo-dt);
      if(fase==='escucha'){
        for(let i=0;i<2;i++)if(!oidos[i]&&sujeto!==i)espera[i]+=dt;
        if(sujeto>=0&&!oidos[sujeto]){
          tiempo+=dt;if(tiempo>=1.5){oidos[sujeto]=true;espera[sujeto]=0;
            acierto(T.oido,sujeto?278:50,145);sujeto=-1;tiempo=0;
            if(oidos.every(Boolean)){fase='prueba';J.sfx('clue');J.decir(T.prueba)}
          }
        }
      }else if(fase==='simula'){
        reloj+=dt;if(reloj>3.8){fase='fin';acierto(T.listo,164,220);
          J.anima(rebote,{v:1},.5,'rebote',()=>{
            if(r+1<D.rondas.length)inicia(r+1);else{J.meta(D.rondas.length,D.rondas.length);J.ganar()}
          });
        }
      }else if(fase==='vuelo'&&vuelo){
        vuelo.t+=dt;if(vuelo.t>=.65){vuelo=null;impacto=1;J.lento(.45);J.particulas(164,105,{n:20,forma:'chispa',colores:['#ffe888','#fff','#f6ad42']});
          acierto('¡Bien!',164,195);fase='horario';J.sfx('clue');J.decir(T.horario)}
      }
    },
    dibuja:dibujo,
    abajo(x,y){
      if(fase==='escucha'){
        const i=x<110?0:x>218?1:-1;
        if(i>=0&&y>125&&y<225&&!oidos[i]){sujeto=i;tiempo=0;J.sfx('pop')}
      }else if(fase==='prueba'||fase==='horario'){
        for(let i=0;i<2;i++){
          if(fase==='horario'&&puestos[i]>=0)continue;
          if(Math.abs(x-IN[i])<65&&Math.abs(y-350)<32){
            if(retorno&&retorno.i===i)retorno=null;pieza={i,x,y};rebote.v=.85;J.sfx('pop');break;
          }
        }
      }
    },
    mueve(x,y){if(pieza){pieza.x=x;pieza.y=y}},
    arriba(x,y){
      if(sujeto>=0){sujeto=-1;tiempo=0;return}
      if(!pieza)return;
      const i=pieza.i;
      if(fase==='prueba'){
        if(y<120&&x>45&&x<283){
          if(i===ronda().buena){vuelo={i,x:IN[i],y:344,t:0};pieza=null;fase='vuelo'}
          else{golpe(T.errorPrueba,x,y);devuelve()}
        }else{golpe(T.errorSuelta,x,y);devuelve()}
      }else if(fase==='horario'){
        const k=X.reduce((a,v,j)=>Math.abs(v-x)<Math.abs(X[a]-x)?j:a,0);
        if(Math.abs(X[k]-x)>(J.calm?48:42)||Math.abs(y-Y)>(J.calm?48:42)){
          golpe(T.errorSuelta,x,y);devuelve();return;
        }
        if(puestos.includes(k)){golpe(T.errorChoque,x,y);devuelve();return}
        if(k===2&&i===0){golpe(T.errorNoche,x,y);devuelve();return}
        puestos[i]=k;pieza=null;acierto('¡Bien!',X[k],210);
        if(puestos.every(v=>v>=0))pasa();
      }
    },
    pista(){
      if(fase==='escucha'){
        const i=oidos[0]?1:0;return {t:'manten',x:i?278:50,y:168,seg:1.8};
      }
      if(fase==='prueba'){
        const i=ronda().buena;return {t:'arrastra',puntos:[[IN[i],344],[164,200],[164,75]],seg:1};
      }
      if(fase==='horario'){
        const i=puestos[0]<0?0:1,k=[0,1,2].find(v=>!puestos.includes(v)&&(i!==0||v!==2));
        return {t:'arrastra',puntos:[[IN[i],350],[IN[i],315],[X[k],Y]],seg:1};
      }
      return null;
    }
  };
});
