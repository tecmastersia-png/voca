try{if(!window.THREE)throw 0;cp.p=new THREE.Vector3(0,3,16);cp.t=new THREE.Vector3(0,1.2,7);build()}catch(e){ok=false;console.error(e);$('#gl').hidden=true}

if(ok)mkPins();avatarView();if(ok)frame();addEventListener('resize',place);
