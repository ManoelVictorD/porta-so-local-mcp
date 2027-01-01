# Modelo de ameaças de porta-só-local-mcp

## Ativos
Código, dados versionados em `data/` e a confiança de quem usa a demonstração.

## Ameaças e controles
- Entrada hostil nos campos: núcleo valida, limita tamanho e nunca monta HTML com dado externo.
- Cópia indevida do repositório: canário A49 https://canarytokens.com/articles/hjxu2cktgifjtj3z151mqr8v8/contact.php plantado aqui e no README, nunca acessado pela equipe.
- Segredo vazado: secret scanning, push protection e gitleaks no CI.
- Dependência comprometida: zero dependência de runtime, Actions fixadas por SHA, Dependabot semanal.
- Dado vencido apresentado como atual: frescor com validade e workflow que reprova ao vencer.
- Cybersecurity do produto: CSP restrita, sem coleta, sem conta, sem rede com dado do usuário.

## Fora do recorte
Bancada física, integração com sistema oficial e aconselhamento profissional ficam fora, declarados no README.

## Catalogo A57 a A64 e matriz A65 (correcao 31/12/2026)

Matriz viva deste produto (servidor MCP local com trava de bind), sem declarar cobertura absoluta:
gap conhecido entra nomeado e vira item rastreado.

| Item | Aplicacao neste repo | Evidencia |
|---|---|---|
| A57 catalogo de ameacas | ameaca central: servidor MCP de comandos escutando em todas as interfaces sem login, caso CVE-2026-81735 com CVSS 10,0 | THREAT-MODEL.md e testes adversarios da suite |
| A58 ASVS por risco | entrada externa validada e saneada antes do nucleo `src/core.js e src/mcp_server.py` | validadores e testes de entrada invalida |
| A59 LLM/agente/MCP | conteudo de terceiro e tratado como dado, nunca como instrucao executavel | nucleo deterministico, sem execucao do material analisado |
| A60 KEV e inventario | dependencias auditadas no CI e alertas lidos a cada auditoria recorrente | workflows de dependencia e SBOM |
| A61 SLSA e proveniencia | release com SBOM e atestacao quando ha artefato publicado | workflow de release |
| A62 superficies | superficie real e servidor MCP local com trava de bind; o que nao existe entra como nao aplicavel nomeado | docs/ESPECIALISTAS.md |
| A63 humano | nenhum segredo em codigo, canario A49 plantado sem acesso a URL | trava de canario no CI |
| A64 resposta exercitada | runbook com subida, saude, diagnostico, rollback e escalacao deste servico | docs/RUNBOOK.md |

Matriz de testes A65 (camadas de teste): unidade do nucleo, integracao da
interface `index.html com src/app.js`, estados carregando, vazio e erro, dados extremos,
acessibilidade com axe, regressao visual em tres larguras, console
silencioso, cobertura com threshold, mutacao dirigida, fuzz da entrada,
performance com orcamento, seguranca (SAST, segredos, dependencias) e
frescor da fonte com validade que falha ao vencer. Comando local da suite:
`npm test`. Camada sem superficie neste tipo de produto fica nomeada
como nao aplicavel pela ausencia da superficie, nunca por improbabilidade.
