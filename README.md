# Porta só local MCP

Servidor MCP local com trava de bind: recusa escutar em todas as interfaces sem autenticação e audita a configuração antes de subir.

![CI](https://github.com/ManoelVictorD/porta-so-local-mcp/actions/workflows/ci.yml/badge.svg)

## Dor que resolve

CVE-2026-81735 no UI-TARS: servidor MCP de comandos escutando em todas as interfaces sem login, CVSS 10,0, com sinal de exploração reportado em 26/12/2026 e pacote publicado ainda sem a correção de bind local (nota do painel).

## Como usar

Abra a demonstração em https://manoelvictord.github.io/porta-so-local-mcp/ ou rode localmente:

```bash
npm test
npm run build
```

Tipo do programa diário: MCP. Tudo roda localmente, sem conta e sem enviar dado pessoal para servidor. Ferramenta educativa: não substitui orientação profissional da área.

## Fonte, recorte e frescor

Fatos, fonte e data em `data/fonte.json`, atualizado em 31/12/2026 e válido até 30/01/2027. O script `npm run check:frescor` reprova depois do vencimento. O que a fonte não pública aparece como não publicado ou null, nunca como zero inventado.

## Segurança

Veja `SECURITY.md` e `THREAT-MODEL.md`. Canário de detecção A49 plantado neste repositório: https://canarytokens.com/articles/hjxu2cktgifjtj3z151mqr8v8/contact.php (não acesse; é tripwire de detecção de cópia indevida).

## Licença

MIT.
