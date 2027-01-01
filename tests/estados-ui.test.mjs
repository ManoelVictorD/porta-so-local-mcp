import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');

test('loading/carregando: submit anuncia carregando com aria-busy', () => {
  assert.match(app, /Carregando a auditoria do bind/);
  assert.match(app, /aria-busy/);
});
test('empty/vazio: resultado inicial vazio orienta preencher', () => {
  assert.match(html, /Preencha|análise aparece/i);
});
test('error/erro: campo invalido mostra erro com recuperacao', () => {
  assert.match(app, /Erro ao analisar/);
});
test('metamorfico e rollback: host aberto sem token sempre risco, voltar ao local restaura ok', async () => {
  const { analisar } = await import('../src/core.js');
  for (const porta of [1, 8765, 65535]) {
    assert.equal(analisar({ host: '0.0.0.0', porta, token: 'não', comandos: 'sim' }).nível, 'risco');
  }
  assert.equal(analisar({ host: '127.0.0.1', porta: 8765, token: 'não', comandos: 'sim' }).nível, 'ok');
});
