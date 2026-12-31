import {test} from "node:test"; import assert from "node:assert/strict";

import {analisar} from "../src/core.js";
test("aberto sem token e risco",()=>assert.equal(analisar({host:"0.0.0.0",token:"não",comandos:"sim"}).nível,"risco"));
test("local ok",()=>assert.equal(analisar({host:"127.0.0.1",token:"não"}).nível,"ok"));
test("aberto com token e atenção",()=>assert.equal(analisar({host:"0.0.0.0",token:"sim"}).nível,"atenção"));
test("recusa registrada",()=>assert.match(analisar({host:"0.0.0.0",token:"não"}).itens[4].valor,/recusar/));
test("porta limitada",()=>assert.equal(analisar({host:"localhost",porta:999999}).itens[1].valor,"65535"));
test("extremo não quebra",()=>assert.ok(analisar({}).título));
