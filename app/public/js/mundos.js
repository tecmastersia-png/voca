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
