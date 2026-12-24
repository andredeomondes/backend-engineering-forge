import { useEffect, useId, useState } from "react";

let counter = 0;

/** Desenha um bloco ```mermaid (UML de classes, sequência, estados, ER, fluxos). */
export function MermaidDiagram({ code }: { code: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [svg, setSvg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const dark = document.documentElement.classList.contains("dark")
      || window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    import("mermaid").then(async ({ default: mermaid }) => {
      mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: dark ? "dark" : "default", fontFamily: "inherit" });
      counter += 1;
      const { svg: drawn } = await mermaid.render(`mermaid-${id}-${counter}`, code);
      if (active) { setSvg(drawn); setError(""); }
    }).catch((caught: unknown) => {
      if (active) setError(caught instanceof Error ? caught.message : "Diagrama inválido.");
    });
    return () => { active = false; };
  }, [code, id]);

  if (error) return <pre className="mermaid-error" title={error}>{code}</pre>;
  if (!svg) return <p className="mermaid-loading" role="status">Desenhando diagrama…</p>;
  return <figure className="mermaid-diagram" role="img" aria-label="Diagrama"
    dangerouslySetInnerHTML={{ __html: svg }} />;
}

/** Texto de um bloco ```mermaid (ou de outra linguagem) dentro do <pre> do react-markdown, ou null. */
export function mermaidSource(children: unknown, language = "mermaid"): string | null {
  const child = Array.isArray(children) ? children[0] : children;
  if (!child || typeof child !== "object" || !("props" in child)) return null;
  const props = (child as { props: { className?: string; children?: unknown } }).props;
  if (!(props.className ?? "").split(" ").includes(`language-${language}`)) return null;
  const content = Array.isArray(props.children) ? props.children.join("") : String(props.children ?? "");
  return content.replace(/\n$/, "");
}
