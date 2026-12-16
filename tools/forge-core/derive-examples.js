// Gera examples.json em cada unidade de JS, TS e Node a partir da suíte de testes.
// Cada exercício ganha uma entrada (a chamada, com o contexto que ela usa) e a saída
// esperada (o valor do assert), para o enunciado sempre mostrar Entrada e Saída.
// Exercícios que são só um tipo ganham um valor válido desse tipo.
// Uso: node tools/forge-core/derive-examples.js   (ou npm run docs:examples)
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import ts from "typescript";

const MAX_EXAMPLES = 3;
const MAX_LENGTH = 700;
const MAX_CONTEXT = 8;

const comparisons = new Set(["equal", "strictEqual", "deepEqual", "deepStrictEqual", "notEqual", "notDeepStrictEqual", "match"]);

function parse(file) {
  const raw = readFileSync(file, "utf8");
  return ts.createSourceFile(file, raw, ts.ScriptTarget.Latest, true,
    file.endsWith(".ts") ? ts.ScriptKind.TS : ts.ScriptKind.JS);
}

/** Remove a indentação comum das linhas de continuação. */
function unindent(value) {
  const lines = value.replace(/\r\n/g, "\n").split("\n");
  if (lines.length === 1) return value.trim();
  const rest = lines.slice(1).filter((line) => line.trim());
  const last = lines.at(-1);
  // A última linha fecha o bloco e define a margem.
  const margin = Math.min(...rest.map((line) => line.match(/^ */)[0].length), last.match(/^ */)[0].length);
  return [lines[0].trim(), ...lines.slice(1).map((line) => line.slice(margin))].join("\n");
}

const text = (node, source) => unindent(node.getText(source));

function identifiersIn(node) {
  const found = new Set();
  const visit = (child) => {
    if (ts.isIdentifier(child)) found.add(child.text);
    ts.forEachChild(child, visit);
  };
  visit(node);
  return found;
}

const isAssert = (statement) => {
  let node = ts.isExpressionStatement(statement) ? statement.expression : null;
  if (node && ts.isAwaitExpression(node)) node = node.expression;
  return Boolean(node && ts.isCallExpression(node) && /^assert\b/.test(node.expression.getText()));
};

const declaredNames = (statement) => ts.isVariableStatement(statement)
  ? statement.declarationList.declarations.flatMap((declaration) => [...identifiersIn(declaration.name)])
  : [];

/**
 * Ordem das declarações no exercises.ts. Uma função que não é exercício pertence ao
 * exercício declarado logo acima (type ScoreBoard → sumRecordValues).
 */
function fileOrder(exercisePath, exerciseIds) {
  const ownerOf = new Map();
  const order = [];
  if (!existsSync(exercisePath)) return { ownerOf, order };
  const source = parse(exercisePath);
  const ids = new Set(exerciseIds);
  let last;
  for (const statement of source.statements) {
    const name = statement.name?.getText(source)
      ?? (ts.isVariableStatement(statement) ? statement.declarationList.declarations[0]?.name.getText(source) : undefined);
    if (!name) continue;
    order.push(name);
    if (ids.has(name)) last = name;
    else if (last) ownerOf.set(name, last);
  }
  return { ownerOf, order };
}

function deriveFile(testPath, exerciseIds, ownerOf = new Map()) {
  const source = parse(testPath);
  const names = new Set(exerciseIds);
  const examples = new Map();
  const firstCalls = new Map(); // exercício -> primeira chamada vista (para exemplos de tipo)

  const add = (id, input, output) => {
    if (!id || !names.has(id) || input.length > MAX_LENGTH || output.length > MAX_LENGTH) return;
    const list = examples.get(id) ?? [];
    if (list.length < MAX_EXAMPLES && !list.some((item) => item.input === input)) list.push({ input, output });
    examples.set(id, list);
  };

  const visitTest = (callback, title) => {
    const body = callback.body;
    if (!body || !ts.isBlock(body)) return;
    const titleId = title.match(/^([\w$]+)\s*[:(—-]/)?.[1];
    const statements = body.statements;

    const describe = (expression, statement) => {
      let node = expression;
      while (ts.isAwaitExpression(node) || ts.isParenthesizedExpression(node)) node = node.expression;
      const index = statements.indexOf(statement);
      const needed = identifiersIn(node);
      const context = [];
      // `result` vira a própria chamada; o resto do contexto entra antes dela.
      for (let position = index - 1; position >= 0 && context.length < MAX_CONTEXT; position -= 1) {
        const previous = statements[position];
        if (isAssert(previous)) continue;
        const declared = declaredNames(previous);
        const uses = identifiersIn(previous);
        const relevant = declared.some((name) => needed.has(name))
          || (!declared.length && [...needed].some((name) => uses.has(name) && !names.has(name)));
        if (!relevant) continue;
        if (ts.isIdentifier(node) && declared.length === 1 && declared[0] === node.text) {
          const initializer = previous.declarationList.declarations[0].initializer;
          if (initializer) {
            node = initializer;
            while (ts.isAwaitExpression(node)) node = node.expression;
            for (const name of identifiersIn(node)) needed.add(name);
            continue;
          }
        }
        context.unshift(previous);
        for (const name of uses) needed.add(name);
      }
      const input = [...context.map((entry) => text(entry, source)), text(node, source)].join("\n");
      const scope = [node, ...context];
      return { input, scope };
    };

    // Exercícios de tipo são testados por uma função vizinha: Product por
    // describeProduct, Stack por createStack. O nome do tipo aparece no da função.
    const related = (name) => name && [...names]
      .filter((id) => id.length >= 3 && /^[A-Z]/.test(id) && name.toLowerCase().includes(id.toLowerCase()))
      .sort((a, b) => b.length - a.length)[0];
    const owner = (scope) => {
      const used = new Set(scope.flatMap((node) => [...identifiersIn(node)]));
      if (titleId && names.has(titleId) && used.has(titleId)) return titleId;
      const called = [...used].filter((name) => names.has(name));
      if (called.length) return called[0];
      if (titleId && names.has(titleId)) return titleId;
      return related(titleId) ?? ownerOf.get(titleId)
        ?? [...used].map((name) => related(name) ?? ownerOf.get(name)).find(Boolean);
    };

    const record = (node) => {
      if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && names.has(node.expression.text)
          && !firstCalls.has(node.expression.text)) firstCalls.set(node.expression.text, node);
      ts.forEachChild(node, record);
    };
    record(body);

    const visit = (node, statement) => {
      if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression)
          && ts.isIdentifier(node.expression.expression) && node.expression.expression.text === "assert") {
        const method = node.expression.name.text;
        const [first, second] = node.arguments;
        if (comparisons.has(method) && first && second) {
          const { input, scope } = describe(first, statement);
          const prefix = method.startsWith("not") ? "diferente de " : method === "match" ? "combina com " : "";
          add(owner(scope), input, `${prefix}${text(second, source)}`);
        } else if (method === "ok" && first) {
          const { input, scope } = describe(first, statement);
          add(owner(scope), input, "true");
        } else if ((method === "throws" || method === "rejects") && first) {
          let call = first;
          if ((ts.isArrowFunction(call) || ts.isFunctionExpression(call)) && !ts.isBlock(call.body)) call = call.body;
          const { input, scope } = describe(call, statement);
          const matcher = second ? ` ${text(second, source)}` : "";
          add(owner(scope), input, `${method === "throws" ? "lança erro" : "rejeita"}${matcher}`);
        }
        return;
      }
      ts.forEachChild(node, (child) => visit(child, statement));
    };
    for (const statement of statements) visit(statement, statement);
  };

  const visitRoot = (node) => {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression)
        && ["test", "it"].includes(node.expression.text) && node.arguments.length >= 2) {
      const [title, ...rest] = node.arguments;
      const callback = rest.find((argument) => ts.isArrowFunction(argument) || ts.isFunctionExpression(argument));
      if (callback) visitTest(callback, ts.isStringLiteralLike(title) ? title.text : "");
      return;
    }
    ts.forEachChild(node, visitRoot);
  };
  visitRoot(source);

  return { examples, firstCalls, source };
}

/** Para exercícios que são só um tipo: um valor válido tirado de um parâmetro desse tipo. */
function typeExamples(exercisePath, missing, firstCalls, testSource) {
  const result = {};
  if (!missing.length || !existsSync(exercisePath)) return result;
  const source = parse(exercisePath);
  const parameters = []; // { fn, index, type }
  const visit = (node) => {
    if ((ts.isFunctionDeclaration(node) || ts.isMethodDeclaration(node) || ts.isConstructorDeclaration(node))) {
      const fn = node.name?.getText(source) ?? node.parent?.name?.getText(source);
      node.parameters.forEach((parameter, index) => {
        if (parameter.type) parameters.push({ fn, index, type: parameter.type.getText(source) });
      });
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  for (const id of missing) {
    const typeName = new RegExp(`(^|[^\\w$])${id}([^\\w$]|$)`);
    const usage = parameters.find((entry) => typeName.test(entry.type) && firstCalls.get(entry.fn)?.arguments[entry.index]);
    if (usage) {
      const argument = firstCalls.get(usage.fn).arguments[usage.index];
      result[id] = {
        input: `const value: ${usage.type} = ${text(argument, testSource)};`,
        output: `compila: é um ${id} válido (usado em ${usage.fn})`,
      };
      continue;
    }
    // Tipo usado como anotação no próprio teste.
    let annotated;
    const find = (node) => {
      if (!annotated && ts.isVariableDeclaration(node) && node.type && node.initializer && typeName.test(node.type.getText(testSource))) {
        annotated = node;
      }
      ts.forEachChild(node, find);
    };
    find(testSource);
    if (annotated) {
      result[id] = { input: `const ${annotated.name.getText(testSource)}: ${annotated.type.getText(testSource)} = ${text(annotated.initializer, testSource)};`, output: `compila: é um ${id} válido` };
    }
  }
  return result;
}

function finish(list) {
  const oneLine = list.every((item) => !item.input.includes("\n") && !item.output.includes("\n"));
  return oneLine
    ? { input: list.map((item) => item.input).join("\n"), output: list.map((item) => item.output).join("\n") }
    : { input: list[0].input, output: list[0].output };
}

export async function deriveAllExamples({ write = true } = {}) {
  const { listUnits } = await import("./curriculum.js");
  const report = [];
  for (const unit of listUnits()) {
    if (!["javascript", "typescript", "node"].includes(unit.track) || !existsSync(unit.testPath)) continue;
    const ids = unit.exercises.map((exercise) => exercise.id);
    const { ownerOf, order } = fileOrder(unit.exercisePath, ids);
    const { examples, firstCalls, source } = deriveFile(unit.testPath, ids, ownerOf);
    const derived = Object.fromEntries([...examples].map(([id, list]) => [id, finish(list)]));
    Object.assign(derived, typeExamples(unit.exercisePath, ids.filter((id) => !derived[id]), firstCalls, source));
    // Tipo declarado junto da classe ou função seguinte (Shape → Rectangle): usa o exemplo dela.
    for (const id of ids.filter((entry) => !derived[entry])) {
      const next = order.slice(order.indexOf(id) + 1).find((name) => derived[name]);
      if (next) derived[id] = { ...derived[next], output: `${derived[next].output}` , via: next };
    }
    const missing = ids.filter((id) => !derived[id]);
    if (write) {
      const ordered = Object.fromEntries(ids.filter((id) => derived[id]).map((id) => [id, derived[id]]));
      writeFileSync(path.join(unit.directory, "examples.json"), `${JSON.stringify(ordered, null, 2)}\n`);
    }
    report.push({ unit: unit.id, total: ids.length, missing });
  }
  return report;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const report = await deriveAllExamples();
  for (const { unit, total, missing } of report) {
    console.log(`${unit.padEnd(8)} ${total - missing.length}/${total}${missing.length ? `  sem exemplo: ${missing.join(", ")}` : ""}`);
  }
}
