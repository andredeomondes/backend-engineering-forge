import path from "node:path";

let entrada = "";
for await (const pedaco of process.stdin) entrada += pedaco;

// Decida aqui: process.exitCode = 0 ou 2.
