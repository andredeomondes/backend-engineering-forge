import type { TrailData, TrailItem, TrailNode } from "../types";

export type ExplorerState = "done" | "current" | "pending";
export type ExplorerNode = {
  id: string;
  label: string;
  kind: "level" | "node" | "item";
  state: ExplorerState;
  dashed?: boolean;
  unitId?: string;
  project?: string;
  children?: ExplorerNode[];
};

const groupState = (children: ExplorerNode[], counted: (child: ExplorerNode) => boolean): ExplorerState => {
  if (children.some((child) => child.state === "current")) return "current";
  const relevant = children.filter(counted);
  return relevant.length && relevant.every((child) => child.state === "done") ? "done" : "pending";
};

/** Árvore do explorador: níveis principais na ordem da trilha, depois as trilhas paralelas e a DSA. */
export function buildExplorer(trail: TrailData): ExplorerNode[] {
  const phaseNode = (phase: number) => trail.nodes.find((node) => node.kind === "phase" && node.phase === phase);
  const ordered = trail.levels.filter((level) => !level.parallel).flatMap((level) => level.phases.map(phaseNode))
    .filter((node): node is TrailNode => Boolean(node));
  let current: TrailItem | undefined;
  for (const node of ordered) {
    current = node.items.find((item) => !item.done && !item.optional);
    if (current) break;
  }
  const optional = new Set<string>();
  const toNode = (node: TrailNode): ExplorerNode => {
    const children = node.items.map((item): ExplorerNode => {
      const id = `${node.id}/${item.id}`;
      if (item.optional) optional.add(id);
      return {
        id, label: item.label, kind: "item",
        state: item.done ? "done" : item === current ? "current" : "pending",
        ...(item.unitId ? { unitId: item.unitId } : {}),
        ...(item.project ? { project: item.project } : {}),
      };
    });
    return { id: node.id, label: node.shortTitle || node.title, kind: "node", state: groupState(children, (child) => !optional.has(child.id)), children };
  };
  const levels = [...trail.levels].sort((a, b) => Number(Boolean(a.parallel)) - Number(Boolean(b.parallel)))
    .map((level): ExplorerNode => {
      const children = level.phases.map(phaseNode).filter((node): node is TrailNode => Boolean(node)).map(toNode);
      return { id: level.id, label: level.name, kind: "level", state: groupState(children, () => true),
        dashed: Boolean(level.compact || level.parallel), children };
    });
  // DSA em C++ corre em paralelo: o item da etapa atual também fica em destaque.
  const dsa = trail.nodes.filter((node) => node.kind === "dsa").map((node): ExplorerNode => {
    const children = node.items.map((item): ExplorerNode => ({
      id: `${node.id}/${item.id}`,
      label: item.detail ? `${item.label} · ${item.detail}` : item.label,
      kind: "item",
      state: item.done ? "done" : item.current ? "current" : "pending",
    }));
    return { id: node.id, label: "DSA em C++", kind: "node", state: node.state === "done" ? "done" : "current", children };
  });
  return [...levels, { id: "dsa", label: "DSA C++ · trilha paralela", kind: "level", state: groupState(dsa, () => true), dashed: true, children: dsa }];
}
