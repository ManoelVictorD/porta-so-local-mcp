# Metodologia

Dor e fonte: CVE-2026-81735 no UI-TARS: servidor MCP de comandos escutando em todas as interfaces sem login, CVSS 10,0, com sinal de exploração reportado em 26/12/2026 e pacote publicado ainda sem a correção de bind local (nota do painel).

Regras de negócio ficam em `src/core.js`, testáveis sem navegador. A tela só coleta, mostra e exporta. Número que a fonte não pública é null ou não publicado. Validade dos dados até 30/01/2027, com gate de frescor.
