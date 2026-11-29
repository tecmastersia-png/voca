const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,Q=$('#q');
const small=()=>innerWidth<820;

/* Posiciones del mundo. Los textos viven en app/contenido. */
const POS={"losa":{"at":[-4.5,4.1],"cam":0.55,"pistas":[[-9.1,5.3],[-5.2,1.5],[-3.6,6.3]]},"cel":{"at":[4.9,4.3],"cam":-0.5,"pistas":[[6.9,4.6],[3.4,6],[2.6,4]]},"agua":{"at":[-4.6,-3.4],"cam":2.2,"pistas":[[-6.5,-5.2],[-5.2,-6.1],[-2.9,-2.6]]}};
ISLAS.social.POS=POS;
ISLAS.social.personajes={};
ISLAS.industria.POS={mototaxi:{at:[-5,3],cam:0,pistas:[[-7,4.9],[-3.4,5.4],[-6.8,1.8]]},bus:{at:[0,-5],cam:0,pistas:[[-2.2,-2.8],[1.9,-2.5],[2,-6.8]]},carga:{at:[5,3],cam:0,pistas:[[3,5.6],[6.8,5.2],[7,1.8]]}};
let islaActiva='social', PROB=ISLAS.social.PROB, SC=ISLAS.social.SCX, PATHS=ISLAS.social.PATHS;
const progreso={social:{badges:{},clues:{},log:[],solved:{},feel:{},dis:false,vis:false},industria:{badges:{},clues:{},log:[],solved:{},feel:{},dis:false,vis:false}};
function activarDatos(id){
  islaActiva=id;const isla=ISLAS[id];PROB=isla.PROB;SC=isla.SCX;PATHS=isla.PATHS;
  for(const k of ['badges','clues','log','solved','feel','dis','vis'])S[k]=progreso[id][k];
}
function guardarDatos(){for(const k of ['badges','clues','log','solved','feel','dis','vis'])progreso[islaActiva][k]=S[k]}
function posicionesIsla(id){const isla=ISLAS[id];isla.PROB.forEach(p=>Object.assign(p,{at:isla.POS[p.id].at,cam:isla.POS[p.id].cam}));Object.keys(isla.SCX).forEach(k=>isla.SCX[k].c=isla.SCX[k].pt.map((x,i)=>[x,...isla.POS[k].pistas[i]]))}
posicionesIsla('social');posicionesIsla('industria');
const TAG={esc:'Escuchar',inv:'Investigar',dia:'Juntar a las partes',arg:'Argumentar',reg:'Crear acuerdos'};
const PREP=EKO.respuestas_sin_ia;
const TRAJES={industria:[["ind","Overol y casco"],["campo","Chaleco de campo"],["blazer","Blazer y zapatillas"]],social:[["terno","Terno"],["blazer","Blazer y zapatillas"],["campo","Chaleco de campo"]]};
const AREAS=[['Tecnología',0x4f7dff,0x8fd3c0,'tec'],['Ingeniería',0xff9d3d,0xf0cf8c,'ing'],['Salud',0x23b59a,0xa6e3bd,'sal'],['Negocios',0xf2b418,0xd9dd8a,'neg'],['Arte y diseño',0xff5f8f,0xf3bccb,'art'],['Industria',0x5a7896,0xb7cbbf,'ind'],['Servicios',0xff6d4a,0xf6c9a2,'ser']];
const S={badges:{},clues:{},st:null,scene:'',skin:0xb9784f,hair:'rizos',hairC:0x1d1411,top:0x2f6bff,acc:'nada',chair:false,suit:null,p:null,client:0,path:null,k:0,pick:null,first:null,asked:false,log:[],solved:{},feel:{},topic:'',pos:null};
activarDatos('social');
const fill=t=>t.replace(/\{c\}/g,S.p?S.p.c[S.client].replace(/^(El|La|Las|Los) /,m=>m.toLowerCase()):'');
