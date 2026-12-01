registrarJuego('feria',(J,D)=>{
  const colores=['#ed6755','#e8aa30','#6b80d5','#2fa789'];
  const guia=[[0,1],[3,2],[0,3],[3,1]], COL=4,FIL=4;
  const xy=(c,f)=>[64+c*66,128+f*60];
  const distancia=(x,y,a,b)=>Math.hypot(x-a,y-b);
  let ronda=0,puestos=[],gente=[],tomado=null,estado='arma',rotulo='',tiempo=0,pausa=0,espera=0;
  const R=()=>D.rondas[ronda];
  const completo=()=>puestos.every(p=>p.col!==null);
  const lleno=()=>puestos.every(p=>p.ventas>=2);
  function decir(s){if(rotulo!==s){rotulo=s;J.decir(s)}}
  function iniciar(n){
    ronda=n;estado='arma';tiempo=0;espera=0;tomado=null;
    puestos=Array.from({length:R().puestos},(_,i)=>({id:i,col:null,fila:null,x:43+i*80,y:382,ventas:0,brillo:0}));
    gente=Array.from({length:8},(_,i)=>({id:i,x:144+(i%2)*40,y:90+Math.floor(i/2)*61+(i%2)*30,objetivo:i%R().puestos,espera:0,moneda:0,ya:false}));
    J.meta(n,D.rondas.length);decir('Ubica los puestos separados');
  }
  function calidad(p){
    if(p.col===null)return 0;
    const esquina=(p.col===0||p.col===3)&&(p.fila===0||p.fila===3);
    const vecinos=puestos.filter(q=>q!==p&&q.col!==null&&Math.abs(q.col-p.col)+Math.abs(q.fila-p.fila)===1).length;
    return Math.max(.2,1-(esquina?.45:0)-vecinos*.35);
  }
  function paso(dt){
    tiempo+=dt;
    puestos.forEach(p=>p.brillo=Math.max(0,p.brillo-dt));
    if(estado==='celebra'){
      pausa-=dt;if(pausa<=0){if(ronda+1<D.rondas.length)iniciar(ronda+1);else{estado='fin';J.meta(D.rondas.length,D.rondas.length);J.ganar()}}return;
    }
    if(estado!=='arma')return;
    if(completo()&&!tomado){
      espera+=dt;
      if(lleno()){estado='celebra';pausa=1.5;decir('¡La feria florece!');J.logro('¡Qué alegría!',164,210);J.sfx('warm');return}
      if(espera>5&&puestos.some(p=>p.ventas<2&&calidad(p)<.7))decir('Esquinas y vecinos venden menos');
    }
    for(const a of gente){
      a.moneda=Math.max(0,a.moneda-dt);
      if(a.espera>0){
        a.espera-=dt;
        if(a.espera<=0){const p=puestos[a.objetivo];if(p&&p.col!==null&&p.ventas<2){p.ventas++;p.brillo=1;a.moneda=.8;J.sfx('clue');J.particulas(p.x,p.y-20,{n:5,colores:['#ffc53d','#fff1b0'],fuerza:35,vida:.6})}a.ya=true}
        continue;
      }
      const anterior=a.y;a.y+=(J.calm?37:43)*dt;
      const p=puestos[a.objetivo];
      if(completo()&&!tomado&&!a.ya&&p&&p.ventas<2&&anterior<p.y&&a.y>=p.y){
        a.y=p.y;a.espera=.55+(1-calidad(p))*5;
      }
      if(a.y>344){a.y=83-(a.id%2)*12;a.ya=false;a.objetivo=(a.objetivo+1)%puestos.length}
    }
  }
  function abajo(x,y){
    if(estado!=='arma')return;
    const p=puestos.slice().reverse().find(q=>distancia(x,y,q.x,q.y-20)<35);
    if(!p)return;tomado={p,x,y,ox:p.x,oy:p.y,movio:false};J.sfx('pop');
  }
  function mueve(x,y){if(!tomado)return;if(distancia(x,y,tomado.x,tomado.y)>7)tomado.movio=true;if(tomado.movio){tomado.p.x=x;tomado.p.y=y+20}}
  function arriba(x,y){
    if(!tomado)return;const t=tomado,p=t.p;tomado=null;
    if(!t.movio){p.x=t.ox;p.y=t.oy;decir('Arrastra un puesto');return}
    let destino=null,mejor=33;
    for(let f=0;f<FIL;f++)for(let c=0;c<COL;c++){const q=xy(c,f),d=distancia(x,y+20,q[0],q[1]);if(d<mejor){mejor=d;destino=[c,f]}}
    if(!destino||puestos.some(q=>q!==p&&q.col===destino[0]&&q.fila===destino[1])){
      p.x=t.ox;p.y=t.oy;decir('Busca un espacio libre');J.error(null,x,y);J.sfx('tense');return;
    }
    [p.col,p.fila]=destino;[p.x,p.y]=xy(...destino);espera=0;
    J.sfx('stamp');J.particulas(p.x,p.y-15,{n:7,fuerza:35,vida:.5});
    if(!completo())decir('Ubica los puestos separados');
    else if(puestos.some(q=>calidad(q)<.7))decir('Esquinas y vecinos venden menos');
    else decir('Observa quién compra');
  }
  function pista(){
    if(estado!=='arma'||tomado)return null;
    let p=puestos.find(q=>q.col===null);
    if(!p&&puestos.some(q=>q.ventas<2&&calidad(q)<.7))p=puestos.find(q=>q.col!==guia[q.id][0]||q.fila!==guia[q.id][1]);
    if(!p)return null;
    let destino=guia[p.id],ocupante=puestos.find(q=>q!==p&&q.col===destino[0]&&q.fila===destino[1]);
    if(ocupante){
      const libre=guia.find(([c,f])=>!puestos.some(q=>q.col===c&&q.fila===f));
      if(libre){p=ocupante;destino=libre}else{
        for(let f=0;f<FIL&&!libre;f++)for(let c=0;c<COL;c++)if(!puestos.some(q=>q.col===c&&q.fila===f)){destino=[c,f];p=ocupante;break}
      }
    }
    const q=xy(...destino);return {t:'arrastra',puntos:[[p.x,p.y-20],[q[0],q[1]-20]],seg:.6};
  }
  function icono(c,t,x,y,s){
    c.save();c.translate(x,y);c.scale(s,s);
    if(t===0){DIB.circ(c,0,2,7,'#f26a4b');DIB.linea(c,[[0,-4],[2,-9],[6,-10]],'#4d8c53',2);DIB.elipse(c,-2,0,2,3,'#ffad83')}
    else if(t===1){DIB.caja(c,-8,-5,16,12,5,'#d9984c');DIB.caja(c,-7,-7,14,9,5,'#f8c76f');DIB.linea(c,[[-3,-5],[-4,-1]],'#d18e43',1.5)}
    else{DIB.poli(c,[[-6,-7],[6,-7],[4,7],[-4,7]],'#f5a742');DIB.linea(c,[[0,-7],[2,-12],[6,-12]],'#46a788',2);DIB.linea(c,[[-4,-4],[4,-4]],'#fff6d5',2)}
    c.restore();
  }
  function fondo(c){
    c.fillStyle=DIB.grad(c,0,0,0,400,R().lluvia?'#a4c9df':'#9edce6','#f7e6c6','#cda276');c.fillRect(0,0,328,400);
    DIB.poli(c,[[0,65],[38,43],[77,68],[120,46],[170,66],[220,43],[272,65],[310,44],[328,55],[328,105],[0,105]],'#8eb49e');
    DIB.caja(c,0,76,328,280,0,'#b58b6a');
    for(let lado=0;lado<2;lado++)for(let i=0;i<4;i++){
      const x=lado?290:0,y=78+i*66;DIB.caja(c,x,y,38,62,3,['#eabf8d','#e2a987','#e7cc9a','#c8d7be'][i]);
      DIB.poli(c,[[x-3,y+5],[x+19,y-8],[x+41,y+5]],'#bd7158');DIB.caja(c,x+11,y+19,16,20,2,'#6e9caa');DIB.linea(c,[[x+19,y+19],[x+19,y+39]],'#f8e2c5',2);
    }
    DIB.caja(c,35,73,258,278,0,'#d3b594');
    for(let f=0;f<9;f++)for(let k=0;k<5;k++){
      const x=39+k*53+(f%2)*25,y=78+f*31;
      DIB.caja(c,x,y,47,25,7,(f+k)%2?'#e6cfad':'#dbc3a1','#c7a885',1);
      DIB.linea(c,[[x+6,y+4],[x+30,y+4]],'#f4e3c8',1);
    }
    DIB.linea(c,[[15,65],[100,78],[190,69],[313,63]],'#8e624b',1.5);
    for(let i=0;i<14;i++){const x=20+i*22,y=66+Math.sin(i*.38)*8;DIB.poli(c,[[x,y],[x+12,y+1],[x+6,y+12]],colores[i%4])}
    DIB.caja(c,0,350,328,50,0,'#9d7057');DIB.caja(c,8,353,312,42,10,'#e8c99f','#8e6046',2);
    if(R().lluvia)for(let i=0;i<18;i++){const x=i*19,y=75+(i*37+tiempo*35)%270;DIB.linea(c,[[x,y],[x-3,y+8]],'#ffffff99',1.5)}
  }
  function puesto(c,p){
    c.save();c.translate(p.x,p.y);DIB.sombra(c,0,2,30,.25);
    DIB.linea(c,[[-24,-2],[-24,-43]],'#70462e',4);DIB.linea(c,[[24,-2],[24,-43]],'#70462e',4);
    DIB.persona(c,0,-4,{esc:.36,piel:p.id,pelo:p.id,peinado:p.id,ropa:'#f4c773',t:tiempo,brazoD:105+Math.sin(tiempo*4+p.id)*25});
    DIB.poli(c,[[-29,-45],[-19,-57],[19,-57],[29,-45],[25,-38],[-25,-38]],colores[p.id]);
    DIB.poli(c,[[-15,-45],[-10,-57],[0,-57],[-2,-38],[-12,-38]],'#fff5df');DIB.poli(c,[[9,-57],[18,-57],[27,-45],[23,-38],[14,-38]],'#fff5df');
    DIB.caja(c,-28,-18,56,19,3,'#9d5739');DIB.caja(c,-28,-20,56,7,3,'#df9960');
    icono(c,p.id%3,-12,-24,.7);icono(c,p.id%3,2,-24,.7);icono(c,p.id%3,16,-24,.7);
    if(p.col!==null){DIB.caja(c,-22,3,44,5,3,'#fff6df');DIB.caja(c,-20,4,40*p.ventas/2,3,2,'#2ca76e');
      if(calidad(p)<.7&&p.ventas<2){DIB.circ(c,23,-54,8,'#efaa37','#fff',1.5);DIB.texto(c,'!',23,-54,{t:12,color:'#fff'})}}
    if(p.brillo>0){DIB.circ(c,0,-66-p.brillo*12,7,'#ffd45b','#ba7c21',2);DIB.linea(c,[[0,-70-p.brillo*12],[0,-63-p.brillo*12]],'#fff4bd',2)}
    c.restore();
  }
  function visitante(c,a){
    DIB.persona(c,a.x,a.y,{esc:.55,piel:a.id%4,pelo:a.id%4,peinado:a.id%5,ropa:['#e86158','#547dd0','#53a589','#e3a93e'][a.id%4],t:tiempo+a.id,cara:a.espera>0?'feliz':'serio',brazoD:a.espera>0?80:15,paso:a.espera>0?0:tiempo*7+a.id});
    const bx=a.x+(a.id%2?13:-13),by=a.y-58;
    DIB.poli(c,[[bx-3,by+8],[bx+5,by+8],[a.x,by+15]],'#fff');DIB.circ(c,bx,by,12,'#fff','#e9d7b8',1);icono(c,a.objetivo%3,bx,by,.8);
    if(a.moneda>0){const y=a.y-70-Math.sin((1-a.moneda/.8)*Math.PI)*20;DIB.circ(c,a.x,y,7,'#ffc53d','#b57a21',2);DIB.linea(c,[[a.x,y-3],[a.x,y+3]],'#fff3b2',2)}
  }
  function dibuja(c){
    fondo(c);
    if(!completo())for(let f=0;f<FIL;f++)for(let x=0;x<COL;x++)if(!puestos.some(p=>p.col===x&&p.fila===f)){const q=xy(x,f);DIB.elipse(c,q[0],q[1]-5,24,8,'#ffffff88')}
    const objetos=[...puestos.map(p=>({y:p.y,p})),...gente.map(a=>({y:a.y,a}))];
    objetos.sort((a,b)=>a.y-b.y).forEach(o=>o.p?puesto(c,o.p):visitante(c,o.a));
    if(tomado)puesto(c,tomado.p);
    DIB.caja(c,29,31,270,27,14,'#fffffff2');DIB.texto(c,rotulo,164,44,{t:13,peso:800});
  }
  iniciar(0);return {paso,dibuja,abajo,mueve,arriba,pista};
});
