/* Mural del barrio: mezclas de pigmento y rodillo sobre una máscara de celdas. */
registrarJuego('mural',(J,D)=>{
  const T=D.textos, colores=['#f36658','#f6c84c','#438dce','#ffffff'];
  const rgb=[[243,102,88],[246,200,76],[67,141,206],[255,255,255]];
  const gotas=[{x:48,y:360},{x:105,y:360},{x:222,y:360},{x:280,y:360}];
  const pal={x:164,y:353}, rod={x:164,y:316}, cel=12, x0=74, y0=125, nx=15, ny=10;
  let r=0, estado='mezcla', usados=[], celdas=[], toma=null, tiempo=0, cara=0, salto={v:0};
  let pincel={x:rod.x,y:rod.y}, fuera=0, ultimo=null, iniciado=false, color='#f4d899', acabado=[], trazos=[], fallo=false, nuevo=true;
  const ronda=()=>D.rondas[r];
  const dist=(a,b,x,y)=>Math.hypot(a-x,b-y);
  const elip=(x,y,cx,cy,rx,ry)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1;
  function dentro(x,y,fig){
    if(fig==='ave')return elip(x,y,158,182,65,34)||elip(x,y,203,165,27,25)||
      (x>90&&x<145&&Math.abs(y-164)<(145-x)*.55+5)||
      (x>113&&x<174&&Math.abs(y-150)<(x-110)*.32+5);
    if(fig==='rio')return elip(x,y,164,183,78,30)||elip(x,y,115,165,42,24)||elip(x,y,211,203,43,24);
    return elip(x,y,164,194,61,31)||elip(x,y,129,166,24,39)||elip(x,y,199,166,24,39)||
      elip(x,y,164,166,30,21);
  }
  function inicia(){
    estado='mezcla';usados=[];celdas=[];trazos=[];fallo=false;toma=null;fuera=0;ultimo=null;color='#f4d899';
    pincel={x:rod.x,y:rod.y};
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
      const x=x0+i*cel+cel/2,y=y0+j*cel+cel/2;
      if(dentro(x,y,ronda().figura))celdas.push({x,y,p:false});
    }
    J.meta(r,D.rondas.length);J.decir(ronda().dice);
  }
  function mezcla(lista=usados){
    if(!lista.length)return '#f4d899';
    const a=[0,1,2].map(k=>Math.round(lista.reduce((n,i)=>n+rgb[i][k],0)/lista.length));
    return '#'+a.map(v=>v.toString(16).padStart(2,'0')).join('');
  }
  function animaPersona(){
    salto.v=0;J.anima(salto,{v:1},.25,'salida',()=>J.anima(salto,{v:0},.45,'rebote'));
  }
  function marca(x,y){
    let tocadas=0;
    if(!iniciado){iniciado=celdas.some(z=>dist(z.x,z.y,x,y)<(J.calm?21:18));if(!iniciado)return}
    for(const z of celdas)if(dist(z.x,z.y,x,y)<(J.calm?21:18)){if(!z.p)tocadas++;z.p=true}
    if(!celdas.some(z=>dist(z.x,z.y,x,y)<(J.calm?29:25)))fuera++;
    if(tocadas)J.particulas(x,y,{n:2,colores:[color,'#ffffff'],forma:'gota',fuerza:24,grav:45,vida:.35,tam:3});
  }
  function traza(x,y){
    if(ultimo){const d=dist(x,y,ultimo.x,ultimo.y),n=Math.ceil(d/7);
      for(let i=1;i<=n;i++)marca(ultimo.x+(x-ultimo.x)*i/n,ultimo.y+(y-ultimo.y)*i/n);
    }else marca(x,y);
    const previo=trazos[trazos.length-1];
    if(iniciado&&trazos.length<250&&(nuevo||!previo||dist(x,y,previo.x,previo.y)>6)){trazos.push({x,y,n:nuevo});nuevo=false}
    ultimo={x,y};pincel.x=x;pincel.y=y;
  }
  function celebrar(){
    estado='celebra';acabado.push({figura:ronda().figura,color});J.sfx('warm');J.logro(T.bien,164,220);animaPersona();
    J.particulas(164,180,{n:28,colores:[color,'#ffffff','#ffca5e'],fuerza:110});
    J.despues(1.5,()=>{if(r+1<D.rondas.length){r++;inicia()}else{J.meta(D.rondas.length,D.rondas.length);J.ganar()}});
  }
  function gota(c,x,y,col,s){
    c.save();c.translate(x,y);c.scale(s,s);DIB.sombra(c,1,21,17,.17);
    c.beginPath();c.moveTo(0,-23);c.bezierCurveTo(-7,-12,-17,-4,-17,5);
    c.bezierCurveTo(-17,27,17,27,17,5);c.bezierCurveTo(17,-4,7,-12,0,-23);
    c.fillStyle=col;c.fill();c.lineWidth=2;c.strokeStyle='#72534e';c.stroke();
    DIB.elipse(c,-6,1,3,7,'#ffffff99');c.restore();
  }
  function rodillo(c,x,y,ang){
    c.save();c.translate(x,y);c.rotate(ang||0);DIB.sombra(c,0,24,27,.2);
    DIB.linea(c,[[10,5],[20,9],[20,20],[2,20],[2,33]],'#58657a',4);
    DIB.caja(c,-2,28,9,22,4,'#e6a65b');DIB.ficha(c,-30,-11,60,23,9,color,'#a36c45');
    DIB.caja(c,-25,-8,49,5,3,'#ffffff55');c.restore();
  }
  function fondo(c){
    c.fillStyle=DIB.grad(c,0,0,0,400,'#a9dcf1','#fbe1bf','#d8a67c');c.fillRect(0,0,328,400);
    DIB.circ(c,285,55,23,'#fff1bd');
    for(let i=0;i<3;i++){
      const x=(i*124+tiempo*(J.calm?1:3))%430-45,y=49+i*13;
      DIB.elipse(c,x,y,27,8,'#ffffffaa');DIB.elipse(c,x+13,y-5,14,8,'#ffffffaa');
    }
    DIB.poli(c,[[0,130],[42,81],[86,125],[141,73],[207,127],[264,87],[328,129],[328,195],[0,195]],'#9fb9b8');
    DIB.poli(c,[[141,73],[127,89],[139,85],[151,91]],'#fff6e7');
    for(let i=0;i<6;i++){
      const x=i*60-12,h=34+(i%3)*9;
      DIB.caja(c,x,137-h,55,h+37,3,['#e7ac91','#f3d097','#b8d3cb'][i%3]);
      DIB.caja(c,x+12,144-h,9,12,2,'#628698');DIB.caja(c,x+31,144-h,9,12,2,'#628698');
    }
    c.fillStyle=DIB.grad(c,0,269,0,400,'#e0b78b','#b77e63');c.fillRect(0,267,328,133);
    for(let i=0;i<9;i++)DIB.linea(c,[[i*46,286],[i*46-34,400]],'#9c725d44',1);
    DIB.linea(c,[[0,87],[328,72]],'#92756c',2);
    for(let i=0;i<11;i++){
      const x=9+i*31,y=87-i*1.4,va=Math.sin(tiempo*2+i)*(J.calm?.5:2);
      DIB.poli(c,[[x,y],[x+22,y-1],[x+11+va,y+12]],['#ea765d','#f6cf63','#69b1b4'][i%3]);
    }
  }
  function pared(c){
    DIB.sombra(c,164,278,141,.2);DIB.caja(c,51,105,226,171,8,'#a57560');
    DIB.caja(c,56,100,216,171,6,DIB.grad(c,56,100,250,270,'#fff5da','#f0d4ac'));
    for(let i=0;i<5;i++)DIB.linea(c,[[61,120+i*30],[267,120+i*30]],'#b783632b',1);
    for(let i=0;i<3;i++)DIB.circ(c,67+i*96,109,2,'#ad806a');
    acabado.forEach((o,i)=>{c.save();c.translate(84+i*40,248);c.scale(.29,.29);c.translate(-164,-182);forma(c,o.figura);c.fillStyle=o.color;c.fill();c.restore();vida(c,o.figura,84+i*40,248,.29,o.color)});
    c.save();forma(c,ronda().figura);c.fillStyle='#e9dfca';c.fill();c.clip();
    c.strokeStyle=color;c.fillStyle=color;c.lineWidth=J.calm?42:36;c.lineCap=c.lineJoin='round';
    for(let i=0;i<trazos.length;i++){const p=trazos[i],a=trazos[i-1];c.beginPath();if(!a||p.n){c.arc(p.x,p.y,(J.calm?42:36)/2,0,Math.PI*2);c.fill()}else{c.moveTo(a.x,a.y);c.lineTo(p.x,p.y);c.stroke()}}
    if(estado==='celebra'){c.fillStyle=color;c.fillRect(60,120,210,110)}
    c.restore();forma(c,ronda().figura);c.strokeStyle='#8e796c';c.lineWidth=1.5;c.setLineDash([3,3]);c.stroke();c.setLineDash([]);
    if(trazos.length&&estado==='pinta'){const p=trazos[trazos.length-1];DIB.linea(c,[[p.x,p.y+9],[p.x,p.y+17+Math.sin(tiempo*4)*2]],color,4)}
    if(estado==='pinta'){
      const z=celdas.find(a=>!a.p);
      if(z)DIB.circ(c,z.x,z.y,10+Math.sin(tiempo*4)*(J.calm?.3:2),null,'#fff',2);
    }
    if(estado==='celebra')vida(c,ronda().figura,164,182,1,color);
  }
  function forma(c,f){
    c.beginPath();
    if(f==='ave'){
      c.moveTo(89,164);c.bezierCurveTo(111,168,114,155,120,138);c.bezierCurveTo(139,141,148,151,154,156);c.bezierCurveTo(177,145,189,150,197,148);c.bezierCurveTo(217,145,229,157,228,169);c.lineTo(249,172);c.lineTo(226,178);c.bezierCurveTo(217,207,173,217,140,201);c.bezierCurveTo(119,194,100,183,89,164);
    }else if(f==='rio'){
      c.moveTo(75,162);c.bezierCurveTo(90,136,123,137,147,151);c.bezierCurveTo(167,163,178,151,199,159);c.bezierCurveTo(221,166,232,182,248,191);c.lineTo(248,219);c.bezierCurveTo(218,226,198,209,180,204);c.bezierCurveTo(151,196,129,207,106,192);c.bezierCurveTo(93,184,84,181,75,180);
    }else{
      c.moveTo(103,181);c.bezierCurveTo(100,169,105,153,111,147);c.bezierCurveTo(115,143,119,146,118,152);c.lineTo(119,165);c.lineTo(124,136);c.bezierCurveTo(126,130,133,132,133,138);c.lineTo(132,162);c.lineTo(140,142);c.bezierCurveTo(143,136,149,139,148,145);c.lineTo(146,169);c.bezierCurveTo(153,159,158,161,164,170);c.bezierCurveTo(170,161,175,159,182,169);c.lineTo(180,145);c.bezierCurveTo(179,139,185,136,188,142);c.lineTo(196,162);c.lineTo(195,138);c.bezierCurveTo(195,132,202,130,204,136);c.lineTo(209,165);c.lineTo(210,152);c.bezierCurveTo(209,146,213,143,217,147);c.bezierCurveTo(230,163,230,194,216,207);c.bezierCurveTo(201,224,178,224,164,209);c.bezierCurveTo(150,224,127,224,112,207);c.bezierCurveTo(106,200,103,190,103,181);
    }c.closePath();
  }
  function vida(c,f,x,y,s,col){
    c.save();c.translate(x,y);c.scale(s,s);const a=Math.sin(tiempo*5)*(J.calm?.12:.28);
    if(f==='ave'){
      DIB.elipse(c,0,0,43,23,col);DIB.circ(c,32,-13,17,col);
      DIB.poli(c,[[-5,-3],[-24,-36-a*25],[12,-13]],'#ffffff99');
      DIB.poli(c,[[45,-15],[62,-10],[45,-5]],'#e99442');DIB.circ(c,36,-16,3,'#26355e');
    }else if(f==='rio'){
      for(let i=0;i<3;i++){
        const p=[];for(let k=-60;k<=60;k+=10)p.push([k,i*13-12+Math.sin(k*.08-tiempo*3+i)*3]);
        DIB.linea(c,p,'#ffffffbb',3);
      }
      for(let i=0;i<2;i++){const fx=(i?24:-25)+Math.sin(tiempo*2+i)*7,fy=i?8:-9;DIB.elipse(c,fx,fy,8,4,'#f7c67c');DIB.poli(c,[[fx-6,fy],[fx-12,fy-5],[fx-12,fy+5]],'#f7c67c');DIB.circ(c,fx+4,fy-1,1,'#26355e')}
    }else{
      DIB.elipse(c,-25,0,18,22,'#ffffff88');DIB.elipse(c,25,0,18,22,'#ffffff88');
      for(let i=0;i<4;i++){
        DIB.linea(c,[[-37+i*7,-12],[-40+i*7+a*12,-31]],'#ffffffbb',5);
        DIB.linea(c,[[14+i*7,-12],[11+i*7-a*12,-31]],'#ffffffbb',5);
      }
      DIB.circ(c,0,4,7,'#f8c95d');
    }
    c.restore();
  }
  function personas(c){
    const q=estado==='celebra',e=cara>0?'sorpresa':q?'feliz':'habla';
    DIB.persona(c,28,291-salto.v*9,{esc:.61,piel:2,pelo:1,peinado:2,ropa:'#cc5e53',cara:r===0?e:'feliz',mira:1,
      brazoD:q?155:65,brazoI:q?120:12,t:tiempo});
    DIB.persona(c,299,291-salto.v*9,{esc:.61,piel:1,pelo:0,peinado:r===1?3:4,ropa:'#288b8a',cara:r>0?e:'feliz',mira:-1,
      brazoI:q?155:65,brazoD:q?120:12,t:tiempo+1});
  }
  inicia();
  return {
    paso(dt){tiempo+=dt;cara=Math.max(0,cara-dt)},
    abajo(x,y){
      if(estado==='mezcla'){
        if(dist(x,y,pal.x,pal.y)<28&&usados.length){usados=[];fallo=false;color=mezcla();J.sfx('pop');J.decir(T.mezcla);return}
        const i=gotas.findIndex((g,k)=>!usados.includes(k)&&dist(x,y,g.x,g.y)<27);
        if(i>=0){toma={tipo:'gota',i,x,y};J.sfx('pop')}
      }else if(estado==='pinta'&&dist(x,y,rod.x,rod.y)<34){
        toma={tipo:'rodillo'};ultimo=null;fuera=0;iniciado=false;nuevo=true;pincel.x=x;pincel.y=y;J.sfx('pop');
      }
    },
    mueve(x,y){
      if(!toma)return;
      if(toma.tipo==='gota'){toma.x=x;toma.y=y}else traza(x,y);
    },
    arriba(x,y){
      if(!toma)return;
      if(toma.tipo==='gota'){
        const i=toma.i,g=gotas[i],gx=g.x,gy=g.y; toma=null;
        if(dist(x,y,pal.x,pal.y)>37){g.x=x;g.y=y;J.anima(g,{x:gx,y:gy},.4,'rebote')}
        if(dist(x,y,pal.x,pal.y)>37){J.sfx('clue');J.decir(T.acerca);return}
        usados.push(i);color=mezcla();J.sfx('stamp');J.particulas(x,y,{n:10,colores:[colores[i],color],forma:'gota'});
        if(!ronda().mezcla.includes(i)){fallo=true;cara=1;J.sfx('tense');J.error(T.gota,164,320);animaPersona()}
        else if(!fallo&&usados.length===ronda().mezcla.length){estado='pinta';J.sfx('warm');J.decir(T.listo);animaPersona()}
      }else{
        toma=null;ultimo=null;
        if(fuera>(J.calm?15:9)){cara=1;J.sfx('tense');J.error(T.fuera,x,y)}
        else if(!celdas.some(z=>z.p)){J.sfx('clue');J.decir(T.rodillo)}
        if(celdas.every(z=>z.p))celebrar();
        else {J.anima(pincel,{x:rod.x,y:rod.y},.35,'rebote');J.sfx('clue')}
      }
    },
    pista(){
      if(estado==='celebra')return null;
      if(estado==='mezcla'){
        if(fallo)return {t:'toca',x:pal.x,y:pal.y};
        const i=ronda().mezcla.find(k=>!usados.includes(k)),g=gotas[i];
        return {t:'arrastra',puntos:[[g.x,g.y],[pal.x,pal.y]],seg:1.2};
      }
      const z=celdas.find(a=>!a.p), fila=celdas.filter(a=>!a.p&&Math.abs(a.y-z.y)<1);
      const a=fila[0],b=fila[fila.length-1];
      return {t:'arrastra',puntos:[[rod.x,rod.y],[a.x,a.y],[b.x,b.y]],seg:1.65};
    },
    dibuja(c){
      fondo(c);pared(c);personas(c);
      DIB.caja(c,61,43,206,29,14,'#fffdf3');
      DIB.texto(c,estado==='celebra'?'¡El mural cobra vida!':estado==='pinta'?T.pinta:fallo?'Toca la paleta para vaciar':T.mezcla,164,57,{t:13,ancho:196});
      DIB.elipse(c,164,356,48,28,'#986c4f');DIB.elipse(c,164,352,48,26,'#f5d7a9');
      DIB.elipse(c,164,351,26,16,color,'#946b50');
      if(estado==='mezcla'){
        DIB.elipse(c,126,316,22,14,mezcla(ronda().mezcla));DIB.elipse(c,175,316,22,14,color);
        DIB.texto(c,'Meta',126,296,{t:12});DIB.texto(c,'Mezcla',175,296,{t:12});
        gotas.forEach((g,i)=>{
          if(usados.includes(i)||toma&&toma.i===i)return;
          const s=1+(J.calm?.015:.05)*Math.sin(tiempo*4+i);
          gota(c,g.x,g.y,colores[i],s);
        });
        if(toma)gota(c,toma.x,toma.y,colores[toma.i],1.08);
      }else{
        DIB.circ(c,pincel.x,pincel.y,31+Math.sin(tiempo*4)*(J.calm?.3:2),null,'#fff9',2);
        rodillo(c,pincel.x,pincel.y,toma?.tipo==='rodillo'?-.2:0);
      }
    }
  };
});
