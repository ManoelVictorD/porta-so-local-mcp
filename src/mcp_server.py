#!/usr/bin/env python3
"""Servidor MCP stdio com trava de bind para o modo HTTP.

Ferramentas: auditar_bind, saude. O modo HTTP recusa host aberto sem token.
"""
import json, os, sys
LOCAIS = {"127.0.0.1", "::1", "localhost"}
def auditar(host, token):
    aberto = host in ("0.0.0.0", "::", "*")
    if aberto and not token:
        return {"decisao": "recusar subir", "nivel": "risco",
                "motivo": "bind aberto sem token, caso CVE-2026-81735"}
    return {"decisao": "permitir com registro", "nivel": "ok" if host in LOCAIS else "atencao"}
def responder(obj):
    sys.stdout.write(json.dumps(obj) + "\n"); sys.stdout.flush()
def main():
    if "--http" in sys.argv:
        host = os.environ.get("MCP_HOST", "127.0.0.1")
        token = os.environ.get("MCP_TOKEN", "")
        r = auditar(host, token)
        if r["nivel"] == "risco":
            print("recusado: " + r["motivo"], file=sys.stderr); return 2
        print("bind auditado: " + host, file=sys.stderr); return 0
    for linha in sys.stdin:
        try: req = json.loads(linha)
        except Exception: continue
        metodo = req.get("method", "")
        if metodo == "tools/list":
            resultado = {"tools": [{"name": "auditar_bind"}, {"name": "saude"}]}
        elif metodo == "tools/call":
            args = (req.get("params") or {}).get("arguments") or {}
            resultado = auditar(str(args.get("host", "127.0.0.1")), str(args.get("token", "")))
        else:
            resultado = {"ok": True}
        responder({"jsonrpc": "2.0", "id": req.get("id"), "result": resultado})
    return 0
if __name__ == "__main__":
    raise SystemExit(main())
