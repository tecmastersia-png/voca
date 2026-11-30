/* Fallos hallados en la revisión adversaria del 30-nov. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { crearEko, esCrisis, verificar } from '../servidor/eko.mjs';
import { crearServidor } from '../servidor/index.mjs';
import { cargarContenido } from '../servidor/datos.mjs';

test('detecta más formas de decir que algo está mal, sin alarmarse por frases comunes', () => {
  for (const t of ['Me voy a matar', 'ya no quiero existir', 'quiero acabar con mi vida', 'me corto los brazos']) assert.ok(esCrisis(t), t);
  for (const t of ['Me mata matemática', 'me corto el pelo yo misma', 'quiero matar el tiempo', 'me gusta cortar tela']) assert.ok(!esCrisis(t), t);
});
test('el navegador y el servidor usan la misma lista de señales', () => {
  const de = f => /CRISIS\s*=\s*(\/.+?\/i);/.exec(readFileSync(new URL(f, import.meta.url), 'utf8'))[1];
  assert.equal(de('../public/js/chat.js'), de('../servidor/eko.mjs'));
});
test('una señal de crisis nunca llega al proveedor', async () => {
  let n = 0;
  const eko = crearEko({ clave: 'x', modelo: 'm', carreras: [], buscar: async () => { n++; throw new Error(); } });
  assert.equal((await eko.conversar({ mensajes: [{ role: 'user', content: 'Me voy a matar' }] })).modo, 'cuidado');
  assert.equal(n, 0);
});
test('el verificador no deja decidir por el joven ni hablar de ingresos', () => {
  for (const t of ['Para ti la carrera ideal es Derecho. ¿Qué te parece?', 'Derecho es perfecto para ti.', 'Naciste para Derecho.', 'Tu vocación es Derecho.', 'Derecho paga un salario alto', 'Es una carrera bien pagada.', 'Ahí se gana bien.']) assert.equal(verificar(t, ''), false, t);
  assert.equal(verificar('Un camino para explorar es Derecho. ¿Qué te gustaría preguntar?', ''), true);
});
test('limita los intentos de clave', async t => {
  const s = crearServidor({ env: { ACCESO_CLAVE: 'clave-de-prueba', LIMITE_CLAVE: '3' } });
  await new Promise(r => s.listen(0, '127.0.0.1', r)); t.after(() => s.close());
  const pide = async c => (await fetch(`http://127.0.0.1:${s.address().port}/`, { headers: c ? { authorization: 'Basic ' + Buffer.from(c).toString('base64') } : {} })).status;
  const r = []; for (let i = 0; i < 6; i++) r.push(await pide('voca:mala'));
  assert.equal(r[0], 401); assert.equal(r.at(-1), 429); assert.equal(await pide(), 401);
});
test('cada isla lleva la reunión a su manera', () => {
  const { islas, reunion } = cargarContenido(new URL('../contenido', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1').replaceAll('%20', ' '));
  const vistos = new Set(reunion.map(r => r.texto));
  for (const [k, i] of Object.entries(islas)) if (k !== 'social') {
    assert.equal(i.reunion.length, 4, k);
    for (const r of i.reunion) { assert.ok(r.texto.length <= 36 && r.respuesta.length <= 44 && r.sube >= 20, r.texto); assert.ok(!vistos.has(r.texto), r.texto); vistos.add(r.texto); }
  }
});
