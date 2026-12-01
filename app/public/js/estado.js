const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,Q=$('#q');
const small=()=>innerWidth<820;

/* Posiciones del mundo. Los textos viven en app/contenido. */
const POS={"losa":{"at":[-4.5,4.1],"cam":0.55,"pistas":[[-9.1,5.3],[-5.2,1.5],[-3.6,6.3]]},"cel":{"at":[4.9,4.3],"cam":-0.5,"pistas":[[6.9,4.6],[3.4,6],[2.6,4]]},"agua":{"at":[-4.6,-3.4],"cam":2.2,"pistas":[[-6.5,-5.2],[-5.2,-6.1],[-2.9,-2.6]]}};
Object.keys(ISLAS).forEach(k=>{ISLAS[k].POS=k==='social'?POS:Object.fromEntries(ISLAS[k].PROB.map(p=>[p.id,{at:[0,0],cam:0,pistas:[[0,0],[0,0],[0,0]]}]))});
let islaActiva='social', PROB=ISLAS.social.PROB, SC=ISLAS.social.SCX, PATHS=ISLAS.social.PATHS;
const progreso=Object.fromEntries(Object.keys(ISLAS).map(k=>[k,{badges:{},clues:{},log:[],solved:{},feel:{},dis:false,vis:false,pendientes:{}}]));
function activarDatos(id){
  islaActiva=id;const isla=ISLAS[id];PROB=isla.PROB;SC=isla.SCX;PATHS=isla.PATHS;
  for(const k of ['badges','clues','log','solved','feel','dis','vis','pendientes'])S[k]=progreso[id][k];
}
function guardarDatos(){for(const k of ['badges','clues','log','solved','feel','dis','vis','pendientes'])progreso[islaActiva][k]=S[k]}
function posicionesIsla(id){const isla=ISLAS[id];isla.PROB.forEach(p=>Object.assign(p,{at:isla.POS[p.id].at,cam:isla.POS[p.id].cam}));Object.keys(isla.SCX).forEach(k=>isla.SCX[k].c=isla.SCX[k].pt.map((x,i)=>[x,...isla.POS[k].pistas[i]]))}
Object.keys(ISLAS).forEach(posicionesIsla);
const TAG={esc:'Escuchar',inv:'Investigar',dia:'Juntar a las partes',arg:'Argumentar',reg:'Crear acuerdos'};
const PREP=EKO.respuestas_sin_ia;
const AREAS=[['Tecnología',0x4f7dff,0x8fd3c0,'tec'],['Ingeniería',0xff9d3d,0xf0cf8c,'ing'],['Salud',0x23b59a,0xa6e3bd,'sal'],['Negocios',0xf2b418,0xd9dd8a,'neg'],['Arte y diseño',0xff5f8f,0xf3bccb,'art'],['Industria',0x5a7896,0xb7cbbf,'ind'],['Servicios',0xff6d4a,0xf6c9a2,'ser']];
const S={badges:{},clues:{},st:null,scene:'',skin:0xb9784f,hair:'rizos',hairC:0x1d1411,top:0x2f6bff,acc:'nada',chair:false,suit:null,p:null,client:0,path:null,k:0,pick:null,first:null,asked:false,log:[],solved:{},feel:{},topic:'',pos:null};
activarDatos('social');
const fill=t=>t.replace(/\{c\}/g,S.p?S.p.c[S.client].replace(/^(El|La|Las|Los) /,m=>m.toLowerCase()):'');

function sugeridas(db,islas,v){
  const intereses=new Set(v.int||[]);if(!intereses.size)return [];
  return Object.keys(islas).map((id,orden)=>{const isla=islas[id],c=db.find(x=>x.id===isla.carreraId),cs=c?[c]:db.filter(x=>x.a===isla.area);return {id,orden,n:new Set(cs.flatMap(x=>x.i||[]).filter(i=>intereses.has(i))).size}}).filter(x=>x.n).sort((a,b)=>b.n-a.n||a.orden-b.orden).slice(0,3).map(x=>x.id)
}
function guardarCaso(s){if(!s.p||!Array.isArray(s.case)||!s.path||s.solved[s.p.id])return;s.pendientes[s.p.id]={k:s.k,case:s.case.map(x=>x.slice()),client:s.client,path:s.path.id,suit:s.suit,clues:(s.clues[s.p.id]||[]).slice()};for(let i=s.log.length;i--;)if(s.log[i].p===s.p.id&&s.log[i].m>=s.k)s.log.splice(i,1)}
function recuperarCaso(s,p,paths){const a=s.pendientes[p.id];if(!a)return false;const path=paths.find(x=>x.id===a.path);if(!path)return false;Object.assign(s,{p,k:a.k,case:a.case.map(x=>x.slice()),client:a.client,path,suit:a.suit});s.clues[p.id]=a.clues.slice();return true}
