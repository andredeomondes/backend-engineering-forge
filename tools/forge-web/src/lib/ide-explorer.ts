import type { TrailData, TrailItem, TrailNode } from "../types";

export type ExplorerState = "done" | "current" | "pending";
export type ExplorerNode = {
  id: string;
  label: string;
  kind: "level" | "node" | "item";
  /** Feitos e total, sem contar os opcionais. */
  count?: string;
  state: ExplorerState;
  unitId?: string;
  project?: string;
  children?: ExplorerNode[];
};

const groupState = (children: ExplorerNode[]): ExplorerState =>
  children.some((child) => child.state === "current") ? "current"
    : children.length && children.every((child) => child.state === "done") ? "done" : "pending";

/** Cada fase mostra os próximos obrigatórios; feitos e restantes ficam dobrados. */
const NEXT_ITEMS = 4;
const FOLD_FROM = 3;

const plainLabel = (label: string) => label.replace(/^Unidade (\d+)\s*[—–-]\s*/, "$1 · ").replaceAll("`", "");

/** Barra lateral enxuta: os quatro blocos, a plate.ia e a DSA. Conteúdo pausado fica só na página Trilha. */
export function buildExplorer(trail: TrailData): ExplorerNode[] {
  const phaseNode = (phase: number) => trail.nodes.find((node) => node.kind === "phase" && node.phase === phase);
  const levels = trail.levels.filter((level) => !level.parallel);
  let current: TrailItem | undefined;
  for (const node of levels.flatMap((level) => level.phases.map(phaseNode))) {
    current = node?.items.find((item) => !item.done && !item.optional);
    if (current) break;
  }
  const toItem = (node: TrailNode, item: TrailItem): ExplorerNode => ({
    id: `${node.id}/${item.id}`, label: plainLabel(item.label), kind: "item",
    state: item.done ? "done" : item === current ? "current" : "pending",
    ...(item.unitId ? { unitId: item.unitId } : {}),
    ...(item.project ? { project: item.project } : {}),
  });
  const toNode = (node: TrailNode): ExplorerNode => {
    const required = node.items.filter((item) => !item.optional);
    const pending = required.filter((item) => !item.done);
    const next = new Set(node.items.length > NEXT_ITEMS + FOLD_FROM ? pending.slice(0, NEXT_ITEMS) : node.items.filter((item) => !item.done));
    const done = node.items.filter((item) => item.done);
    const rest = node.items.filter((item) => !item.done && !next.has(item));
    const pick = (items: TrailItem[]) => items.map((item) => toItem(node, item));
    const folded = (key: string, label: string, items: TrailItem[], state: ExplorerState): ExplorerNode[] =>
      items.length < FOLD_FROM || items.length === node.items.length
        ? pick(items)
        : [{ id: `${node.id}/${key}`, label, kind: "node", state, children: pick(items) }];
    const children = [
      ...folded("feitos", `${done.length} concluídos`, done, "done"),
      ...pick(node.items.filter((item) => next.has(item))),
      ...folded("depois", `Mais ${rest.length}`, rest, "pending"),
    ];
    const finished = required.length > 0 && required.every((item) => item.done);
    return {
      id: node.id, label: node.shortTitle || node.title, kind: "node", children,
      state: current && node.items.includes(current) ? "current" : finished ? "done" : "pending",
      count: `${required.filter((item) => item.done).length}/${required.length}`,
    };
  };
  const roots = levels.map((level): ExplorerNode => {
    const children = level.phases.map(phaseNode).filter((node): node is TrailNode => Boolean(node)).map(toNode);
    return { id: level.id, label: level.name, kind: "level", state: groupState(children), children };
  });
  const essentials = trail.sheet.dsa.essentials;
  return [
    ...roots,
    { id: "plateia", label: "plate.ia · projeto final", kind: "level", state: "pending", project: "plateia" },
    { id: "dsa", label: "DSA em C++", kind: "level", state: essentials && !essentials.nextDay ? "done" : "pending",
      ...(essentials ? { count: `${essentials.done}/${essentials.total}` } : {}) },
  ];
}
