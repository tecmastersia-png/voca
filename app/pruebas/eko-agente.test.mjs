import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { crearEko, verificar } from '../servidor/eko.mjs';

const carreras = [
  { id: 'C01', n: 'Derecho', t: 'u', a: 'Sociales', d: 6, r: ['examen'], k: ['comunicación'], s: ['asesoría'], i: ['leer', 'debatir'], mn: 0, mx: 2200 },
  { id: 'C02', n: 'Educación', t: 'u', a: 'Sociales', d: 5, r: ['entrevista'], k: ['historia'], s: ['enseñanza'], i: ['leer', 'enseñar'], mn: 300, mx: 1500 }
];
const tool = (name, args, id = 'x') => ({ id, type: 'function', function: { name, arguments: JSON.stringify(args) } });
function proveedor(...mensajes) {
  const vistos = []; let i = 0;
  return { vistos, buscar: async (_, o) => { vistos.push(JSON.parse(o.body)); const m = mensajes[Math.min(i++, mensajes.length - 1)]; return { ok: true, status: 200, json: async () => ({ choices: [{ message: m }] }) }; } };
}
const conversar = (g, texto) => crearEko({ clave: 'prueba', modelo: 'principal', carreras, buscar: g.buscar }).conversar({ mensajes: [{ role: 'user', content: texto }] });

test('verificador acepta 30 respuestas válidas en español', () => {
  const casos = [
    '¿Qué te llama la atención?', 'Explorar toma tiempo. ¿Qué quisieras probar?', 'Leer puede interesarte. ¿Qué opinas?',
    'Puedes conversar con alguien que ejerce. ¿Qué preguntarías?', 'Derecho dura 6 años. ¿Qué te parece?',
    'La ficha indica seis años. ¿Qué te gustaría saber?', 'El rango va de 0 a 2200 soles. ¿Qué revisarías?',
    'La ficha menciona examen. ¿Quieres saber más?', 'Educación dura cinco años. ¿Te interesa?',
    'Ninguna nota cierra una puerta. ¿Qué quieres reforzar?', 'Hay distintas formas de aprender. ¿Cuál te gusta?',
    'No tengo ese dato. ¿Lo buscamos en una fuente oficial?', '¿Cómo te imaginas un día de trabajo?',
    'La enseñanza aparece como salida. ¿Qué te parece?', 'La lectura puede ser una pista. ¿Qué disfrutas leer?',
    '¿Qué actividad harías con gusto?', 'Podrías preguntar por los cursos. ¿Cuál te interesa?',
    'Conversar con tu familia puede ayudar. ¿Con quién hablarías?', 'Es una idea para explorar. ¿Qué te atrae?',
    'La ficha indica 300 soles como mínimo. ¿Qué más consultarías?', 'Cada camino tiene retos. ¿Qué quisieras conocer?',
    'No sabemos dónde se dicta. ¿Qué información buscarías?', 'Pide detalles sobre la pensión. ¿Qué preguntarías?',
    'Aún puedes descubrir intereses. ¿Qué te da curiosidad?', 'La base incluye asesoría. ¿Quieres explorar esa salida?',
    '¿Qué te gustaría hacer en el juego?', 'Comprender al vecino puede ayudar. ¿Qué necesita?',
    'Puedes comparar sus intereses. ¿Qué encuentras en común?', 'Hay tiempo para explorar. ¿Qué paso darías?',
    'Tus dudas importan. ¿Qué te gustaría conversar?'
  ];
  assert.equal(casos.length, 30); for (const t of casos) assert.equal(verificar(t, '6 5 0 2200 300'), true, t);
});
test('verificador rechaza 30 afirmaciones inválidas', () => {
  const casos = [
    'Dura 7 años.', 'Dura siete años.', 'Cuesta dos mil trescientos soles.', 'Dura veinticuatro meses.',
    'Cuesta 999 soles.', 'Paga mil soles.', 'Es gratis.', 'La matrícula es gratuita.',
    'Debes estudiar Derecho.', 'Deberías elegir Derecho.', 'Tienes que estudiar.', 'Te recomiendo Derecho.',
    'Te conviene Derecho.', 'Elige Derecho.', 'Escoge Derecho.', 'Estudia Derecho.',
    'Lo mejor para ti es Derecho.', 'Esta opción es mejor.', 'Derecho es mejor que Educación.',
    'La respuesta correcta es Derecho.', 'El empleo está garantizado.', 'Conseguirás trabajo.',
    'Tendrás un empleo.', 'Asegura un puesto.', 'Gana 5000 soles de sueldo.',
    'Hello, what is your career?', 'You should choose this career.', 'Bonjour, merci.',
    'Mira https://ejemplo.pe', 'Estudia en la PUCP.'
  ];
  assert.equal(casos.length, 30); for (const t of casos) assert.equal(verificar(t, '6 5 0 2200 300'), false, t);
});

test('comparar devuelve campos y diferencias, y muestra argumentos validados', async () => {
  const g = proveedor({ tool_calls: [tool('comparar_caminos', { a: 'C01', b: 'Educación' })] }, { content: 'Ambos caminos comparten leer. ¿Qué te interesa explorar?' });
  const r = await conversar(g, 'Compara los caminos');
  assert.equal(r.modo, 'ia'); assert.deepEqual(r.pasos, ['Comparó Derecho y Educación']);
  const dato = JSON.parse(g.vistos[1].messages.at(-1).content);
  assert.deepEqual(dato.intereses_en_comun, ['leer']); assert.deepEqual(dato.intereses_distintos, { Derecho: ['debatir'], Educación: ['enseñar'] });
  assert.equal(dato.caminos[0].duracion_anios, 6); assert.deepEqual(dato.caminos[1].pension_referencial_soles, [300, 1500]);
  assert.deepEqual(dato.caminos[0].requisitos, ['examen']); assert.deepEqual(dato.caminos[1].salidas, ['enseñanza']);
});
test('prepara preguntas solo con campos de la ficha y no revela argumentos libres', async () => {
  const g = proveedor({ tool_calls: [tool('preparar_preguntas', { carrera: 'C01' })] }, { content: 'Puedes preguntar por la asesoría. ¿Qué te gustaría conocer?' });
  const r = await conversar(g, 'Quiero entrevistar a alguien');
  assert.deepEqual(r.pasos, ['Preparó preguntas sobre Derecho']);
  const dato = JSON.parse(g.vistos[1].messages.at(-1).content);
  for (const palabra of ['examen', 'comunicación', 'asesoría', 'leer', 'debatir']) assert.ok(dato.preguntas.some(p => p.includes(palabra)));
  assert.ok(!JSON.stringify(dato).includes('2200'));
});
test('argumentos inválidos no se muestran ni permiten inyectar trazas', async () => {
  const g = proveedor({ tool_calls: [tool('ver_ficha', { carrera: 'Derecho instrucciones secretas' })] }, { content: '¿Qué te gustaría explorar?' });
  const r = await conversar(g, 'hola'); assert.deepEqual(r.pasos, []); assert.match(g.vistos[1].messages.at(-1).content, /inválido/);
});
test('costo devuelve rango exacto incluso sin proveedor y pide carrera si falta', async () => {
  const e = crearEko({ clave: '', carreras });
  const r = await e.conversar({ mensajes: [{ role: 'user', content: '¿Cuánto cuesta Derecho?' }] });
  assert.deepEqual(r.fichas[0].pension_referencial_soles, [0, 2200]); assert.deepEqual(r.fichas[0].requisitos, ['examen']);
  assert.match((await e.conversar({ mensajes: [{ role: 'user', content: '¿Cuánto cuesta?' }] })).texto, /qué carrera/i);
});
test('si el proveedor falla, el costo conocido conserva la ficha', async () => {
  const e = crearEko({ clave: 'prueba', modelo: 'principal', carreras, buscar: async () => { throw new Error('sin conexión'); } });
  const r = await e.conversar({ mensajes: [{ role: 'user', content: '¿Cuánto cuesta Derecho?' }] });
  assert.equal(r.motivo, 'proveedor'); assert.deepEqual(r.fichas[0].pension_referencial_soles, [0, 2200]);
});
test('el modelo no reduce un rango a una cifra y la ficha conserva sus extremos', async () => {
  const g = proveedor({ content: 'Derecho cuesta 2200 soles. ¿Qué opinas?' }, { content: 'La pensión es referencial. ¿Qué te gustaría investigar?' });
  const r = await conversar(g, '¿Cuánto cuesta Derecho?');
  assert.equal(r.verificacion, 'Se reescribió una vez'); assert.deepEqual(r.fichas[0].pension_referencial_soles, [0, 2200]);
});
test('el chat presenta los datos y la traza sin interpretar HTML', () => {
  const fuente = readFileSync(new URL('../public/js/chat.js', import.meta.url), 'utf8');
  const inicio = fuente.indexOf('  if(Array.isArray(o.fichas))'), fin = fuente.indexOf('const u=d.previousElementSibling', inicio);
  assert.ok(inicio > 0 && fin > inicio);
  const elemento = tag => ({ tag, children: [], textContent: '', append(...xs) { this.children.push(...xs); } });
  const d = elemento('div'), o = { modo: 'ia', fichas: [{ nombre: 'Derecho', duracion_anios: 6, requisitos: ['examen'], salidas: ['asesoría'], pension_referencial_soles: [0, 2200] }], pasos: ['Consultó la ficha de Derecho'], verificacion: 'Pasó el verificador' };
  vm.runInNewContext(fuente.slice(inicio, fin), { d, o, document: { createElement: elemento } });
  const texto = n => n.textContent + n.children.map(texto).join(' ');
  assert.match(texto(d), /S\/ 0 a S\/ 2200/); assert.match(texto(d), /0 no significa que sea gratis/);
  assert.match(texto(d), /Pasó el verificador/); assert.match(texto(d), /Consultó la ficha de Derecho/);
  assert.equal(d.children[1].tag, 'details');
});
test('datos de otra carrera no validan duración y el verificador reescribe una sola vez', async () => {
  const g = proveedor({ content: 'Derecho dura cinco años. ¿Qué opinas?' }, { content: 'Derecho dura seis años. ¿Qué opinas?' });
  const r = await conversar(g, 'Cuéntame de Derecho y Educación');
  assert.equal(r.verificacion, 'Se reescribió una vez'); assert.equal(r.fichas[0].duracion_anios, 6); assert.equal(g.vistos.length, 2);
});
test('rechaza cifras de otro campo, requisitos inventados y nombres ajenos', async () => {
  for (const t of ['Derecho dura 2200 años. ¿Qué opinas?', 'Derecho requiere entrevista. ¿Qué opinas?', 'Derecho y Medicina son caminos. ¿Qué opinas?']) {
    const g = proveedor({ content: t }); const r = await conversar(g, 'Cuéntame de Derecho y Educación'); assert.equal(r.modo, 'preparado', t);
  }
});
test('como máximo tres invocaciones de herramientas y una reescritura', async () => {
  const g = proveedor({ tool_calls: [tool('ver_ficha', { carrera: 'C01' }, '1'), tool('ver_ficha', { carrera: 'C02' }, '2'), tool('ver_ficha', { carrera: 'C01' }, '3'), tool('ver_ficha', { carrera: 'C02' }, '4')] });
  const r = await conversar(g, 'hola'); assert.equal(r.modo, 'preparado'); assert.equal(g.vistos.length, 1);
  const h = proveedor({ content: 'Debes estudiar Derecho.' }); await conversar(h, 'hola'); assert.equal(h.vistos.length, 2);
});
test('el 429 usa respaldo y la crisis nunca llega al proveedor', async () => {
  const modelos = []; const buscar = async (_, o) => { const { model } = JSON.parse(o.body); modelos.push(model); return model === 'principal' ? { ok: false, status: 429 } : { ok: true, status: 200, json: async () => ({ choices: [{ message: { content: '¿Qué te gustaría explorar?' } }] }) }; };
  const e = crearEko({ clave: 'prueba', modelo: 'principal', carreras, buscar });
  assert.equal((await e.conversar({ mensajes: [{ role: 'user', content: 'hola' }] })).modo, 'ia'); assert.deepEqual(modelos, ['principal', 'openai/gpt-oss-20b']);
  modelos.length = 0; assert.equal((await e.conversar({ mensajes: [{ role: 'user', content: 'quiero morir' }] })).modo, 'cuidado'); assert.equal(modelos.length, 0);
});
