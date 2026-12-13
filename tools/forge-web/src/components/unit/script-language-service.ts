import ts from "typescript";

const libraries = import.meta.glob<string>(
  [
    "../../../../../node_modules/typescript/lib/lib.es*.d.ts",
    "../../../../../node_modules/typescript/lib/lib.dom*.d.ts",
  ],
  { eager: true, query: "?raw", import: "default" },
);
const snapshots = new Map(
  Object.entries(libraries).map(([path, source]) => [
    `/lib/${path.split("/").at(-1)}`,
    ts.ScriptSnapshot.fromString(source),
  ]),
);
const registry = ts.createDocumentRegistry(true, "/");
let nextDocument = 0;

export function createScriptLanguageService(filename: string, typescript: boolean) {
  const file = `/editor-${nextDocument++}/${filename}`;
  let snapshot = ts.ScriptSnapshot.fromString("");
  let source = "";
  let version = 0;
  const service = ts.createLanguageService({
    getCompilationSettings: () => ({
      allowJs: true,
      strict: typescript,
      noEmit: true,
      target: ts.ScriptTarget.ES2024,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      jsx: ts.JsxEmit.Preserve,
      lib: ["lib.es2024.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"],
      types: [],
    }),
    getScriptFileNames: () => [file],
    getScriptVersion: (name) => name === file ? String(version) : "0",
    getScriptSnapshot: (name) => name === file ? snapshot : snapshots.get(name),
    getCurrentDirectory: () => "/",
    getDefaultLibFileName: () => "/lib/lib.es2024.d.ts",
    fileExists: (name) => name === file || snapshots.has(name),
    readFile: (name) => {
      const entry = name === file ? snapshot : snapshots.get(name);
      return entry?.getText(0, entry.getLength());
    },
  }, registry);

  function update(text: string) {
    if (text === source) return;
    source = text;
    snapshot = ts.ScriptSnapshot.fromString(text);
    version += 1;
  }

  return {
    complete(text: string, position: number) {
      update(text);
      return service.getCompletionsAtPosition(file, position, {
        includeCompletionsForModuleExports: false,
        includeCompletionsWithInsertText: true,
      });
    },
    diagnostics(text: string) {
      update(text);
      return [...service.getSyntacticDiagnostics(file), ...service.getSemanticDiagnostics(file)]
        .filter((issue) => issue.code !== 2307 && issue.code !== 2792)
        .map((issue) => ({
          from: issue.start ?? 0,
          to: (issue.start ?? 0) + (issue.length ?? 0),
          severity: issue.category === ts.DiagnosticCategory.Error ? "error" as const : "warning" as const,
          message: ts.flattenDiagnosticMessageText(issue.messageText, "\n"),
          source: `TypeScript ${issue.code}`,
        }));
    },
    dispose: () => service.dispose(),
  };
}
