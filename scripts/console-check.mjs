// Console silencioso: a vitrine nao pode logar erro nem aviso no uso normal.
// Sem navegador aqui: varre o codigo publicado atras de console.* e confere
// que o gate visual escuta pageerror/console no CI com Playwright.
import { readFileSync } from 'node:fs';
for (const arquivo of ['src/app.js', 'src/core.js', 'index.html']) {
  const texto = readFileSync(new URL('../' + arquivo, import.meta.url), 'utf8');
  if (/console\.(log|warn|error|debug)\s*\(/.test(texto)) {
    console.error('console-check: chamada de console em ' + arquivo);
    process.exit(1);
  }
}
console.log('console-check ok: console silencioso no codigo publicado');
