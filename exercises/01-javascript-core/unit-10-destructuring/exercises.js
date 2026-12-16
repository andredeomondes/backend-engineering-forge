// Unidade 10 — Destructuring
//
// Implemente cada função. Não use bibliotecas externas.
// Veja README.md para o enunciado completo de cada exercício.

// --- Fundamentais ---------------------------------------------------------

// test: node --test --test-name-pattern="extractFirstTwo" exercises/01-javascript-core/unit-10-destructuring/exercises.test.js
export function extractFirstTwo(arr) {
  const [first, second] = arr;
  return { first: first, second: second };
}

// test: node --test --test-name-pattern="swapPair" exercises/01-javascript-core/unit-10-destructuring/exercises.test.js
export function swapPair(pair) {
  const [a, b] = pair;
  return [b, a];
}

// test: node --test --test-name-pattern="getNameAndAge" exercises/01-javascript-core/unit-10-destructuring/exercises.test.js
export function getNameAndAge(person) {
  const { name, age } = person;
  return `${name}, ${age} anos`;
}

// test: node --test --test-name-pattern="extractWithDefault" exercises/01-javascript-core/unit-10-destructuring/exercises.test.js
export function extractWithDefault(options) {
  const { retries = 3, timeout = 1000 } = options;
  return { retries: retries, timeout: timeout };
}

// test: node --test --test-name-pattern="extractNestedCity" exercises/01-javascript-core/unit-10-destructuring/exercises.test.js
export function extractNestedCity(user) {
  const {
    address: { city },
  } = user;
  return city;
}

// test: node --test --test-name-pattern="skipMiddleElement" exercises/01-javascript-core/unit-10-destructuring/exercises.test.js
export function skipMiddleElement(arr) {
  const [a, , c] = arr;
  return [a, c];
}

// test: node --test --test-name-pattern="renameKeys" exercises/01-javascript-core/unit-10-destructuring/exercises.test.js
export function renameKeys(record) {
  const { id, name } = record;
  return { identifier: id, label: name };
}

// test: node --test --test-name-pattern="describeProduct" exercises/01-javascript-core/unit-10-destructuring/exercises.test.js
export function describeProduct({ name, price }) {
  return `${name}: $${price}`;
}

// --- Intermediários --------------------------------------------------------

// test: node --test --test-name-pattern="swapMatrixRows" exercises/01-javascript-core/unit-10-destructuring/exercises.test.js
export function swapMatrixRows(matrix) {
  const rows = [...matrix];
  [rows[0], rows[rows.length - 1]] = [rows[rows.length - 1], rows[0]];
  return rows
}

// test: node --test --test-name-pattern="describeMinMax" exercises/01-javascript-core/unit-10-destructuring/exercises.test.js
export function describeMinMax(getMinMax, numbers) {
  const result = getMinMax(numbers);
  const [min, max] = result;
  return `min=${min}, max=${max}`;
}

// test: node --test --test-name-pattern="describeShippingAddress" exercises/01-javascript-core/unit-10-destructuring/exercises.test.js
export function describeShippingAddress(order) {
  const {
    customer: { name },
    shipping: {
      address: { zip, city = "não informado" },
    },
  } = order;
  return `${name} - ${city} (${zip})`;
}

// test: node --test --test-name-pattern="entriesToLines" exercises/01-javascript-core/unit-10-destructuring/exercises.test.js
export function entriesToLines(record) {
  const linhas = [];
  for (const [chave, valor] of Object.entries(record)) {
    linhas.push(`${chave}: ${valor}`);
  }
  return linhas;
}

// --- Debugging --------------------------------------------------------------
//
// As duas funções abaixo JÁ ESTÃO IMPLEMENTADAS, mas contêm um bug real.
// Sua tarefa não é reescrever do zero: é diagnosticar e corrigir.

// test: node --test --test-name-pattern="fixSwappedDestructureBug" exercises/01-javascript-core/unit-10-destructuring/exercises.test.js
export function fixSwappedDestructureBug(rectangle) {
  const { width: width, height: height } = rectangle;
  return `${width}x${height}`;
}

// test: node --test --test-name-pattern="fixNestedPathDestructureBug" exercises/01-javascript-core/unit-10-destructuring/exercises.test.js
export function fixNestedPathDestructureBug(order) {
  // Sintoma relatado: a função deveria retornar o país do endereço do
  // cliente (`order.customer.address.country`), mas lança
  // "Cannot destructure property 'address' of undefined" mesmo quando
  // o pedido tem um endereço válido.
  const {
    customer: {
      address: { country },
    },
  } = order
  return country;
}

// --- Refatoração -------------------------------------------------------------
//
// Esta função já funciona corretamente. A tarefa é refatorar o acesso
// manual repetido a propriedades usando destructuring, mantendo o mesmo
// comportamento.

// test: node --test --test-name-pattern="refactorManualPropertyAccess" exercises/01-javascript-core/unit-10-destructuring/exercises.test.js
export function refactorManualPropertyAccess(user) {
  const {
    name,
    age,
    address: { city, state },
    contact: { email },
  } = user;

  let result = `${name} (${age}) — ${city}/${state}`;

  if (email) {
    result += ` — ${email}`;
  }

  return result;
}

// --- Desafio integrador -------------------------------------------------------

// test: node --test --test-name-pattern="parseConfigEntries" exercises/01-javascript-core/unit-10-destructuring/exercises.test.js
export function parseConfigEntries(entries) {
  const result = {};

  for (const [key, value] of entries) {
    const number = Number(value);

    if (value === "true") {
      result[key] = true;
    } else if (value === "false") {
      result[key] = false;
    } else if (value.trim() !== "" && !Number.isNaN(number)) {
      result[key] = number;
    } else {
      result[key] = value;
    }
  }

  return result;
}
