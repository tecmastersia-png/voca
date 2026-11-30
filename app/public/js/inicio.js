if(!window.THREE){ok=false;$('#gl').hidden=true}else try{cp.p=new THREE.Vector3(0,3,16);cp.t=new THREE.Vector3(0,1.2,7);build()}catch(e){ok=false;console.error(e);$('#gl').hidden=true}

if(ok)mkPins();avatarView();if(ok)frame();addEventListener('resize',place);
if(EJEMPLO){const d=document.createElement('p');d.id='ejemplo';d.textContent='Datos de ejemplo, inventados: falta la data del reto';document.body.append(d)}
