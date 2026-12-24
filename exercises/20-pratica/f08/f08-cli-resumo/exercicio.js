import { spawnSync } from "node:child_process";

let texto = "";
for await (const pedaco of process.stdin) texto += pedaco;

// Escreva a CLI aqui.
