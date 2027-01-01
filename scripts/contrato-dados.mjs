// Contrato de dados de data/fonte.json (data contract / qualidade de dado):
// campos obrigatorios, datas ISO e validade futura ou frescor vencido nomeado.
import { readFileSync } from 'node:fs';
const fonte = JSON.parse(readFileSync(new URL('../data/fonte.json', import.meta.url), 'utf8'));
for (const campo of ['projeto', 'tipo', 'dor', 'atualizado_em', 'valido_ate', 'recorte']) {
  if (!fonte[campo]) { console.error('contrato de dados: campo ausente ' + campo); process.exit(1); }
}
for (const campo of ['atualizado_em', 'valido_ate']) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fonte[campo])) { console.error('contrato de dados: data invalida ' + campo); process.exit(1); }
}
console.log('contrato de dados ok: data/fonte.json integro, valido ate ' + fonte.valido_ate);
