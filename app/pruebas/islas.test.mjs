import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { cargarContenido, revisarContenido, paraJuego } from '../servidor/datos.mjs';
const contenido = () => cargarContenido(fileURLToPath(new URL('../contenido', import.meta.url)));

test('las islas conservan sus casos y salidas, y resuelven la carrera por la ficha', () => {
 const c=contenido();assert.deepEqual(revisarContenido(c),[]);
 const juego=paraJuego(c,[{id:'automotriz',n:'Mecatr\u00f3nica Automotriz'}]);
 assert.deepEqual(juego.ISLAS.industria.PROB.map(p=>p.id),['mototaxi','bus','carga']);
 assert.deepEqual(juego.ISLAS.industria.PATHS.map(p=>p.n),['Diagn\u00f3stico automotriz','Talleres','Concesionarios']);
 assert.deepEqual([...new Set([...juego.ISLAS.industria.PROB.flatMap(p=>[...p.o1,...p.o3]),...juego.ISLAS.industria.PATHS.flatMap(p=>p.o)].map(o=>o[1]))].sort(),['arg','dia','esc','inv','reg']);
 assert.equal(juego.ISLAS.industria.carreraId,'automotriz');assert.equal(juego.ISLAS.social.carreraId,null);
 for(const p of juego.ISLAS.industria.PROB)for(const salida of juego.ISLAS.industria.PATHS)assert.ok(p.fin[salida.id]);
});
test('el validador explica errores de los borradores y sus finales', () => {
 const c=contenido();delete c.islas.industria.casos[0].finales.venta;delete c.islas.industria.area;c.islas.industria.salidas[0].opciones[0].escena='otra';
 const texto=revisarContenido(c).join(' ');assert.match(texto,/isla.json/);assert.match(texto,/final de venta/);assert.match(texto,/escena/);
});
test('el progreso de cada isla se conserva al cambiar y no contamina la otra', () => {
 const juego=paraJuego(contenido());const fuente=fs.readFileSync(new URL('../public/js/estado.js',import.meta.url),'utf8');
 const ctx={ISLAS:juego.ISLAS,EKO:juego.EKO,document:{querySelector:()=>({})},matchMedia:()=>({matches:false})};vm.createContext(ctx);vm.runInContext(fuente,ctx);
 assert.equal(vm.runInContext("S.solved.losa=1;S.badges.esc=1;S.log.push({tag:'esc'});guardarDatos();activarDatos('industria');Object.keys(S.solved).length",ctx),0);
 assert.equal(vm.runInContext("S.solved.bus=1;S.badges.inv=1;guardarDatos();activarDatos('social');[S.solved.losa,S.solved.bus,S.badges.esc,S.badges.inv,S.log.length].join(',')",ctx),'1,,1,,1');
 assert.equal(vm.runInContext("guardarDatos();activarDatos('industria');[S.solved.bus,S.badges.inv,S.log.length].join(',')",ctx),'1,1,0');
});

test('cada isla usa las salidas exactas de su carrera en la base y tiene mundo con personajes', { skip: !fs.existsSync(new URL('../../data/manantial-carreras.csv', import.meta.url)) && 'sin CSV' }, async () => {
  const { cargarCatalogo } = await import('../servidor/datos.mjs'); const db = cargarCatalogo(fileURLToPath(new URL('../../data', import.meta.url))).carreras;
  const ctx = {}; vm.createContext(ctx); const juego = paraJuego(contenido(), db); ctx.ISLAS = juego.ISLAS; vm.runInContext(fs.readFileSync(new URL('../public/js/mundos.js', import.meta.url), 'utf8') + ';this.M=MUNDOS', ctx);
  for (const [k, v] of Object.entries(juego.ISLAS)) { const c = db.find(x => x.n === v.carrera); assert.ok(c, v.carrera); assert.equal(c.a, v.area); assert.deepEqual(v.PATHS.map(p => p.n), c.s, k);
    if (ctx.M[k]?.construir) { for (const p of v.PROB) assert.equal(ctx.M[k].gente[p.id]?.length, 3, k + ' ' + p.id); assert.ok(ctx.M[k].trajes.length >= 2); } }
});
