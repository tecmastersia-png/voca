/* SOBRAS: separar, combinar y saltear; los restos alimentan el huerto. */
registrarJuego('sobras',(J,D)=>{
  const T=D.textos, destinos=[64,164,264], baseY=177;
  let ronda=0, indice=0, fase='separa', pieza=null, mano=null, hoy=[], usados=[], abono=0;
  let reaccion=0, rebote={v:1}, sarten={y:310}, calor=0, ultimoY=0, trayecto=0, espera=0;
  let giro=0, receta='', brillo=0, segunda=null, descubiertos=[], saltos=[], pendientes=[], impulsos=0, direccion=0;
  const nivel=()=>D.rondas[ronda], info=id=>D.ingredientes[id];
  const acota=(v,a,b)=>Math.max(a,Math.min(b,v));
  const item=()=>pendientes[0];
  const nueva=()=>{
    pieza={x:ronda===2?112:164,y:baseY,id:item(),esc:1};
    segunda=ronda===2&&pendientes.length>1?{x:216,y:baseY,id:pendientes[1]}:null;
  };
  function iniciar(){
    fase='separa';indice=0;pendientes=nivel().piezas.slice();hoy=[];usados=[];calor=0;impulsos=0;direccion=0;sarten.y=310;reaccion=0;
    J.meta(ronda,D.rondas.length);J.decir(nivel().dice);nueva();
  }
  function acierto(x,y,msg){
    brillo=1;reaccion=1;J.sfx('stamp');J.logro(msg,164,112);
    J.anima(rebote,{v:1.15},.12,'salida',()=>J.anima(rebote,{v:1},.35,'rebote'));
  }
  function plato(){
    const a=usados.map(p=>p.id);
    if(a.includes('fruta')||a.includes('manchado'))return T.platos[3];
    if(a.includes('pan')&&a.includes('tomate'))return T.platos[2];
    if(a.includes('pan')&&a.includes('hoja'))return T.platos[1];
    return a.includes('hoja')&&a.includes('tomate')?T.platos[0]:T.platos[4];
  }
  function termina(){
    fase='celebra';receta=plato();descubiertos.push({nombre:receta,ids:usados.map(p=>p.id)});espera=2.4;J.sfx('warm');acierto(164,242,'¡Qué bien!');
    J.decir(receta);J.particulas(164,220,{n:22,colores:['#ffd05a','#ff9862','#81cd6b']});
  }
  function alimento(c,id,x,y,s){
    c.save();c.translate(x,y);c.scale(s,s);DIB.sombra(c,0,22,25,.17);
    if(id==='hoja'||id==='germinado'){
      DIB.poli(c,[[0,-25],[17,-19],[24,-4],[18,14],[0,24],[-18,14],[-24,-4],[-17,-19]],'#4baa62');
      DIB.poli(c,[[0,-22],[0,21],[-16,11],[-21,-5],[-15,-17]],'#87cf76');
      DIB.linea(c,[[0,-20],[0,20]],'#357e49',2.5);
      for(let i=-1;i<=1;i++)DIB.linea(c,[[0,i*10],[i%2?12:-12,i*10-6]],'#d1ed9c',1.8);
      if(id==='germinado'){DIB.linea(c,[[0,-20],[3,-34]],'#39874d',3);DIB.elipse(c,8,-32,8,4,'#74bc5e')}
    }else if(id==='pan'){
      DIB.caja(c,-25,-15,50,35,13,'#b96e32');DIB.caja(c,-23,-20,46,34,15,'#edb467');
      DIB.linea(c,[[-12,-15],[-5,-5]],'#fff0c7',3);DIB.linea(c,[[2,-17],[9,-7]],'#fff0c7',3);
      DIB.circ(c,-13,5,2,'#cc8845');DIB.circ(c,10,8,2,'#cc8845');
    }else if(id==='cascara'){
      DIB.poli(c,[[-25,-8],[-18,12],[0,22],[18,12],[25,-8],[14,1],[0,7],[-14,1]],'#edb438');
      DIB.linea(c,[[-25,-8],[-15,4],[0,10],[15,4],[25,-8]],'#fff0a2',4);
      DIB.linea(c,[[-17,12],[0,18],[16,11]],'#c6862b',2);
    }else{
      const fruta=id==='fruta'||id==='manchado';DIB.circ(c,0,0,23,fruta?'#f5b63e':'#e95b43');
      DIB.elipse(c,-7,-8,8,5,fruta?'#ffdf83':'#ff9e7f');
      DIB.poli(c,[[-13,-19],[-3,-19],[0,-27],[4,-19],[14,-18],[5,-13],[0,-16],[-6,-13]],'#39874d');
      DIB.linea(c,[[0,-20],[3,-28]],'#68543a',3);
      if(fruta)DIB.circ(c,10,8,2.5,'#d89135');
      if(id==='manchado'){DIB.circ(c,9,4,6,'#8d633d');DIB.circ(c,-3,11,3,'#a97840')}
    }
    c.restore();
  }
  function fondo(c){
    c.fillStyle=DIB.grad(c,0,0,0,400,'#b9e2dc','#fff2d6','#f3c695');c.fillRect(0,0,328,400);
    DIB.circ(c,266,72,31,'#fff0b4');
    DIB.caja(c,12,35,96,104,12,'#e7f4ed','#98bfb3',3);
    DIB.caja(c,19,42,82,88,7,'#a5d7cb');
    DIB.poli(c,[[20,114],[44,75],[58,91],[75,64],[101,104],[101,130],[20,130]],'#80bd9c');
    DIB.poli(c,[[20,123],[45,101],[63,112],[83,91],[101,110],[101,130],[20,130]],'#569a79');
    DIB.caja(c,113,38,98,97,11,'#f5fbf4','#95b8af',3);
    DIB.caja(c,119,45,86,52,6,'#d3eae0');DIB.caja(c,119,102,86,27,5,'#c1dcd1');
    DIB.linea(c,[[194,52],[194,77]],'#6d9b91',4);DIB.linea(c,[[194,107],[194,121]],'#6d9b91',3);
    DIB.caja(c,221,49,94,12,5,'#b56f4f');
    for(let i=0;i<3;i++){DIB.caja(c,229+i*26,31,17,18,4,['#f4cf82','#e58e6b','#99c99a'][i]);}
    DIB.poli(c,[[0,144],[328,144],[328,400],[0,400]],'#f5d7ac');
    DIB.caja(c,0,145,328,16,4,'#cb8b61');DIB.caja(c,0,153,328,7,3,'#a96849');
    DIB.persona(c,35,149,{esc:.59,piel:2,peinado:2,ropa:'#ed775d',delantal:'#fff1d9',t:J.t,
      mira:1,cara:reaccion<0?'duda':reaccion>0?'feliz':'habla',brazoD:reaccion?115:45});
    DIB.persona(c,292,149,{esc:.59,piel:1,peinado:3,ropa:'#4da690',delantal:'#fff1d9',t:J.t+.8,
      mira:-1,cara:reaccion<0?'sorpresa':'feliz',brazoI:reaccion>0?145:45});
    DIB.poli(c,[[0,355],[328,355],[328,400],[0,400]],'#d5a57e');
    for(let i=0;i<7;i++)DIB.linea(c,[[i*53,359],[i*53-14,400]],'#c3916f',1);
    DIB.caja(c,214,349,107,43,9,'#a76443');DIB.caja(c,218,349,99,12,5,'#795039');
    for(let i=0;i<5;i++){
      const x=227+i*19,h=7+Math.min(36,abono*10+i%2*4),v=Math.sin(J.t*(J.calm ? .5 : 1.4)+i)*2;
      DIB.linea(c,[[x,353],[x+v,353-h]],'#38864d',3);
      DIB.elipse(c,x-5+v,353-h,7+abono,4+abono*.5,'#71b95d');DIB.elipse(c,x+5+v,350-h,7+abono,4+abono*.5,'#4b9f56');
    }
    DIB.caja(c,8,361,190,29,8,'#be8060');
    for(let i=0;i<7;i++)DIB.linea(c,[[15+i*25,368],[26+i*25,368]],'#e8b28c',2);
  }
  function cinta(c){
    DIB.sombra(c,164,210,150,.15);DIB.caja(c,12,173,304,64,20,'#5f7671');
    DIB.caja(c,18,180,292,50,15,'#98aaa0');
    for(let i=0;i<10;i++){
      const x=28+(i*29+(J.t*(J.calm ? 6 : 15))%29)%270;
      DIB.linea(c,[[x,207],[x-8,226]],'#c7d3c2',2);
    }
  }
  function recipiente(c,i,x,y){
    const colores=['#e87853','#5b9ba3','#8caa58'],osc=['#b95139','#39757f','#5a813f'];
    DIB.sombra(c,x,y+36,43,.17);DIB.poli(c,[[x-38,y],[x+38,y],[x+30,y+34],[x-30,y+34]],colores[i]);
    DIB.elipse(c,x,y,39,10,osc[i]);DIB.elipse(c,x,y-2,32,6,'#344e42');
    DIB.caja(c,x-42,y+39,84,23,10,'#fff9e9');DIB.texto(c,[T.hoy,T.guardar,T.compost][i],x,y+50,{t:13});
    if(i===0){DIB.circ(c,x,y+18,7,'#fff2bb');DIB.linea(c,[[x,y+7],[x,y+1]],'#fff2bb',2)}
    if(i===1){DIB.linea(c,[[x,y+5],[x,y+27]],'#e5f7ff',2);DIB.linea(c,[[x-9,y+16],[x+9,y+16]],'#e5f7ff',2);}
    if(i===2){DIB.linea(c,[[x,y+27],[x,y+9],[x-8,y+5]],'#ecf3c7',3);DIB.elipse(c,x+6,y+10,7,4,'#ecf3c7')}
  }
  function pan(c){
    const y=sarten.y;DIB.sombra(c,164,335,94,.18);
    DIB.linea(c,[[219,y+1],[279,y-10]],'#78513d',15);DIB.linea(c,[[235,y-2],[279,y-10]],'#d9aa72',8);
    DIB.elipse(c,164,y+8,72,31,'#354954');DIB.elipse(c,164,y,73,28,'#263a44');
    DIB.elipse(c,164,y-5,63,21,'#657e7d');DIB.elipse(c,164,y-6,57,16,'#3d5250');
    usados.forEach((p,i)=>alimento(c,p.id,145+i*37,y-10-(saltos[i]?.h||0),.48));
    if(fase==='saltea'){
      c.save();c.globalAlpha=.5;for(let i=0;i<3;i++){
        const yy=y-31-(J.t*12+i*16)%35;DIB.linea(c,[[145+i*20,yy],[150+i*20,yy-10]],'#fff',3);
      }c.restore();
      DIB.circ(c,272,y-10,22+Math.sin(J.t*5)*(J.calm?1:3),null,'#fff5c7',3);
      DIB.linea(c,[[272,y-27],[272,y-44]],'#fff',3);DIB.poli(c,[[266,y-41],[272,y-49],[278,y-41]],'#fff');
      DIB.linea(c,[[272,y+9],[272,y+24]],'#fff',3);DIB.poli(c,[[266,y+21],[272,y+29],[278,y+21]],'#fff');
    }
  }
  function etiqueta(c,s,y){DIB.caja(c,34,y-13,260,26,12,'#fffaf0');DIB.texto(c,s,164,y,{t:13,peso:700,ancho:246});}
  iniciar();
  return {
    paso(dt){
      brillo=Math.max(0,brillo-dt);if(reaccion)reaccion+=(reaccion>0?-1:1)*Math.min(Math.abs(reaccion),dt*.6);
      saltos.forEach(p=>{p.v-=520*dt;p.h+=p.v*dt;if(p.h<0){p.h=0;p.v=0}});
      giro+=dt*(1+calor/80);if(fase==='celebra'){
        espera-=dt;if(espera<=0){if(++ronda<D.rondas.length)iniciar();else{fase='fin';J.meta(ronda,ronda);J.ganar()}}
      }
    },
    abajo(x,y){
      if(fase==='separa'&&pieza&&Math.hypot(x-pieza.x,y-pieza.y)<38){
        if(pieza.vuelta)pieza.vuelta.cancelar();mano={tipo:'pieza',p:pieza};J.sfx('pop');return
      }
      if(fase==='separa'&&segunda&&Math.hypot(x-segunda.x,y-segunda.y)<38){
        const p=pieza;pieza=segunda;segunda=p;mano={tipo:'pieza',p:pieza};J.sfx('pop');return;
      }
      if(fase==='combina'){
        const p=hoy.find(o=>!o.usado&&Math.hypot(x-o.x,y-o.y)<32);
        if(p){if(p.vuelta)p.vuelta.cancelar();mano={tipo:'comida',p};J.sfx('pop');return}
      }
      if(fase==='saltea'&&Math.hypot(x-272,y-(sarten.y-10))<38){
        mano={tipo:'sarten'};ultimoY=y;trayecto=0;J.sfx('pop');
      }
    },
    mueve(x,y){
      if(!mano)return;
      if(mano.tipo==='sarten'){
        const yy=acota(y,245,335);trayecto+=Math.abs(yy-ultimoY);ultimoY=yy;sarten.y=acota(yy+10,255,345);
        const delta=yy-(mano.anterior??yy);
        calor=acota(calor+Math.abs(delta)*.15,0,100);
        if(delta < -1&&direccion>=0){impulsos++;direccion=-1}else if(delta>1)direccion=1;
        if(delta < -2)saltos.forEach((p,i)=>{if(p.h<4)p.v=160+i*30+Math.min(80,-delta*5)});
        mano.anterior=yy;
      }else{mano.p.x=acota(x,25,303);mano.p.y=acota(y,45,368)}
    },
    arriba(x,y){
      if(!mano)return;const m=mano;mano=null;
      if(m.tipo==='sarten'){
        J.anima(sarten,{y:310},.4,'rebote');
        if(calor>=75&&impulsos>=2){termina();return}
        if(trayecto<35){J.error(T.mueve,250,285);J.sfx('tense');reaccion=-1}else{J.sfx('warm');J.decir(T.saltea)}
        return;
      }
      const p=m.p;
      if(m.tipo==='comida'){
        if(Math.hypot(x-164,y-sarten.y)<78){
          p.usado=true;usados.push(p);J.sfx('clue');J.particulas(164,280,{n:8});
          if(usados.length>=2){saltos=usados.map(()=>({h:0,v:0}));fase='saltea';J.decir(T.saltea)}
        }else{J.error(T.sarten,x,y);J.sfx('tense');reaccion=-1;p.vuelta=J.anima(p,{x:p.ox,y:p.oy},.4,'rebote')}
        return;
      }
      const k=destinos.findIndex(v=>Math.abs(x-v)<(J.calm?54:48)&&y>224&&y<337);
      if(k<0||!info(p.id).destinos.includes(k)){
        J.error(k<0?T.fuera:info(p.id).error,x,y);J.sfx('tense');reaccion=-1;
        p.vuelta=J.anima(p,{x:ronda===2?(segunda&&segunda.x<164?216:112):164,y:baseY},.4,'rebote');return;
      }
      if(k!==2)hoy.push({id:p.id,guardado:k===1});if(k===2)abono++;
      acierto(destinos[k],258,k===2?'¡Crece!':'¡Bien!');
      indice++;pendientes.splice(pendientes.indexOf(p.id),1);
      if(segunda){pieza=segunda;segunda=null;if(pendientes.length>1)segunda={x:pieza.x<164?216:112,y:baseY,id:pendientes.find(id=>id!==pieza.id)};}
      else if(pendientes.length)nueva();else{
        fase='combina';hoy.forEach((o,i)=>{o.x=o.ox=70+i*62;o.y=o.oy=198});J.decir(T.cocina);
      }
    },
    pista(){
      if(fase==='separa')return {t:'arrastra',puntos:[[pieza.x,pieza.y],[destinos[info(pieza.id).destinos[0]],265]],seg:.85};
      if(fase==='combina'){
        const p=hoy.find(o=>!o.usado);return p?{t:'arrastra',puntos:[[p.x,p.y],[164,302]],seg:.85}:null;
      }
      if(fase==='saltea')return {t:'arrastra',puntos:[[272,sarten.y-10],[272,250],[272,335],[272,250],[272,335],[272,250],[272,335]],seg:3.2};
      return null;
    },
    dibuja(c){
      fondo(c);
      if(fase==='separa'){
        cinta(c);destinos.forEach((x,i)=>recipiente(c,i,x,252));
        [pieza,segunda].filter(Boolean).forEach(p=>{DIB.circ(c,p.x,p.y,34,'#ffffffbb','#fff',3);alimento(c,p.id,p.x,p.y,1.28)});
        etiqueta(c,info(pieza.id).nombre,225);
      }else{
        pan(c);
        hoy.filter(p=>!p.usado).forEach(p=>{
          DIB.circ(c,p.x,p.y,29+(J.calm?1:2)*Math.sin(J.t*5+p.ox),'#ffffffbb','#fff',3);
          alimento(c,p.id,p.x,p.y,.9);if(p.guardado)DIB.circ(c,p.x+20,p.y-21,5,'#9bdbe7','#fff',2);
        });
        if(fase==='celebra'){
          DIB.caja(c,38,160,252,97,16,'#fffaf0','#e4cfa8',2);
          DIB.texto(c,'Carta descubierta',164,177,{t:14});
          descubiertos.forEach((p,i)=>{const x=82+i*82;DIB.elipse(c,x,215,30,17,'#d7e8df');DIB.elipse(c,x,212,25,13,'#fff');p.ids.forEach((id,j)=>alimento(c,id,x-9+j*18,210,.3));});
          DIB.texto(c,receta,164,244,{t:12,ancho:230});
        }else etiqueta(c,fase==='combina'?T.cocina:T.saltea,230);
        if(fase==='saltea'){
          DIB.caja(c,104,365,120,15,7,'#fff5dc');DIB.caja(c,107,368,114*calor/100,9,4,'#ed9555');
        }
      }
    }
  };
});
