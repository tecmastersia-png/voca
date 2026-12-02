/* Modelo didáctico: clasificaciones y compromisos son decisiones discretas.
   Agua: diferencia de turbidez simulada = 7 - 3 = 4 unidades; no implica causalidad.
   Losa: tiempo de ensayo = 40 min; cierre a las 21 retrasa el descanso 60 min.
   El ruido es desconocido si no se elige medir. Todos los valores son ficticios. */
registrarSim('agua',(X,D)=>{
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
  const mesa=K.mesa(9.4,2.8,0,1.2,.72,0x806a55);
  // En la comprobación se comparan dos muestras, no se infiere una causa.
  const ensayo=K.grupo(0,0,1);
  const muestras=[-1.4,1.4].map((x,i)=>{
    const g=new THREE.Group();g.position.set(x,.2,0);ensayo.add(g);
    g.add(X.cil(.57,.5,.12,K.std(0x485e62,.6),0,.06,0,24),
      X.cil(.47,.47,1.45,K.std(i?0x876f4b:0x85a49c,.45),0,.83,0,24),
      X.cil(.51,.51,.09,K.std(0xd6ddd2,.4),0,1.6,0,24));
    return g;
  });
  const rotulos=[X.etiqueta(V(-1.4,2,1),T.muestraArriba,''),X.etiqueta(V(1.4,2,1),T.muestraAbajo,'')];
  const aviso=X.etiqueta(V(0,2.8,1),'','');
  ensayo.visible=false;rotulos.forEach(e=>e.ver=false);aviso.ver=false;
  const fases=D.fases.map((f,fi)=>{
    const xs=f.casas.length===1?[0]:f.casas.length===2?[-2.8,2.8]:[-3.2,0,3.2];
    const casas=f.casas.map((n,i)=>{const x=xs[i],m=X.caja(2.5,.035,.75,K.std(0xd4d0c1,.9),x,.78,.1,.02);es.add(m);const e=X.etiqueta(V(x,.9,.1),n,'');return {i,p:V(x,.83,.1),m,e,multi:!!f.multi}});
    const piezas=f.piezas.map((d,i)=>{const total=f.piezas.length,x=(i%3-1)*3.2,z=total>3?(i<3?1.15:2.15):1.75;
      const g=K.grupo(x,.84,z,X.caja(2.45,.1,.65,K.std(0xf0e9d8,.85),0,0,0,.03),X.caja(.12,.11,.65,K.std(fi===0?0x527b83:0x9d7351,.8),-1.14,.02,0,.01));
      const e=X.etiqueta(V(x,1,z),d.n,'');const o={d,g,e};
      o.q=K.pieza(g,{alt:.84,alza:.2,radio:55,lejos:1.35,si:()=>fase===fi&&!corriendo,casas:()=>casas,al:c=>{if(c.multi)o.q.meta.z=-.65+i*.65;if(c.i!==d.destino)X.avisar(agua&&d.n===D.fases[1].piezas[2].n?T.error:T.mal,'mal');actualiza()},fuera:actualiza});return o});
    return {f,casas,piezas};
  });
  function visibles(){fases.forEach((f,i)=>{const v=i===fase&&!corriendo;f.casas.forEach(c=>{c.m.visible=v;c.e.ver=v});f.piezas.forEach(p=>{p.g.visible=v;p.e.ver=v})})}
  function cuenta(f){return f.piezas.filter(p=>p.q.casa).length}
  function actualiza(){if(fase<0||corriendo)return;const F=fases[fase],n=cuenta(F),min=agua?(fase===0?2:fase===1?3:1):3;
    X.sinMedidas();X.medida('n',fase===0?T.paso:fase===1?T.afirma:T.seleccion,n+' / '+min,n>=min?'ok':'ojo');
    const final=fase===fases.length-1;X.controles([{n:final ? T.probar:T.siguiente,main:true,off:n<min,f:final ? ensaya:()=>abrir(fase+1)}]);
  }
  function abrir(i){fase=i;corriendo=false;finalizado=false;mesa.visible=true;ensayo.visible=false;rotulos.forEach(e=>e.ver=false);aviso.ver=false;visibles();X.objetivo(T[D.fases[i].objetivo]);X.camara({tx:0,ty:.8,tz:.7,az:0,el:.72,d:11,an:10.6,pv:{az:0,el:.8,an:10.6},min:6,max:18});actualiza()}
  function ensaya(){corriendo=true;reloj=0;visibles();mesa.visible=false;ensayo.visible=true;rotulos.forEach(e=>e.ver=true);aviso.ver=true;X.sinMedidas();X.controles([]);X.objetivo(T.durante);X.camara({tx:0,ty:1.2,tz:1,az:0,el:.32,d:7,an:7.2,pv:{az:0,el:.38,an:7.2},min:5,max:18});sfx('clue')}
  function resultado(){
    const a=fases[0],b=fases[1],orden=a.piezas.filter(p=>p.q.casa&&p.q.casa.i===p.d.destino).length;
    let ok,detalle,revision;
    if(agua){const aciertos=b.piezas.filter(p=>p.q.casa&&p.q.casa.i===p.d.destino).length;revision=fases[2].piezas.find(p=>p.q.casa);ok=orden===2&&aciertos===3&&!!revision;detalle=aciertos+' / 3';revision=revision ? revision.d.n:T.pendiente}
    else {const hora=b.piezas.find(p=>p.q.casa&&p.q.casa.i===0),musica=b.piezas.find(p=>p.q.casa&&p.q.casa.i===1),seguimiento=b.piezas.find(p=>p.q.casa&&p.q.casa.i===2);const retraso=hora&&hora.d.v===1?60:0;const medido=!!seguimiento&&seguimiento.d.v===0;ok=orden===3&&retraso===0&&!!musica&&medido;detalle=retraso?'+60 min': '0 min';revision=medido?T.logrado:T.pendiente}
    corriendo=false;finalizado=true;X.informe({titulo:T.informe,filas:[[T.paso,orden+' / '+a.piezas.length,a.piezas.length+' / '+a.piezas.length,orden===a.piezas.length?'ok':'mal'],[agua?T.afirma:'Retraso del descanso',detalle,agua?'3 / 3':'0 min',ok?'ok':'ojo'],[T.revision,revision,T.logrado,revision===T.pendiente?'mal':''],[T.estado,ok?T.logrado:T.pendiente,T.logrado,ok?'ok':'mal']],lectura:(ok?T.bien:T.mal)+' '+T.lectura,resumen:D.resultado,otra:()=>abrir(0)})
  }
  const ob=K.observa(D.observaciones.map((d,i)=>({p:V((i-1)*4.5,2,-4.5),n:d.n,dice:d.dice,f:()=>{personas[i].habla=X.t+3}})),()=>abrir(0));
  visibles();X.objetivo(T.mirar);X.camara({tx:0,ty:1,tz:-1.6,az:0,el:.48,d:12,an:12,pv:{az:0,el:.6,an:12},min:6,max:18},true);
  return {paso(dt,t){K.paso(dt,t);fases.forEach(F=>F.piezas.forEach(p=>p.e.v.copy(p.g.position).add(V(0,.24,0))));if(corriendo){reloj+=dt;const mal=fases[0].piezas.some(p=>!p.q.casa||p.q.casa.i!==p.d.destino)||fases[1].piezas.some(p=>!p.q.casa||p.q.casa.i!==p.d.destino);muestras[1].children[1].scale.y=.65+.35*Math.min(1,reloj/5);aviso.texto(reloj<5?T.comparando:mal?T.conclusionIncierta:T.diferenciaObservada,mal&&reloj>=5?'mal':'');if(reloj>=22)resultado()}},
    auto(){if(ob.activo)return ob.auto();if(corriendo||finalizado)return null;const F=fases[fase];
      if(agua&&fase===2){const p=F.piezas[0];if(!p.q.casa)return ()=>K.pon(p.q,F.casas[0]);return ensaya}
      if(!agua&&fase===1){for(let i=0;i<3;i++){const c=F.casas[i],p=F.piezas[i*2];if(c.pieza&&c.pieza!==p.q)return ()=>K.saca(c.pieza);if(!p.q.casa)return ()=>K.pon(p.q,c)}return ensaya}
      for(const p of F.piezas){const c=F.casas[p.d.destino];if(p.q.casa!==c){if(!c.multi&&c.pieza&&c.pieza!==p.q)return ()=>K.saca(c.pieza);return ()=>K.pon(p.q,c)}}return ()=>abrir(fase+1)
    }};
});
