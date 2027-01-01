#!/usr/bin/env python3
"""Links integros da vitrine da porta local (A174): href/src locais existem."""
import pathlib, re, sys
RAIZ = pathlib.Path(__file__).resolve().parent.parent
def main():
    erros=[]
    for nome in ("index.html","README.md"):
        texto=(RAIZ/nome).read_text(encoding="utf-8")
        for alvo in re.findall(r'(?:href|src)="([^"#]+)"', texto):
            if alvo.startswith(("http://","https://","mailto:","data:")): continue
            if not (RAIZ/alvo).exists(): erros.append(f"{nome}: link quebrado {alvo}")
    print("\n".join(erros) if erros else "links integros ok")
    return 1 if erros else 0
if __name__=="__main__": sys.exit(main())
