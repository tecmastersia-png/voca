/* PUENTE: se trazan vigas de nodo a nodo y un vehículo prueba la estructura.
   La fuerza de cada viga se calcula de verdad (cercha resuelta por rigideces en cada cuadro). */
registrarJuego('puente',(J,D)=>{
  const Y=196,BAJO=48,M=5.2,IZQ=44,DER=284;
  let r=-1,N=[],V=[],estado='arma',veh=null,trazo=null,sobre=null,caida=0,gente=[],olas=0,boton={x:228,y:346,w:88,h:44,e:1},rotas=[],chis=0;
  const R=()=>D.rondas[r],semilla=[];
  for(let i=0;i<40;i++)semilla.push(Math.abs(Math.sin(i*91.7)*1e4)%1);
  const nodo=(x,y,fijo,tab)=>{N.push({x,y,fijo:!!fijo,tab:!!tab,dx:0,dy:0,ox:0,oy:0,l:0});return N.length-1};
  const viga=(a,b,tab)=>{V.push({a,b,tab:!!tab,L:Math.hypot(N[a].x-N[b].x,N[a].y-N[b].y),f:0,e:tab?1:0,rota:false,marca:0})};
  const hay=(a,b)=>V.find(v=>(v.a===a&&v.b===b)||(v.a===b&&v.b===a));
  const usadas=()=>V.filter(v=>!v.tab).length;
  const puedo=(a,b)=>a!==b&&!hay(a,b)&&!(N[a].fijo&&N[b].fijo)&&Math.hypot(N[a].x-N[b].x,N[a].y-N[b].y)<86;
  function ronda(k){
    r=k;N=[];V=[];estado='arma';veh=null;caida=0;rotas=[];
    const q=R(),p=q.paneles,w=(DER-IZQ)/p,tab=[],b=i=>p+1+i;
    for(let i=0;i<=p;i++)tab.push(nodo(IZQ+i*w,Y,i===0||i===p,true));
    for(let i=0;i<p;i++)viga(tab[i],tab[i+1],true);
    for(let i=0;i<p;i++)nodo(IZQ+(i+.5)*w,Y+BAJO);
    nodo(IZQ,Y+BAJO,true);nodo(DER,Y+BAJO,true);
    const ro=q.roca?nodo(164,Y+BAJO+42,true):-1;
    /* vigas de la solución guía, por índice de nodo */
    q.sol=[];
    if(ro>=0)q.sol.push([b(p/2-1),ro],[b(p/2),ro]);
    for(let i=0;i<p;i++)q.sol.push([tab[i],b(i)],[b(i),tab[i+1]]);
    for(let i=0;i<p-1;i++)q.sol.push([b(i),b(i+1)]);
    q.sol=q.sol.slice(0,q.vigas);
    gente=[{x:20,piel:1,pelo:1,peinado:1,ropa:'#ff6d4a',esc:.5},{x:308,piel:2,pelo:0,peinado:4,ropa:'#23b59a',esc:.52},{x:293,piel:0,pelo:2,peinado:2,ropa:'#7448ff',esc:.44}];
    J.meta(k,D.rondas.length);J.decir(q.dice);
  }
  /* cercha: calcula fuerzas por viga y desplazamientos; devuelve el hundimiento mayor */
  function resuelve(cargas){
    const id=[],n=N.length,A=[];let m=0,mx=0;
    for(let i=0;i<n;i++)id.push(N[i].fijo?-1:m++*2);
    const z=m*2;
    for(let i=0;i<z;i++){A.push(new Float64Array(z+1));A[i][i]=.004}
    for(const v of V){
      const a=N[v.a],b=N[v.b],c=(b.x-a.x)/v.L,s=(b.y-a.y)/v.L,k=60/v.L,g=[[id[v.a],0,-c],[id[v.a],1,-s],[id[v.b],0,c],[id[v.b],1,s]];
      for(const p of g)if(p[0]>=0)for(const q of g)if(q[0]>=0)A[p[0]+p[1]][q[0]+q[1]]+=k*p[2]*q[2];
    }
    for(const k in cargas)if(id[k]>=0)A[id[k]+1][z]+=cargas[k];
    for(let i=0;i<z;i++){
      let p=i;for(let j=i+1;j<z;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;
      const t=A[i];A[i]=A[p];A[p]=t;const d=A[i][i]||1e-9;
      for(let j=i+1;j<z;j++){const f=A[j][i]/d;if(f)for(let k=i;k<=z;k++)A[j][k]-=f*A[i][k]}
    }
    const u=new Float64Array(z);
    for(let i=z-1;i>=0;i--){let s=A[i][z];for(let j=i+1;j<z;j++)s-=A[i][j]*u[j];u[i]=s/(A[i][i]||1e-9)}
    N.forEach((o,i)=>{o.ox=id[i]<0?0:u[id[i]];o.oy=id[i]<0?0:u[id[i]+1];mx=Math.max(mx,Math.abs(o.oy))});
    for(const v of V){const a=N[v.a],b=N[v.b],c=(b.x-a.x)/v.L,s=(b.y-a.y)/v.L;v.f=60/v.L*((b.ox-a.ox)*c+(b.oy-a.oy)*s)}
    return mx;
  }
  function cargas(){
    const o={};if(!veh||estado!=='prueba')return o;
    const p=R().paneles,w=(DER-IZQ)/p;
    for(const off of [-veh.largo/2,veh.largo/2]){
      const t=(veh.x+off-IZQ)/w;if(t<0||t>p)continue;
      const i=Math.min(p-1,Math.floor(t)),f=t-i;o[i]=(o[i]||0)+veh.peso/2*(1-f);o[i+1]=(o[i+1]||0)+veh.peso/2*f;
    }
    return o;
  }
  function probar(){
    estado='prueba';const q=R();rotas=[];V.forEach(v=>{v.marca=0});
    veh={tipo:q.vehiculo,peso:q.peso,x:-34,y:Y,largo:q.vehiculo==='camion'?44:q.vehiculo==='mototaxi'?28:20,giro:0,vy:0,rueda:0};
    J.sfx('stamp');J.decir('Mira qué vigas trabajan más.');
  }
  function rompe(v){
    estado='cae';caida=0;v.rota=true;v.marca=1;rotas=[v];J.sfx('tense');J.lento(.5);
    const a=N[v.a],b=N[v.b];J.particulas((a.x+b.x)/2,(a.y+b.y)/2,{n:16,colores:['#b9793a','#8a5a2b']});
    V.forEach((w,i)=>{w.av=(semilla[i%40]-.5)*2});
  }
  function terminaCaida(){const v=rotas[0];V.forEach(w=>{w.rota=false});J.error(v&&v.tab?D.textos.tablero:D.textos.viga,164,300);estado='arma';veh=null}
  function pasa(){
    estado='celebra';J.logro(D.textos.paso,164,120);
    gente.forEach((g,i)=>J.anima(g,{salto:1},.3,'salida',()=>J.anima(g,{salto:0},.3,'rebote'),i*.15));
    J.despues(1.6,()=>{if(r+1<D.rondas.length)ronda(r+1);else{J.meta(D.rondas.length,D.rondas.length);J.ganar()}});
  }
  const cerca=(x,y,m)=>{let k=-1,d=m;N.forEach((n,i)=>{const q=Math.hypot(n.x-x,n.y-y);if(q<d){d=q;k=i}});return k};
  const enViga=(x,y)=>V.find(v=>{
    if(v.tab)return false;const a=N[v.a],b=N[v.b],t=J.lim(((x-a.x)*(b.x-a.x)+(y-a.y)*(b.y-a.y))/(v.L*v.L),.25,.75);
    return Math.hypot(a.x+(b.x-a.x)*t-x,a.y+(b.y-a.y)*t-y)<13});
  function fondo(c,q,T){
    c.fillStyle=DIB.grad(c,0,0,0,300,q.noche?'#24306b':'#8fd0ff',q.noche?'#7a6bb5':'#e6f6ff',q.noche?'#ffb27a':'#fff3dc');c.fillRect(0,0,328,400);
    DIB.circ(c,262,72,q.noche?20:26,q.noche?'#fff4c9':'#fff1b8');
    for(let i=0;i<4;i++){const x=((i*110+T*(4+i)*(J.calm?.3:1))%420)-60,y=62+i*17;c.save();c.globalAlpha=.7;DIB.elipse(c,x,y,26,9,'#fff');DIB.elipse(c,x+14,y-6,16,9,'#fff');c.restore()}
    DIB.poli(c,[[-10,180],[50,96],[104,150],[160,82],[220,150],[270,104],[340,170],[340,260],[-10,260]],q.noche?'#5a5fa8':'#a9c7ea');
    DIB.poli(c,[[160,82],[144,102],[158,98],[170,106],[178,102]],'#fff');DIB.poli(c,[[50,96],[38,112],[50,108],[62,114]],'#fff');
    DIB.poli(c,[[-10,196],[70,150],[150,186],[240,146],[340,190],[340,310],[-10,310]],q.noche?'#466b87':'#8cc99a');
    DIB.poli(c,[[-10,250],[90,216],[170,240],[260,212],[340,244],[340,312],[-10,312]],q.noche?'#36566f':'#6db583');
    for(let i=0;i<6;i++){const x=i<3?4+i*15:284+(i-3)*14,h=18+semilla[i]*14;DIB.caja(c,x-6,Y-h-14,18,h+14,2,['#f2c48d','#e79a7a','#cfe0f5','#f6dd9b','#d9b2e8','#f2a9a0'][i]);DIB.caja(c,x-1,Y-h-6,6,7,1,q.noche?'#ffe9a0':'#5d7fb0')}
    c.fillStyle=DIB.grad(c,0,290,0,400,'#4db4f0','#1c6fc4');c.fillRect(0,306,328,94);
    for(let i=0;i<5;i++){c.save();c.globalAlpha=.35;const p=[];for(let x=-10;x<=340;x+=14)p.push([x,316+i*18+Math.sin(x*.05+olas*(1.6+i*.3)+i)*3]);DIB.linea(c,p,'#d8f3ff',2);c.restore()}
    [[0,1],[328,-1]].forEach(([x,s],k)=>{
      DIB.poli(c,[[x,Y+4],[x+s*47,Y+4],[x+s*41,Y+46],[x+s*47,Y+74],[x+s*34,310],[x+s*28,400],[x,400]],'#b07a4f');
      DIB.poli(c,[[x,Y+60],[x+s*40,Y+56],[x+s*44,Y+74],[x+s*33,300],[x,316]],'#96623d');
      for(let i=0;i<5;i++)DIB.elipse(c,x+s*(8+semilla[i+k*5]*24),Y+30+i*24,7,4,'#8a5836');
      DIB.caja(c,x-(s<0?49:0),Y+2,49,9,4,'#5fb96a');DIB.caja(c,x-(s<0?49:0),Y-2,49,6,2,'#6b7690')});
    if(q.roca){DIB.poli(c,[[138,400],[144,330],[154,296],[164,284],[176,298],[186,336],[192,400]],'#8b93a8');DIB.poli(c,[[164,284],[176,298],[186,336],[170,330]],'#a9b1c4')}
  }
  function pintaViga(c,v,T){
    const a=N[v.a],b=N[v.b];let p=[a.x+a.dx,a.y+a.dy],s=[b.x+b.dx,b.y+b.dy];
    const mx=(p[0]+s[0])/2,my=(p[1]+s[1])/2;
    if(estado==='cae'){
      const w=(v.av||0)*caida,ny=Math.min(my+caida*caida*190*(v.rota?1.2:.9),336);
      const gira=o=>[mx+(o[0]-mx)*Math.cos(w)-(o[1]-my)*Math.sin(w),ny+(o[0]-mx)*Math.sin(w)+(o[1]-my)*Math.cos(w)];p=gira(p);s=gira(s);
    }
    const k=Math.min(1,Math.abs(v.f)/M),col=k<.35?'#2fb37a':k<.7?'#f0a722':'#e5432f',e=CURVA.rebote(v.e),sx=p[0]+(s[0]-p[0])*e,sy=p[1]+(s[1]-p[1])*e;
    if(v.tab){
      DIB.linea(c,[[p[0],p[1]+3],[sx,sy+3]],'#5b3d22',12);DIB.linea(c,[p,[sx,sy]],'#c98b4a',9);
      for(let i=1;i<6;i++){const t=i/6,x=p[0]+(sx-p[0])*t,y=p[1]+(sy-p[1])*t;DIB.linea(c,[[x,y-4],[x,y+4]],'#8a5a2b',1.5)}
    }else{
      DIB.linea(c,[[p[0],p[1]+2],[sx,sy+2]],'#173a5e',9);DIB.linea(c,[p,[sx,sy]],estado==='prueba'?col:'#f3a64a',6);DIB.linea(c,[[p[0],p[1]-1.5],[sx,sy-1.5]],'#ffffff77',1.5);
      if(estado==='prueba'&&k>.12){DIB.circ(c,mx,my,5+k*5,'#fff');DIB.circ(c,mx,my,3+k*5,col)}
    }
    if(v.marca>0&&estado==='arma'){const yy=my+(v.tab?20:0);DIB.circ(c,mx,yy,11+Math.sin(T*8)*1.5,'#e5432f','#fff',2.5);DIB.texto(c,'!',mx,yy+1,{t:15,color:'#fff',peso:800})}
  }
  function pintaVehiculo(c,T){
    c.save();c.translate(veh.x,veh.y-5);c.rotate(veh.giro);
    const b=Math.sin(T*22)*.6,rue=(x,z)=>{DIB.circ(c,x,-z,z,'#22305e');DIB.circ(c,x,-z,z*.45,'#d7deec');const u=Math.cos(veh.rueda)*z*.8,w=Math.sin(veh.rueda)*z*.8;DIB.linea(c,[[x+u,-z+w],[x-u,-z-w]],'#8c97b5',1.5)};
    if(veh.tipo==='carrito'){
      DIB.persona(c,-29,1,{esc:.52,piel:2,peinado:4,ropa:'#ff5f8f',t:T,paso:veh.rueda,brazoD:80,mira:1,cara:estado==='cae'?'sorpresa':'feliz'});
      DIB.caja(c,-17,-25+b,34,15,4,'#ffc53d');for(let i=0;i<4;i++)DIB.circ(c,-11+i*7.5,-27+b,5.5,['#ff6d4a','#38c9a0','#ff8a3d','#e5432f'][i]);
      DIB.linea(c,[[0,-26],[0,-50]],'#5b3d22',2.5);DIB.poli(c,[[-20,-46],[0,-58],[20,-46]],'#ff6d4a');DIB.poli(c,[[-7,-46],[0,-58],[7,-46]],'#fff');rue(-9,7);rue(10,7);
    }else if(veh.tipo==='mototaxi'){
      DIB.caja(c,-27,-40+b,40,30,9,'#e5432f');DIB.caja(c,-22,-35+b,15,13,4,'#cdeeff');DIB.caja(c,-4,-35+b,13,13,4,'#cdeeff');DIB.caja(c,-30,-44+b,46,7,3,'#ffc53d');
      DIB.poli(c,[[12,-32+b],[25,-18+b],[25,-11+b],[10,-11+b]],'#c33825');DIB.circ(c,25,-18+b,3.5,'#fff3b0');rue(-16,8);rue(20,8);
    }else{
      DIB.caja(c,-44,-46+b,58,34,14,'#2f7fe0');DIB.caja(c,-40,-42+b,50,7,4,'#7fb7ff');DIB.texto(c,'AGUA',-15,-26+b,{t:14,color:'#fff',peso:800});
      DIB.caja(c,14,-40+b,26,28,6,'#fff');DIB.caja(c,23,-35+b,14,12,3,'#9fd8ff');DIB.circ(c,39,-15+b,3,'#ffd34d');rue(-30,8.5);rue(-10,8.5);rue(28,8.5);
    }
    c.restore();
  }
  ronda(0);
  return {
    paso(dt){
      olas+=dt;V.forEach(v=>{v.e=Math.min(1,v.e+dt*5);v.marca=Math.max(0,v.marca-dt*.12)});
      N.forEach((n,i)=>{n.l=J.mezcla(n.l,sobre===i?1:0,Math.min(1,dt*14))});
      if(estado==='cae'){
        caida+=dt;veh.vy+=420*dt;veh.y+=veh.vy*dt;veh.giro+=dt*1.6;
        if(veh.y>330&&veh.vy>0){if(!veh.agua){veh.agua=1;J.particulas(veh.x,330,{n:30,colores:['#8fd6ff','#d8f3ff','#4fb6ff'],forma:'gota',fuerza:200});J.sfx('pop')}veh.vy*=-.35;veh.y=330;veh.giro*=.5}
        if(caida>2)terminaCaida();return;
      }
      const mx=resuelve(cargas()),s=Math.min(1,dt*16);
      N.forEach(n=>{n.dx=J.mezcla(n.dx,J.lim(n.ox,-14,14),s);n.dy=J.mezcla(n.dy,J.lim(n.oy,-24,24),s)});
      if(estado!=='prueba')return;
      veh.x+=dt*(J.calm?58:74);veh.rueda+=dt*9;
      const p=R().paneles,w=(DER-IZQ)/p,t=(veh.x-IZQ)/w;
      if(t>0&&t<p){const i=Math.floor(t);veh.y=Y+J.mezcla(N[i].dy,N[i+1].dy,t-i);veh.giro=Math.atan2(N[i+1].dy-N[i].dy,w)}else{veh.y=Y;veh.giro=0}
      const peor=V.reduce((a,v)=>Math.abs(v.f)>Math.abs(a.f)?v:a,V[0]),cap=M*(J.calm?1.15:1);
      if(mx>30)rompe(V[Math.floor(J.lim(t,0,p-1))]);else if(Math.abs(peor.f)>cap)rompe(peor);else if(veh.x>365)pasa();
    },
    abajo(x,y){
      if(estado!=='arma')return;
      if(J.dentro(x,y,boton.x,boton.y,boton.w,boton.h)){boton.e=.9;J.anima(boton,{e:1},.25,'rebote');probar();return}
      const k=cerca(x,y,24);if(k>=0){trazo={a:k,x,y};sobre=k;J.sfx('pop');return}
      const v=enViga(x,y);if(v){V.splice(V.indexOf(v),1);J.sfx('pop');J.particulas(x,y,{n:8,colores:['#c98b3a','#e8b56a']});J.decir(D.textos.quitar)}
    },
    mueve(x,y){if(!trazo)return;trazo.x=x;trazo.y=y;const k=cerca(x,y,26);sobre=k>=0&&k!==trazo.a&&puedo(trazo.a,k)?k:trazo.a},
    arriba(x,y){
      if(!trazo)return;const k=cerca(x,y,28),a=trazo.a;trazo=null;sobre=null;
      if(k<0||k===a){if(Math.hypot(x-N[a].x,y-N[a].y)>30){J.sfx('tense');J.decir(D.textos.nodo)}return}
      if(hay(a,k))return;
      if(!puedo(a,k)){J.sfx('tense');J.decir(N[a].fijo&&N[k].fijo?D.textos.nodo:D.textos.larga);return}
      if(usadas()>=R().vigas){J.sfx('tense');J.temblor(3);J.decir(D.textos.sin);chis=1;J.despues(.6,()=>{chis=0});return}
      viga(a,k);J.sfx('stamp');J.particulas((N[a].x+N[k].x)/2,(N[a].y+N[k].y)/2,{n:7,colores:['#e8b56a','#fff1d0'],fuerza:70});
    },
    pista(){
      if(estado!=='arma')return null;
      const q=R(),f=q.sol.find(s=>!hay(s[0],s[1]));
      if(f&&usadas()>=q.vigas){
        const v=V.find(w=>!w.tab&&!q.sol.some(s=>(s[0]===w.a&&s[1]===w.b)||(s[0]===w.b&&s[1]===w.a)));
        if(v)return {t:'toca',x:(N[v.a].x+N[v.b].x)/2,y:(N[v.a].y+N[v.b].y)/2};
      }
      if(f)return {t:'arrastra',puntos:[[N[f[0]].x,N[f[0]].y],[N[f[1]].x,N[f[1]].y]],seg:.6};
      return {t:'toca',x:boton.x+44,y:boton.y+22};
    },
    dibuja(c){
      const T=J.t,q=R();fondo(c,q,T);
      gente.forEach((g,i)=>DIB.persona(c,g.x,Y-(g.salto||0)*16,Object.assign({},g,{t:T+i,mira:veh?J.lim((veh.x-g.x)/60,-1,1):0,cara:estado==='cae'?'sorpresa':estado==='celebra'?'feliz':'serio',brazoI:estado==='celebra'?150+Math.sin(T*14)*18:12,brazoD:estado==='celebra'?150-Math.sin(T*14)*18:12})));
      V.slice().sort((a,b)=>a.tab-b.tab).forEach(v=>pintaViga(c,v,T));
      if(trazo){const a=N[trazo.a],une=sobre!=null&&sobre!==trazo.a,b=une?N[sobre]:trazo;DIB.linea(c,[[a.x,a.y],[b.x,b.y]],une?'#2563ff':'#2563ff88',6,une?[]:[8,8])}
      if(estado!=='cae')N.forEach((n,i)=>{
        const x=n.x+n.dx,y=n.y+n.dy,l=estado==='arma'?Math.sin(T*4+i)*.8:0;
        if(trazo&&trazo.a!==i&&puedo(trazo.a,i))DIB.circ(c,x,y,15+Math.sin(T*9)*2,'#2563ff33');
        if(n.fijo)DIB.caja(c,x-9,y-9,18,18,5,'#26355f');
        DIB.circ(c,x,y,8+l+n.l*5,'#fff','#26355f',3);DIB.circ(c,x,y,3.5,n.fijo?'#26355f':'#2563ff')});
      if(veh)pintaVehiculo(c,T);
      for(let i=0;i<9;i++){const x=i<5?6+i*9:290+(i-5)*10,s=Math.sin(T*1.4+i)*3,h=314+semilla[i]*14;DIB.linea(c,[[x,350],[x+s,h]],'#2f8a56',3);DIB.elipse(c,x+s,h-2,2.6,7,'#7a4a24')}
      DIB.caja(c,8,336,312,58,20,'#ffffffee');
      for(let i=0;i<q.vigas;i++){const on=i<q.vigas-usadas(),x=20+(i%7)*18,y=364+Math.floor(i/7)*14;DIB.caja(c,x,y,14,8,3,on?'#f3a64a':'#dfe5f2',on?'#b9793a':'#c8d2e8',1.5)}
      DIB.texto(c,D.textos.quedan+' '+(q.vigas-usadas()),20,351,{t:13,al:'left',color:chis?'#c2331f':PAL.tinta});
      c.save();c.translate(boton.x+44,boton.y+20);const be=boton.e*(estado==='arma'?1+Math.sin(T*4)*.018:1);c.scale(be,be);c.globalAlpha=estado==='arma'?1:.45;
      DIB.ficha(c,-44,-20,88,40,16,'#2563ff');DIB.poli(c,[[-32,-8],[-32,8],[-19,0]],'#fff');DIB.texto(c,D.textos.probar,11,1,{t:15,color:'#fff'});c.restore();
      DIB.texto(c,D.nombres[q.vehiculo],164,44,{t:16,peso:800,color:q.noche?'#fff':PAL.tinta,filo:q.noche?'#24306b':'#ffffff',filoAncho:5});
    }
  };
});
