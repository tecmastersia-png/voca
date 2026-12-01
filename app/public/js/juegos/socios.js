registrarJuego('socios',(J,D)=>{
  const X=[67,164,261], Y=235, T=D.textos;
  let r=0, fase='reparte', fondos=[0,0,0], libre=10, gesto=null;
  let servidos=0, reloj=0, pulso=0, aviso='', emocion='feliz', salto={v:0};
  let fruta={x:69,y:344}, moneda={x:65,y:344}, clientes=0, rebote=false;
  const ronda=()=>D.rondas[r];
  const objetivo=()=>servidos%2===0?145:183;
  const placa=(c,s,x,y,w,h=28)=>{
    DIB.caja(c,x-w/2,y-h/2,w,h,12,'#fff9eb','#c57d4d',1.5);
    DIB.texto(c,s,x,y,{t:13,peso:800,ancho:w-14,color:'#49314a'});
  };
  function inicia(k){
    r=k;fase='reparte';fondos=[0,0,0];libre=10;servidos=0;reloj=0;
    aviso=ronda().senal;emocion='feliz';clientes=0;J.meta(r,D.rondas.length);
    J.decir(aviso);J.sfx('clue');
  }
  function cerca(x,y,a,b,dist){return Math.hypot(x-a,y-b)<=dist}
  function boton(){
    if(fase==='reparte'){
      if(libre){J.error(T.reparte,164,340);J.sfx('tense');aviso=T.reparte;return}
      fase='atiende';reloj=0;servidos=0;clientes=0;aviso=T.sirve;J.decir(aviso);J.sfx('warm');return;
    }
    if(fase==='resultado'){
      if(r+1<D.rondas.length)inicia(r+1);
      else{fase='fin';J.meta(D.rondas.length,D.rondas.length);J.ganar()}
      J.sfx('pop');
    }
  }
  function evalua(){
    const falta=ronda().minimos.findIndex((n,i)=>fondos[i]<n);
    if(falta>=0){
      fase='reparte';aviso=T.faltan[falta];emocion='duda';
      J.error(aviso,X[falta],Y);J.sfx('tense');return;
    }
    fase='resultado';aviso=T.resultados[r];emocion='feliz';
    J.sfx('warm');J.logro(T.listo,164,310);J.decir(aviso);
    salto.v=0;J.anima(salto,{v:1},.28,'rebote',()=>J.anima(salto,{v:0},.4,'salida'));
  }
  function jugo(){
    servidos++;clientes++;emocion='feliz';J.sfx('stamp');
    J.particulas(164,212,{n:10,forma:'gota',colores:['#ffc53d','#ff8a3d','#fff1bd']});
    fruta={x:69,y:344};
    if(servidos>=ronda().jugos){fase='simula';reloj=0;aviso=ronda().senal;J.decir(aviso)}
  }
  function fondo(c,t){
    c.fillStyle=DIB.grad(c,0,0,0,400,'#8bd6df','#fdf0c8','#f5bd80');c.fillRect(0,0,328,400);
    DIB.circ(c,279,64,24,'#fff1ac');
    DIB.poli(c,[[0,145],[43,103],[79,133],[126,94],[173,137],[225,104],[280,136],[328,108],[328,198],[0,198]],'#a6c7aa');
    DIB.poli(c,[[0,149],[61,124],[115,151],[180,126],[240,151],[300,119],[328,132],[328,202],[0,202]],'#74a28d');
    DIB.caja(c,14,102,300,102,9,'#ffe3ad','#c9875b',3);
    DIB.caja(c,25,112,278,79,5,'#c8ebdf');
    for(let i=0;i<7;i++){
      const x=13+i*44;DIB.poli(c,[[x,92],[x+44,92],[x+39,112],[x+5,112]],i%2?'#fff4d6':'#e97856');
      DIB.elipse(c,x+22,112,17,4,i%2?'#eee0c5':'#c95e43');
    }
    DIB.linea(c,[[15,99],[313,99]],'#af674d',3);
    DIB.caja(c,0,181,328,219,0,'#d9945d');
    DIB.poli(c,[[0,184],[328,184],[328,210],[0,210]],'#f6c78d');
    for(let i=0;i<8;i++)DIB.linea(c,[[0,218+i*25],[328,218+i*25]],'#bd774f',1);
    for(let i=0;i<10;i++){
      const x=14+i*33,y=198+Math.sin(t*(J.calm?.4:1)+i)*2;
      DIB.poli(c,[[x,y],[x+8,y+7],[x+16,y]],i%2?'#f2d780':'#e87869');
    }
  }
  function personas(c,t){
    const cansada=(fase==='simula'||fase==='resultado')&&fondos[2]<ronda().minimos[2];
    const caras=[emocion,emocion,cansada?'sorpresa':emocion];
    [42,163,285].forEach((x,i)=>{
      const mirada=gesto?J.lim((gesto.x-x)/80,-1,1):fase==='atiende'?J.lim((164-x)/80,-1,1):0;
      DIB.persona(c,x,187-salto.v*9,{esc:.7,piel:[1,3,2][i],pelo:[1,0,2][i],peinado:[2,3,4][i],
        ropa:['#e96955','#7471c9','#20a790'][i],delantal:'#fff0cc',cara:caras[i],mira:mirada,t:t+i,
        brazoI:fase==='resultado'?145:35,brazoD:fase==='resultado'?155:fase==='atiende'?75:25});
    });
    if(cansada)DIB.texto(c,'Zzz',294,117,{t:12,peso:800,color:'#46376b'});
  }
  function monedaDibujo(c,x,y,esc=1){
    c.save();c.translate(x,y);c.scale(esc,esc);DIB.elipse(c,1,5,16,15,'#a96720');
    DIB.circ(c,0,0,15,'#f7bd3f','#a96b22',2);DIB.circ(c,0,0,10,'#ffda70','#db9d29',1.5);
    DIB.estrella(c,0,0,5,'#c18724');c.restore();
  }
  function frasco(c,i,t){
    const x=X[i],n=fondos[i],onda=fase==='reparte'&&!gesto?(J.calm?0:Math.sin(t*4+i)*2):0;
    DIB.sombra(c,x,286,39,.18);
    DIB.caja(c,x-38,yFrasco()-4,76,81,17,'#edf9eb','#468f82',3);
    if(n)DIB.caja(c,x-33,yFrasco()+66-Math.min(n,10)*5,66,Math.min(n,10)*5+3,5,['#f9bb73','#a7d9cb','#c6b5e9'][i]);
    DIB.caja(c,x-33,yFrasco()-10,66,14,5,'#f3d4a0','#a97650',2);
    DIB.linea(c,[[x-27,yFrasco()+8],[x-27,yFrasco()+27]],'#ffffff',3);
    for(let j=0;j<Math.min(n,6);j++)monedaDibujo(c,x-21+(j%3)*21,yFrasco()+48+Math.floor(j/3)*15,.43);
    DIB.circ(c,x+29,yFrasco()+6,14+onda,'#fff9e8','#936549',2);
    DIB.texto(c,String(n),x+29,yFrasco()+6,{t:15,color:'#49314a'});
    DIB.texto(c,'Meta '+ronda().minimos[i],x,227,{t:10,peso:800,color:'#315c55'});
    placa(c,T.frascos[i],x,294,86,25);
  }
  function yFrasco(){return 205}
  function licuadora(c,t){
    DIB.sombra(c,164,296,66,.2);
    DIB.caja(c,116,260,96,43,15,'#e96e4d','#994531',3);
    DIB.caja(c,125,265,78,7,3,'#ffae83');DIB.circ(c,164,283,9,'#fff6dd','#994531',2);
    DIB.poli(c,[[126,178],[202,178],[192,257],[136,257]],'#d8f6ef');
    DIB.poli(c,[[132,228],[196,228],[192,254],[136,254]],'#ffb344');
    DIB.linea(c,[[126,178],[136,257],[192,257],[202,178],[126,178]],'#468f82',3);
    DIB.linea(c,[[137,188],[140,215]],'#fff',4);
    DIB.caja(c,121,169,86,13,5,'#477f7b');
    DIB.linea(c,[[203,190],[218,190],[219,220],[199,220]],'#468f82',5);
    if(fase==='atiende'){
      DIB.circ(c,objetivo(),211,13,null,'#ed6b45',3);
      DIB.circ(c,objetivo(),211,4,'#ed6b45');
    }
    if(fase==='simula'){
      const a=t*(J.calm?3:12);DIB.linea(c,[[155,241],[164+Math.cos(a)*13,241+Math.sin(a)*5]],'#fff3ca',3);
      if(fondos[1]<ronda().minimos[1]){
        DIB.linea(c,[[190,193],[181,208],[190,210],[180,225]],'#d45839',3);
        for(let i=0;i<3;i++)DIB.circ(c,205+i*9,165-i*9-Math.sin(t*3+i)*4,6+i*2,'#a9aaa4');
      }
    }
  }
  function frutaDibujo(c,x,y,t){
    const k=gesto?.tipo==='fruta'?1:(J.calm?1:1+Math.sin(t*5)*.06);
    c.save();c.translate(x,y);c.scale(k,k);DIB.sombra(c,0,21,23,.18);
    DIB.elipse(c,0,0,21,22,'#f89d36');DIB.elipse(c,-6,-5,9,13,'#ffc464');
    DIB.linea(c,[[0,-19],[3,-26]],'#755035',3);DIB.elipse(c,10,-24,10,4,'#42a873');c.restore();
  }
  function accion(c,t){
    if(fase==='reparte'){
      frasco(c,0,t);frasco(c,1,t);frasco(c,2,t);
      DIB.elipse(c,65,365,40,13,'#a15d39');
      for(let i=0;i<Math.min(libre,4);i++)monedaDibujo(c,52+i*8,347-i*3,.9);
      if(libre&&!gesto)DIB.circ(c,65,344,24+(J.calm?0:Math.sin(t*5)*2),null,'#fff1aa',3);
      placa(c,T.monedas+' '+libre,65,381,98,24);
    }else{
      licuadora(c,t);
      if(fase==='simula'||fase==='resultado'){
        const avance=fase==='simula'?Math.min(1,reloj/2):1;
        for(let i=0;i<2+r;i++){
          const x=25+i*52+avance*10;
          DIB.persona(c,x,398,{esc:.32,piel:i%4,peinado:i%5,ropa:['#e77f5c','#5c9ecc','#aa7ec3'][i%3],
            cara:emocion,t:t+i,paso:J.calm?0:t*4,brazoD:70,mira:1});
        }
        if(fase==='simula'&&fondos[0]>=ronda().minimos[0])for(let i=0;i<5;i++)monedaDibujo(c,50+i*48,310+(t*65+i*27)%60,.32);
      }
      if(fase==='atiende'){
        DIB.persona(c,279,320,{esc:.42,piel:2,peinado:1,ropa:'#5c9ecc',cara:'habla',t,brazoI:70,mira:-1});
        DIB.circ(c,251,267,13,'#fff9eb','#c57d4d',1.5);
        DIB.circ(c,251,267,6,'#f9a142');
        DIB.elipse(c,70,360,39,14,'#a15d39');frutaDibujo(c,fruta.x,fruta.y,t);
        DIB.circ(c,69,344,27+(J.calm?0:Math.sin(t*5)*2),null,'#fff3c7',3);
        placa(c,servidos+' / '+ronda().jugos,164,320,70,25);
        for(let i=0;i<clientes;i++){
          const x=235+i*28;DIB.poli(c,[[x-9,330],[x+9,330],[x+6,355],[x-6,355]],'#fff6dc');
          DIB.caja(c,x-7,337,14,15,3,'#ffb344');
        }
      }
    }
    if(rebote)monedaDibujo(c,moneda.x,moneda.y,1.1);
    if(gesto&&gesto.tipo==='moneda')monedaDibujo(c,gesto.x,gesto.y,1.1);
    if(fase==='reparte'||fase==='resultado'){
      const activo=fase==='resultado'||libre===0, x=250,y=351;
      c.save();c.translate(x,y);const k=activo&&!J.calm?1+Math.sin(t*4)*.025:1;c.scale(k,k);
      DIB.ficha(c,-59,-23,118,46,16,activo?'#238f77':'#a8b9a8');
      DIB.poli(c,[[-43,-7],[-43,7],[-33,0]],'#fff');
      DIB.texto(c,fase==='resultado'?T.sigue:T.ensayar,-19,0,{t:15,color:'#fff',al:'left'});c.restore();
    }
  }
  inicia(0);
  return {
    paso(dt){
      pulso+=dt;
      if(fase==='simula'){reloj+=dt;if(reloj>=2.2)evalua()}
    },
    dibuja(c){
      const t=J.t;fondo(c,t);personas(c,t);
      DIB.globo(c,aviso,164,84,270,164,120,{f:'#fff9ed'});
      accion(c,t);
    },
    abajo(x,y){
      if(fase==='reparte'){
        if(J.dentro(x,y,191,325,118,52)){boton();return}
        if(libre&&cerca(x,y,65,344,35)){
          libre--;gesto={tipo:'moneda',origen:-1,x,y};J.sfx('pop');return;
        }
        const i=X.findIndex(a=>cerca(x,y,a,Y,45));
        if(i>=0&&fondos[i]){fondos[i]--;gesto={tipo:'moneda',origen:i,x,y};J.sfx('pop')}
      }else if(fase==='atiende'&&cerca(x,y,fruta.x,fruta.y,35)){
        gesto={tipo:'fruta',x,y};J.sfx('pop');
      }else if(fase==='resultado'&&J.dentro(x,y,191,325,118,52))boton();
    },
    mueve(x,y){if(!gesto)return;gesto.x=x;gesto.y=y;if(gesto.tipo==='fruta'){fruta.x=x;fruta.y=y}},
    arriba(x,y){
      if(!gesto)return;const g=gesto;gesto=null;
      if(g.tipo==='fruta'){
        if(cerca(x,y,objetivo(),211,J.calm?24:18))jugo();
        else{fruta={x:69,y:344};aviso=T.fruta;J.error(aviso,x,y);J.sfx('tense')}
        return;
      }
      const i=X.findIndex(a=>cerca(x,y,a,Y,J.calm?57:47));
      if(i>=0){fondos[i]++;J.sfx('stamp');J.particulas(X[i],Y,{n:7,colores:['#ffc53d','#fff1b8']})}
      else{
        if(g.origen<0)libre++;else fondos[g.origen]++;
        moneda={x,y};rebote=true;J.anima(moneda,{x:g.origen<0?65:X[g.origen],y:g.origen<0?344:Y},.32,'rebote',()=>{rebote=false});
        J.error(T.lugar,x,y);J.sfx('tense');
      }
    },
    pista(){
      if(fase==='reparte'){
        if(libre){const i=fondos.findIndex((n,k)=>n<ronda().minimos[k]);
          const destino=i<0?0:i;return {t:'arrastra',puntos:[[65,344],[X[destino],Y]],seg:.65}}
        const falta=fondos.findIndex((n,k)=>n<ronda().minimos[k]);
        const sobra=fondos.findIndex((n,k)=>n>ronda().minimos[k]);
        if(falta>=0&&sobra>=0)return {t:'arrastra',puntos:[[X[sobra],Y],[X[falta],Y]],seg:.65};
        return {t:'toca',x:250,y:351};
      }
      if(fase==='atiende')return {t:'arrastra',puntos:[[fruta.x,fruta.y],[objetivo(),211]],seg:.65};
      if(fase==='resultado')return {t:'toca',x:250,y:351};
      return null;
    }
  };
});
