import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Circle,
  FileCode2,
  Folder,
  FolderKanban,
  GitFork,
  Layers,
} from "lucide-react";
import { useState, type KeyboardEvent } from "react";

import type { ExplorerNode } from "../../lib/ide-explorer";
import { directoryAt } from "../../lib/forge-directories";

const glyph = { done: "✓", current: "●", pending: "○" } as const;

export function explorerPath(node: ExplorerNode) {
  if (node.unitId) return `/unidade/${node.unitId}`;
  if (node.project) return `/projetos/${node.project}`;
  if (node.kind === "level") return node.id === "dsa" ? "/algoritmos" : "/trilha";
  return `/trilha/${node.id}`;
}

function containsPath(node: ExplorerNode, active: string): boolean {
  return (
    ((node.kind !== "level" || !node.children) && matchesPath(node, active)) ||
    Boolean(node.children?.some((child) => containsPath(child, active)))
  );
}

function matchesPath(node: ExplorerNode, active: string) {
  const route = directoryAt(active);
  return node.unitId
    ? route.section === "unidade" && node.unitId === route.item
    : active === explorerPath(node);
}

function Branch({
  node,
  depth,
  onOpen,
  active,
}: {
  node: ExplorerNode;
  depth: number;
  onOpen: (path: string) => void;
  active?: string;
}) {
  const [open, setOpen] = useState(
    () =>
      (depth <= 1 && node.state === "current") ||
      Boolean(active && containsPath(node, active)),
  );
  const folder = Boolean(node.children?.length);
  const group = folder && (node.kind === "level" || /\/(?:feitos|depois)$/.test(node.id));
  const selected = !group && (node.kind !== "level" || !folder) && Boolean(active && matchesPath(node, active));
  const Icon =
    node.id === "plateia"
      ? FolderKanban
      : node.id === "dsa"
      ? GitFork
      : node.kind === "level"
      ? Layers
      : folder
        ? Folder
        : node.state === "done"
          ? Check
          : node.unitId
            ? FileCode2
            : active
              ? BookOpen
              : Circle;
  return (
    <li
      className={`ide-tree-${node.kind} is-${node.state}`}
    >
      <button
        type="button"
        style={{ paddingLeft: 8 + depth * 14 }}
        aria-expanded={folder ? open : undefined}
        title={node.label}
        aria-current={selected ? "page" : undefined}
        onClick={() =>
          group
            ? setOpen(!open)
            : (folder && setOpen(!open), onOpen(explorerPath(node)))
        }
      >
        <span className="ide-tree-caret" aria-hidden="true">
          {folder &&
            (active ? (
              open ? (
                <ChevronDown size={11} />
              ) : (
                <ChevronRight size={11} />
              )
            ) : open ? (
              "▾"
            ) : (
              "▸"
            ))}
        </span>
        <span
          className="ide-tree-glyph"
          aria-label={
            node.state === "done"
              ? "concluído"
              : node.state === "current"
                ? "atual"
                : "pendente"
          }
        >
          {active ? <Icon size={13} /> : glyph[node.state]}
        </span>
        <span className="ide-tree-label">{node.label}</span>
        {node.count && <span className="ide-tree-count">{node.count}</span>}
      </button>
      {folder && open ? (
        <ul>
          {node.children!.map((child) => (
            <Branch
              key={child.id}
              node={child}
              depth={depth + 1}
              active={active}
              onOpen={onOpen}
            />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function Explorer({
  roots,
  open,
  onOpen,
  onClose,
  active,
}: {
  active?: string;
  roots?: ExplorerNode[];
  open: boolean;
  onOpen: (path: string) => void;
  onClose: () => void;
}) {
  const move = (event: KeyboardEvent<HTMLElement>) => {
    const step = event.key === "j" ? 1 : event.key === "k" ? -1 : 0;
    if (!step || event.ctrlKey || event.metaKey || event.altKey) return;
    const items = [
      ...event.currentTarget.querySelectorAll<HTMLButtonElement>(".ide-tree button"),
    ];
    const next = items[items.indexOf(document.activeElement as HTMLButtonElement) + step];
    if (next) {
      event.preventDefault();
      next.focus();
    }
  };
  return (
    <aside
      className={`ide-explorer${open ? " is-open" : ""}`}
      aria-label="Explorador da trilha"
      onKeyDown={move}
    >
      <header>
        <span>Seu caminho</span>
        <button
          type="button"
          className="ide-explorer-close"
          aria-label="Fechar explorador"
          onClick={onClose}
        >
          ×
        </button>
      </header>
      {roots ? (
        <ul className="ide-tree">
          {roots.map((root) => (
            <Branch
              key={root.id}
              node={root}
              depth={0}
              active={active}
              onOpen={(path) => {
                onOpen(path);
                onClose();
              }}
            />
          ))}
        </ul>
      ) : (
        <p className="ide-muted" role="status">
          Lendo a trilha…
        </p>
      )}
    </aside>
  );
}
