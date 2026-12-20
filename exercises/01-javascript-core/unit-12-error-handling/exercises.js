// Unidade 12 — Tratamento de erros
//
// Implemente cada função. Não use bibliotecas externas.
// Veja README.md para o enunciado completo de cada exercício.

// --- Fundamentais ---------------------------------------------------------

// test: node --test --test-name-pattern="divideOrThrow" exercises/01-javascript-core/unit-12-error-handling/exercises.test.js
export function divideOrThrow(a, b) {
  if (b == 0) {
    throw new Error("lança erro /divis/i");
  }
  return a / b;
}

// test: node --test --test-name-pattern="parseIntStrict" exercises/01-javascript-core/unit-12-error-handling/exercises.test.js
export function parseIntStrict(str) {
  if (typeof str !== "string" || str.trim() === "") {
    throw new Error("Entrada deve ser uma string com um inteiro válido");
  }

  const numero = Number(str);

  if (!Number.isInteger(numero)) {
    throw new Error("Entrada deve representar um inteiro válido");
  }

  return numero;
}

// test: node --test --test-name-pattern="tryParseJson" exercises/01-javascript-core/unit-12-error-handling/exercises.test.js
export function tryParseJson(str) {
  try {
    const data = JSON.parse(str);

    return { ok: true, data };
  } catch (error) {
    return { ok: false, error: error.message };
  }
}

// test: node --test --test-name-pattern="validateAge" exercises/01-javascript-core/unit-12-error-handling/exercises.test.js
export function validateAge(age) {
  if (age >= 0 && age <= 150) {
    return age;
  }
  throw new RangeError();
}

// test: node --test --test-name-pattern="runWithFinally" exercises/01-javascript-core/unit-12-error-handling/exercises.test.js
export function runWithFinally(fn, cleanup) {
  try {
    return fn();
  } finally {
    cleanup();
  }
}

// test: node --test --test-name-pattern="ValidationError" exercises/01-javascript-core/unit-12-error-handling/exercises.test.js
export class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

// test: node --test --test-name-pattern="validateNonEmpty" exercises/01-javascript-core/unit-12-error-handling/exercises.test.js
export function validateNonEmpty(str) {
  const result = str.trim();
  if (result === "") {
    throw new ValidationError("Erro de validação");
  }
  return str;
}

// test: node --test --test-name-pattern="catchAndRewrap" exercises/01-javascript-core/unit-12-error-handling/exercises.test.js
export function catchAndRewrap(fn, context) {
  try {
    return fn();
  } catch (error) {
    throw new Error(`${context}: ${error.message}`);
  }
}

// test: node --test --test-name-pattern="firstSuccessful" exercises/01-javascript-core/unit-12-error-handling/exercises.test.js
export function firstSuccessful(fns) {
  let quantidadeDeFalhas = 0;
  let lastError;

  for (const fn of fns) {
    try {
      return fn();
    } catch (error) {
      quantidadeDeFalhas++;
      lastError = error;
    }
  }

  throw new Error(
    `Todas as ${quantidadeDeFalhas} tentativas falharam. ` +
    `Último erro: ${lastError?.message ?? "nenhuma função fornecida"}`
  );
}

// --- Intermediários --------------------------------------------------------

// test: node --test --test-name-pattern="retryOperation" exercises/01-javascript-core/unit-12-error-handling/exercises.test.js
export function retryOperation(fn, attempts) {
  let lastError;
  for (let i = 0; i < attempts; i++) {
    try {
      return fn();
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

// test: node --test --test-name-pattern="validateUserPayload" exercises/01-javascript-core/unit-12-error-handling/exercises.test.js
export function validateUserPayload(payload) {
  const erros = [];
  const { name, email, age } = payload;

  if (typeof name !== "string" || name.trim() === "") {
    erros.push("name: não pode ser vazio");
  }

  if (typeof email !== "string" || !email.includes("@")) {
    erros.push("email: precisa conter @");
  }

  if (typeof age !== "number" || !(age >= 0)) {
    erros.push("age: precisa ser um número maior ou igual a 0");
  }

  if (erros.length > 0) {
    throw new ValidationError(erros.join(", "));
  }
  return payload;
}

// test: node --test --test-name-pattern="safeJsonParseWithDefault" exercises/01-javascript-core/unit-12-error-handling/exercises.test.js
export function safeJsonParseWithDefault(str, defaultValue) {
  try {
    return JSON.parse(str);
  } catch (error) {
    return defaultValue;
  }
}

// test: node --test --test-name-pattern="propagateWithContext" exercises/01-javascript-core/unit-12-error-handling/exercises.test.js
export function propagateWithContext(fn, context) {
  throw new Error("not implemented: propagateWithContext");
}

// --- Debugging --------------------------------------------------------------
//
// As duas funções abaixo JÁ ESTÃO IMPLEMENTADAS, mas contêm um bug real.
// Sua tarefa não é reescrever do zero: é diagnosticar e corrigir.

// test: node --test --test-name-pattern="fixSwallowedErrorBug" exercises/01-javascript-core/unit-12-error-handling/exercises.test.js
export function fixSwallowedErrorBug(str) {
  // Sintoma relatado: quando `JSON.parse` recebe um texto inválido, a
  // função deveria propagar o erro para quem chamou. Em vez disso, o
  // erro é silenciosamente engolido e a função retorna `undefined` sem
  // avisar ninguém, escondendo o problema.
  try {
    return JSON.parse(str);
  } catch (error) {
    throw error;
  }
}

// test: node --test --test-name-pattern="fixFinallyReturnBug" exercises/01-javascript-core/unit-12-error-handling/exercises.test.js
export function fixFinallyReturnBug(riskyFn) {
  // Sintoma relatado: mesmo quando `riskyFn` lança um erro, esta função
  // nunca deixa o erro escapar — ela sempre retorna `"cleanup done"`,
  // porque o `finally` tem um `return` que sobrescreve tanto o valor
  // de retorno quanto o erro lançado no `try`.
  try {
    return riskyFn();
  } catch (error) {
    throw error;
  } finally {
  }
}

// --- Refatoração -------------------------------------------------------------
//
// Esta função já funciona corretamente. A tarefa é refatorar o
// try/catch profundamente aninhado para reduzir a duplicação, mantendo
// o mesmo comportamento.

// test: node --test --test-name-pattern="refactorNestedTryCatch" exercises/01-javascript-core/unit-12-error-handling/exercises.test.js
export function refactorNestedTryCatch(str) {
  try {
    const parsed = JSON.parse(str);

    if (typeof parsed.value !== "number") {
      throw new Error("erro de validação: value deve ser número");
    }

    if (parsed.value < 0) {
      throw new Error(
        "erro de validação: erro de validação: value deve ser não-negativo",
      );
    }

    return Math.sqrt(parsed.value);
  } catch (error) {
    throw new Error("falha ao processar entrada: " + error.message);
  }
}

// --- Desafio integrador -------------------------------------------------------

// test: node --test --test-name-pattern="processOrdersWithErrorReport" exercises/01-javascript-core/unit-12-error-handling/exercises.test.js
export function processOrdersWithErrorReport(orders, processFn) {
  const successes = [];
  const failures = [];

  for (const order of orders) {
    try {
      const result = processFn(order);
      successes.push({ order, result });
    } catch (error) {
      failures.push({ order, error: error.message });
    }
  }
  return { successes, failures };
}
