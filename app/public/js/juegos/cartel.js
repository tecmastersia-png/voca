/* Señales: prepara el recorrido y observa cómo responde el grupo. */
registrarJuego('cartel',(J,D)=>{
  const N=5,S=56,OX=24,OY=45,DX=[0,1,0,-1],DY=[-1,0,1,0];
  const ruta=[0,1,2,7,12,13,14,19,24];
  const ramas=[[2,3,4],[12,11,10,15,20,21,22],[14,9,8]];
  const T=D.textos, centro=a=>[OX+(a%N+.5)*S,OY+(Math.floor(a/N)+.5)*S];
  let ronda=0, celdas=[], cruces=[], fichas=[], mano=null, estado='editar', avance=0, espera=0, aviso='', hasta=0, equivocada=-1;
  const R=()=>D.rondas[ronda];
  function mensaje(s){aviso=s;hasta=J.t+2.8;J.decir(s)}
  function une(a,b){const d=DX.findIndex((x,i)=>a%N+x===b%N&&Math.floor(a/N)+DY[i]===Math.floor(b/N));celdas[a].push([b,d]);celdas[b].push([a,(d+2)%4])}
  function inicia(k){
    ronda=k;celdas=Array.from({length:25},()=>[]);fichas=[];mano=null;estado='editar';avance=0;espera=0;equivocada=-1;aviso='';hasta=0;
    for(let i=1;i<ruta.length;i++)une(ruta[i-1],ruta[i]);
    ramas.slice(0,k+1).forEach(r=>{for(let i=1;i<r.length;i++)une(r[i-1],r[i])});
    cruces=ramas.slice(0,k+1).map(r=>r[0]);J.meta(k,3);J.decir(R().dice);
  }
  function correcta(a){const i=ruta.indexOf(a),b=ruta[i+1];return celdas[a].find(v=>v[0]===b)[1]}
  const ficha=a=>fichas.find(f=>f.celda===a);
  function cerca(x,y){return cruces.find(a=>{const [cx,cy]=centro(a);return Math.hypot(x-cx,y-cy)<25})}
  function prueba(){
    if(estado!=='editar')return;
    estado='marcha';avance=0;espera=0;equivocada=-1;mensaje(T.marcha);J.sfx('clue');
  }
  function termina(){estado='fin';J.sfx('warm');J.particulas(276,324,{n:20,fuerza:110});J.decir(T.bien);J.despues(1.5,()=>{if(ronda<2)inicia(ronda+1);else{J.meta(3,3);J.ganar()}})}
  function dibujaFicha(c,x,y,f,esc=1){
    c.save();c.translate(x,y);c.scale(esc,esc);DIB.sombra(c,0,16,17);
    DIB.ficha(c,-16,-16,32,32,7,f.claro?'#fff9dc':'#34445f');c.rotate(f.dir*Math.PI/2);
    DIB.poli(c,[[-4,10],[4,10],[4,-1],[10,-1],[0,-11],[-10,-1],[-4,-1]],f.claro?'#15594f':'#8491a5');c.restore();
  }
  inicia(0);
  return {
    paso(dt){
      if(estado!=='marcha')return;
      if(espera>0){espera-=dt;if(espera<=0&&equivocada>=0){estado='editar';mensaje(T.mal)}return}
      const anterior=Math.floor(avance);avance=Math.min(ruta.length-1,avance+dt*.9);
      const actual=Math.floor(avance);
      if(actual>anterior&&cruces.includes(ruta[actual])){
        const a=ruta[actual],f=ficha(a);
        if(!f||f.dir!==correcta(a)||(R().luz&&!f.claro)){
          avance=actual;equivocada=a;espera=1.3;J.error(!f?T.falta:R().luz&&!f.claro?T.sombra:T.mal,...centro(a));J.sfx('tense');return;
        }
        J.sfx('pop');J.particulas(...centro(a),{n:5,fuerza:35,vida:.5});
      }
      if(avance>=ruta.length-1)termina();
    },
    abajo(x,y){
      if(estado!=='editar')return;
      if(y>=351&&x>=183){mano={boton:true};return}
      let f=fichas.slice().reverse().find(s=>Math.hypot(s.x-x,s.y-y)<22);
      if(!f&&y>=350&&x<155&&fichas.length<cruces.length){f={x:55,y:374,celda:-1,dir:0,claro:true};fichas.push(f)}
      if(f){mano={f,x,y,ox:f.x,oy:f.y,movio:false};J.sfx('pop')}
    },
    mueve(x,y){if(!mano||!mano.f)return;if(Math.hypot(x-mano.x,y-mano.y)>7)mano.movio=true;if(mano.movio){mano.f.x=x;mano.f.y=y}},
    arriba(x,y){
      if(!mano)return;const m=mano;mano=null;
      if(m.boton){if(y>=351&&x>=183)prueba();return}
      const f=m.f;if(!m.movio&&f.celda>=0){f.dir=(f.dir+1)%4;J.sfx('pop');return}
      const a=cerca(x,y);
      if(a!==undefined){const otra=ficha(a);if(otra&&otra!==f){f.x=m.ox;f.y=m.oy;if(f.celda<0)fichas.splice(fichas.indexOf(f),1);mensaje(T.ocupado);return}f.celda=a;[f.x,f.y]=centro(a);J.sfx('stamp');return}
      if(f.celda<0||y>=351){fichas.splice(fichas.indexOf(f),1)}else{f.x=m.ox;f.y=m.oy}mensaje(T.sitio);
    },
    pista(){
      if(estado!=='editar')return null;
      for(const a of cruces){const f=ficha(a),[x,y]=centro(a);if(!f)return {t:'arrastra',puntos:[[55,374],[x,y]],seg:.4};if(f.dir!==correcta(a))return {t:'toca',x:f.x,y:f.y}}
      return {t:'toca',x:245,y:374};
    },
    dibuja(c){
      const noche=R().luz,t=J.t;
      c.fillStyle=DIB.grad(c,0,0,0,400,noche?'#172b4c':'#a9d8d2',noche?'#334d6c':'#e8c5a2');c.fillRect(0,0,328,400);
      DIB.caja(c,20,42,288,289,7,noche?'#283c53':'#a77d61');
      for(let a=0;a<25;a++){
        const [x,y]=centro(a),claro=(a+Math.floor(a/N))%2===0;
        DIB.caja(c,x-28,y-28,56,56,0,noche?(claro?'#82939a':'#788b94'):(claro?'#f9e7ca':'#f2ddba'));
        DIB.linea(c,[[x-26,y+25],[x+25,y+25]],noche?'#ffffff18':'#bd987433',1);
      }
      for(let a=0;a<25;a++){
        const [x,y]=centro(a);
        for(let d=0;d<4;d++){
          if(celdas[a].some(v=>v[1]===d))continue;
          if(d===2&&a===24)continue;
          if(d===0&&a>=5||d===3&&a%5!==0)continue;
          let p,q;if(d===0){p=[x-28,y-28];q=[x+28,y-28]}else if(d===1){p=[x+28,y-28];q=[x+28,y+28]}else if(d===2){p=[x-28,y+28];q=[x+28,y+28]}else{p=[x-28,y-28];q=[x-28,y+28]}
          DIB.linea(c,[[p[0]+2,p[1]+4],[q[0]+2,q[1]+4]],noche?'#25384a':'#ad886d',10);
          DIB.linea(c,[p,q],noche?'#adbbc0':'#fff3df',7);DIB.linea(c,[p,q],noche?'#d2dad8':'#fffaf0',2);
        }
      }
      cruces.forEach(a=>{if(ficha(a))return;const [x,y]=centro(a);DIB.circ(c,x,y,15+Math.sin(t*3)*1.5,'#ffffffbb','#368d78',2);DIB.linea(c,[[x-6,y],[x+6,y]],'#368d78',2);DIB.linea(c,[[x,y-6],[x,y+6]],'#368d78',2)});
      fichas.forEach(f=>dibujaFicha(c,f.x,f.y,f,.86));
      if(estado==='marcha'||estado==='fin'||equivocada>=0){
        for(let i=2;i>=0;i--){const v=Math.max(0,avance-i*.19),j=Math.min(ruta.length-2,Math.floor(v)),f=Math.min(1,v-j),a=centro(ruta[j]),b=centro(ruta[j+1]);
          const x=a[0]+(b[0]-a[0])*f+(i-1)*6,y=a[1]+(b[1]-a[1])*f+18+i*3;
          DIB.persona(c,x,y,{esc:.38,piel:i,pelo:i,peinado:i,ropa:['#ef8064','#4aaca0','#927bc3'][i],t:t+i,paso:espera>0?0:t*8+i,cara:espera>0?'duda':'feliz',brazoD:espera>0?20:110});
          if(i===0&&espera>0)DIB.texto(c,'¿?',x+19,y-39,{t:15,color:'#25395a',filo:'#fff'});
        }
      }
      DIB.circ(c,276,328,30,'#5ceba633');DIB.caja(c,246,326,60,21,6,'#147e5e');DIB.caja(c,249,328,54,16,4,'#25a879');DIB.texto(c,T.salida,276,336,{t:12,color:'#fff'});
      DIB.caja(c,8,351,312,45,14,noche?'#203552':'#fff8ea');dibujaFicha(c,39,374,{claro:true,dir:0},.8);
      DIB.texto(c,String(cruces.length-fichas.length),66,374,{t:16,color:noche?'#fff':'#26355f'});
      DIB.caja(c,180,356,132,35,10,'#185e54');DIB.poli(c,[[196,365],[196,383],[210,374]],'#fff');DIB.texto(c,T.probar,224,374,{t:14,al:'left',color:'#fff'});
      DIB.caja(c,26,23,276,20,9,noche?'#203552':'#fffffff2');
      const rotulo=J.t<hasta?aviso:estado==='marcha'?T.marcha:estado==='fin'?T.bien:R().dice;
      DIB.texto(c,rotulo,164,33,{t:12,color:noche?'#fff':'#26355f',ancho:265});
    }
  };
});
