import {mkdirSync,cpSync,existsSync,readdirSync} from "node:fs";
mkdirSync("dist",{recursive:true});
for(const p of ["index.html","manifest.webmanifest","robots.txt","sitemap.xml","src","data"]) if(existsSync(p)) cpSync(p,"dist/"+p,{recursive:true});
// public/ e a raiz publica: o conteudo vai para dist/, nao dist/public/
// (security.txt precisa responder em /.well-known/security.txt)
if(existsSync("public")) for(const p of readdirSync("public")) cpSync("public/"+p,"dist/"+p,{recursive:true});
console.log("build OK em dist/");
