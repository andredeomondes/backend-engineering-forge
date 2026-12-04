import { javaLanguage } from "@codemirror/lang-java";
import { javascriptLanguage, typescriptLanguage } from "@codemirror/lang-javascript";

const scriptDeclarations = new Set([
  "FunctionDeclaration", "ClassDeclaration", "VariableDeclaration",
  "TypeAliasDeclaration", "InterfaceDeclaration", "EnumDeclaration",
]);
const javaDeclarations = new Set([
  "ClassDeclaration", "InterfaceDeclaration", "RecordDeclaration", "EnumDeclaration",
  "MethodDeclaration", "ConstructorDeclaration",
]);
const javaBodies = new Set(["ClassBody", "InterfaceBody", "RecordBody", "EnumBody", "EnumBodyDeclarations"]);

function collect(source, track) {
  const ranges = new Map();
  const register = (name, from, to) => {
    if (!name) return;
    const id = source.slice(name.from, name.to);
    const existing = ranges.get(id) ?? [];
    existing.push({ from, to });
    ranges.set(id, existing);
  };
  const language = track === "java" ? javaLanguage : track === "typescript" ? typescriptLanguage : javascriptLanguage;
  const root = language.parser.parse(source).topNode;

  function visitJava(parent) {
    for (let child = parent.firstChild; child; child = child.nextSibling) {
      if (javaBodies.has(child.name)) {
        visitJava(child);
        continue;
      }
      if (!javaDeclarations.has(child.name)) continue;
      register(child.getChild("Definition"), child.from, child.to);
      for (let part = child.firstChild; part; part = part.nextSibling) {
        if (javaBodies.has(part.name)) visitJava(part);
      }
    }
  }

  if (track === "java") visitJava(root);
  else for (let item = root.firstChild; item; item = item.nextSibling) {
    let declaration = item;
    if (item.name === "ExportDeclaration") {
      declaration = item.firstChild;
      while (declaration && !scriptDeclarations.has(declaration.name)) declaration = declaration.nextSibling;
    }
    if (!declaration || !scriptDeclarations.has(declaration.name)) continue;
    const definitions = declaration.getChildren("VariableDefinition");
    if (definitions.length > 1) continue;
    register(definitions[0] ?? declaration.getChild("TypeDefinition"), item.from, item.to);
  }
  return ranges;
}

export function getExerciseRanges(source, track) {
  const ranges = new Map();
  for (const [id, parts] of collect(source, track)) {
    if (parts.some((part, index) => index > 0 &&
      /\S/.test(source.slice(parts[index - 1].to, part.from)))) continue;
    ranges.set(id, { from: parts[0].from, to: parts.at(-1).to });
  }
  return ranges;
}

export function exerciseSnippet(source, range) {
  const before = source.slice(source.lastIndexOf("\n", range.from - 1) + 1, range.from);
  const indent = /^\s*$/.test(before) ? before : "";
  const lines = source.slice(range.from, range.to).split(/\r?\n/);
  const content = lines.map((line, index) =>
    index && line.startsWith(indent) ? line.slice(indent.length) : line).join("\n");
  return { content, indent };
}

export function replaceExerciseSnippet(source, track, id, catalog, draft) {
  const original = getExerciseRanges(source, track);
  const range = original.get(id);
  if (!range) throw new Error("Não foi possível localizar este exercício no arquivo.");
  const { indent } = exerciseSnippet(source, range);
  const eol = source.includes("\r\n") ? "\r\n" : "\n";
  const replacement = draft.trim().split(/\r?\n/).map((line, index) => index && line ? indent + line : line).join(eol);
  const next = source.slice(0, range.from) + replacement + source.slice(range.to);
  const updated = getExerciseRanges(next, track);
  const changed = updated.get(id);
  if (changed?.from !== range.from || changed.to !== range.from + replacement.length ||
      catalog.some((other) => {
        if (id === other || !original.has(other)) return false;
        const oldRange = original.get(other);
        const newRange = updated.get(other);
        return !newRange || source.slice(oldRange.from, oldRange.to) !== next.slice(newRange.from, newRange.to);
      })) {
    throw new Error("Mantenha o nome e a declaração desta missão. Confira também se as chaves e parênteses fecham.");
  }
  return next;
}
