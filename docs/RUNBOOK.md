# Runbook da trava de bind local MCP

## Subida recusada e subida permitida
O servidor em `src/mcp_server.py` audita o bind antes de escutar: host
0.0.0.0, :: ou asterisco sem token recusa subir com codigo de saida 2 e
motivo no stderr. Bind em 127.0.0.1, ::1 ou localhost sobe com registro. A
vitrine que explica a decisao sobe pelo Pages a partir de `index.html`,
depois de `npm test` e `npm run build` verdes.

## Saude
Uptime horario confere a pagina e o security.txt. Saude do servidor e a
ferramenta de saude do MCP responder e a auditoria de bind continuar
recusando o caso do CVE-2026-81735: ferramenta de comandos em todas as
interfaces sem login, CVSS 10,0.

## Diagnostico
Se um servidor subiu aberto, confira variavel de host, token vazio tratado
como presente e ordem de inicializacao: a auditoria precisa rodar antes de
qualquer socket. Reproduza com `auditar_bind` em teste, sem expor a maquina
de verdade a rede para provar o ponto.

## Rollback
Rollback da vitrine reverte o commit e republica pelo Pages. Rollback do
servidor volta a versao anterior somente se ela tambem recusar bind aberto
sem token; versao que abre a porta nao e destino de rollback, e incidente.

## Escalacao e contatos
Mantenedor: Manoel Victor Duarte, contato de seguranca no SECURITY.md.
Relato de bind aberto aceito escala no mesmo dia e congela release ate a
recusa voltar a ser provada em teste.
