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
