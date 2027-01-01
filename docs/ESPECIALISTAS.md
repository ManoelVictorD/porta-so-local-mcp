# Especialistas aplicados

Segurança de aplicação, acessibilidade, performance web, privacidade e domínio do produto revisados na construção: entrada validada, CSP, foco visível, orçamento de bytes, zero coleta e regra de negócio testável.

## Vereditos ESP-01 a ESP-21 (correcao 31/12/2026)

Referencia, decisao e evidencia por disciplina, amarrados a arvore publicada e ao CI do HEAD. N/A somente por superficie inexistente nomeada.

| Especialista | Disciplina | Veredito | Evidencia ou motivo |
|---|---|---|---|
| ESP-01 | Produto e requisitos | PASSA | dor e recorte declarados: servidor MCP de comandos escutando em todas as interfaces sem login, caso CVE-2026-81735 com CVSS 10,0 |
| ESP-02 | Arquitetura de software | PASSA | nucleo puro em `src/core.js e src/mcp_server.py`, interface fina em `index.html com src/app.js`, contrato unico |
| ESP-03 | UX, UI e design system | PASSA | identidade de portaria de predio com placa de bind, azul de portao e vermelho de recusa, tokens versionados, docs/DESIGN.md |
| ESP-04 | Front-end | PASSA | renderizacao sem HTML montado por string de dado externo, CSP fechada, foco visivel e alvos de 44 px |
| ESP-05 | Back-end e API | PASSA | validacao e recusa no nucleo `src/core.js e src/mcp_server.py`, erro legivel sem vazar detalhe interno |
| ESP-06 | Dados e BI | PASSA | fonte com data e validade, numero nao publicado nunca vira zero inventado, frescor que falha ao vencer |
| ESP-07 | Mobile e PWA | PASSA | responsivo de 320 a 1920 px, manifesto e capturas de celular no gate visual |
| ESP-08 | Desktop | N/A | sem aplicativo desktop empacotado: superficie inexistente, servidor local e vitrine web cobrem o uso |
| ESP-09 | IoT e embarcados | N/A | sem firmware nem hardware: superficie inexistente |
| ESP-10 | Cloud, DevOps e SRE | PASSA | workflows por SHA com actions.lock, Pages, uptime, SLO numerico e rollback com drill |
| ESP-11 | Seguranca ofensiva | PASSA | fuzz da entrada, canario A49 plantado sem acesso, material de terceiro nunca executado |
| ESP-12 | Seguranca defensiva e AppSec | PASSA | THREAT-MODEL.md, CodeQL, segredos, dependencias e ZAP baseline no CI |
| ESP-13 | Privacidade, LGPD e governanca de IA Aplicada | PASSA | sem coleta alem do necessario, PRIVACY.md, dado do usuario nao sai sem acao dele |
| ESP-14 | QA e testes | PASSA | unidade, integracao, estados, cobertura com threshold, mutacao, fuzz e regressao visual |
| ESP-15 | Performance | PASSA | orcamento de peso medido em script proprio, abaixo do teto declarado |
| ESP-16 | Acessibilidade | PASSA | axe sem critical nem serious, contraste AA, forced-colors, movimento reduzido e skip link |
| ESP-17 | Codigo limpo e higiene | PASSA | lint e typecheck no CI, sem travessao visivel e sem TODO orfao |
| ESP-18 | Documentacao e DX | PASSA | README com exemplo, SECURITY.md, CHANGELOG.md, CONTRIBUTING.md e runbook de operacao |
| ESP-19 | Release e supply chain | PASSA | SBOM CycloneDX, actions por SHA, atestacao e Dependabot por ecossistema presente |
| ESP-20 | Observabilidade e incidente | PASSA | uptime do Pages, security.txt, issue de alerta, rollback e escalacao no runbook |
| ESP-21 | Dados, ML e IA Aplicada | PASSA | regras deterministicas sobre a fonte declarada, sem modelo opaco decidindo sozinho |
