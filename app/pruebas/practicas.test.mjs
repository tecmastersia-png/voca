import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { cargarContenido } from '../servidor/datos.mjs';
const leer = f => readFileSync(new URL('../public/js/' + f, import.meta.url), 'utf8');
const { islas } = cargarContenido(fileURLToPath(new URL('../contenido', import.meta.url)));
const js = leer('practicas-a.js') + leer('practicas-b.js'), arte = leer('practicas-arte.js');
test('cada uno de los 24 casos tiene una práctica con mecánica y dibujo que existen', () => {
  let n = 0;
  for (const [k, i] of Object.entries(islas)) for (const id of i.orden_casos) {
    const d = i.practicas[id]; assert.ok(d, k + '/' + id); n++;
    assert.ok(js.includes("registrarPractica('" + d.tipo + "'"), d.tipo);
    if (d.dibujo) assert.ok(new RegExp('^  ' + d.dibujo + ':e=>', 'm').test(arte), d.dibujo);
  }
  assert.equal(n, 24);
});
test('toda práctica se puede lograr y siempre hay algo que pensar', () => {
  for (const i of Object.values(islas)) for (const d of Object.values(i.practicas)) {
    if (d.tipo === 'revisar') assert.equal(d.partes.filter(p => p.falla).length, 1, d.titulo);
    if (d.tipo === 'juicio') for (const t of d.turnos) { assert.equal(t.op.filter(o => o[2]).length, 1); assert.ok(t.op.every(o => o[3])); }
    if (d.tipo === 'ordenar') { assert.deepEqual([...d.mezcla].sort(), d.pasos.map((_, k) => k)); assert.notDeepEqual(d.mezcla, d.pasos.map((_, k) => k)); assert.equal(d.pistas.length, d.pasos.length); }
    if (d.tipo === 'mover') for (const f of d.fichas) assert.ok(d.sitios[f.va], f.n);
    if (d.tipo === 'componer') { assert.ok(d.reglas.length >= 2); assert.ok(d.reglas.some(r => r.si.some(([k, ok]) => !ok.includes(d.grupos[k].empieza || 0))), 'no empieza resuelta: ' + d.titulo); }
    if (d.tipo === 'graduar') assert.ok(d.palancas.some(p => p.empieza < p.de || p.empieza > p.a));
  }
});
