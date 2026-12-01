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
  /* Sin la data del reto, usa filas inventadas y el juego lo avisa. */
  const ejemplo = !['carreras', 'perfiles'].every(n => fs.existsSync(path.join(carpeta, `manantial-${n}.csv`)));
  const leer = n => leerCsv(fs.readFileSync(path.join(carpeta, `${ejemplo ? 'ejemplo' : 'manantial'}-${n}.csv`), 'utf8'));
  const carreras = leer('carreras').map(c => ({
    id: c.id, n: c.nombre, t: c.tipo.startsWith('Programa') ? 't' : 'u', a: c.area, d: Number(c.duracion_anios),
    mn: Number(c.pension_mensual_min_soles_ref), mx: Number(c.pension_mensual_max_soles_ref),
    r: partes(c.requisitos), k: partes(c.cursos_relacionados), i: partes(c.intereses_afines), s: partes(c.salidas_laborales)
  }));
  const perfiles = leer('perfiles').map(x => ({
    id: x.id, e: x.edad, g: x.grado, c: x.ciudad, i: partes(x.intereses), f: partes(x.fortalezas),
    n: Object.fromEntries(Object.entries(x).filter(([k]) => k.startsWith('nota_')).map(([k, v]) => [k.slice(5), v])),
    b: Number(x.presupuesto_mensual_soles), p: x.preferencia, w: x.preocupacion
  }));
  if (/[<>]/.test(JSON.stringify([carreras, perfiles]))) throw new Error('La data contiene signos no permitidos (< o >).');
  return { carreras, perfiles, ejemplo };
}

const ESC = { escuchar: 'esc', investigar: 'inv', reunion: 'dia', argumentar: 'arg', acuerdo: 'reg' };
/* Solo estas salidas usan un nombre corto; las demás conservan su id. */
const CORTO = { abogacia: 'abo', asesoria: 'ase', sector_publico: 'pub' };
const sal = id => CORTO[id] ?? id;
export const ESCENAS = Object.keys(ESC);

/* Revisa un caso y devuelve errores en español para quien escribe los textos. */
export function revisarCaso(c, salidas = ['abogacia', 'asesoria', 'sector_publico']) {
  const e = [], d = `Caso "${c?.id ?? '?'}"`;
  const txt = (v, n, max) => { if (typeof v !== 'string' || !v.trim()) e.push(`${d}: falta ${n}.`); else if (v.length > max) e.push(`${d}: ${n} tiene ${v.length} letras; el máximo es ${max}.`); };
  const lista = (v, n, k) => { if (!Array.isArray(v) || v.length !== k) { e.push(`${d}: ${n} debe tener ${k}.`); return false; } return true; };
  if (JSON.stringify(c).includes('<')) e.push(`${d}: no uses el signo <.`); txt(c.titulo, 'titulo', 40); txt(c.angulo, 'angulo', 24); txt(c.resumen, 'resumen', 110); txt(c.mision, 'mision', 90); txt(c.cambio_en_el_barrio, 'cambio_en_el_barrio', 60);
  if (lista(c.personas, 'personas', 3)) c.personas.forEach((p, i) => txt(p, `la persona ${i + 1}`, 44));
  const dice = (v, n, k, max) => { if (lista(v, n, k)) v.forEach((x, i) => { if (![1, 2, 3].includes(x.persona)) e.push(`${d}: en ${n} ${i + 1}, persona debe ser 1, 2 o 3.`); txt(x.dice, `lo que dice en ${n} ${i + 1}`, max); }); };
  dice(c.introduccion, 'introduccion', 3, 70); dice(c.reunion, 'reunion', 2, 50);
  for (const k of ['entender', 'revisar']) { if (!c[k]) { e.push(`${d}: falta ${k}.`); continue; } txt(c[k].pregunta, `la pregunta de ${k}`, 90); if (lista(c[k].opciones, `opciones de ${k}`, 3)) c[k].opciones.forEach((o, i) => { txt(o.texto, `${k}, opción ${i + 1}`, 44); txt(o.resultado, `${k}, resultado ${i + 1}`, 90); if (!ESC[o.escena]) e.push(`${d}: ${k}, opción ${i + 1}: la escena debe ser ${ESCENAS.join(', ')}.`); }); }
  for (const [k, m] of [['escuchar', 50], ['pistas', 34], ['razones', 44]]) if (lista(c[k], k, 3)) c[k].forEach((x, i) => txt(x, `${k} ${i + 1}`, m));
  if (lista(c.acuerdo, 'acuerdo', 3)) c.acuerdo.forEach((a, i) => { txt(a.tema, `tema ${i + 1} del acuerdo`, 44); if (lista(a.opciones, `opciones del acuerdo ${i + 1}`, 2)) a.opciones.forEach(o => txt(o, `opción del acuerdo ${i + 1}`, 44)); if (a.detalles && lista(a.detalles, `detalles del acuerdo ${i + 1}`, 2)) a.detalles.forEach(o => txt(o, `detalle del acuerdo ${i + 1}`, 110)); });
  if (c.pistas_ver && lista(c.pistas_ver, 'pistas_ver', 3)) c.pistas_ver.forEach((p, i) => txt(p.dice, `lo que muestra la pista ${i + 1}`, 130));
  for (const k of salidas) txt(c.finales?.[k], `final de ${k}`, 120);
  return e;
}

export function cargarContenido(carpeta) {
  const j = f => JSON.parse(fs.readFileSync(path.join(carpeta, f), 'utf8'));
  /* cada carpeta con isla.json es una isla */
  const islas = {};
  for (const n of fs.readdirSync(carpeta).filter(n => fs.existsSync(path.join(carpeta, n, 'isla.json')))) {
    const m = j(`${n}/isla.json`);
    islas[n] = { ...m, casos: m.casos.map(id => j(`${n}/casos/${id}.json`)), salidas: j(`${n}/salidas.json`), orden_casos: m.casos, practicas: fs.existsSync(path.join(carpeta, n, 'practicas.json')) ? j(`${n}/practicas.json`) : {}, reunion: fs.existsSync(path.join(carpeta, n, 'reunion.json')) ? j(`${n}/reunion.json`) : null };
  }
  return { islas, eko: j('social/eko.json'), reunion: j('social/reunion.json') };
}

/* Cada isla conserva sus propios textos y usa los identificadores de sus salidas. */
export function paraJuego(contenido, carreras = []) {
  const op = o => o.map(x => [x.texto, ESC[x.escena], x.resultado]);
  const crear = (clave, orden, area, carrera) => {
    const { casos, salidas } = contenido.islas[clave];
    const PROB = orden.map(id => {
      const c = casos.find(x => x.id === id);
      if (!c) throw new Error(`Falta el caso ${id} de ${clave}.`);
      return { id: c.id, n: c.titulo, a: c.angulo, s: c.resumen, mi: c.mision, c: c.personas, it: c.introduccion.map(x => [x.persona - 1, x.dice]), q1: c.entender.pregunta, o1: op(c.entender.opciones), q3: c.revisar.pregunta, o3: op(c.revisar.opciones), fin: Object.fromEntries(salidas.map(x => [sal(x.id), c.finales[x.id]])) };
    });
    const SCX = Object.fromEntries(casos.map(c => [c.id, { v: c.escuchar, pt: c.pistas, pv: c.pistas_ver || [], m: c.reunion.map(x => [x.persona - 1, x.dice]), z: c.razones, a: c.acuerdo.map(a => [a.tema, a.opciones, a.detalles || []]), w: c.cambio_en_el_barrio }]));
    const PATHS = salidas.map(p => ({ id: sal(p.id), n: p.nombre, d: p.descripcion, q: p.pregunta, o: op(p.opciones) }));
    const ficha = carreras.find(c => c.n.toLocaleLowerCase('es') === carrera.toLocaleLowerCase('es'));
    return { PROB, SCX, PATHS, area, carrera, carreraId: ficha?.id || null };
  };
  const ISLAS = {};
  for (const [k, v] of Object.entries(contenido.islas).sort((a, b) => a[1].orden - b[1].orden)) ISLAS[k] = { ...crear(k, v.orden_casos, v.area, v.carrera), borrador: v.estado === 'borrador', sug: v.sugerencia || '', PRACTICAS: v.practicas || {}, MV: v.reunion ? v.reunion.map(r => [r.texto, r.respuesta, r.sube]) : null };
  return { ISLAS, EKO: contenido.eko, MV: contenido.reunion.map(r => [r.texto, r.respuesta, r.sube]) };
}
export function revisarContenido(cont) {
  return Object.keys(cont.islas).flatMap(nombre => {
    const isla = cont.islas[nombre], salidas = isla.salidas;
    const errores = [];
    for (const [id, q] of Object.entries(isla.practicas || {})) {
      if (!isla.orden_casos.includes(id)) errores.push(`Práctica ${nombre}/${id}: el caso no existe.`);
      for (const [k, m] of [['tipo', 20], ['titulo', 52], ['instruccion', 150], ['resultado', 90]]) if (typeof q[k] !== 'string' || !q[k].trim() || q[k].length > m) errores.push(`Práctica ${nombre}/${id}: ${k} falta o pasa de ${m} letras.`);
      if (JSON.stringify(q).includes('<')) errores.push(`Práctica ${nombre}/${id}: no uses el signo <.`);
    }
    if (!Array.isArray(salidas) || salidas.length !== 3) return [`Isla ${nombre}: debe haber tres salidas.`];
    if (new Set(salidas.map(s => s.id)).size !== 3 || salidas.some(s => !/^[a-z_]{3,30}$/.test(s.id ?? ''))) errores.push(`Isla ${nombre}: identificadores de salidas inválidos o repetidos.`);
    salidas.forEach((s, i) => {
      if (!s.nombre || !s.descripcion || !s.pregunta) errores.push(`Isla ${nombre}: faltan textos en la salida ${i+1}.`);
      if (JSON.stringify(s).includes('<')) errores.push(`Isla ${nombre}: no uses el signo < en las salidas.`);
      if (!Array.isArray(s.opciones) || s.opciones.length !== 3 || s.opciones.some(o => !o.texto || !o.resultado || !ESC[o.escena])) errores.push(`Isla ${nombre}: la salida ${i+1} necesita tres opciones con texto, resultado y escena válida.`);
    });
    if (isla.casos.length !== 3) errores.push(`Isla ${nombre}: debe haber tres casos.`);
    if (!isla.area || !isla.carrera || !Number.isFinite(isla.orden)) errores.push(`Isla ${nombre}: a isla.json le falta area, carrera u orden.`);
    return errores.concat(isla.casos.flatMap(c => revisarCaso(c, salidas.map(s => s.id))));
  });
}
export const aScript = o => Object.entries(o).map(([k, v]) => `const ${k}=${JSON.stringify(v).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')};`).join('\n');
