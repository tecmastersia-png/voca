import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const leer = ruta => readFileSync(new URL(ruta, import.meta.url), 'utf8');

test('el detector y el mensaje local de cuidado coinciden con el servidor', () => {
  const cliente = leer('../public/js/chat.js');
  const servidor = leer('../servidor/eko.mjs');
  const extraer = (s, nombre) => s.match(new RegExp('const ' + nombre + ' ?= ?(.+);'))[1];
  const local = vm.runInNewContext(extraer(cliente, 'CRISIS'));
  const remoto = vm.runInNewContext(extraer(servidor, 'CRISIS'));
  for (const frase of ['quiero hacerme da\u00f1o', 'ya no quiero vivir', 'me gusta el cuidado del agua']) assert.equal(local.test(frase), remoto.test(frase));
  assert.equal(vm.runInNewContext(extraer(cliente, 'CUIDADO')), vm.runInNewContext(extraer(servidor, 'CUIDADO')));
});

test('el presupuesto abierto se muestra como rango y no como un monto inventado', () => {
  const fuente = leer('../public/js/resultados.js');
  const pago = fuente.slice(fuente.indexOf('function pago('), fuente.indexOf('function paths('));
  const ctx = { V: { bud: 'mas1500' }, soles: n => 'S/ ' + n.toLocaleString('es-PE') };
  vm.createContext(ctx); vm.runInContext(pago, ctx);
  const html = ctx.pago({ mn: 0, mx: 3000 });
  assert.match(html, /m\u00e1s de S\/ 1,500/); assert.doesNotMatch(html, /2[,. ]?500/);
  assert.match(html, /Dijiste m\u00e1s de 1500 soles/);
});

test('volver a la pregunta anterior permite cambiar el inter\u00e9s sin duplicarlo', () => {
  const fuente = leer('../public/js/caminos.js');
  const codigo = fuente.slice(fuente.indexOf('let asked=[];'), fuente.indexOf('/* --- tres caminos --- */'));
  const handlers = {}; let pregunta = 0;
  const ctx = { V: { ask: {}, int: [] }, S: {}, ok: false, nav(){}, stand(){}, resetChat(){}, el(){}, optH(){ return ''; }, paths(){}, confirmGame(){}, on(s,f){ handlers[s]=f; }, nextQ(){ return { i: ['leer','arte'][pregunta++], y: [] }; } };
  vm.createContext(ctx); vm.runInContext(codigo, ctx);
  ctx.ask(); handlers['.opt']({ dataset: { i: '0' } }); handlers['#bk']();
  handlers['.opt']({ dataset: { i: '1' } });
  assert.deepEqual(ctx.V.int, []); assert.equal(ctx.V.ask.leer, 1);
});

test('la opción abierta de presupuesto guarda el rango, no una cifra', () => {
  const f = leer('../public/js/caminos.js');
  assert.match(f, /\['mas1500','más de S\/ 1,500'\]/); assert.doesNotMatch(f, /\[2500,/);
});

test('cada ícono repetido usa degradados propios', () => {
  const c = {}; vm.createContext(c); vm.runInContext(leer('../public/js/iconos.js') + ';this.f=icoI;this.K=Object.keys(ICONOS)', c);
  for (const k of c.K) { const a = c.f(k), b = c.f(k), ids = s => [...s.matchAll(/id="([^"]+)"/g)].map(m => m[1]), usos = s => [...s.matchAll(/url\(#([^)]+)\)/g)].map(m => m[1]);
    assert.ok(usos(a).every(u => ids(a).includes(u)), k); assert.ok(!ids(a).some(i => ids(b).includes(i)), k); }
});

test('la detección de crisis reconoce frases indirectas sin alarmar por frases comunes', async () => {
  const { esCrisis } = await import('../servidor/eko.mjs');
  for (const f of ['me quiero morir', 'no quiero seguir viviendo', 'nadie me extrañaría', 'sin mí estarían mejor', 'pienso en lastimarme']) assert.ok(esCrisis(f), f);
  for (const f of ['no quiero estudiar eso', 'me muero de risa', 'quiero vivir en Cusco', 'me gusta el ensayo']) assert.ok(!esCrisis(f), f);
});
