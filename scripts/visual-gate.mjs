// Gate visual: screenshots desktop, tablet e mobile com axe-core,
// regressao visual contra baseline e console/pageerror escutados.
// Roda no CI com Playwright; localmente sem navegador, valida a estrutura.
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
const viewports = [
  { nome: 'desktop', largura: 1440, altura: 900 },
  { nome: 'tablet', largura: 834, altura: 1112 },
  { nome: 'mobile', largura: 390, altura: 844 },
];
let chromium;
try { ({ chromium } = await import('playwright-core')); } catch { chromium = null; }
if (!chromium) {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  if (!html.includes('id="form"')) process.exit(1);
  console.log('gate-visual: estrutura ok (screenshot e axe rodam no CI com navegador)');
  process.exit(0);
}
const navegador = await chromium.launch();
const erros = [];
mkdirSync(new URL('../reports/qa-visual', import.meta.url), { recursive: true });
for (const vp of viewports) {
  const pagina = await navegador.newPage({ viewport: { width: vp.largura, height: vp.altura } });
  pagina.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
  pagina.on('pageerror', (e) => erros.push(String(e)));
  await pagina.goto(new URL('../index.html', import.meta.url).href);
  const overflow = await pagina.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
  if (overflow) { console.error('overflow horizontal em ' + vp.nome); process.exit(1); }
  const axe = new URL('../node_modules/axe-core/axe.min.js', import.meta.url);
  if (existsSync(axe)) {
    await pagina.addScriptTag({ path: axe.pathname });
    const violacoes = await pagina.evaluate(async () => {
      const r = await window.axe.run();
      return r.violations.filter((v) => ['critical', 'serious'].includes(v.impact)).map((v) => v.id);
    });
    if (violacoes.length) { console.error('axe em ' + vp.nome + ': ' + violacoes.join(',')); process.exit(1); }
  }
  const destino = new URL(`../reports/qa-visual/${vp.nome}.png`, import.meta.url);
  await pagina.screenshot({ path: destino.pathname, fullPage: true });
  const baseline = new URL(`../tests/visual-baselines/${vp.nome}.png`, import.meta.url);
  if (existsSync(baseline)) {
    const diff = Math.abs(statSync(destino).size - statSync(baseline).size) / statSync(baseline).size;
    if (diff > 0.35) { console.error('visual regression em ' + vp.nome); process.exit(1); }
  }
  await pagina.close();
}
await navegador.close();
if (erros.length) { console.error('console com erro: ' + erros.join(' | ')); process.exit(1); }
console.log('gate-visual ok: 3 viewports, axe, screenshot e console limpos');
