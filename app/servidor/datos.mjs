/* Lee los CSV del reto (nunca van a Git) y los textos de app/contenido. */
import fs from 'node:fs';
import path from 'node:path';

export function leerCsv(texto) {
  const filas = []; let f = [], c = '', q = false;
  const t = texto.replace(/^\uFEFF/, '');
  for (let i = 0; i < t.length; i++) {
    const x = t[i];
    if (q) { if (x === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; }
    else if (x === '"') q = true;
    else if (x === ',') { f.push(c); c = ''; }
    else if (x === '\n' || x === '\r') { if (x === '\r' && t[i + 1] === '\n') i++; f.push(c); c = ''; if (f.some(v => v !== '')) filas.push(f); f = []; }
    else c += x;
  }
  f.push(c); if (f.some(v => v !== '')) filas.push(f);
  const [cab, ...r] = filas;
  return r.map(v => Object.fromEntries(cab.map((k, i) => [k.trim(), (v[i] ?? '').trim()])));
}
const partes = x => x.split(';').map(s => s.trim()).filter(Boolean);

export function cargarCatalogo(carpeta) {
  const leer = n => leerCsv(fs.readFileSync(path.join(carpeta, n), 'utf8'));
  const carreras = leer('manantial-carreras.csv').map(c => ({
    id: c.id, n: c.nombre, t: c.tipo.startsWith('Programa') ? 't' : 'u', a: c.area, d: Number(c.duracion_anios),
    mn: Number(c.pension_mensual_min_soles_ref), mx: Number(c.pension_mensual_max_soles_ref),
    r: partes(c.requisitos), k: partes(c.cursos_relacionados), i: partes(c.intereses_afines), s: partes(c.salidas_laborales)
  }));
  const perfiles = leer('manantial-perfiles.csv').map(x => ({
    id: x.id, e: x.edad, g: x.grado, c: x.ciudad, i: partes(x.intereses), f: partes(x.fortalezas),
    n: Object.fromEntries(Object.entries(x).filter(([k]) => k.startsWith('nota_')).map(([k, v]) => [k.slice(5), v])),
    b: Number(x.presupuesto_mensual_soles), p: x.preferencia, w: x.preocupacion
  }));
  if (/[<>]/.test(JSON.stringify([carreras, perfiles]))) throw new Error('La data contiene signos no permitidos (< o >).');
  return { carreras, perfiles };
}

const ESC = { escuchar: 'esc', investigar: 'inv', reunion: 'dia', argumentar: 'arg', acuerdo: 'reg' };
const SAL = { abogacia: 'abo', asesoria: 'ase', sector_publico: 'pub' };
export const ESCENAS = Object.keys(ESC);

/* Revisa un caso y devuelve errores en español para quien escribe los textos. */
export function revisarCaso(c) {
  const e = [], d = `Caso "${c?.id ?? '?'}"`;
  const txt = (v, n, max) => { if (typeof v !== 'string' || !v.trim()) e.push(`${d}: falta ${n}.`); else if (v.length > max) e.push(`${d}: ${n} tiene ${v.length} letras; el máximo es ${max}.`); };
  const lista = (v, n, k) => { if (!Array.isArray(v) || v.length !== k) { e.push(`${d}: ${n} debe tener ${k}.`); return false; } return true; };
  if (JSON.stringify(c).includes('<')) e.push(`${d}: no uses el signo <.`); txt(c.titulo, 'titulo', 40); txt(c.angulo, 'angulo', 24); txt(c.resumen, 'resumen', 110); txt(c.mision, 'mision', 90); txt(c.cambio_en_el_barrio, 'cambio_en_el_barrio', 60);
  if (lista(c.personas, 'personas', 3)) c.personas.forEach((p, i) => txt(p, `la persona ${i + 1}`, 44));
  const dice = (v, n, k, max) => { if (lista(v, n, k)) v.forEach((x, i) => { if (![1, 2, 3].includes(x.persona)) e.push(`${d}: en ${n} ${i + 1}, persona debe ser 1, 2 o 3.`); txt(x.dice, `lo que dice en ${n} ${i + 1}`, max); }); };
  dice(c.introduccion, 'introduccion', 3, 70); dice(c.reunion, 'reunion', 2, 50);
  for (const k of ['entender', 'revisar']) { if (!c[k]) { e.push(`${d}: falta ${k}.`); continue; } txt(c[k].pregunta, `la pregunta de ${k}`, 90); if (lista(c[k].opciones, `opciones de ${k}`, 3)) c[k].opciones.forEach((o, i) => { txt(o.texto, `${k}, opción ${i + 1}`, 44); txt(o.resultado, `${k}, resultado ${i + 1}`, 90); if (!ESC[o.escena]) e.push(`${d}: ${k}, opción ${i + 1}: la escena debe ser ${ESCENAS.join(', ')}.`); }); }
  for (const [k, m] of [['escuchar', 50], ['pistas', 34], ['razones', 44]]) if (lista(c[k], k, 3)) c[k].forEach((x, i) => txt(x, `${k} ${i + 1}`, m));
  if (lista(c.acuerdo, 'acuerdo', 3)) c.acuerdo.forEach((a, i) => { txt(a.tema, `tema ${i + 1} del acuerdo`, 16); if (lista(a.opciones, `opciones del acuerdo ${i + 1}`, 2)) a.opciones.forEach(o => txt(o, `opción del acuerdo ${i + 1}`, 28)); });
  for (const k of Object.keys(SAL)) txt(c.finales?.[k], `final de ${k}`, 120);
  return e;
}

export function cargarContenido(carpeta) {
  const j = f => JSON.parse(fs.readFileSync(path.join(carpeta, f), 'utf8'));
  const casos = fs.readdirSync(path.join(carpeta, 'casos')).filter(f => f.endsWith('.json')).map(f => j('casos/' + f));
  return { casos, salidas: j('salidas.json'), eko: j('eko.json'), reunion: j('reunion.json') };
}

/* Convierte los textos al formato corto que usa el juego. */
export function paraJuego({ casos, salidas, eko, reunion }, orden = ['losa', 'cel', 'agua']) {
  const op = o => o.map(x => [x.texto, ESC[x.escena], x.resultado]);
  const PROB = orden.map(id => casos.find(c => c.id === id)).map(c => ({
    id: c.id, n: c.titulo, a: c.angulo, s: c.resumen, mi: c.mision, c: c.personas, it: c.introduccion.map(x => [x.persona - 1, x.dice]),
    q1: c.entender.pregunta, o1: op(c.entender.opciones), q3: c.revisar.pregunta, o3: op(c.revisar.opciones),
    fin: Object.fromEntries(Object.entries(SAL).map(([k, v]) => [v, c.finales[k]]))
  }));
  const SCX = Object.fromEntries(casos.map(c => [c.id, { v: c.escuchar, pt: c.pistas, m: c.reunion.map(x => [x.persona - 1, x.dice]), z: c.razones, a: c.acuerdo.map(a => [a.tema, a.opciones]), w: c.cambio_en_el_barrio }]));
  const PATHS = salidas.map(p => ({ id: SAL[p.id], n: p.nombre, d: p.descripcion, q: p.pregunta, o: op(p.opciones) }));
  return { PROB, SCX, PATHS, EKO: eko, MV: reunion.map(r => [r.texto, r.respuesta, r.sube]) };
}
export const aScript = o => Object.entries(o).map(([k, v]) => `const ${k}=${JSON.stringify(v).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')};`).join('\n');
