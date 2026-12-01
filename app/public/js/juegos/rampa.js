/* Una rampa editable; la silla responde a cada tramo y al descanso. */
registrarJuego('rampa',(J,D)=>{
  const X=[42,101,160,219,278], base=[280,239,275,229,220];
  let r=0,P=[],piezas=[],agarre=null,estado='arma',silla={},salto={v:0},msg='',aviso=0,corregir=false;
  const q=()=>D.rondas[r], txt=D.textos;
  const limita=(n,a,b)=>Math.max(a,Math.min(b,n));
  const pieza=(id,x,y,tx,ty)=>({id,x,y,ox:x,oy:y,tx,ty,puesta:false,esc:1});
  function iniciar(k){
    r=k; P=X.map((x,i)=>({x,y:base[i],dest:i>0&&i<4?q().objetivo[i-1]:base[i]}));
    P[4].y=220; piezas=[pieza('baranda',38,365,160,198)];
    if(q().descanso)piezas.push(pieza('descanso',101,365,190,250));
    if(q().antideslizante)piezas.push(pieza('agarre',164,365,110,258));
    silla={x:42,y:280,v:0,fatiga:0,rueda:0,cara:'feliz'};
    estado='arma'; agarre=null; corregir=false; msg=q().dice; aviso=3; J.meta(r,D.rondas.length); J.decir(msg);
  }
  function puesto(id){return piezas.some(p=>p.id===id&&p.puesta)}
  function altura(x){
    let i=limita(Math.floor((x-X[0])/59),0,3),a=P[i],b=P[i+1],t=limita((x-a.x)/(b.x-a.x),0,1);
    return {y:a.y+(b.y-a.y)*t,pend:(a.y-b.y)/(b.x-a.x),i};
  }
  function mostrar(s){msg=s;aviso=3;J.decir(s)}
  function error(s){
    estado='retrocede'; corregir=true; silla.cara='feliz'; silla.v=0; J.sfx('tense'); J.error(s,silla.x,silla.y-35); mostrar(s);
  }
  function prueba(){
    estado='prueba'; silla.x=42;silla.y=280;silla.v=0;silla.fatiga=0;silla.cara='serio';
    J.sfx('warm'); mostrar(txt.prueba);
    if(!puesto('baranda'))error(txt.barandaFalta);
  }
  function triunfo(){
    estado='celebra'; silla.cara='feliz'; mostrar(txt.meta); J.sfx('stamp'); J.logro(txt.subio,170,170);
    J.anima(salto,{v:1},.28,'salida',()=>J.anima(salto,{v:0},.35,'rebote'));
    J.despues(1.4,()=>{if(r< D.rondas.length-1)iniciar(r+1);else{J.meta(D.rondas.length,D.rondas.length);J.ganar()}});
  }
  function fondo(c,t){
    c.fillStyle=DIB.grad(c,0,0,0,400,'#8ed7f4','#e9f7ed','#efd8a8'); c.fillRect(0,0,328,400);
    DIB.circ(c,42,62,23,'#fff1b2');
    for(let i=0;i<3;i++){
      let x=((i*137+t*(J.calm?1:4))%430)-45,y=63+i*22;
      DIB.elipse(c,x,y,30,9,'#ffffffbb'); DIB.elipse(c,x+13,y-6,16,9,'#ffffffbb');
    }
    DIB.poli(c,[[0,165],[58,100],[106,151],[162,94],[219,156],[272,108],[328,160],[328,210],[0,210]],'#bad4cc');
    DIB.poli(c,[[50,110],[58,100],[68,113],[60,110]],'#fff');
    DIB.caja(c,176,103,141,145,5,'#e8b981'); DIB.caja(c,184,111,125,130,3,'#ffe1ab');
    DIB.caja(c,242,135,51,103,4,'#704f49'); DIB.caja(c,248,141,39,95,3,'#a97551');
    DIB.circ(c,280,190,3,'#ffe287'); DIB.caja(c,196,125,34,37,3,'#6d9fb5');
    DIB.linea(c,[[213,125],[213,162],[196,143],[230,143]],'#f5ead5',3);
    DIB.poli(c,[[170,104],[247,78],[323,104]],'#bb6a57');
    DIB.linea(c,[[176,105],[247,81],[318,105]],'#8b4b42',5);
    DIB.caja(c,7,187,314,160,4,'#d9c49f');
    for(let i=0;i<4;i++)DIB.linea(c,[[0,296+i*17],[328,296+i*17]],'#c8b18f',1);
    for(let i=0;i<5;i++)DIB.linea(c,[[15+i*75,296],[42+i*75,364]],'#c8b18f',1);
    DIB.caja(c,13,136,13,111,6,'#946a47');
    for(let i=0;i<5;i++)DIB.circ(c,19+Math.sin(t*(J.calm?.4:1.1)+i)*2+(i-2)*9,133-(i%2)*10,19,'#579e6d');
    DIB.circ(c,12,127,8,'#78bc80'); DIB.circ(c,34,117,9,'#78bc80');
    for(let i=0;i<3;i++){
      DIB.caja(c,225+i*19,264-i*14,96-i*19,14,2,'#b3947c');
      DIB.linea(c,[[225+i*19,264-i*14],[319,264-i*14]],'#f8dfbd',3);
    }
    DIB.poli(c,[[0,325],[328,325],[328,400],[0,400]],'#718d7d');
    for(let i=0;i<14;i++){
      const x=i*25+10, h=5+(i%3)*3;
      DIB.linea(c,[[x,336],[x+Math.sin(t+i)*2,336-h]],'#b5d49e',2);
    }
    if(q().antideslizante){
      for(let i=0;i<13;i++){
        let x=10+i*25,y=75+((i*37+t*(J.calm?14:35))%120);
        DIB.linea(c,[[x,y],[x-3,y+8]],'#ffffffaa',2);
      }
    }
  }
  function perfil(c){
    const pts=P.map(p=>[p.x,p.y]);
    DIB.poli(c,pts.concat([[278,310],[42,310]]),'#ad8974');
    DIB.poli(c,pts.concat([[278,291],[42,300]]),'#d4b6a0');
    DIB.linea(c,pts.map(p=>[p[0],p[1]+7]),'#9b7768',13);
    DIB.linea(c,pts,'#f6dfbe',11); DIB.linea(c,pts.map(p=>[p[0],p[1]-2]),'#fff2d5',2);
    if(estado==='arma')for(let i=0;i<4;i++){
      const a=P[i],b=P[i+1],pend=(a.y-b.y)/59;
      const color=pend>.72?'#d74737':pend<-.05?'#cf7629':pend>.48?'#d38a1d':'#168663';
      DIB.linea(c,[[a.x,a.y],[b.x,b.y]],color,7);
      const x=(a.x+b.x)/2,y=(a.y+b.y)/2+16;
      DIB.circ(c,x,y,9,'#fff',color,2);
      DIB.texto(c,pend>.72?'!':pend<-.05?'↓':pend>.48?'↗':'✓',x,y,{t:12,color,peso:800});
    }
    for(let i=0;i<4;i++){
      let a=P[i],b=P[i+1];
      for(let j=1;j<4;j++){
        let t=j/4,x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t;
        DIB.linea(c,[[x-2,y+2],[x+3,y+4]],'#c5a58d',1);
      }
    }
    if(puesto('agarre'))for(let x=58;x<267;x+=9){let y=altura(x).y; DIB.linea(c,[[x,y-3],[x+3,y]],'#916750',2)}
    if(puesto('descanso')){
      let y=(P[2].y+P[3].y)/2;
      DIB.linea(c,[[160,y-4],[219,y-4]],'#8ac9b0',7);
      DIB.linea(c,[[165,y-5],[214,y-5]],'#e5fff2',2);
    }
    if(puesto('baranda')){
      for(let i=0;i<5;i++)DIB.linea(c,[[P[i].x,P[i].y-4],[P[i].x,P[i].y-38]],'#456f83',4);
      DIB.linea(c,P.map(p=>[p.x,p.y-38]),'#395e74',8);
      DIB.linea(c,P.map(p=>[p.x,p.y-40]),'#dbf5ff',2);
    }
  }
  function personaSilla(c,t){
    const a=altura(silla.x); c.save();c.translate(silla.x,a.y);c.rotate(-Math.atan(a.pend));
    DIB.sombra(c,0,3,26,.2);
    DIB.linea(c,[[-16,-40],[-16,-15],[10,-15],[20,-6]],'#385a77',5);
    DIB.caja(c,-14,-43,23,22,8,'#ee785b');
    DIB.linea(c,[[0,-23],[13,-22],[19,-10]],'#384d79',8);
    DIB.linea(c,[[18,-9],[25,-9]],'#25355c',5);
    DIB.circ(c,-3,-54,13,'#c98b5e');DIB.circ(c,-7,-65,7,'#1d1411');
    DIB.poli(c,[[-16,-57],[-14,-65],[1,-68],[8,-61],[7,-58]],'#1d1411');
    DIB.circ(c,2,-55,1.5,'#1d1411');
    if(silla.cara==='feliz')DIB.linea(c,[[0,-49],[3,-47],[7,-49]],'#743b35',2);
    else DIB.linea(c,[[1,-48],[6,-48]],'#743b35',2);
    const brazo=estado==='prueba'?Math.sin(t*10)*5:0;
    DIB.linea(c,[[-7,-37],[2,-28+brazo],[-1,-19]],'#c98b5e',5);
    DIB.circ(c,-6,-16,16,'#304c68','#d9e8ef',2);DIB.circ(c,-6,-16,11,'#e7f1f2','#6e8d9e',2);
    const a2=silla.rueda;DIB.linea(c,[[-6+Math.cos(a2)*9,-16+Math.sin(a2)*9],[-6-Math.cos(a2)*9,-16-Math.sin(a2)*9]],'#6e8d9e',2);
    DIB.circ(c,21,-5,5,'#385a77','#c9dce4',2);
    if(estado==='prueba'&&(a.pend>.3||silla.fatiga>1)){
      DIB.circ(c,12,-57+(t*12)%8,2.5,'#65cafa');
      DIB.linea(c,[[-29,-29],[-35,-29]],'#ffffffbb',2);
    }
    c.restore();
  }
  function dibujaPieza(c,p,x,y){
    c.save();c.translate(x,y);c.scale(p.esc,p.esc);
    DIB.sombra(c,0,16,29,.15);
    if(p.id==='baranda'){
      DIB.linea(c,[[-24,10],[-24,-10],[24,-10],[24,10]],'#3b7186',5);
      DIB.linea(c,[[-24,-12],[24,-12]],'#e1f8ff',2);
    }else if(p.id==='descanso'){
      DIB.ficha(c,-25,-9,50,18,5,'#73bea2'); DIB.linea(c,[[-18,-2],[18,-2]],'#e1fff0',2);
    }else{
      DIB.ficha(c,-25,-10,50,20,5,'#e9bc74');
      for(let i=-18;i<20;i+=8)DIB.linea(c,[[i,-5],[i+4,3]],'#875c42',2);
    }
    c.restore();
  }
  function destino(p){
    if(p.id==='baranda')return [160,altura(160).y-38];
    if(p.id==='descanso')return [190,(P[2].y+P[3].y)/2];
    return [110,altura(110).y];
  }
  iniciar(0);
  return {
    paso(dt){
      aviso=Math.max(0,aviso-dt);
      if(estado==='prueba'){
        const a=altura(silla.x),emp=limita(1-a.pend*1.1,.15,1);
        silla.v+=(32*emp-silla.v)*Math.min(1,dt*2);silla.x+=silla.v*dt;silla.rueda+=silla.v*dt/10;
        silla.fatiga+=Math.max(0,a.pend)*dt*(q().descanso?1.3:.4);
        if(puesto('descanso')&&a.i===2&&Math.abs(P[2].y-P[3].y)<8)silla.fatiga=Math.max(0,silla.fatiga-dt*2);
        silla.cara=a.pend>.48||silla.fatiga>2?'calor':'serio';
        if(a.pend>(J.calm?.82:.72))error(txt.pendiente);
        else if(q().antideslizante&&!puesto('agarre')&&silla.x>100)error(txt.resbala);
        else if(q().descanso&&silla.x>205&&(!puesto('descanso')||Math.abs(P[2].y-P[3].y)>8||silla.fatiga>2.8))error(txt.pausa);
        else if(silla.x>=278)triunfo();
      }else if(estado==='retrocede'){
        silla.v+=(28-silla.v)*Math.min(1,dt*2); silla.x=Math.max(42,silla.x-dt*silla.v); silla.rueda-=dt*silla.v/12;
        if(silla.x===42){estado='arma';silla.cara='feliz'}
      }
      silla.y=altura(silla.x).y;
    },
    abajo(x,y){
      if(estado!=='arma')return;
      if(x>=220&&x<=318&&y>=343&&y<=390){J.sfx('pop');prueba();return}
      let p=piezas.find(v=>!v.puesta&&Math.hypot(x-v.x,y-v.y)<30);
      if(p){agarre={tipo:'pieza',p};J.sfx('pop');return}
      let i=-1,d=26;
      P.slice(1,4).forEach((n,k)=>{let z=Math.hypot(x-n.x,y-n.y);if(z<d){d=z;i=k+1}});
      if(i>0){agarre={tipo:'punto',i};J.sfx('pop')}
    },
    mueve(x,y){
      if(!agarre)return;
      if(agarre.tipo==='punto')P[agarre.i].y=limita(y,205,292);
      else{agarre.p.x=limita(x,18,310);agarre.p.y=limita(y,40,382)}
    },
    arriba(x,y){
      if(!agarre)return;
      if(agarre.tipo==='punto'){
        J.sfx('clue');
      }else{
        let p=agarre.p,[dx,dy]=destino(p);
        if(Math.hypot(x-dx,y-dy)<(J.calm?48:38)){
          p.puesta=true;J.sfx('stamp');J.logro('',dx,dy);J.particulas(dx,dy,{n:8});
        }else{J.sfx('tense');mostrar(txt.sitio);J.anima(p,{x:p.ox,y:p.oy},.4,'rebote')}
      }
      agarre=null;
    },
    pista(){
      if(estado!=='arma')return null;
      const valido=P.slice(0,4).every((p,i)=>(p.y-P[i+1].y)/59<=.72) &&
        (!q().descanso||Math.abs(P[2].y-P[3].y)<8);
      if(!valido||corregir){
        let i=P.findIndex((p,k)=>k>0&&k<4&&Math.abs(p.y-p.dest)>3);
        if(i>0)return {t:'arrastra',puntos:[[P[i].x,P[i].y],[P[i].x,P[i].dest]],seg:.75};
        corregir=false;
      }
      let p=piezas.find(v=>!v.puesta);
      if(p)return {t:'arrastra',puntos:[[p.x,p.y],destino(p)],seg:.8};
      return {t:'toca',x:270,y:365};
    },
    dibuja(c){
      let t=J.t;fondo(c,t);
      DIB.persona(c,298,235-salto.v*9,{esc:.48,piel:1,peinado:4,ropa:'#5cae9b',t,mira:-1,
        cara:estado==='retrocede'?'duda':'feliz',brazoI:estado==='celebra'?150:20,brazoD:estado==='celebra'?150:20});
      perfil(c);personaSilla(c,t);
      if(estado==='arma')P.slice(1,4).forEach((p,i)=>{
        let pulso=J.calm?0:Math.sin(t*4+i)*2;
        DIB.circ(c,p.x,p.y,18+pulso,'#ffffffaa');DIB.circ(c,p.x,p.y,10,'#fff','#245b83',3);
        DIB.linea(c,[[p.x,p.y-5],[p.x,p.y+5]],'#245b83',2);
      });
      if(estado==='arma')piezas.filter(p=>!p.puesta&&agarre&&agarre.p===p).forEach(p=>{
        let d=destino(p);c.save();c.globalAlpha=.45;
        DIB.circ(c,d[0],d[1],18+Math.sin(t*4)*2,null,'#245b83',3);c.restore();
      });
      DIB.caja(c,9,31,310,48,14,'#ffffffed');
      DIB.texto(c,aviso>0||estado!=='arma'?msg:txt.puntos,164,55,{t:13,ancho:282,peso:700});
      DIB.caja(c,8,338,312,54,17,'#fff9ef');
      piezas.filter(p=>!p.puesta).forEach(p=>dibujaPieza(c,p,p.x,p.y));
      DIB.ficha(c,220,345,98,40,13,estado==='arma'?'#2869c7':'#9fb4c6');
      DIB.poli(c,[[230,357],[230,373],[240,365]],'#fff');
      DIB.texto(c,txt.probar,254,365,{t:13,color:'#fff',al:'left'});
    }
  };
});
