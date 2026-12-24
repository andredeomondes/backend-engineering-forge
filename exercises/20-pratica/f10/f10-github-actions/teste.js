import assert from "node:assert/strict";
import test from "node:test";

import { auditar } from "./exercicio.js";

const bom = `
on: { pull_request: {} }
permissions: { contents: read }
jobs:
  testes:
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v4
      - uses: org/acao@${"a".repeat(40)} # v3
      - uses: ./.github/actions/preparar
      - run: npm test
        env: { TITULO: "\${{ github.event.pull_request.title }}" }
`;
test("um fluxo cuidadoso passa, e um job sem prazo não", () => {
  assert.deepEqual(auditar(bom), []);
  assert.deepEqual(auditar(bom.replace("timeout-minutes: 10", "runs-on: x")), [{ regra: "prazo", onde: "testes" }]);
});
test("acha permissão, versão solta e injeção", () => {
  const ruim = `
on: push
permissions: write-all
jobs:
  a:
    timeout-minutes: 5
    steps: [{ uses: org/acao@v3 }, { uses: outra/acao@main }, { run: 'echo "\${{ github.event.issue.title }}"' }]
  b:
    steps: [{ run: "git checkout \${{github.head_ref}}" }]
`;
  assert.deepEqual(auditar(ruim), [{ regra: "permissoes", onde: "workflow" }, { regra: "versao", onde: "a" }, { regra: "injecao", onde: "a" }, { regra: "prazo", onde: "b" }, { regra: "injecao", onde: "b" }]);
});
test("acha o gatilho que entrega segredos a um fork", () => {
  const alvo = (on) => `
on: ${on}
permissions: {}
jobs:
  x: { timeout-minutes: 5, steps: [{ uses: actions/checkout@v4, with: { ref: "\${{ github.event.pull_request.head.sha }}" } }] }
`;
  assert.deepEqual(auditar(alvo("[pull_request_target]")), [{ regra: "alvo", onde: "x" }]);
  assert.deepEqual(auditar(alvo("pull_request")), []);
});
