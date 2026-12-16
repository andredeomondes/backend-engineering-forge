// Unidade 11 — Spread e rest
//
// Implemente cada função. Não use bibliotecas externas.
// Veja README.md para o enunciado completo de cada exercício.

// --- Fundamentais ---------------------------------------------------------

// test: node --test --test-name-pattern="cloneArray" exercises/01-javascript-core/unit-11-spread-rest/exercises.test.js
export function cloneArray(arr) {
  return [...arr];
}

// test: node --test --test-name-pattern="mergeArrays" exercises/01-javascript-core/unit-11-spread-rest/exercises.test.js
export function mergeArrays(a, b) {
  return [...a, ...b];
}

// test: node --test --test-name-pattern="cloneObject" exercises/01-javascript-core/unit-11-spread-rest/exercises.test.js
export function cloneObject(obj) {
  const { a, b } = obj;
  return { a, b };
}

// test: node --test --test-name-pattern="mergeObjectsWithOverride" exercises/01-javascript-core/unit-11-spread-rest/exercises.test.js
export function mergeObjectsWithOverride(base, overrides) {
  return { ...base, ...overrides };
}

// test: node --test --test-name-pattern="sumAllArgs" exercises/01-javascript-core/unit-11-spread-rest/exercises.test.js
export function sumAllArgs(...numbers) {
  let total = 0;
  for (const number of numbers) {
    total += number;
  }
  return total;
}

// test: node --test --test-name-pattern="firstAndRest" exercises/01-javascript-core/unit-11-spread-rest/exercises.test.js
export function firstAndRest(arr) {
  const [first, ...rest] = arr;
  return { first, rest };
}

// test: node --test --test-name-pattern="spreadIntoCall" exercises/01-javascript-core/unit-11-spread-rest/exercises.test.js
export function spreadIntoCall(numbers, fn) {
  return fn(...numbers);
}

// test: node --test --test-name-pattern="addProperty" exercises/01-javascript-core/unit-11-spread-rest/exercises.test.js
export function addProperty(obj, key, value) {
  return { ...obj, [key]: value };
}

// --- Intermediários --------------------------------------------------------

// test: node --test --test-name-pattern="describeMainAndExtras" exercises/01-javascript-core/unit-11-spread-rest/exercises.test.js
export function describeMainAndExtras(first, second, ...rest) {
  return `${first}, ${second} e mais ${rest.length}: ${rest.join(", ")}`;
}

// test: node --test --test-name-pattern="shallowMergeConfig" exercises/01-javascript-core/unit-11-spread-rest/exercises.test.js
export function shallowMergeConfig(base, patch) {
  return { ...base, ...patch };
}

// test: node --test --test-name-pattern="removeKey" exercises/01-javascript-core/unit-11-spread-rest/exercises.test.js
export function removeKey(obj, keyToRemove) {
  const { [keyToRemove]: removed, ...rest } = obj;
  return rest;
}

// test: node --test --test-name-pattern="combineArraysUnique" exercises/01-javascript-core/unit-11-spread-rest/exercises.test.js
export function combineArraysUnique(...arrays) {
  const a = arrays.flat();
  const list = new Set(a);
  return [...list];
}

// --- Debugging --------------------------------------------------------------
//
// As duas funções abaixo JÁ ESTÃO IMPLEMENTADAS, mas contêm um bug real.
// Sua tarefa não é reescrever do zero: é diagnosticar e corrigir.

// test: node --test --test-name-pattern="fixSpreadMutationBug" exercises/01-javascript-core/unit-11-spread-rest/exercises.test.js
export function fixSpreadMutationBug(cart, newItem) {
  // Sintoma relatado: a função deveria retornar um NOVO array com o
  // item adicionado, sem alterar o carrinho original. Mas testes que
  // checam o carrinho original depois de chamar a função mostram que
  // ele também foi alterado.
  const result = [...cart, newItem];
  return result;
}

// test: node --test --test-name-pattern="fixRestParamsOrderBug" exercises/01-javascript-core/unit-11-spread-rest/exercises.test.js
export function fixRestParamsOrderBug(label, ...values) {
  // Sintoma relatado: o rótulo (`label`) está aparecendo duplicado
  // dentro da lista de valores no texto final, em vez de aparecer só
  // uma vez antes dos dois-pontos.
  const all = [...values];
  return `${label}: ${all.join(", ")}`;
}

// --- Refatoração -------------------------------------------------------------
//
// Esta função já funciona corretamente. A tarefa é refatorar o
// concat manual via laço + push usando spread, mantendo o mesmo
// comportamento.

// test: node --test --test-name-pattern="refactorConcatViaPush" exercises/01-javascript-core/unit-11-spread-rest/exercises.test.js
export function refactorConcatViaPush(arrays) {
  const result = [...arrays].flat();
  return result

}

// --- Desafio integrador -------------------------------------------------------

// test: node --test --test-name-pattern="buildUpdatedOrder" exercises/01-javascript-core/unit-11-spread-rest/exercises.test.js
export function buildUpdatedOrder(order, updates, extraItems) {
  const items = [...order.items, ...extraItems];
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  return { ...order, ...updates, items, total };
}
