import {
  AlertTriangle,
  BookMarked,
  BookOpen,
  Check,
  Clock,
  Code2,
  Copy,
  Lightbulb,
  Network,
  NotebookPen,
  Wrench,
} from "lucide-react";
import {
  Children,
  cloneElement,
  isValidElement,
  lazy,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { api } from "../api";
import {
  calloutLabels,
  createIdFactory,
  extractHeadings,
  parseCallout,
  type CalloutKind,
} from "../lib/theory";
import type { TheoryPage } from "../types";
import { LessonScene } from "./LessonScene";
import { MermaidDiagram, mermaidSource } from "./MermaidDiagram";
import { Readings } from "./Readings";
import { PracticeWorkbench } from "./PracticeWorkbench";
import { imageUrl } from "./RichMarkdown";
import { TechIcon, techFor } from "./TechIcon";

const MarkdownEditor = lazy(() => import("./MarkdownEditor"));
const MindMapBoard = lazy(() => import("./MindMapBoard"));

const tabs = [
  { id: "teoria", label: "Teoria", icon: BookOpen },
  { id: "exercicio", label: "Exercício", icon: Code2 },
  { id: "livros", label: "Livros", icon: BookMarked },
  { id: "resumo", label: "Resumo", icon: NotebookPen },
  { id: "mapa", label: "Mapa mental", icon: Network },
] as const;
type TabId = (typeof tabs)[number]["id"];

const calloutIcons: Record<CalloutKind, typeof Lightbulb> = {
  dica: Lightbulb,
  atencao: AlertTriangle,
  pratica: Wrench,
};

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

function CodeBlock({ children }: { children: ReactNode }) {
  const [copied, setCopied] = useState(false);
  const code = textOf(children).replace(/\n$/, "");
  const language =
    (isValidElement<{ className?: string }>(children) &&
      /language-(\w+)/.exec(children.props.className ?? "")?.[1]) ||
    "";
  return (
    <figure className="theory-code">
      <figcaption>
        <span>{language}</span>
        <button
          type="button"
          aria-label="Copiar código"
          onClick={() => {
            void navigator.clipboard.writeText(code).then(
              () => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              },
              () => undefined,
            );
          }}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copiado" : "Copiar"}
        </button>
      </figcaption>
      <pre>{children}</pre>
    </figure>
  );
}

function Quote({ children, lead }: { children: ReactNode; lead: boolean }) {
  const items = Children.toArray(children).filter(
    (child) => !(typeof child === "string" && !child.trim()),
  );
  const first = items[0];
  if (isValidElement<{ children?: ReactNode }>(first)) {
    const body = Children.toArray(first.props.children);
    const callout = typeof body[0] === "string" ? parseCallout(body[0]) : null;
    if (callout) {
      const Icon = calloutIcons[callout.kind];
      const content = [
        cloneElement(
          first as ReactElement<{ children?: ReactNode }>,
          { key: "first" },
          callout.rest,
          ...body.slice(1),
        ),
        ...items.slice(1),
      ];
      return (
        <aside className={`theory-callout theory-callout--${callout.kind}`}>
          <strong>
            <Icon size={15} /> {calloutLabels[callout.kind]}
          </strong>
          {content}
        </aside>
      );
    }
  }
  return <blockquote className={lead ? "theory-lead" : undefined}>{children}</blockquote>;
}

function Article({ markdown }: { markdown: string }) {
  const components = useMemo<Components>(() => {
    const nextId = createIdFactory();
    let quotes = 0;
    const heading =
      (Tag: "h2" | "h3") =>
      ({ children }: { children?: ReactNode }) => {
        const id = nextId(textOf(children));
        return (
          <Tag id={id}>
            <a href={`#${id}`} aria-label="Link para esta seção">
              {children}
            </a>
          </Tag>
        );
      };
    return {
      h1: ({ children }) => <h1>{children}</h1>,
      h2: heading("h2"),
      h3: heading("h3"),
      pre: ({ children }) => {
        const scene = mermaidSource(children, "animacao");
        if (scene) return <LessonScene id={scene.trim()} />;
        const diagram = mermaidSource(children);
        return diagram ? <MermaidDiagram code={diagram} /> : <CodeBlock>{children}</CodeBlock>;
      },
      table: ({ children }) => (
        <div className="theory-table">
          <table>{children}</table>
        </div>
      ),
      blockquote: ({ children }) => <Quote lead={quotes++ === 0}>{children}</Quote>,
    };
  }, []);
  // "## Gabarito" fica recolhido: a pessoa responde o "Teste-se" antes de conferir.
  const [body, answers] = markdown.split(/\n## Gabarito[^\n]*\n/);
  return (
    <>
      <Markdown remarkPlugins={[remarkGfm]} components={components} urlTransform={imageUrl}>
        {body}
      </Markdown>
      {answers && (
        <details className="theory-answers">
          <summary>Ver gabarito do Teste-se</summary>
          <Markdown remarkPlugins={[remarkGfm]} components={components} urlTransform={imageUrl}>
            {answers}
          </Markdown>
        </details>
      )}
    </>
  );
}

function Contents({ markdown }: { markdown: string }) {
  const headings = useMemo(() => extractHeadings(markdown), [markdown]);
  const [active, setActive] = useState(headings[0]?.id ?? "");
  useEffect(() => {
    const targets = headings
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!targets.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "0px 0px -70% 0px" },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [headings]);
  if (headings.length < 3) return null;
  return (
    <nav className="theory-toc" aria-label="Nesta página">
      <small>Nesta página</small>
      <ol>
        {headings.map((heading) => (
          <li key={heading.id} data-level={heading.level}>
            <a
              href={`#${heading.id}`}
              aria-current={active === heading.id ? "location" : undefined}
              onClick={(event) => {
                event.preventDefault();
                document
                  .getElementById(heading.id)
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
                setActive(heading.id);
              }}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function SummaryEditor({ itemId, initial }: { itemId: string; initial: string }) {
  const [text, setText] = useState(initial);
  const [status, setStatus] = useState<"salvo" | "salvando" | "erro">("salvo");
  const saved = useRef(initial);
  useEffect(() => {
    if (text === saved.current) return;
    setStatus("salvando");
    const timer = setTimeout(() => {
      api.saveTheoryNote(itemId, { summary: text }).then(
        () => {
          saved.current = text;
          setStatus("salvo");
        },
        () => setStatus("erro"),
      );
    }, 700);
    return () => clearTimeout(timer);
  }, [itemId, text]);
  return (
    <div className="theory-summary">
      <label>
        Seu resumo, com suas palavras{" "}
        <small>Markdown: # título, - lista, **negrito**</small>
      </label>
      <Suspense
        fallback={
          <p role="status" className="theory-state">
            Carregando editor…
          </p>
        }
      >
        <MarkdownEditor initial={initial} onChange={setText} />
      </Suspense>
      <p className="theory-save-status" role="status" data-state={status}>
        {status === "salvo"
          ? text
            ? "Resumo salvo"
            : "Comece a escrever; o resumo é salvo sozinho"
          : status === "salvando"
            ? "Salvando…"
            : "Não foi possível salvar o resumo"}
      </p>
    </div>
  );
}

export function TheoryReader({
  itemId,
  nodeTitle,
  done,
  onCheck,
}: {
  itemId: string;
  nodeTitle?: string;
  done: boolean;
  onCheck: (done: boolean) => void;
}) {
  const [page, setPage] = useState<TheoryPage>();
  const [error, setError] = useState("");
  const [tab, setTab] = useState<TabId>("teoria");

  useEffect(() => {
    let active = true;
    api.theory(itemId).then(
      (result) => active && setPage(result),
      (failure: Error) => active && setError(failure.message),
    );
    return () => {
      active = false;
    };
  }, [itemId]);

  if (error)
    return (
      <p role="alert" className="theory-state">
        {error}
      </p>
    );
  if (!page)
    return (
      <p role="status" className="theory-state">
        Carregando…
      </p>
    );

  const readingLabel = page.readingMinutes ? `${page.readingMinutes} min de leitura` : "";
  return (
    <div className="theory">
      <header className="theory-header">
        <span className="theory-badge">
          <TechIcon name={techFor(page.itemId)} size={22} />
        </span>
        <div>
          <small>{nodeTitle}</small>
          {readingLabel && (
            <small className="theory-reading">
              <Clock size={13} /> {readingLabel}
            </small>
          )}
        </div>
        <button type="button" className="desktop-primary" onClick={() => onCheck(!done)}>
          <Check size={16} />
          {done ? "Retirar marcação" : "Marcar como concluído"}
        </button>
      </header>
      <div className="theory-tabs" role="tablist" aria-label="Material de estudo">
        {tabs.filter(({ id }) => id !== "exercicio" || page.practice).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
          >
            <Icon size={16} />
            {label}
            {id === "resumo" && page.note.summary && (
              <span className="theory-dot" aria-label="com conteúdo" />
            )}
            {id === "mapa" && page.note.mindmap && (
              <span className="theory-dot" aria-label="com conteúdo" />
            )}
          </button>
        ))}
      </div>
      {tab === "teoria" &&
        (page.markdown ? (
          <div className="theory-layout">
            <article className="theory-article">
              <Article markdown={page.markdown} />
            </article>
            <Contents markdown={page.markdown} />
          </div>
        ) : (
          <div className="theory-empty">
            <h2>{page.label}</h2>
            <p>
              Este tópico ainda não tem uma página de teoria. Você pode registrar seu
              resumo e um mapa mental mesmo assim.
            </p>
          </div>
        ))}
      {tab === "exercicio" && <PracticeWorkbench itemId={page.itemId} />}
      {tab === "livros" && <Readings id={page.itemId} />}
      {tab === "resumo" && (
        <SummaryEditor itemId={page.itemId} initial={page.note.summary} />
      )}
      {tab === "mapa" && (
        <Suspense
          fallback={
            <p role="status" className="theory-state">
              Carregando Excalidraw…
            </p>
          }
        >
          <MindMapBoard
            initial={page.note.mindmap}
            template={page.board}
            onSave={(drawing) => api.saveTheoryNote(page.itemId, { mindmap: drawing })}
          />
        </Suspense>
      )}
    </div>
  );
}

/** Resumo ou mapa mental de qualquer item (inclusive unidades), carregando a anotação salva. */
export function StudyNote({ itemId, kind }: { itemId: string; kind: "resumo" | "mapa" }) {
  const [page, setPage] = useState<TheoryPage>();
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    api.theory(itemId).then(
      (result) => active && setPage(result),
      (failure: Error) => active && setError(failure.message),
    );
    return () => {
      active = false;
    };
  }, [itemId]);
  if (error)
    return (
      <p role="alert" className="theory-state">
        {error}
      </p>
    );
  if (!page)
    return (
      <p role="status" className="theory-state">
        Carregando…
      </p>
    );
  return kind === "resumo" ? (
    <SummaryEditor itemId={page.itemId} initial={page.note.summary} />
  ) : (
    <Suspense
      fallback={
        <p role="status" className="theory-state">
          Carregando Excalidraw…
        </p>
      }
    >
      <MindMapBoard
        initial={page.note.mindmap}
            template={page.board}
        onSave={(drawing) => api.saveTheoryNote(page.itemId, { mindmap: drawing })}
      />
    </Suspense>
  );
}
