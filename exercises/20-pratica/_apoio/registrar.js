// Prepara o Node para os exercícios: compila JSX e decorators na hora, sem gerar arquivos.
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const decorator = /^\s*@[A-Z]\w*\(/m;

registerHooks({
  load(url, context, nextLoad) {
    if (!url.startsWith("file:") || url.includes("node_modules") || !/\.tsx?$/.test(url)) return nextLoad(url, context);
    const source = readFileSync(fileURLToPath(url), "utf8");
    if (!url.endsWith(".tsx") && !decorator.test(source)) return nextLoad(url, context);
    const { outputText } = ts.transpileModule(source, {
      fileName: fileURLToPath(url),
      compilerOptions: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ESNext,
        jsx: ts.JsxEmit.ReactJSX,
        experimentalDecorators: true,
        emitDecoratorMetadata: true,
        inlineSourceMap: true,
      },
    });
    return { format: "module", source: outputText, shortCircuit: true };
  },
});
