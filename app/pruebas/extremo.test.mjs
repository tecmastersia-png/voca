import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';
import { cargarCatalogo, cargarContenido, paraJuego, aScript } from '../servidor/datos.mjs';
import { crearDOM } from './apoyo/dom.mjs';

const app = fileURLToPath(new URL('..', import.meta.url));
const leer = ruta => readFileSync(path.join(app, ruta), 'utf8');

function iniciar() {
  const html = leer('public/index.html'), document = crearDOM(html);
  const cat = cargarCatalogo(path.join(app, '../data'));
  const contenido = cargarContenido(path.join(app, 'contenido'));
  const datos = aScript({ EJEMPLO: !!cat.ejemplo, DB: cat.carreras, PF: cat.perfiles, ...paraJuego(contenido, cat.carreras) });
  let id=0; const timers=new Map();
  const ctx = { document, console, AbortController, innerWidth: 1024, innerHeight: 768,
    navigator: {}, location: { reload() {} }, matchMedia: () => ({ matches: true }),
    requestAnimationFrame: () => 0,cancelAnimationFrame(){}, addEventListener() {}, removeEventListener() {},
    setTimeout: (f, ms) => { const n=++id; timers.set(n,{f,ms}); return n; },
    clearTimeout: n => timers.delete(n), setInterval: () => 0, clearInterval() {}, Event: class {}, addEventListenerDoc() {},
    fetch: async () => ({ ok:true, json:async () => ({ texto:'Una respuesta de prueba.', modo:'ia' }) }) };
  ctx.window=ctx; vm.createContext(ctx);
  for (const m of html.matchAll(/<script src="([^"]+)"><\/script>/g)) {
    const src=m[1]; if (src.includes('three.min.js')) continue;
    vm.runInContext(src === '/js/datos.js' ? datos : leer('public'+src), ctx, {filename:src,timeout:5000});
  }
  let ultimo='inicio', isla='ninguna';
  const visible = e => { for (let n=e;n;n=n.parentNode) if (n.hidden || (n.tagName==='DETAILS' && !n.open && e.tagName!=='SUMMARY')) return false; return true; };
  const pantalla = () => document.querySelector('#q h1')?.textContent || '(sin título)';
  const comprobar = () => {
    const texto=document.querySelector('#q').textContent;
    assert.ok(texto.trim(), `Panel vacío. Pantalla: ${pantalla()}; isla: ${isla}; botón: ${ultimo}`);
    assert.doesNotMatch(texto, /\b(?:undefined|null|NaN)\b|\{c\}/, `Pantalla: ${pantalla()}; isla: ${isla}; botón: ${ultimo}`);
  };
  const click = (selector, indice=0) => {
    const opciones=document.querySelectorAll(selector).filter(e => visible(e) && !e.disabled);
    const e=opciones[indice]; assert.ok(e, `Falta ${selector}[${indice}]. Pantalla: ${pantalla()}; isla: ${isla}; botón: ${ultimo}`);
    ultimo=e.textContent.trim() || e.getAttribute('aria-label') || selector; e.click(); comprobar();
  };
  const avanzar = () => { for (const [n,t] of [...timers]) if (t.ms <= 5000) { timers.delete(n); t.f(); } comprobar(); };
  click('#empezar');
  return {document, ctx, click, comprobar, avanzar, isla: v => { isla=v; }, timers};
}

test('inicio: avatar, preguntas y mapa en modo sin 3D', () => {
  const juego=iniciar(); juego.comprobar();
  juego.click('#g');
  for (let i=0;i<2;i++) juego.click('#q #n');
  assert.match(juego.document.querySelector('#q h1').textContent, /isla/i);
  assert.equal(juego.document.querySelectorAll('#q .isle').length, 8);
});

for (const vuelta of [0,1,2]) test('los casos de las ocho islas, con otras decisiones: vuelta ' + (vuelta+1), () => {
  const j=iniciar(), {document:d, click, avanzar}=j;
  click('#g'); for (let i=0;i<2;i++) click('#q #n');
  const islas=d.querySelectorAll('#q .isle').map(x=>x.dataset.k);
  const escenas=new Set();
  for (const [numero,isla] of islas.entries()) {
    j.isla(isla); click(`#q [data-k="${isla}"]`);
    for (let caso=0;caso<3;caso++) {
      click('#q .opt', caso); click('#q #s'); click('#q #n'); click('#q #n');
      click('#q .opt', (caso+vuelta)%3); click('#q #n');
      for (let momento=0;momento<3;momento++) {
        if (momento===0) { click('#q .opt', (caso+vuelta)%3); click('#q #n'); }
        if (d.querySelector('#q .practica')) { escenas.add('práctica'); click('#q #sk'); }
        else if (d.querySelector('#q [data-v]')) { escenas.add('escuchar'); click('#q [data-v]',0); click('#q [data-v]',1); avanzar(); }
        else if (d.querySelector('#q #nx')) { escenas.add('investigar'); for (let z=0;z<4;z++) click('#q #nx'); avanzar(); }
        else if (d.querySelector('#q [data-m]')) { escenas.add('reunión'); click('#q [data-m]',0); avanzar(); click('#q [data-m]',0); avanzar(); }
        else if (d.querySelector('#q [data-a]')) { assert.equal(momento,2,'el acuerdo cierra el caso'); escenas.add('acuerdo'); for (let i=0;i<3;i++) click(`#q [data-a="${i}"]`); click("#q #go"); avanzar(); }
        else if (momento!==1) assert.fail(`Escena desconocida: ${d.querySelector('#q').textContent}`);
        click('#q #n');
      }
      click('#q #n'); click('#q .opt', caso);
      if (caso===2) { click('#q .opt',numero%3); click('#q #n'); assert.match(d.querySelector('#q').textContent,/Isla completa/); }
    }
    click('#bPat'); click('#q [data-y]',numero%3); click('#q #n');
    if (numero===0) { click('#bCam'); if (d.querySelector('#q [data-g]')) { click('#q [data-g]'); click('#q #n'); } while (/espera tu familia|imaginas estudiando/.test(d.querySelector('#q').textContent)) click('#q #n'); click('#bMap'); click(`#q [data-k="${isla}"]`); }
    click('#bMap');
  }
  assert.deepEqual([...escenas].sort(), ['acuerdo','escuchar','investigar','práctica','reunión']);
});

test('un caso a medias se puede seguir o empezar de nuevo', () => {
  const j=iniciar(), {document:d,click}=j; click('#g'); for (let i=0;i<2;i++) click('#q #n');
  const ids=d.querySelectorAll('#q .isle').map(e=>e.dataset.k);
  j.isla(ids[0]); click('#q .isle'); click('#q .opt'); click('#q #s'); click('#q #n'); click('#q #n'); click('#q #n');
  click('#q .opt'); click('#q #n');
  const antes=d.querySelector('#q h1').textContent; click('#bMap'); click('dialog.cuidado .main');
  assert.equal(d.querySelector('#q h1').textContent, antes, 'Seguir jugando no cambia la pantalla');
  click('#bMap'); click('dialog.cuidado .chip');
  j.isla(ids[1]); click(`#q [data-k="${ids[1]}"]`); click('#bMap');
  j.isla(ids[0]); click(`#q [data-k="${ids[0]}"]`); click('#q .opt');
  click('#q #seguirCaso'); j.avanzar(); assert.match(d.querySelector('#q').textContent, /Entender/);
  click('#bMap'); click('dialog.cuidado .chip'); click(`#q [data-k="${ids[0]}"]`); click('#q .opt'); click('#q #reiniciarCaso');
  assert.ok(d.querySelector('#q #s'), 'El caso vuelve a su introducción');
});

test('Eko responde, usa respaldo, limita intentos y protege ante crisis', async () => {
  const j=iniciar(), {document:d,click,ctx}=j; click('#g'); click('#eko');
  const enviar = async texto => {
    const entrada=d.querySelector('#ti'); entrada.value=texto; entrada.dispatchEvent({type:'input',bubbles:true});
    d.querySelector('#say').dispatchEvent({type:'submit',bubbles:true});
    for (let i=0;i<8;i++) await Promise.resolve();
  };
  await enviar('Cuéntame más'); assert.match(d.querySelector('#log').textContent,/respuesta de prueba/i);
  ctx.fetch=async()=>({ok:true,json:async()=>({texto:'Respuesta local',modo:'preparado'})});
  await enviar('Otra pregunta'); assert.match(d.querySelector('#log').textContent,/respuesta preparada/i);
  ctx.fetch=async()=>({ok:false,status:429,json:async()=>({error:'límite'})});
  await enviar('Una duda'); assert.match(d.querySelector('#log').textContent,/espera un momento/i);
  let llamadas=0; ctx.fetch=(_url,op)=>{llamadas++; return new Promise((_ok,no)=>op.signal.addEventListener('abort',()=>no(new Error('plazo'))));};
  const pendiente=enviar('Red lenta');
  for (const [id,t] of [...j.timers]) if (t.ms===35000) { j.timers.delete(id); t.f(); }
  await pendiente; assert.match(d.querySelector('#log').children.at(-1).textContent,/respuesta preparada/i);
  assert.equal(d.querySelector('#ti').disabled,false, 'El plazo debe liberar la entrada');
  const antes=llamadas; await enviar('quiero hacerme daño');
  assert.equal(llamadas,antes); assert.ok(d.querySelector('dialog.cuidado'));
});

test('caminos, simulación y recorrido familiar', () => {
  const j=iniciar(), {document:d,click}=j;
  click('#g'); click('#q [data-i]'); for (let i=0;i<2;i++) click('#q #n');
  click('#q #c');
  while (/espera tu familia|imaginas estudiando/.test(d.querySelector('#q').textContent)) click('#q #n');
  for (let i=0;i<6 && d.querySelector('#q .opt');i++) {
    if (i===1 && d.querySelector('#q #bk')) { click('#q #bk'); }
    click('#q .opt',i%3);
  }
  assert.equal(d.querySelectorAll('#q .tab3').length,3);
  for (let i=0;i<3;i++) click('#q .tab3',i);
  click('#q [data-v="2"]'); click('#q #wi'); click('#q [data-r]'); click('#q #n');
  click('#q #fa');
  assert.match(d.querySelector('#q').textContent,/familia/i); assert.equal(d.querySelectorAll('#q input').length,0,'la familia no llena nada');
  click('#q #bk'); assert.equal(d.querySelectorAll('#q .tab3').length,3);
  click('#q #mp'); assert.equal(d.querySelectorAll('#q .isle').length,8);
});

test('perfiles disponibles llegan a tres caminos', () => {
  const cat=cargarCatalogo(path.join(app, '../data'));
  for (let i=0;i<cat.perfiles.length;i++) {
    const j=iniciar(), {document:d,click}=j; click('#g'); click('#q details summary',1); click('#q [data-p]',i);
    click('#q #c');
    for (let n=0;n<4 && d.querySelector('#q .opt');n++) click('#q .opt',n%3);
    assert.equal(d.querySelectorAll('#q .tab3').length,3, `Perfil ${cat.perfiles[i].id}`);
  }
});
