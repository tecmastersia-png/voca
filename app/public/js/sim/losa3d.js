/* Modelo didáctico: clasificaciones y compromisos son decisiones discretas.
   Agua: diferencia de turbidez simulada = 7 - 3 = 4 unidades; no implica causalidad.
   Losa: tiempo de ensayo = 40 min; cierre a las 21 retrasa el descanso 60 min.
   El ruido es desconocido si no se elige medir. Todos los valores son ficticios. */
registrarSim('losa',(X,D)=>{
  const es=X.escena,K=kitSim(X,D),V=K.V,T=D.textos,agua=D.nombre==='agua';
  let fase=-1,corriendo=false,reloj=0,finalizado=false;
  K.calle({fondo:7,n:5,ext:1});
  es.add(X.caja(12,.12,8,agua?MATS.tierra():MATS.concreto(),0,.05,0,.02));
  if(agua){
    es.add(X.caja(11,.04,1.5,K.std(0x527c83,.3),0,.13,-2.4,.02));
    for(let i=0;i<9;i++)es.add(X.caja(.55,.12,.24,K.std(0xa8bbb3,.3),-4.8+i*1.2,.18,-2.4,.02));
    const tubo=X.cil(.18,.18,1.4,K.std(0x82644e,.8,.3),0,.65,-3,16);tubo.rotation.z=Math.PI/2;es.add(tubo);
    [-4,4].forEach(x=>K.maceta(x,-3.5,1.3));
  } else {
    es.add(X.caja(10,.03,3.5,K.std(0x9c8270,.9),0,.13,-2.4,.01));
    [-4,4].forEach(x=>es.add(X.caja(.07,.04,3.1,0xe2d8c1,x,.16,-2.4,.01)));
    es.add(X.caja(.8,1,.55,0x29343b,3.8,.65,-3.5,.03),X.cil(.19,.19,.03,0x65727a,3.8,.68,-3.2,20));
  }
  const personas=[K.persona(-4.5,-4.5,.3,{ropa:0x6b7565,piel:0xa96f50}),K.persona(0,-4.5,0,{ropa:0x516d7a,piel:0xc7906b}),K.persona(4.5,-4.5,-.3,{ropa:0x8a6653,piel:0x916346})];
  // Un acta compacta concentra las tarjetas sin ocultar la losa.
  const mesa=K.grupo(0,0,1.15,
    X.caja(8.1,.12,3.35,K.std(0x536676,.8),0,.70,0,.06),
    X.caja(7.95,.035,3.2,K.std(0xe8e3d5,.9),0,.78,0,.03));
  // El panel del ensayo muestra el efecto de la hora y el seguimiento.
  let estadoEnsayo=0, ultimoEstado=-1, causaEnsayo='';
  const panel=X.lamina(7.2,1.35,1024,(g,w,h)=>{
    g.fillStyle=estadoEnsayo===2?'#713e35':estadoEnsayo===3?'#315d53':'#273d4b';g.fillRect(0,0,w,h);
    g.fillStyle='#ffffff';g.textAlign='center';g.textBaseline='middle';g.font='700 62px sans-serif';
    g.fillText(estadoEnsayo===2?T.pruebaMal:estadoEnsayo===3?T.pruebaBien:T.pruebaInicio,w/2,h*.36);
    g.font='500 46px sans-serif';g.fillText(estadoEnsayo===2?causaEnsayo:estadoEnsayo===3?T.pruebaDescanso:T.pruebaTiempo,w/2,h*.72);
  },0,2.85,-3.8,true);panel.malla.visible=false;
  const ondas=[];for(let i=0;i<3;i++){const o=X.cil(.13,.13,.07,K.std(0xe0a45b,.7),3.1-i*.48,1.15+i*.25,-3.3,12);es.add(o);o.visible=false;ondas.push(o)}
  const fases=D.fases.map((f,fi)=>{
    const xs=f.casas.length===1?[0]:f.casas.length===2?[-2.8,2.8]:[-2.55,0,2.55];
    const casas=f.casas.map((n,i)=>{const x=xs[i],m=X.caja(2.3,.035,.75,K.std(0xd4d0c1,.9),x,.78,.1,.02);es.add(m);const e=X.etiqueta(V(x,.9,.1),n,'');return {i,p:V(x,.83,.1),m,e,multi:!!f.multi}});
    const piezas=f.piezas.map((d,i)=>{const total=f.piezas.length,x=total>3?(Math.floor(i/2)-1)*2.55:(i-1)*2.55,z=total>3?(i%2?2.25:1.25):1.8;
      const g=K.grupo(x,.84,z,X.caja(2.25,.1,.65,K.std(0xf0e9d8,.85),0,0,0,.03),X.caja(.12,.11,.65,K.std(fi===0?0x527b83:0x9d7351,.8),-1.04,.02,0,.01));
      const e=X.etiqueta(V(x,1,z),d.n,'');const o={d,g,e};
      o.q=K.pieza(g,{alt:.84,alza:.2,radio:55,lejos:1.35,si:()=>fase===fi&&!corriendo,casas:()=>casas,al:c=>{if(c.multi)o.q.meta.z=-.65+i*.65;if(c.i!==d.destino)X.avisar(agua&&d.n===D.fases[1].piezas[2].n?T.error:T.mal,'mal');actualiza()},fuera:actualiza});return o});
    return {f,casas,piezas};
  });
  function visibles(){mesa.visible=fase>=0&&!corriendo;fases.forEach((f,i)=>{const v=i===fase&&!corriendo;f.casas.forEach(c=>{c.m.visible=v;c.e.ver=v});f.piezas.forEach(p=>{p.g.visible=v;p.e.ver=v})})}
  function cuenta(f){return f.piezas.filter(p=>p.q.casa).length}
  function actualiza(){if(fase<0||corriendo)return;const F=fases[fase],n=cuenta(F),min=agua?(fase===0?2:fase===1?3:1):3;
    X.sinMedidas();X.medida('n',fase===0?T.paso:fase===1?T.afirma:T.seleccion,n+' / '+min,n>=min?'ok':'ojo');
    F.casas.forEach(c=>{c.e.ver=!c.pieza});
    const final=fase===fases.length-1;X.controles([{n:final ? T.probar:T.siguiente,main:true,off:n<min,f:final ? ensaya:()=>abrir(fase+1)}]);
  }
  function abrir(i){fase=i;corriendo=false;finalizado=false;visibles();X.objetivo(T[D.fases[i].objetivo]);X.camara({tx:0,ty:.8,tz:.7,az:0,el:.72,d:11,an:9.2,pv:{az:0,el:.95,an:8.8},min:6,max:18});actualiza()}
  function ensaya(){corriendo=true;reloj=0;estadoEnsayo=0;ultimoEstado=-1;visibles();panel.malla.visible=true;X.sinMedidas();X.controles([]);X.objetivo(T.durante);X.camara({tx:0,ty:1.5,tz:-3.6,az:0,el:.18,d:9,an:10,pv:{az:0,el:.25,an:9.4},min:6,max:18});sfx('pop')}
  function resultado(){
    const a=fases[0],b=fases[1],orden=a.piezas.filter(p=>p.q.casa&&p.q.casa.i===p.d.destino).length;
    let ok,detalle,revision;
    if(agua){const aciertos=b.piezas.filter(p=>p.q.casa&&p.q.casa.i===p.d.destino).length;revision=fases[2].piezas.find(p=>p.q.casa);ok=orden===2&&aciertos===3&&!!revision;detalle=aciertos+' / 3';revision=revision ? revision.d.n:T.pendiente}
    else {const hora=b.piezas.find(p=>p.q.casa&&p.q.casa.i===0),musica=b.piezas.find(p=>p.q.casa&&p.q.casa.i===1),seguimiento=b.piezas.find(p=>p.q.casa&&p.q.casa.i===2);const retraso=hora&&hora.d.v===1?60:0;const medido=!!seguimiento&&seguimiento.d.v===0;ok=orden===3&&retraso===0&&!!musica&&medido;detalle=retraso?'+60 min': '0 min';revision=medido?T.logrado:T.pendiente}
    corriendo=false;finalizado=true;panel.malla.visible=false;ondas.forEach(o=>o.visible=false);X.informe({titulo:T.informe,filas:[[T.paso,orden+' / '+a.piezas.length,a.piezas.length+' / '+a.piezas.length,orden===a.piezas.length?'ok':'mal'],[agua?T.afirma:'Retraso del descanso',detalle,agua?'3 / 3':'0 min',ok?'ok':'ojo'],[T.revision,revision,T.logrado,revision===T.pendiente?'mal':''],[T.estado,ok?T.logrado:T.pendiente,T.logrado,ok?'ok':'mal']],lectura:(ok?T.bien:T.mal)+' '+T.lectura,resumen:D.resultado,otra:()=>abrir(orden===3?1:0)})
  }
  const ob=K.observa(D.observaciones.map((d,i)=>({p:V((i-1)*4.5,2,-4.5),n:d.n,dice:d.dice,f:()=>{personas[i].habla=X.t+3}})),()=>abrir(0));
  visibles();X.objetivo(T.mirar);X.camara({tx:0,ty:1,tz:-1.6,az:0,el:.48,d:12,an:12,pv:{az:0,el:.6,an:12},min:6,max:18},true);
  return {paso(dt,t){K.paso(dt,t);fases.forEach(F=>F.piezas.forEach(p=>p.e.v.copy(p.g.position).add(V(0,.24,0))));if(corriendo){reloj+=dt;
      const hora=fases[1].piezas.find(p=>p.q.casa&&p.q.casa.i===0);
      const revision=fases[1].piezas.find(p=>p.q.casa&&p.q.casa.i===2);
      const malHora=hora&&hora.d.v===1, sinMedir=revision&&revision.d.v===1;
      const malOrden=fases[0].piezas.some(p=>!p.q.casa||p.q.casa.i!==p.d.destino);
      causaEnsayo=malOrden?T.pruebaOrden:malHora?T.pruebaHora:T.pruebaSinMedir;
      estadoEnsayo=reloj<8?1:(malHora||sinMedir||malOrden?2:3);
      if(estadoEnsayo!==ultimoEstado){panel.pinta();if(estadoEnsayo===2)sfx('tense');if(estadoEnsayo===3)sfx('warm');ultimoEstado=estadoEnsayo}
      ondas.forEach((o,i)=>{o.visible=reloj<8||(malHora&&reloj<18);o.scale.setScalar(1+.35*Math.sin(reloj*5-i));});
      personas[0].gesto=estadoEnsayo===2?'malestar':estadoEnsayo===3?'alivio':'neutro';
      personas[1].f.userData.brazo('D',reloj<8?-.5+Math.sin(reloj*4)*.3:0,.1,-.3);
      if(reloj>=24)resultado()}},
    auto(){if(ob.activo)return ob.auto();if(corriendo||finalizado)return null;const F=fases[fase];
      if(agua&&fase===2){const p=F.piezas[0];if(!p.q.casa)return ()=>K.pon(p.q,F.casas[0]);return ensaya}
      if(!agua&&fase===1){for(let i=0;i<3;i++){const c=F.casas[i],p=F.piezas[i*2];if(c.pieza&&c.pieza!==p.q)return ()=>K.saca(c.pieza);if(!p.q.casa)return ()=>K.pon(p.q,c)}return ensaya}
      for(const p of F.piezas){const c=F.casas[p.d.destino];if(p.q.casa!==c){if(!c.multi&&c.pieza&&c.pieza!==p.q)return ()=>K.saca(c.pieza);return ()=>K.pon(p.q,c)}}return ()=>abrir(fase+1)
    }};
});
