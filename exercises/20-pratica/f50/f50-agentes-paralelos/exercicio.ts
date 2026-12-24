import assert from "node:assert/strict";
import type { Processar } from "./mudanca.ts";

export const verificacoes: Array<(processar: Processar) => Promise<void>> = [
// async (processar) => { const r = await processar([...], deps, 2); assert...; },
];
