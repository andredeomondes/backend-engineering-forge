import type { ReactNode } from "react";
import Markdown, { defaultUrlTransform, type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { LessonScene } from "./LessonScene";
import { MermaidDiagram, mermaidSource } from "./MermaidDiagram";

const components: Components = {
  pre: ({ children }: { children?: ReactNode }) => {
    const scene = mermaidSource(children, "animacao");
    if (scene) return <LessonScene id={scene.trim()} />;
    const diagram = mermaidSource(children);
    return diagram ? <MermaidDiagram code={diagram} /> : <pre>{children}</pre>;
  },
  table: ({ children }) => <div className="theory-table"><table>{children}</table></div>,
};

/** A API já manda as telas locais como data URI; o resto segue o filtro padrão. */
export const imageUrl = (url: string, key: string) =>
  key === "src" && /^data:image\/(?:png|svg\+xml);base64,/.test(url) ? url : defaultUrlTransform(url);

/** Markdown com tabelas (GFM) e diagramas ```mermaid (UML, sequência, estados, ER) e animações ```animacao. */
export function RichMarkdown({ children }: { children: string }) {
  return <Markdown remarkPlugins={[remarkGfm]} components={components} urlTransform={imageUrl}>{children}</Markdown>;
}
