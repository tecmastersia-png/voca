import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createHash, timingSafeEqual } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { cargarCatalogo, cargarContenido, paraJuego, revisarContenido, aScript } from './datos.mjs';
import { crearEko } from './eko.mjs';

const RAIZ = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' };
const CSP = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
const CAB = { 'Content-Security-Policy': CSP, 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()', 'Cross-Origin-Opener-Policy': 'same-origin', 'X-Frame-Options': 'DENY', 'X-Robots-Tag': 'noindex' };
const h = s => createHash('sha256').update(s).digest();

export function crearServidor(op = {}) {
  const env = op.env ?? process.env;
  const cat = op.catalogo ?? cargarCatalogo(path.resolve(RAIZ, env.CARPETA_DATA || '../data'));
  const cont = op.contenido ?? cargarContenido(path.join(RAIZ, 'contenido'));
  const errores = revisarContenido(cont);
  if (errores.length) throw new Error('Textos por corregir:\n' + errores.join('\n'));
  const datos = aScript({ EJEMPLO: !!cat.ejemplo, DB: cat.carreras, PF: cat.perfiles, ...paraJuego(cont, cat.carreras) });
  const eko = op.eko ?? crearEko({ clave: env.GROQ_API_KEY || '', modelo: env.GROQ_MODELO || 'openai/gpt-oss-120b', carreras: cat.carreras, textos: JSON.stringify(cont) });
  const cubos = new Map(); let dia = '', total = 0;
  const limite = (ip, max = Number(env.LIMITE_MINUTO || 20)) => {
    const ya = Date.now(), k = new Date().toISOString().slice(0, 10); if (k !== dia) { dia = k; total = 0; }
    if (cubos.size > 5000) cubos.clear();
    const l = (cubos.get(ip) || []).filter(x => ya - x < 60000); if (l.length >= max) return false;
    l.push(ya); cubos.set(ip, l); total++; return true;
  };
  const fallos = new Map(); /* intentos de clave fallidos por origen */
  const origen = req => String(env.TRAS_PROXY ? (req.headers['x-forwarded-for'] || '').split(',').at(-1).trim() : req.socket.remoteAddress);
  const frenado = (req, sumar) => {
    const ip = origen(req), ya = Date.now(); if (fallos.size > 5000) fallos.clear();
    const l = (fallos.get(ip) || []).filter(x => ya - x < 60000); if (sumar) l.push(ya);
    l.length ? fallos.set(ip, l) : fallos.delete(ip);
    return l.length > Number(env.LIMITE_CLAVE || 20);
  };
  const acceso = req => {
    if (!env.ACCESO_CLAVE) return true;
    const m = /^Basic (.+)$/.exec(req.headers.authorization || ''); if (!m) return false;
    return timingSafeEqual(h(Buffer.from(m[1], 'base64').toString('utf8')), h(`${env.ACCESO_USUARIO || 'voca'}:${env.ACCESO_CLAVE}`));
  };
  const enviar = (res, code, cuerpo, tipo, extra) => { res.writeHead(code, { ...CAB, 'Content-Type': tipo, 'Cache-Control': 'no-store', ...extra }); res.end(cuerpo); };
  const json = (res, code, o) => enviar(res, code, JSON.stringify(o), 'application/json; charset=utf-8');
  const cuerpo = req => new Promise((ok, no) => { let n = 0; const b = []; req.on('data', d => { n += d.length; if (n > 8192) { no(Object.assign(new Error('grande'), { code: 413 })); req.destroy(); } else b.push(d); }); req.on('end', () => { try { ok(JSON.parse(Buffer.concat(b).toString('utf8'))); } catch { no(Object.assign(new Error('json'), { code: 400 })); } }); req.on('error', no); });

  return http.createServer(async (req, res) => {
    try {
      const u = new URL(req.url, 'http://x');
      if (u.pathname === '/salud') return json(res, 200, { ok: true });
      if (env.ACCESO_CLAVE && req.headers.authorization && frenado(req)) return json(res, 429, { error: 'Demasiados intentos. Espera un minuto.' });
      if (!acceso(req) && req.headers.authorization) frenado(req, true);
      if (!acceso(req)) return enviar(res, 401, 'Acceso con contraseña', 'text/plain; charset=utf-8', { 'WWW-Authenticate': 'Basic realm="VOCA", charset="UTF-8"' });
      if (u.pathname.startsWith('/api/')) {
        if (req.method !== 'POST') return json(res, 405, { error: 'Método no permitido' });
        if (!/^application\/json/.test(req.headers['content-type'] || '')) return json(res, 415, { error: 'Formato no permitido' });
        const o = req.headers.origin; if (o && new URL(o).host !== req.headers.host) return json(res, 403, { error: 'Origen no permitido' });
        const ip = origen(req);
        if (!limite(ip)) return json(res, 429, { error: 'Demasiadas preguntas. Espera un momento.' });
        const c = await cuerpo(req); if (!c || typeof c !== 'object') return json(res, 400, { error: 'Datos inválidos' });
        if (total > 900) return json(res, 200, { texto: '', intereses: [], modo: 'preparado', motivo: 'cupo del día' });
        if (u.pathname === '/api/eko') return json(res, 200, await eko.conversar(c).catch(() => ({ texto: '', modo: 'preparado', motivo: 'proveedor' })));
        if (u.pathname === '/api/entender') return json(res, 200, await eko.entender(c.texto).catch(() => ({ intereses: [], modo: 'preparado' })));
        if (u.pathname === '/api/explicar') return json(res, 200, await eko.explicar(c).catch(() => ({ caminos: [], modo: 'preparado', motivo: 'proveedor' })));
        return json(res, 404, { error: 'No existe' });
      }
      if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'Método no permitido' });
      if (u.pathname === '/js/datos.js') return enviar(res, 200, datos, TIPOS['.js']);
      const base = path.join(RAIZ, 'public'), f = path.normalize(path.join(base, decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname)));
      if (!f.startsWith(base + path.sep) || !TIPOS[path.extname(f)] || !fs.existsSync(f)) return enviar(res, 404, 'No existe', 'text/plain; charset=utf-8');
      return enviar(res, 200, fs.readFileSync(f), TIPOS[path.extname(f)], { 'Cache-Control': /\/lib\/|woff2/.test(f.replaceAll('\\', '/')) ? 'public, max-age=604800' : 'no-cache' });
    } catch (e) { if (!res.headersSent) json(res, e.code >= 400 && e.code < 500 ? e.code : 500, { error: 'No se pudo completar' }); }
  });
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const p = Number(process.env.PUERTO || 8790);
  crearServidor().listen(p, () => console.log('VOCA en http://localhost:' + p + (process.env.GROQ_API_KEY ? ' · Eko con IA' : ' · Eko sin IA')));
}
