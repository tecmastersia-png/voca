import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const src=readFileSync(new URL('../public/js/estado.js',import.meta.url),'utf8');
const ctx=vm.createContext({});
vm.runInContext(src.slice(src.indexOf('function sugeridas(')),ctx);
test('sugiere hasta tres islas por intereses confirmados',()=>{
  const db=[{id:'a',i:['arte','crear']},{id:'b',i:['crear']},{id:'c',i:['arte']},{id:'d',i:['arte']}];
  const islas=Object.fromEntries(db.map(c=>[c.id,{carreraId:c.id}]));
  assert.deepEqual(Array.from(ctx.sugeridas(db,islas,{int:[]})),[]);
  assert.deepEqual(Array.from(ctx.sugeridas(db,islas,{int:['crear','arte']})),['a','b','c']);
});
test('guarda y recupera el caso sin repetir la decisión interrumpida',()=>{
  const p={id:'uno'},path={id:'a'},s={p,path,k:1,case:[['Entendiste','x','y']],client:2,suit:'a',clues:{uno:['pista']},solved:{},pendientes:{},log:[{p:'uno',m:0},{p:'uno',m:1}]};
  ctx.guardarCaso(s);assert.equal(s.log.length,1);s.p=null;s.case=[];s.clues.uno=[];
  assert.equal(ctx.recuperarCaso(s,p,[path]),true);assert.equal(s.k,1);assert.equal(s.client,2);assert.equal(s.case.length,1);assert.deepEqual(s.clues.uno,['pista']);
});
