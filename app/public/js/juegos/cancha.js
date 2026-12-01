/* El agua ocupa celdas; la tierra excavada y los sacos cambian su recorrido. */
registrarJuego('cancha',(J,D)=>{
  const C=41,F=38,S=8,Y=96,N=C*F,TIERRA=1,ROCA=2,AIRE=0;
  let r=0,suelo,agua,humedad,saco,dedo,abierta,deposito,litros,estado,espera,aviso,excavado,estancada,ultimo;
  const R=()=>D.rondas[r],idx=(x,y)=>y*C+x;
  const dentro=(x,y)=>x>=0&&x<C&&y>=0&&y<F;
  const cerca=(x,y,a,b,d)=>Math.hypot(x-a,y-b)<d;
  function mensaje(s){if(aviso!==s){aviso=s;J.decir(s)}}
  function inicio(n){
    r=n;suelo=new Uint8Array(N);agua=new Float32Array(N);humedad=new Float32Array(N);abierta=false;deposito=130;litros=0;estancada=0;ultimo=0;
    estado='juega';espera=0;dedo=null;excavado=false;saco={x:65,y:365,puesto:false};
    for(let y=0;y<F;y++)for(let x=0;x<C;x++)if(Y+y*S>=208)suelo[idx(x,y)]=TIERRA;
    for(const [rx,ry] of R().rocas)for(let y=0;y<F;y++)for(let x=0;x<C;x++)
      if(Math.hypot(x*S+4-rx,Y+y*S+4-ry)<18)suelo[idx(x,y)]=ROCA;
    cavar(42,218);aviso='';mensaje(R().dice);J.meta(r,D.rondas.length);
  }
  function bloqueada(x,y){return R().saco&&saco.puesto&&Math.abs(x*S+4-saco.x)<18&&Math.abs(Y+y*S+4-saco.y)<18}
  function libre(x,y){return dentro(x,y)&&suelo[idx(x,y)]===AIRE&&!bloqueada(x,y)}
  function cavar(x,y){
    if(R().rocas.some(([rx,ry])=>cerca(x,y,rx,ry,20))){mensaje(D.textos.piedra)}
    for(let j=Math.max(0,Math.floor((y-Y-12)/S));j<=Math.min(F-1,Math.floor((y-Y+12)/S));j++)
      for(let i=Math.max(0,Math.floor((x-12)/S));i<=Math.min(C-1,Math.floor((x+12)/S));i++)
        if(Math.hypot(i*S+4-x,Y+j*S+4-y)<=12&&suelo[idx(i,j)]===TIERRA){suelo[idx(i,j)]=AIRE;excavado=true}
  }
  function trazo(a,b){const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(d/4));for(let i=1;i<=n;i++)cavar(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n)}
  function pasoAgua(){
    const fuente=idx(5,15);
    if(abierta&&deposito>0&&libre(5,15)){const q=Math.min(.055,deposito/2,1-agua[fuente]);agua[fuente]+=q;deposito-=q*2}
    const mueve=(a,b,q)=>{q=Math.min(q,agua[a],1-agua[b]);if(q>0){agua[a]-=q;agua[b]+=q}};
    for(let y=F-1;y>=0;y--)for(let x=0;x<C;x++){
      const a=idx(x,y);if(agua[a]<.001||!libre(x,y))continue;humedad[a]=Math.min(1,humedad[a]+agua[a]*.5+.04);
      if(y>=28&&x>=29&&x<=33){litros+=agua[a]*2;agua[a]=0;continue}
      if(x>=39&&y>=18&&y<30){agua[a]=0;fallo(D.textos.casa);return}
      if(libre(x,y+1))mueve(a,idx(x,y+1),1);
      const izq=(y+Math.floor(J.t*12))%2===0;
      for(const dx of izq?[-1,1]:[1,-1])if(libre(x+dx,y)){
        const b=idx(x+dx,y),q=(agua[a]-agua[b])*.48;if(q>0)mueve(a,b,q);
      }
    }
  }
  function fallo(s){if(estado!=='juega')return;estado='fallo';abierta=false;mensaje(s);J.error(s,295,310);J.sfx('tense')}
  function termina(){estado='celebra';espera=2.8;abierta=false;mensaje('¡La cancha está lista!');J.logro(D.textos.listo,165,285);J.sfx('warm');J.particulas(250,320,{n:24,forma:'gota',colores:['#7bdcff','#fff','#40aef0']})}
  function fondo(c,T){
    c.fillStyle=DIB.grad(c,0,0,0,240,'#8ed7f2','#e8f7e8','#ffe7bb');c.fillRect(0,0,328,400);
    DIB.circ(c,275,75,22,'#fff1b5');
    for(let i=0;i<3;i++){const x=(i*135+T*(J.calm?1:3))%410-30;DIB.elipse(c,x,85+i*12,24,8,'#ffffffaa');DIB.elipse(c,x+13,80+i*12,13,8,'#ffffffaa')}
    DIB.poli(c,[[0,174],[54,108],[95,151],[157,100],[218,161],[272,126],[328,166],[328,220],[0,220]],'#a5c3bc');
    DIB.poli(c,[[145,115],[157,100],[170,116],[158,111]],'#f5fbf5');
    DIB.poli(c,[[0,187],[74,157],[145,184],[222,160],[328,183],[328,219],[0,219]],'#79b789');
    for(let i=0;i<4;i++){const x=9+i*28;DIB.caja(c,x,169,22,32,2,['#e6ae83','#f0d398','#dca28e'][i%3]);DIB.poli(c,[[x-2,169],[x+11,160],[x+24,169]],'#bd6654');DIB.caja(c,x+7,178,7,9,1,'#85c7da')}
    DIB.caja(c,254,164,62,41,3,'#f4d598');DIB.poli(c,[[249,165],[285,146],[321,165]],'#c66b51');
    DIB.caja(c,280,179,15,26,2,'#906044');DIB.caja(c,258,176,13,12,2,'#8acde1');
    const nivel=1-Math.min(1,litros/R().litros);
    if(nivel>.02){DIB.caja(c,100,206-13*nivel,150,13*nivel,5,'#59c9efaa');DIB.linea(c,[[105,206-13*nivel],[135,204-13*nivel],[165,206-13*nivel],[195,204-13*nivel],[245,206-13*nivel]],'#e1faff',2)}
    const jugando=estado==='celebra',salto=jugando?Math.abs(Math.sin(T*7))*3:0;
    DIB.persona(c,jugando?211+Math.sin(T*3)*8:235,206-salto,{esc:.48,piel:2,peinado:1,ropa:'#ef8950',t:T,mira:-1,paso:jugando?T*10:0,brazoD:jugando?100:12,cara:estado==='fallo'?'sorpresa':'feliz'});
    DIB.persona(c,jugando?150+Math.sin(T*3)*8:151,205-salto,{esc:.5,piel:1,peinado:4,ropa:'#ef725c',t:T,mira:1,paso:jugando?T*10:0,brazoI:jugando?90:12,cara:jugando?'feliz':'serio'});
    if(jugando){DIB.circ(c,180+Math.sin(T*5)*12,199-Math.abs(Math.sin(T*5))*12,5,'#fff','#ed785b',2)}
    c.fillStyle=DIB.grad(c,0,208,0,400,'#bf895e','#9b6443','#754b35');c.fillRect(0,208,328,192);
    DIB.caja(c,0,205,328,7,3,'#70b968');
    DIB.elipse(c,66,205,52*nivel,5*nivel,'#65cffa99');
    if(nivel>.05)DIB.linea(c,[[18,204],[37,202],[57,204],[76,202],[96,204]],'#ddfaff',2);
    for(let i=0;i<55;i++){const x=5+i*73%320,y=219+i*47%175;DIB.elipse(c,x,y,3+i%5,1.4,'#e3b37a66')}
  }
  function terreno(c){
    for(let y=13;y<F;y++)for(let x=0;x<C;x++){
      const k=idx(x,y),px=x*S,py=Y+y*S;
      if(suelo[k]===AIRE){
        DIB.circ(c,px+4,py+4,6.2,'#70452f');
        if((x+y)%4===0)DIB.elipse(c,px+4,py+5,2,1,'#a66f4c');
      }
    }
    for(let y=13;y<F;y++)for(let x=0;x<C;x++){
      const k=idx(x,y),v=humedad[k];if(v<.04||!libre(x,y))continue;
      const px=x*S+4,py=Y+y*S+4;
      DIB.circ(c,px,py,7+Math.min(1,v)*2.5,'#35b9ed');
      if(v>.16)DIB.circ(c,px-1,py-1,5.5,'#89e5fb');
      if(v>.2&&(x+y)%5===0)DIB.elipse(c,px,py-2,3,1.3,'#efffff');
    }
    for(const [x,y] of R().rocas){DIB.sombra(c,x,y+16,20,.3);DIB.elipse(c,x,y+3,19,16,'#667986');DIB.elipse(c,x-2,y-2,17,14,'#91a7ad');DIB.elipse(c,x-7,y-7,7,4,'#c4d2cd');DIB.linea(c,[[x+3,y+3],[x+10,y+6]],'#718994',2)}
    DIB.caja(c,292,211,30,71,5,'#a26c4a','#754a35',2);DIB.caja(c,299,231,17,45,3,'#754e3d');
    DIB.circ(c,312,255,1.8,'#f4d28a');
    if(estado==='fallo'&&aviso===D.textos.casa)DIB.caja(c,298,261,20,16,4,'#62cef3');
  }
  function objetos(c,T){
    DIB.caja(c,7,193,94,14,7,'#368ac0');DIB.elipse(c,54,194,47,7,'#8adff5');
    for(let i=0;i<15;i++)DIB.circ(c,12+i*6,193+Math.sin(T*3+i)*2,1.4,'#e5fbff');
    DIB.caja(c,31,197,22,28,5,'#665345');DIB.caja(c,35,abierta?199:204,14,abierta?6:19,3,'#f5b749','#805a36',2);
    DIB.circ(c,42,210,3,'#fff4cc');
    if(!abierta&&estado==='juega')DIB.circ(c,42,210,21+Math.sin(T*4)*1.5,null,'#fff9',2);
    DIB.sombra(c,248,339,56,.24);DIB.elipse(c,248,331,54,13,'#704a31');DIB.elipse(c,248,327,50,10,'#a06a3f');
    for(let i=0;i<7;i++){
      const x=207+i*14,h=7+Math.min(22,litros/R().litros*(16+i%3*3)),s=Math.sin(T*2+i);
      DIB.linea(c,[[x,329],[x+s,329-h]],'#358950',2.5);DIB.elipse(c,x-4+s,328-h*.7,6,3,i%2?'#80cd62':'#52b66c');DIB.elipse(c,x+4+s,328-h*.85,6,3,'#4ca860');
      if(i%3===1&&litros>R().litros*.35)DIB.circ(c,x+s,329-h,3.5,'#ffd65b');
    }
    if(R().saco){
      DIB.sombra(c,saco.x,saco.y+17,21,.25);
      DIB.poli(c,[[saco.x-18,saco.y-10],[saco.x-13,saco.y-16],[saco.x+13,saco.y-16],[saco.x+19,saco.y-9],[saco.x+17,saco.y+12],[saco.x+8,saco.y+16],[saco.x-13,saco.y+14],[saco.x-19,saco.y+8]],'#eacb8f');
      DIB.linea(c,[[saco.x-13,saco.y-9],[saco.x,saco.y-12],[saco.x+14,saco.y-8]],'#ae8050',2);
      DIB.linea(c,[[saco.x-10,saco.y+6],[saco.x,saco.y+9],[saco.x+10,saco.y+6]],'#bd915e',2);
    }
    DIB.caja(c,184,354,135,38,12,'#fffaf0','#cbded5',2);
    DIB.texto(c,D.textos.litros,195,366,{t:12,al:'left'});DIB.texto(c,Math.floor(Math.min(litros,R().litros))+' / '+R().litros+' L',252,382,{t:14});
    DIB.caja(c,9,354,105,38,12,'#fff9ee','#cbded5',2);DIB.texto(c,estado==='fallo'?'Reintentar':'Agua '+Math.ceil(deposito)+' L',61,374,{t:12});
    DIB.caja(c,9,36,220,39,13,'#ffffffef');DIB.texto(c,aviso,119,56,{t:13,ancho:204});
  }
  inicio(0);
  return {
    paso(dt){
      if(estado==='celebra'){espera-=dt;if(espera<=0){if(r+1<D.rondas.length)inicio(r+1);else J.ganar()}return}
      if(estado!=='juega')return;
      for(let i=0;i<2;i++){pasoAgua();if(estado!=='juega')return}
      if(litros>=R().litros){termina();return}
      if(abierta){if(litros>ultimo+.02){ultimo=litros;estancada=0}else estancada+=dt;if(estancada>12){fallo(D.textos.atascada);return}}
      if(abierta&&deposito<=.001){espera+=dt;if(espera>4)fallo(D.textos.agotada)}
    },
    dibuja(c){fondo(c,J.t);terreno(c);objetos(c,J.t)},
    abajo(x,y){
      if(estado==='celebra')return;
      if(estado==='fallo'){if(x<120&&y>345)inicio(r);return}
      if(R().saco&&cerca(x,y,saco.x,saco.y,26)){dedo={tipo:'saco',x,y};saco.puesto=false;J.sfx('pop');return}
      if(cerca(x,y,42,210,22)){abierta=!abierta;mensaje(abierta?D.textos.riego:D.textos.abre);J.sfx('clue');return}
      if(y>=208&&y<350){dedo={tipo:'cava',x,y};cavar(x,y);mensaje(D.textos.camino);J.sfx('pop')}
    },
    mueve(x,y){if(!dedo)return;if(dedo.tipo==='saco'){saco.x=J.lim(x,20,308);saco.y=J.lim(y,230,375)}else{trazo([dedo.x,dedo.y],[x,y]);dedo.x=x;dedo.y=y}},
    arriba(x,y){if(!dedo)return;if(dedo.tipo==='saco'){saco.x=J.lim(x,20,308);saco.y=J.lim(y,230,375);saco.puesto=true;mensaje(D.textos.abre);J.sfx('stamp')}dedo=null},
    pista(){
      if(estado==='celebra')return null;
      if(estado==='fallo')return {t:'toca',x:60,y:373};
      if(R().saco&&(!saco.puesto||!cerca(saco.x,saco.y,286,295,10)))return {t:'arrastra',puntos:[[saco.x,saco.y],[286,295]],seg:.8};
      const camino=R().camino;
      for(let p=1;p<camino.length;p++){const a=camino[p-1],b=camino[p],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/4);for(let i=0;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n,ix=Math.floor(x/S),iy=Math.floor((y-Y)/S);if(dentro(ix,iy)&&suelo[idx(ix,iy)]===TIERRA)return {t:'arrastra',puntos:camino,seg:4}}}
      if(!abierta)return {t:'toca',x:42,y:210};
      return null;
    }
  };
});
