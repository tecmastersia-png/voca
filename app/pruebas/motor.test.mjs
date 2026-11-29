import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { cargarCatalogo, cargarContenido, revisarCaso, revisarContenido, leerCsv, paraJuego } from '../servidor/datos.mjs';
const raiz = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const mod = { exports: {} }; new Function('module', fs.readFileSync(path.join(raiz, 'public/js/motor.js'), 'utf8'))(mod);
const M = mod.exports, carpeta = path.join(raiz, '../data'), hay = fs.existsSync(path.join(carpeta, 'manantial-carreras.csv'));
const voz = (p, db) => { const T = new Set(db.flatMap(c => c.i)); return { int: p.i.filter(i => T.has(i)), game: [], str: p.f, raw: p.i.filter(i => !T.has(i)), no: [], ask: {}, pref: /universidad/.test(p.p) ? 'u' : /técnico|corta/.test(p.p) ? 't' : '' }; };

test('lee comillas, comas y saltos en un CSV', () => assert.deepEqual(leerCsv('a,b\r\n"x, ""y""",2\n'), [{ a: 'x, "y"', b: '2' }]));
test('los textos de los casos cumplen el formato', () => { const c = cargarContenido(path.join(raiz, 'contenido')); assert.deepEqual(revisarContenido(c), []); assert.equal(paraJuego(c).ISLAS.social.PROB.length, 3); });
test('un texto mal escrito se explica en español', () => assert.ok(revisarCaso({ id: 'x' }).some(e => /falta titulo/.test(e))));

test('con la data del reto', { skip: !hay && 'sin CSV del reto en esta máquina' }, async t => {
  const { carreras: db, perfiles } = cargarCatalogo(carpeta);
  await t.test('40 carreras y 10 perfiles, con tres salidas cada una', () => { assert.equal(db.length, 40); assert.equal(perfiles.length, 10); assert.ok(db.every(c => c.s.length === 3 && c.d > 0 && c.mn <= c.mx)); });
  for (const p of perfiles) await t.test(`${p.id}: tres caminos distintos, con y sin respuestas`, () => {
    for (const r of [0, 1, 2]) { const v = voz(p, db); for (let k = 0; k < 4; k++) { const q = M.pregunta(db, v, {}); if (!q) break; v.ask[q.i] = r; if (r === 0) v.int.push(q.i); }
      const l = M.tres(db, v); assert.equal(new Set(l.map(x => x.c.id)).size, 3); l.forEach(x => x.ex ? assert.equal(x.m.length, 0) : assert.ok(x.m.length > 0)); }
  });
  await t.test('P08: Derecho primero y Medicina ausente si no la confirma', () => { const l = M.tres(db, voz(perfiles[7], db)); assert.equal(l[0].c.id, 'C21'); assert.ok(!l.some(x => x.c.id === 'C11')); });
  await t.test('P09: la carrera técnica gemela no ocupa otro cupo', () => { const ids = M.tres(db, voz(perfiles[8], db)).map(x => x.c.id); assert.ok(!(ids.includes('C17') && ids.includes('C37'))); });
  await t.test('gemelo: notas, presupuesto, ciudad y familia no cambian los caminos', () => { for (const p of perfiles) { const a = M.tres(db, voz(p, db)).map(x => x.c.id); const b = M.tres(db, { ...voz(p, db), bud: 1, fam: 'que estudie medicina', wor: 'x', ciudad: 'Otra', genero: 'otro', pf: { n: { Matemática: 'C' } } }).map(x => x.c.id); assert.deepEqual(a, b); } });
  await t.test('aunque rechace todo, hay tres para explorar', () => { const v = voz(perfiles[7], db); v.no = db.map(c => c.id); assert.equal(M.tres(db, v).length, 3); });
  await t.test('lo que no le gusta baja y se puede recuperar', () => { const v = voz(perfiles[7], db); v.no = ['C21']; assert.ok(!M.tres(db, v).some(x => x.c.id === 'C21')); v.no = []; assert.equal(M.tres(db, v)[0].c.id, 'C21'); });
});

test('sin la data del reto funciona con el ejemplo', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'voca-')); for (const n of ['carreras', 'perfiles']) fs.copyFileSync(path.join(carpeta, `ejemplo-${n}.csv`), path.join(tmp, `ejemplo-${n}.csv`));
  const c = cargarCatalogo(tmp); assert.equal(c.ejemplo, true); assert.ok(c.carreras.every(x => x.s.length === 3 && x.d > 0 && x.n.includes('ejemplo')));
  for (const p of c.perfiles) assert.equal(new Set(M.tres(c.carreras, voz(p, c.carreras)).map(x => x.c.id)).size, 3);
});
