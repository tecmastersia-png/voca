/* Fotografía un simulador mientras se juega solo. Uso: node docs/encargos-codex/fotos.cjs ISLA CASO
   Guarda en la carpeta temporal del equipo: <temp>/voca-fotos/CASO-390-00.png … y CASO-1280-00.png …
   Necesita Edge y playwright-core: se busca en PLAYWRIGHT_CORE o en ../../METACASA/node_modules. */
const path = require('path'), fs = require('fs'), os = require('os');
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.resolve(__dirname, '../../../../METACASA/node_modules/playwright-core'));
const [, , isla, caso] = process.argv, out = path.join(os.tmpdir(), 'voca-fotos'); fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
  for (const [w, h] of [[390, 844], [1280, 720]]) {
    const g = await b.newPage({ viewport: { width: w, height: h } });
    g.on('pageerror', x => console.log('ERROR', x.message)); g.on('console', m => m.type() === 'error' && console.log('CONSOLA', m.text().slice(0, 200)));
    await g.goto(`http://localhost:${process.env.VOCA_PUERTO || 8792}/?sim=${isla}/${caso}`, { timeout: 90000 }); await g.waitForTimeout(6000); await g.evaluate(() => { const b = document.querySelector('.sim-guia .main'); if (b) b.click(); });
    if (!await g.evaluate('!!simActual')) { console.log('No abrió el simulador: revisa practicas.json, index.html y reinicia el servidor.'); break; }
    await g.evaluate('snd=false'); let n = 0, pasos = 0, quieto = 0; const t0 = Date.now();
    const foto = async () => { await g.screenshot({ path: path.join(out, `${caso}-${w}-${String(n++).padStart(2, '0')}.png`), timeout: 60000 }); };
    await foto(); let ult = Date.now(), ms = [];
    while (Date.now() - t0 < 170000 && n < 22) {
      if (await g.evaluate('!!document.querySelector(".sim-inf")')) { await g.waitForTimeout(900); await foto(); break; }
      const hizo = await g.evaluate('simActual.paso1()'); if (hizo) { pasos++; quieto = 0; } else quieto++;
      await g.waitForTimeout(hizo ? 900 : 900); if (Date.now() - ult > 3800) { ult = Date.now(); await foto(); ms.push(await g.evaluate('new Promise(r=>{let k=0,a=performance.now();const f=()=>++k<20?requestAnimationFrame(f):r((performance.now()-a)/20);requestAnimationFrame(f)})')); }
    }
    console.log(w + 'x' + h, n + ' fotos', pasos + ' pasos', await g.evaluate('"triángulos "+R.info.render.triangles+", llamadas "+R.info.render.calls'), 'ms por cuadro', ms.length ? (ms.reduce((x, y) => x + y) / ms.length).toFixed(1) : '-', await g.evaluate('document.querySelector(".sim-inf")?"llegó al informe":"NO llegó al informe"'));
    console.log(await g.evaluate('[...document.querySelectorAll(".sim-inf td")].map(x=>x.textContent).join(" | ")')); await g.close();
  }
  console.log('Fotos en', out); await b.close();
})().catch(x => { console.log('FALLO', x.message); process.exit(1); });
