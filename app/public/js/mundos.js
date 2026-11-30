/* ---------- registro de islas: quién construye cada mundo, quién vive ahí y con qué traje se trabaja ---------- */
const MUNDOS={
  social:{trajes:[["terno","Terno"],["blazer","Blazer y zapatillas"],["campo","Chaleco de campo"]]},
  industria:{construir:()=>construirTaller(),trajes:[["ind","Overol y casco"],["campo","Chaleco de campo"],["blazer","Blazer y zapatillas"]],gente:{
      mototaxi:[{skin:0x8a4f2f,hair:'trenzas',hairC:0x1d1411,acc:'nada',top:0xff8a3d},{skin:0xb9784f,hair:'corto',hairC:0x8d8d98,acc:'lentes',top:0x2c6f8f},{skin:0xe0ac85,hair:'largo',hairC:0x5b3620,acc:'nada',top:0xff5f8f}],
      bus:[{skin:0xb9784f,hair:'corto',hairC:0x1d1411,acc:'gorra',top:0xffb545},{skin:0xe0ac85,hair:'mono',hairC:0x1d1411,acc:'lentes',top:0x7448ff},{skin:0x5a3220,hair:'rizos',hairC:0x1d1411,acc:'nada',top:0x23b59a}],
      carga:[{skin:0xe0ac85,hair:'mono',hairC:0x5b3620,acc:'audífonos',top:0x2f6bff},{skin:0x8a4f2f,hair:'corto',hairC:0x1d1411,acc:'nada',top:0x2c9c86},{skin:0xf4cfae,hair:'sin',hairC:0x8d8d98,acc:'lentes',top:0xc98b3a}]}},
  salud:{get construir(){return typeof construirSalud==='function'?construirSalud:null},trajes:[["sal", "Uniforme de salud"], ["campo", "Chaleco de campo"], ["blazer", "Blazer y zapatillas"]],gente:{
    campana:[{skin:0xe0ac85,hair:'largo',hairC:0x1d1411,acc:'nada',top:0xff5f8f},{skin:0x8a4f2f,hair:'corto',hairC:0x1d1411,acc:'gorra',top:0x2f6bff},{skin:0xb9784f,hair:'mono',hairC:0x8d8d98,acc:'lentes',top:0x23b59a}],
    recreo:[{skin:0x5a3220,hair:'trenzas',hairC:0x1d1411,acc:'nada',top:0xffb545},{skin:0xb9784f,hair:'corto',hairC:0x5b3620,acc:'gorra',top:0x23b59a},{skin:0xe0ac85,hair:'mono',hairC:0x8d8d98,acc:'chalina',top:0x7448ff}],
    turno:[{skin:0xf4cfae,hair:'largo',hairC:0x5b3620,acc:'nada',top:0x2f6bff},{skin:0x8a4f2f,hair:'corto',hairC:0x1d1411,acc:'lentes',top:0x23b59a},{skin:0xb9784f,hair:'rizos',hairC:0x1d1411,acc:'nada',top:0x5fb8a6}]}},
  tecnologia:{get construir(){return typeof construirTecnologia==='function'?construirTecnologia:null},trajes:[["tec", "Equipo de desarrollo"], ["blazer", "Blazer y zapatillas"], ["campo", "Chaleco de campo"]],gente:{
    biblioteca:[{skin:0xb9784f,hair:'trenzas',hairC:0x1d1411,acc:'audífonos',top:0xff5f8f},{skin:0xe0ac85,hair:'sin',hairC:0x8d8d98,acc:'lentes',top:0x5a7896},{skin:0x8a4f2f,hair:'rizos',hairC:0x1d1411,acc:'nada',top:0x7448ff}],
    bodega:[{skin:0xe0ac85,hair:'mono',hairC:0x5b3620,acc:'nada',top:0xff8a3d},{skin:0x8a4f2f,hair:'corto',hairC:0x8d8d98,acc:'gorra',top:0x23b59a},{skin:0xf4cfae,hair:'corto',hairC:0x1d1411,acc:'lentes',top:0x2f6bff}],
    colores:[{skin:0x5a3220,hair:'rizos',hairC:0x1d1411,acc:'nada',top:0x23b59a},{skin:0xb9784f,hair:'largo',hairC:0x1d1411,acc:'audífonos',top:0x7448ff},{skin:0xe0ac85,hair:'mono',hairC:0x5b3620,acc:'lentes',top:0xffb545}]}},
  arte:{get construir(){return typeof construirArte==='function'?construirArte:null},trajes:[["art", "Delantal y boina"], ["blazer", "Blazer y zapatillas"], ["campo", "Chaleco de campo"]],gente:{
    panaderia:[{skin:0xb9784f,hair:'mono',hairC:0x1d1411,acc:'chalina',top:0xffb545},{skin:0xe0ac85,hair:'corto',hairC:0x8d8d98,acc:'nada',top:0xff6d4a},{skin:0x8a4f2f,hair:'largo',hairC:0x1d1411,acc:'lentes',top:0x2f6bff}],
    cartel:[{skin:0xf4cfae,hair:'corto',hairC:0x5b3620,acc:'audífonos',top:0x23b59a},{skin:0x8a4f2f,hair:'trenzas',hairC:0x1d1411,acc:'nada',top:0xff8a3d},{skin:0xb9784f,hair:'sin',hairC:0x8d8d98,acc:'lentes',top:0x31477e}],
    mural:[{skin:0xe0ac85,hair:'mono',hairC:0x8d8d98,acc:'chalina',top:0xff5f8f},{skin:0x5a3220,hair:'rizos',hairC:0x1d1411,acc:'gorra',top:0x7448ff},{skin:0xb9784f,hair:'corto',hairC:0x5b3620,acc:'nada',top:0x5a7896}]}},
  ingenieria:{get construir(){return typeof construirIngenieria==='function'?construirIngenieria:null},trajes:[["ing", "Casco y chaleco"], ["campo", "Chaleco de campo"], ["blazer", "Blazer y zapatillas"]],gente:{
    puente:[{skin:0xb9784f,hair:'rizos',hairC:0x1d1411,acc:'audífonos',top:0xffb545},{skin:0xe0ac85,hair:'mono',hairC:0x8d8d98,acc:'lentes',top:0x7448ff},{skin:0x8a4f2f,hair:'corto',hairC:0x1d1411,acc:'gorra',top:0xff8a3d}],
    rampa:[{skin:0xe0ac85,hair:'largo',hairC:0x1d1411,acc:'lentes',top:0xff5f8f,chair:true},{skin:0xb9784f,hair:'corto',hairC:0x8d8d98,acc:'nada',top:0x2f6bff},{skin:0x5a3220,hair:'corto',hairC:0x1d1411,acc:'gorra',top:0xff8a3d}],
    cancha:[{skin:0x8a4f2f,hair:'trenzas',hairC:0x1d1411,acc:'nada',top:0x23b59a},{skin:0xf4cfae,hair:'sin',hairC:0x8d8d98,acc:'lentes',top:0x5a7896},{skin:0xb9784f,hair:'corto',hairC:0x1d1411,acc:'gorra',top:0xffb545}]}},
  negocios:{get construir(){return typeof construirNegocios==='function'?construirNegocios:null},trajes:[["neg", "Traje y maletín"], ["blazer", "Blazer y zapatillas"], ["campo", "Chaleco de campo"]],gente:{
    feria:[{skin:0xb9784f,hair:'trenzas',hairC:0x8d8d98,acc:'chalina',top:0xff6d4a},{skin:0xe0ac85,hair:'corto',hairC:0x1d1411,acc:'gorra',top:0x23b59a},{skin:0x8a4f2f,hair:'largo',hairC:0x1d1411,acc:'nada',top:0x7448ff}],
    pedidos:[{skin:0xe0ac85,hair:'mono',hairC:0x5b3620,acc:'lentes',top:0xffb545},{skin:0x5a3220,hair:'corto',hairC:0x1d1411,acc:'gorra',top:0x2f6bff},{skin:0xb9784f,hair:'largo',hairC:0x1d1411,acc:'nada',top:0xff5f8f}],
    socios:[{skin:0x8a4f2f,hair:'rizos',hairC:0x1d1411,acc:'nada',top:0xff5f8f},{skin:0xe0ac85,hair:'mono',hairC:0x1d1411,acc:'lentes',top:0x31477e},{skin:0xb9784f,hair:'trenzas',hairC:0x1d1411,acc:'nada',top:0x23b59a}]}},
  servicios:{get construir(){return typeof construirServicios==='function'?construirServicios:null},trajes:[["ser", "Chaqueta de cocina"], ["campo", "Chaleco de campo"], ["blazer", "Blazer y zapatillas"]],gente:{
    cocina:[{skin:0x8a4f2f,hair:'mono',hairC:0x1d1411,acc:'nada',top:0xffffff},{skin:0xe0ac85,hair:'corto',hairC:0x5b3620,acc:'nada',top:0xffb545},{skin:0xb9784f,hair:'corto',hairC:0x1d1411,acc:'nada',top:0x1d2a55}],
    sobras:[{skin:0xb9784f,hair:'corto',hairC:0x1d1411,acc:'gorra',top:0xff6d4a},{skin:0x8a4f2f,hair:'trenzas',hairC:0x8d8d98,acc:'chalina',top:0x23b59a},{skin:0xe0ac85,hair:'largo',hairC:0x5b3620,acc:'lentes',top:0x7448ff}],
    carta:[{skin:0xb9784f,hair:'mono',hairC:0x8d8d98,acc:'chalina',top:0xff5f8f},{skin:0xb9784f,hair:'rizos',hairC:0x1d1411,acc:'audífonos',top:0x2f6bff},{skin:0xf4cfae,hair:'sin',hairC:0x8d8d98,acc:'lentes',top:0xc98b3a}]}}
};
/* una isla se puede visitar si tiene textos y mundo */
const islaLista=k=>k==='social'||!!(ISLAS[k]&&MUNDOS[k]&&MUNDOS[k].construir);
const islaDeArea=a=>Object.keys(ISLAS).find(k=>ISLAS[k].area===a&&islaLista(k));
/* ---------- cielo propio de cada isla: alto, medio, horizonte, abajo, sol, nubes y niebla ---------- */
let skyU;
const CIELOS={
  social:[[.22,.43,.98],[.62,.70,1],[1,.84,.76],[.60,.58,.96],0xffdcae,0xf3f2ff,0xbcc6ff],
  industria:[[.10,.42,.95],[.60,.76,1],[1,.86,.62],[.58,.62,.92],0xffd79a,0xfff3e2,0xc6d2f5],
  salud:[[.06,.56,.90],[.52,.86,.96],[.90,1,.94],[.42,.78,.84],0xfff0d0,0xeffffb,0xbfe9ea],
  tecnologia:[[.12,.16,.66],[.42,.40,.96],[.94,.66,1],[.34,.30,.82],0xe2d0ff,0xe9e4ff,0xa9a6f5],
  arte:[[.42,.26,.94],[.94,.60,.94],[1,.82,.66],[.84,.52,.84],0xffd2b4,0xfff0f6,0xf0c0ea],
  ingenieria:[[.08,.44,.88],[.58,.80,.98],[1,.90,.66],[.60,.70,.86],0xffdf9e,0xfff6e4,0xc2d8ee],
  negocios:[[.30,.28,.88],[.76,.64,1],[1,.80,.60],[.66,.52,.88],0xffd08c,0xfff0e6,0xd0bff2],
  servicios:[[.14,.46,.90],[.98,.76,.62],[1,.88,.60],[.92,.62,.52],0xffc98a,0xfff1de,0xf4cdb4]
};
let atmT=0;
function atmosfera(id,ya){
  const c=CIELOS[id]||CIELOS.social;if(!skyU)return;clearInterval(atmT);
  const k=['a','b','c','e'],fin=k.map((_,i)=>new THREE.Vector3(...c[i])),col=[[sun&&sun.color,4],[puffs&&puffs.material.color,5],[scene.fog&&scene.fog.color,6]].filter(x=>x[0]).map(x=>[x[0],C(c[x[1]])]);
  const paso=f=>{k.forEach((n,i)=>skyU[n].value.lerp(fin[i],f));col.forEach(x=>x[0].lerp(x[1],f))};
  if(ya||calm)return paso(1);
  let n=0;atmT=setInterval(()=>{paso(.16);if(++n>26){paso(1);clearInterval(atmT)}},40);
}
