export const routes = [
  "hoje", "semana", "competencias", "projetos", "unidade",
  "roteiro", "algoritmos", "trilha", "progresso", "dashboard", "linux", "conteudo", "mapa",
] as const;

export type ForgeCommand =
  | { kind: "cd"; path: string }
  | { kind: "list"; path: string; long: boolean; showHidden: boolean }
  | { kind: "tab" | "close"; index?: number }
  | { kind: "pwd" | "clear" | "history" | "tabs" | "edit" | "write" | "run" | "start" | "focus" }
  | { kind: "help" | "check" | "uncheck" | "meta" | "evidence" | "hint" | "log" | "cat" | "man" | "reflect"; argument: string }
  | { kind: "error"; message: string };

const aliases = new Set<string>(routes);
const actions = new Set(["edit", "write", "run", "tabs", "start", "focus"]);
const withArguments = new Set(["check", "uncheck", "meta", "evidence", "hint", "log", "cat", "man", "reflect"]);
const normalize = (value: string) => value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function parseForgeCommand(value: string): ForgeCommand {
  const [name, ...pieces] = value.trim().split(/\s+/);
  const command = normalize(name);
  const argument = pieces.join(" ");
  if (command === "cd") return { kind: "cd", path: argument || "~" };
  if (command === "ls") {
    const flags = pieces.filter((part) => /^-[al]+$/.test(part)).join("");
    const paths = pieces.filter((part) => !/^-[al]+$/.test(part));
    if (paths.length <= 1 && !paths[0]?.startsWith("-")) {
      return { kind: "list", path: paths[0] ?? ".", long: flags.includes("l"), showHidden: flags.includes("a") };
    }
  }
  if (["help", "ajuda", "?"].includes(command) || (!argument && command === "man")) return { kind: "help", argument };
  if (!argument && command === "map") return { kind: "cd", path: "/mapa" };
  if (!argument && command === "pwd") return { kind: "pwd" };
  if (!argument && command === "clear") return { kind: "clear" };
  if (!argument && command === "history") return { kind: "history" };
  if (command === "exit" || command === "close") {
    if (!argument || /^\d+$/.test(argument)) return { kind: "close", index: argument ? Number(argument) : undefined };
  }
  if (command === "tab" && /^\d+$/.test(argument)) return { kind: "tab", index: Number(argument) };
  if (command === "dia" && /^\d+$/.test(argument)) return { kind: "cd", path: `/roteiro/${argument}` };
  if (aliases.has(command) && (!argument || !argument.includes(" "))) return {
    kind: "cd", path: `/${command}${argument ? "/" + normalize(argument) : ""}`,
  };
  if (!argument && command === "cloud") return { kind: "cd", path: "/competencias/cloud" };
  if (!argument && command === "ide") return { kind: "edit" };
  if (!argument && command === "test") return { kind: "run" };
  if (!argument && command === "done") return { kind: "check", argument: "" };
  if (!argument && actions.has(command)) return { kind: command as "edit" | "write" | "run" | "tabs" | "start" | "focus" };
  if (withArguments.has(command)) return { kind: command as "check" | "uncheck" | "meta" | "evidence" | "hint" | "log" | "cat" | "man" | "reflect", argument };
  return { kind: "error", message: `${name || "comando"}: comando desconhecido. Use help.` };
}

export function resolveForgePath(location: string, requested: string) {
  const absolute = requested.startsWith("/") || requested === "~" || requested.startsWith("~/");
  const parts = absolute ? [] : location.split("/").filter(Boolean);
  for (const part of requested.replace(/^~(?=\/|$)/, "").split("/")) {
    if (part === "..") parts.pop();
    else if (part && part !== ".") parts.push(part);
  }
  return parts.length === 1 && parts[0] === "hoje" ? "/" : "/" + parts.join("/");
}

export function pathCompletion(input: string, location: string) {
  const match = /^(\s*(?:cd|ls|cat)\s+.*?)([^\s]*)$/i.exec(input);
  if (!match) return;
  const [, command, partial] = match;
  if (partial.startsWith("-")) return;
  const separator = partial.lastIndexOf("/") + 1;
  const prefix = partial.slice(0, separator);
  return { command, prefix, parent: resolveForgePath(location, prefix || "."), search: partial.slice(separator) };
}

export function directoryCompletionInput(line: string) {
  if (/^\s*cd\s/i.test(line)) return line;
  if (/^\s*cd$/i.test(line)) return line + " ";
}
