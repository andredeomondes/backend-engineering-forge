import type { ReactNode } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { MermaidDiagram, mermaidSource } from "./MermaidDiagram";

const components: Components = {
  pre: ({ children }: { children?: ReactNode }) => {
    const diagram = mermaidSource(children);
    return diagram ? <MermaidDiagram code={diagram} /> : <pre>{children}</pre>;
  },
  table: ({ children }) => <div className="theory-table"><table>{children}</table></div>,
};

/** Markdown com tabelas (GFM) e diagramas ```mermaid (UML, sequência, estados, ER). */
export function RichMarkdown({ children }: { children: string }) {
  return <Markdown remarkPlugins={[remarkGfm]} components={components}>{children}</Markdown>;
}
