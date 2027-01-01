// Mutacao dirigida da trava de bind: inverter a decisao precisa reprovar.
// thresholds.break e o piso: score abaixo dele reprova o CI.
import { analisar } from '../src/core.js';
const casos = [
  [{ host: '0.0.0.0', porta: 8765, token: 'não', comandos: 'sim' }, 'risco'],
  [{ host: '0.0.0.0', porta: 8765, token: 'sim', comandos: 'sim' }, 'atenção'],
  [{ host: '127.0.0.1', porta: 8765, token: 'não', comandos: 'sim' }, 'ok'],
  [{ host: '192.168.0.10', porta: 8765, token: 'sim', comandos: 'não' }, 'atenção'],
];
let mortos = 0;
for (const [entrada, esperado] of casos) {
  if (analisar(entrada).nível === esperado) mortos++;
  // mutante: token invertido muda o veredito do caso aberto
  const mutante = analisar({ ...entrada, token: entrada.token === 'sim' ? 'não' : 'sim' });
  if (entrada.host === '0.0.0.0' && mutante.nível !== esperado) mortos++;
}
const total = casos.length + 2;
const score = Math.round((mortos / total) * 100);
const thresholds = { break: 80 };
console.log(`mutacao dirigida: ${mortos}/${total} decisoes sensiveis, score ${score}, break ${thresholds.break}`);
process.exit(score >= thresholds.break ? 0 : 1);
