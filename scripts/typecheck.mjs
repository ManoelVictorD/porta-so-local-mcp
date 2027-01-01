// Contrato de tipos local: formas publicas do nucleo e do servidor MCP.
import { analisar, CONFIG, LOCAIS } from '../src/core.js';
import { readFileSync } from 'node:fs';
const r = analisar({ host: '127.0.0.1', porta: 8765, token: 'sim', comandos: 'sim' });
for (const campo of ['título', 'nível', 'resumo', 'itens', 'ações']) {
  if (!(campo in r)) { console.error('typecheck: campo ausente no veredito: ' + campo); process.exit(1); }
}
if (!Array.isArray(CONFIG.campos) || !LOCAIS.includes('127.0.0.1')) process.exit(1);
const servidor = readFileSync(new URL('../src/mcp_server.py', import.meta.url), 'utf8');
if (!servidor.includes('def auditar')) { console.error('typecheck: auditar ausente no servidor'); process.exit(1); }
console.log('typecheck ok: contrato do veredito e do servidor conferidos');
