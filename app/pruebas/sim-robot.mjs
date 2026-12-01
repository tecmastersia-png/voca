/* Juega un simulador 3D sin navegador, con sim.auto(). Uso: node app/pruebas/sim-robot.mjs isla caso */
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';
const base = new URL('../', import.meta.url), pub = new URL('public/', base);
const ctx2d = () => new Proxy({}, { get: (o, k) => k in o ? o[k] : k === 'measureText' ? s => ({ width: String(s).length * 7 }) : /Gradient$/.test(String(k)) ? () => ({ addColorStop() {} }) : () => {}, set: (o, k, v) => { o[k] = v; return true; } });
function nodo(tag) {
  const n = { tag, hijos: [], style: {}, dataset: {}, attrs: {}, className: '', textContent: '', disabled: false, offsetHeight: 80, width: 0, height: 0, handlers: {},
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, setAttribute(k, v) { n.attrs[k] = v; }, removeAttribute() {}, addEventListener(k, f) { n.handlers[k] = f; }, removeEventListener() {}, append(...x) { n.hijos.push(...x); }, replaceChildren(...x) { n.hijos = x; }, remove() {}, focus() {}, setPointerCapture() {}, getContext: ctx2d, click() { if (!n.disabled && n.onclick) n.onclick(); },
    get children() { return n.hijos; }, querySelector(s) { n.q ||= {}; return n.q[s] ||= nodo(s); }, querySelectorAll: () => [], closest: () => null,
    set innerHTML(h) { n.hijos = [...h.matchAll(/<(span|b|i)>/g)].map(m => nodo(m[1])); }, get innerHTML() { return ''; } };
  return n;
}
export function simular(isla, caso, D, { calm = false, seg = 420, torpe = 0, s = 7 } = {}) {
  const gl = nodo('canvas'), cuerpo = nodo('body'), err = [];
  const caja = { console: { log() {}, warn() {}, error: (...a) => err.push(a.join(' ')) }, Math, Object, Float64Array, Float32Array, Uint16Array, Uint32Array, Uint8Array, Int32Array, Uint8ClampedArray, Int8Array, Int16Array, Date, performance, calm, sfx() {}, nivel: 0, small: () => true, $: () => gl, addEventListener() {}, removeEventListener() {}, innerWidth: 390, innerHeight: 844, devicePixelRatio: 1, matchMedia: () => ({ matches: false }),
    document: { createElement: nodo, createElementNS: (_, t) => nodo(t), body: cuerpo, documentElement: cuerpo, hidden: false } };
  caja.window = caja.self = caja.globalThis = caja; vm.createContext(caja); const corre = f => vm.runInContext(readFileSync(new URL(f, pub), 'utf8'), caja, { filename: f });
  corre('lib/three.min.js'); vm.runInContext('const THREE=window.THREE||self.THREE;let R={toneMappingExposure:1,render(){},getPixelRatio(){return 1}};', caja);
  const b3 = readFileSync(new URL('js/base3d.js', pub), 'utf8').split('\n').filter(l => !/^let ok=/.test(l)).join('\n'); vm.runInContext(b3, caja, { filename: 'base3d.js' });
  corre('js/sim/nucleo3d.js'); corre('js/sim/kit3d.js'); const arch = 'js/sim/' + D.nombre + '3d.js'; if (!existsSync(new URL(arch, pub))) throw Error('falta ' + arch); corre(arch);
  let fin = null; caja.__D = D; caja.__api = { fin: r => { fin = r; }, salir() {} };
  const X = vm.runInContext('crearSim(__D,__api)', caja); let inf = null; X.informe = I => { if (!inf) inf = I; };
  let sem = s; const az = () => (sem = (sem * 16807) % 2147483647) / 2147483647; let t = 0, n = 0, pasos = 0, quieto = 0, ult = 0;
  while (t < seg && !inf) {
    X.cuadro(1 / 30); t += 1 / 30; n++;
    if (torpe && t < torpe) { if (n % 12 === 0) { const x = az() * 390, y = 90 + az() * 700, h = gl.handlers, e = (a, b, type) => ({ type, pointerId: 1, clientX: a, clientY: b, stopImmediatePropagation() {}, preventDefault() {}, target: nodo('x') }); h.pointerdown?.(e(x, y, 'pointerdown')); if (az() > .4) for (let i = 1; i < 6; i++) h.pointermove?.(e(x + (az() - .5) * 60 * i, y + (az() - .5) * 60 * i, 'pointermove')); h.pointerup?.(e(x, y, 'pointerup')); } continue; }
    if (t - ult > .7) { ult = t; const a = X.sim.auto && X.sim.auto(); if (a) { a(); pasos++; quieto = 0; } else if (++quieto > 130) break; }
  }
  return { listo: !!inf, seg: +t.toFixed(0), pasos, informe: inf, err };
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) {
  const [, , isla, caso] = process.argv, P = JSON.parse(readFileSync(new URL('contenido/' + isla + '/practicas.json', base), 'utf8'));
  for (const [k, D] of Object.entries(P)) if (D.sim && (!caso || caso === k)) { for (const o of [{}, { calm: true }, { torpe: 25, s: 99 }, { torpe: 25, s: 4321 }]) { const r = simular(isla, k, D.sim, o); console.log(k, JSON.stringify(o), r.listo ? 'TERMINA' : 'NO TERMINA', r.seg + ' s', r.pasos + ' pasos', r.err.slice(0, 2).join(' / ')); if (r.informe && !o.torpe && !o.calm) console.log('   ', r.informe.titulo, '|', r.informe.filas.map(f => f.join(': ')).join(' | '), '|', r.informe.lectura); } }
}
