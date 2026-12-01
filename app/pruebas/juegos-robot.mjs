/* Juega un nivel sin navegador usando juego.pista(). Uso: node app/pruebas/juegos-robot.mjs isla [caso] */
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
const base = new URL('../', import.meta.url), js = new URL('public/js/juegos/', base);
const ctx = () => new Proxy({}, { get: (o, k) => k in o ? o[k] : k === 'measureText' ? s => ({ width: String(s).length * 7 }) : /Gradient$/.test(String(k)) ? () => ({ addColorStop(a) { if (!(a >= 0 && a <= 1)) throw Error('addColorStop ' + a); } }) : (...a) => { if (a.some(x => typeof x === 'number' && !Number.isFinite(x))) throw Error(String(k) + '(' + a + '): número no válido'); if (k === 'arc' && a[2] < 0) throw Error('arc radio negativo'); }, set: (o, k, v) => { o[k] = v; return true; } });
let oyentes = {}, semilla = 1;
const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
const nodo = () => ({ style: {}, setAttribute() {}, addEventListener(k, f) { oyentes[k] = f; }, removeEventListener() {}, append() {}, getContext: ctx, clientWidth: 328, focus() {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 328, height: 400 }) });
export function jugar(isla, caso, D, { calm = false, torpe = 0, seg = 500, s = 1 } = {}) {
  oyentes = {}; semilla = s;
  const archivo = new URL(D.juego + '.js', js); if (!existsSync(archivo)) throw Error('no existe ' + D.juego + '.js');
  let reg = null; const avisos = [];
  const caja = { console, Math, Object, sfx() {}, registrarPractica(t, f) { reg = f; }, document: { createElement: nodo, hidden: false }, window: { addEventListener() {}, removeEventListener() {}, devicePixelRatio: 1 }, innerHeight: 640, innerWidth: 360, requestAnimationFrame: () => 1, cancelAnimationFrame() {} };
  vm.createContext(caja); vm.runInContext(readFileSync(new URL('nucleo.js', js), 'utf8'), caja); vm.runInContext(readFileSync(archivo, 'utf8'), caja);
  let listo = null; const api = { calm, avisar: t => t && avisos.push(t), bien() {}, casi() {}, listo: (r, n) => { listo = [r, n]; } };
  const fin = reg(nodo(), D, api), J = vm.runInContext('juegoActual', caja); let t = 0, n = 0, quieto = 0;
  while (t < seg && !listo) {
    J.tick(1 / 60); t += 1 / 60; if (n % 6 === 0) J.pinta(); n++;
    if (torpe && n % 50 === 0 && !J.ganado && t < torpe) { const E = oyentes, r = azar(), x = azar() * 328, y = 30 + azar() * 365, e = (a, b) => ({ pointerId: 1, clientX: a, clientY: b, preventDefault() {} }); E.pointerdown(e(x, y)); if (r > .35) for (let i = 1; i < 9; i++) { E.pointermove(e(x + (azar() - .5) * 40 * i, y + (azar() - .5) * 40 * i)); J.tick(1 / 60); } E.pointerup(e(x + (azar() - .5) * 200, y + (azar() - .5) * 200)); }
    if (torpe && t < torpe) continue;
    if (J.robot()) quieto = 0; else quieto += 1 / 60; if (quieto > 60) break;
  }
  const r = { listo: !!listo, estrellas: listo?.[1], resumen: listo?.[0], seg: +t.toFixed(1), errores: J.errores, avisos }; fin(); return r;
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) {
  const isla = process.argv[2], P = JSON.parse(readFileSync(new URL('contenido/' + isla + '/practicas.json', base), 'utf8'));
  for (const [k, D] of Object.entries(P)) if (!process.argv[3] || process.argv[3] === k) { if (D.tipo !== 'juego') { console.log(k, 'todavía no es juego'); continue; } for (const calm of [false, true]) { const r = jugar(isla, k, D, { calm }); console.log(k, calm ? 'calmado' : 'normal', r.listo ? 'GANADO' : 'NO TERMINA', r.estrellas + '★', r.seg + ' s', 'errores ' + r.errores, '|', r.avisos.slice(-2).join(' / ')); } }
}
