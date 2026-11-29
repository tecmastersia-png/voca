/* Ninguna clave puede llegar a Git ni al navegador. Los valores reales nunca se imprimen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const git = (...a) => execFileSync('git', ['-C', repo, '-c', 'core.quotepath=false', ...a], { encoding: 'utf8', maxBuffer: 1e9, stdio: ['ignore', 'pipe', 'ignore'] });
let hay = true; try { git('rev-parse', 'HEAD'); } catch { hay = false; }
const FORMAS = /\bgsk_[A-Za-z0-9]{20,}|\bsk-[A-Za-z0-9_-]{20,}|\bptr_[A-Za-z0-9+/=]{20,}|\bgh[opsu]_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----/;
const env = path.join(repo, 'app/.env');
/* Además de las formas conocidas, compara con los valores reales del .env de esta máquina. */
const reales = fs.existsSync(env) ? [...fs.readFileSync(env, 'utf8').matchAll(/^\s*([A-Za-z_]*(?:KEY|CLAVE|TOKEN|SECRET)[A-Za-z_]*)\s*=\s*["']?([^\s"']{8,})/gim)].map(m => m[2]) : [];
const fuga = t => FORMAS.test(t) || reales.some(v => t.includes(v));

test('ningún archivo del repositorio contiene claves', { skip: !hay && 'sin Git' }, () => {
  const lista = git('ls-files', '-co', '--exclude-standard', '-z').split('\0').filter(Boolean);
  assert.deepEqual(lista.filter(f => { try { return fuga(fs.readFileSync(path.join(repo, f), 'latin1')); } catch { return false; } }), []);
  assert.deepEqual(lista.filter(f => /(^|\/)\.env($|\.(?!example$))|manantial-.*\.csv$/.test(f)), []);
});
test('el historial de Git tampoco', { skip: !hay && 'sin Git' }, () => {
  assert.equal(fuga(git('log', '--all', '-p', '--no-color', '--no-ext-diff')), false, 'Hay una clave en el historial: revócala y pide ayuda');
});
test('el detector reconoce claves', () => {
  for (const k of ['gsk' + '_' + 'a'.repeat(40), 'ghp' + '_' + 'b'.repeat(36)]) assert.equal(fuga('x=' + k), true);
  assert.equal(fuga('GROQ_API_KEY='), false);
});
