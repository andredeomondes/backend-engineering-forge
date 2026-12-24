import assert from "node:assert/strict";
import type { Aprovar } from "./mudanca.ts";

export const verificacoes: Array<(aprovar: Aprovar) => Promise<void>> = [
// async (aprovar) => { ... },
];
