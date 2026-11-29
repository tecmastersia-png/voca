/* Motor de caminos: funciones puras, sin pantalla ni IA.
   Ordenan: intereses confirmados, los propios antes que los de la pregunta, la preferencia declarada y el área del camino más fuerte.
   No ordenan: notas, presupuesto, ciudad ni familia. */
(function (raiz) {
  const intereses = v => [...new Set(v.int.concat(v.game))];
  const parejas = (db, c) => db.filter(x => x.t !== c.t && x.i.filter(i => c.i.includes(i)).length >= 2 && (x.a === c.a || x.n.split(' ')[0] === c.n.split(' ')[0]));

  function ordenar(db, v) {
    const I = intereses(v);
    const l = db.map(c => ({ c, m: c.i.filter(x => I.includes(x)), no: v.no.includes(c.id), pf: v.pref && c.t === v.pref ? 1 : 0 }));
    const propios = x => x.m.filter(i => v.ask[i] !== 0).length;
    const base = (a, b) => (a.no - b.no) || (b.m.length - a.m.length) || (propios(b) - propios(a)) || (b.pf - a.pf);
    l.sort((a, b) => base(a, b) || a.c.id.localeCompare(b.c.id));
    const area = l.length && l[0].m.length ? l[0].c.a : '';
    l.sort((a, b) => base(a, b) || ((b.c.a === area) - (a.c.a === area)) || a.c.id.localeCompare(b.c.id));
    return l;
  }

  /* Siempre tres. Lo que no tiene coincidencias queda marcado con ex (para explorar). */
  function tres(db, v) {
    const l = ordenar(db, v), o = [];
    const esPareja = x => o.some(y => parejas(db, y.c).some(z => z.id === x.c.id));
    for (const x of l) { if (o.length === 3) break; if (!x.m.length || x.no || esPareja(x)) continue; o.push(x); }
    if (o.length < 3) {
      const main = o[0] ? o[0].c.a : '', vecinos = new Set(o.flatMap(x => x.c.i));
      const rechazos = c => c.i.filter(i => v.ask[i] === 1).length;
      const nota = x => x.m.length * 9 + (x.c.a === main ? 3 : 0) + (x.c.i.some(i => vecinos.has(i)) ? 2 : 0) + x.pf * 1.5 - rechazos(x.c) * 4
        + (!main && o.some(y => y.c.a === x.c.a) ? -6 : 0);
      const rest = l.filter(x => !o.includes(x) && !x.no && !esPareja(x));
      while (o.length < 3 && rest.length) {
        rest.sort((a, b) => nota(b) - nota(a) || a.c.id.localeCompare(b.c.id));
        const x = rest.shift(); if (!x.m.length) x.ex = 1; o.push(x);
      }
    }
    for (const x of l) { if (o.length === 3) break; if (!o.includes(x)) { x.m = []; x.ex = 1; o.push(x); } } /* nunca menos de tres */
    return o;
  }

  /* La pregunta que más separa los caminos en duda; null si ninguna ayuda. */
  function pregunta(db, v, sinonimos) {
    const terminos = [...new Set(db.flatMap(c => c.i))].sort((a, b) => a.localeCompare(b, 'es'));
    const I = intereses(v), l = ordenar(db, v).filter(x => !x.no), dir = l.filter(x => x.m.length), t = tres(db, v);
    const libre = i => terminos.includes(i) && !I.includes(i) && !(i in v.ask);
    const faltan = t.filter(x => !x.ex).length < 3;
    if (faltan) {
      const pista = v.str.concat((v.raw || []).flatMap(w => Object.keys(sinonimos || {}).filter(k => w.includes(k)).map(k => sinonimos[k]))).filter(libre);
      if (pista.length) return { i: pista[0], s: 0, n: 0, h: 1, y: db.filter(c => c.i.includes(pista[0])) };
    }
    let T;
    if (!faltan) {
      const s = t[2].m.length; T = l.filter(x => x.m.length === s).map(x => x.c);
      if (T.length < 3 || s > 1) return null;
    } else {
      const A = dir.length ? dir[0].c.a : '';
      T = l.filter(x => !x.m.length && (!A || x.c.a === A)).map(x => x.c);
      if (T.length < 2) T = l.filter(x => !x.m.length).map(x => x.c);
    }
    let b = null;
    terminos.filter(libre).forEach(i => { const n = T.filter(c => c.i.includes(i)).length, s = Math.min(n, T.length - n); if (n && (!b || s > b.s)) b = { i, s, n, y: T.filter(c => c.i.includes(i)) }; });
    return b;
  }
  const Motor = { intereses, parejas, ordenar, tres, pregunta };
  raiz.Motor = Motor;
  if (typeof module !== 'undefined') module.exports = Motor;
})(typeof globalThis !== 'undefined' ? globalThis : this);
