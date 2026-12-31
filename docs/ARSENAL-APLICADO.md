# Arsenal aplicado em porta-so-local-mcp

Cadeia referência, decisão e evidência (A105 e reforço do Manoel em 31/12/2026 10:14). Arsenal é para aplicar, não para colecionar.

## modelcontextprotocol/typescript-sdk (arsenal, MCP)
- Decisão sustentada: servidor MCP com transporte e ferramentas declaradas.
- Evidência no produto: src/mcp_server.py com tools/list e tools/call em JSON-RPC.

## prowler-cloud/prowler (arsenal, Cybersecurity)
- Decisão sustentada: postura de rede auditada antes de subir.
- Evidência no produto: auditar_bind recusa 0.0.0.0 sem token, caso CVE-2026-81735.

## apache/apisix (A108, 31/12)
- Decisão sustentada: borda com autenticação quando sai do local.
- Evidência no produto: token exigido fora de loopback e decisão registrada no retorno.
