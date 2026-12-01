if(!window.THREE){ok=false;$('#gl').hidden=true}else try{cp.p=new THREE.Vector3(0,3,16);cp.t=new THREE.Vector3(0,1.2,7);build()}catch(e){ok=false;console.error(e);$('#gl').hidden=true}

if(ok)mkPins();bienvenida();if(ok)frame();addEventListener('resize',place);
if(EJEMPLO){const d=document.createElement('p');d.id='ejemplo';d.textContent='Datos de ejemplo, inventados: falta la data del reto';document.body.append(d)}
/* Solo en local: ?sim=isla/caso abre directo una práctica, para revisarla. */
function pruebaSim(){const q=new URLSearchParams(location.search).get('sim');if(!q||!/^(localhost|127\.0\.0\.1)$/.test(location.hostname))return;const [i,c]=q.split('/');if(!ISLAS[i])return;closeChat();auto=false;activarDatos(i);if(ok)cambiarMundo(i);S.p=PROB.find(p=>p.id===c)||PROB[0];S.client=0;S.path=PATHS[0];S.k=1;S.case=[];practica(()=>bienvenida())}
addEventListener('load',()=>setTimeout(pruebaSim,400));
