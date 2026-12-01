import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { cargarContenido } from '../servidor/datos.mjs';
import { jugar } from './juegos-robot.mjs';
const { islas } = cargarContenido(fileURLToPath(new URL('../contenido', import.meta.url)));
const pagina = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
test('cada uno de los 24 casos tiene su propio juego y la página lo carga', () => {
  const vistos = new Set();
  for (const [k, i] of Object.entries(islas)) for (const id of i.orden_casos) {
    const d = i.practicas[id]; assert.equal(d?.tipo, 'juego', k + '/' + id); vistos.add(d.juego);
    assert.ok(existsSync(new URL(`../public/js/juegos/${d.juego}.js`, import.meta.url)), d.juego);
    assert.ok(pagina.includes(`/js/juegos/${d.juego}.js`), 'falta en index.html: ' + d.juego);
  }
  assert.equal(vistos.size, 24);
});
test('los textos de los juegos no tienen tildes rotas', () => {
  for (const [k, i] of Object.entries(islas)) for (const [id, d] of Object.entries(i.practicas)) assert.doesNotMatch(JSON.stringify(d), /[a-zA-Z]\?[a-zA-Z]|"\?[A-Za-z]|�|Ã/, k + '/' + id);
});
for (const [k, i] of Object.entries(islas)) test('el robot termina los juegos de ' + k + ' con las pistas, también en modo calmado', () => {
  for (const [id, d] of Object.entries(i.practicas)) for (const calm of [false, true]) {
    const r = jugar(k, id, d, { calm }); assert.ok(r.listo, id + (calm ? ' calmado' : '')); assert.ok(r.estrellas >= 2, id);
  }
});
