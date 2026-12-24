import assert from "node:assert/strict";
import type { Buscar } from "./mudanca.ts";

/** Uma função por regra. Cada uma lança erro se `buscar` descumprir a spec. */
export const verificacoes: Array<(buscar: Buscar) => void> = [
// (buscar) => { assert.deepEqual(buscar(...), ...); },
];
