// Unidade 9 — map, filter, find, some, every, reduce
//
// Implemente cada função. Não use bibliotecas externas.
// Veja README.md para o enunciado completo de cada exercício.

// --- Fundamentais ---------------------------------------------------------

// test: node --test --test-name-pattern="doubleAll" exercises/01-javascript-core/unit-09-map-filter-reduce/exercises.test.js
export function doubleAll(numbers) {
  return [...numbers].map((x) => x * 2);
}

// test: node --test --test-name-pattern="keepEven" exercises/01-javascript-core/unit-09-map-filter-reduce/exercises.test.js
export function keepEven(numbers) {
  return numbers.filter((x) => x % 2 == 0);
}

// test: node --test --test-name-pattern="findFirstAbove" exercises/01-javascript-core/unit-09-map-filter-reduce/exercises.test.js
export function findFirstAbove(numbers, threshold) {
  if (numbers.find((x) => x > threshold) == undefined) return undefined;
  return numbers.find((x) => x > threshold);
}

// test: node --test --test-name-pattern="hasNegative" exercises/01-javascript-core/unit-09-map-filter-reduce/exercises.test.js
export function hasNegative(numbers) {
  return numbers.some((num) => num < 0);
}

// test: node --test --test-name-pattern="allPositive" exercises/01-javascript-core/unit-09-map-filter-reduce/exercises.test.js
export function allPositive(numbers) {
  return numbers.every((num) => num > 0);
}

// test: node --test --test-name-pattern="sumAll" exercises/01-javascript-core/unit-09-map-filter-reduce/exercises.test.js
export function sumAll(numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}

// test: node --test --test-name-pattern="pluck" exercises/01-javascript-core/unit-09-map-filter-reduce/exercises.test.js
export function pluck(objects, key) {
  return objects.map((obj) => obj[key]);
}

// test: node --test --test-name-pattern="countMatching" exercises/01-javascript-core/unit-09-map-filter-reduce/exercises.test.js
export function countMatching(items, predicate) {
  return items.filter(predicate).length;
}

// --- Intermediários --------------------------------------------------------

// test: node --test --test-name-pattern="groupByKey" exercises/01-javascript-core/unit-09-map-filter-reduce/exercises.test.js
export function groupByKey(items, key) {
  return items.reduce((accumulator, item) => {
    const groupName = item[key];

    if (accumulator[groupName] === undefined) {
      accumulator[groupName] = [];
    }

    accumulator[groupName].push(item);

    return accumulator;
  }, {});
}

// test: node --test --test-name-pattern="maxBy" exercises/01-javascript-core/unit-09-map-filter-reduce/exercises.test.js
export function maxBy(items, fn) {
  return items.reduce((best, item) => {
    if (best === undefined) {
      return item;
    }

    if (fn(item) > fn(best)) {
      return item;
    }

    return best;
  }, undefined);
}

// test: node --test --test-name-pattern="sumNested" exercises/01-javascript-core/unit-09-map-filter-reduce/exercises.test.js
export function sumNested(arrayOfArrays) {
  return arrayOfArrays.reduce((total, sub) => total + sub.reduce((a, b) => a + b, 0), 0);
}

// test: node --test --test-name-pattern="uniqueBy" exercises/01-javascript-core/unit-09-map-filter-reduce/exercises.test.js
export function uniqueBy(items, key) {
  const seen = new Set();

  return items.filter((item) => {
    const value = item[key];

    if (seen.has(value)) {
      return false;
    }

    seen.add(value);
    return true;
  });
}

// --- Debugging --------------------------------------------------------------
//
// As duas funções abaixo JÁ ESTÃO IMPLEMENTADAS, mas contêm um bug real.
// Sua tarefa não é reescrever do zero: é diagnosticar e corrigir.

// test: node --test --test-name-pattern="fixFilterThresholdBug" exercises/01-javascript-core/unit-09-map-filter-reduce/exercises.test.js
export function fixFilterThresholdBug(numbers, threshold) {
  // Sintoma relatado: a função deveria manter apenas os números
  // estritamente maiores que `threshold`, mas números iguais a
  // `threshold` também estão passando pelo filtro.
  return numbers.filter((n) => n > threshold);
}

// test: node --test --test-name-pattern="fixReduceInitialValueBug" exercises/01-javascript-core/unit-09-map-filter-reduce/exercises.test.js
export function fixReduceInitialValueBug(prices) {
  // Sintoma relatado: ao somar uma lista de preços vazia, a função
  // lança "Reduce of empty array with no initial value" em vez de
  // retornar 0.
  return prices.reduce((total, price) => total + price, 0);
}

// --- Refatoração -------------------------------------------------------------
//
// Esta função já funciona corretamente. A tarefa é refatorar o laço
// imperativo para usar filter/map/reduce, mantendo o mesmo comportamento.

// test: node --test --test-name-pattern="refactorImperativeTotal" exercises/01-javascript-core/unit-09-map-filter-reduce/exercises.test.js
export function refactorImperativeTotal(orders) {
  return orders
    .filter((order) => order.status === "paid")
    .reduce((total, order) => (total += order.amount * order.quantity), 0);
}

// --- Desafio integrador -------------------------------------------------------

// test: node --test --test-name-pattern="summarizeSalesByCategory" exercises/01-javascript-core/unit-09-map-filter-reduce/exercises.test.js
export function summarizeSalesByCategory(transactions) {
  return transactions.reduce(
    (acc, { category, amount }) => {
      acc.byCategory[category] = (acc.byCategory[category] || 0) + amount;

      acc.grandTotal += amount;

      return acc;
    },
    { byCategory: {}, grandTotal: 0 },
  );
}
