import {
  ArrowLeft,
  BookMarked,
  Check,
  ChevronLeft,
  Eraser,
  Minus,
  PenLine,
  Plus,
  ChevronRight,
  Library,
  SkipForward,
  Trash2,
  Undo2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { api } from "../api";
import { onOpenBook, rangeFromOffsets, textOffset, type BookLocation } from "../lib/books";
import { createIdFactory } from "../lib/theory";
import { BookInk, inkColors } from "./BookInk";
import type {
  InkStroke,
  BookChapterData,
  BookDetail,
  BookHighlight,
  BookSummary,
  HighlightColor,
} from "../types";

declare const Highlight: new (...ranges: Range[]) => unknown;
type HighlightRegistry = {
  set(name: string, value: unknown): void;
  delete(name: string): void;
};

const colors: { id: HighlightColor; label: string }[] = [
  { id: "amarelo", label: "Amarelo" },
  { id: "verde", label: "Verde" },
  { id: "azul", label: "Azul" },
  { id: "rosa", label: "Rosa" },
];

type View =
  | { kind: "library" }
  | { kind: "book"; slug: string }
  | ({ kind: "chapter"; slug: string; chapter: number } & BookLocation);

const assetCache = new Map<string, Promise<string>>();

function BookImage({ src, alt }: { src?: string; alt?: string }) {
  const [url, setUrl] = useState("");
  useEffect(() => {
    const match = /^\/api\/books\/([^/]+)\/assets\/([^/]+)$/.exec(src ?? "");
    if (!match) return;
    const [, slug, file] = match;
    const key = `${slug}/${file}`;
    let active = true;
    if (!assetCache.has(key)) {
      assetCache.set(
        key,
        api.bookAsset(slug, decodeURIComponent(file)).then((asset) => asset.dataUrl),
      );
    }
    void assetCache.get(key)!.then(
      (dataUrl) => active && setUrl(dataUrl),
      () => assetCache.delete(key),
    );
    return () => {
      active = false;
    };
  }, [src]);
  return url ? (
    <img src={url} alt={alt} loading="lazy" />
  ) : (
    <span className="book-image-loading">{alt ?? "imagem"}</span>
  );
}

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node)
    return textOf((node as { props: { children?: ReactNode } }).props.children);
  return "";
}

function ChapterText({ markdown }: { markdown: string }) {
  const components = useMemo<Components>(() => {
    const nextId = createIdFactory();
    const heading =
      (Tag: "h1" | "h2" | "h3" | "h4") =>
      ({ children }: { children?: ReactNode }) => (
        <Tag id={nextId(textOf(children))}>{children}</Tag>
      );
    return {
      h1: heading("h1"),
      h2: heading("h2"),
      h3: heading("h3"),
      h4: heading("h4"),
      img: ({ src, alt }) => (
        <BookImage src={typeof src === "string" ? src : undefined} alt={alt} />
      ),
      p: ({ children }) => {
        const mark = /^%%PAGINA:(\d+)\|(.+)%%$/.exec(textOf(children).trim());
        return mark ? (
          <span className="book-page-mark" data-pdf-page={mark[1]}>p. {mark[2]}</span>
        ) : (
          <p>{children}</p>
        );
      },
      table: ({ children }) => (
        <div className="theory-table">
          <table>{children}</table>
        </div>
      ),
    };
  }, []);
  return (
    <Markdown remarkPlugins={[remarkGfm]} components={components}>
      {markdown}
    </Markdown>
  );
}

function BookList({ onOpen }: { onOpen: (slug: string) => void }) {
  const [data, setData] = useState<{ available: boolean; books: BookSummary[] }>();
  const [error, setError] = useState("");
  useEffect(() => {
    api.books().then(setData, (failure: Error) => setError(failure.message));
  }, []);
  if (error) return <p role="alert">{error}</p>;
  if (!data) return <p role="status">Carregando livros…</p>;
  if (!data.available) {
    return (
      <p className="books-empty">
        Nenhum livro convertido nesta máquina. Coloque os PDFs em <code>books/</code> e
        rode <code>npm run kb -- build</code>. Os livros ficam só no seu computador.
      </p>
    );
  }
  return (
    <ul className="books-grid">
      {data.books.map((book) => (
        <li key={book.slug}>
          <button type="button" onClick={() => onOpen(book.slug)}>
            <span className="books-card-icons" aria-hidden="true">
              <BookMarked size={22} />
              <ChevronRight size={16} />
            </span>
            <span className="books-card-heading">
              <strong>{book.title}</strong>
              <small>{book.authors.join(", ")}</small>
            </span>
            <span className="books-bar" aria-hidden>
              <i
                style={{
                  width: `${(book.read / Math.max(1, book.chapterCount)) * 100}%`,
                }}
              />
            </span>
            <span className="books-card-footer">
              <small>{book.read}/{book.chapterCount} capítulos lidos
                {book.skipped ? ` · ${book.skipped} pulados` : ""}
              </small>
              <small data-translated={book.translatedChapters > 0}>
                {book.translatedChapters === 0
                  ? "Original em inglês"
                  : book.translatedChapters === book.chapterCount
                    ? "Português completo"
                    : `${book.translatedChapters}/${book.chapterCount} em português`}
              </small>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function statusLabel(status: "lido" | "pulado" | null) {
  return status === "lido" ? "Lido" : status === "pulado" ? "Pulado" : "";
}

function Book({ slug, onOpen }: { slug: string; onOpen: (chapter: number) => void }) {
  const [book, setBook] = useState<BookDetail>();
  const [error, setError] = useState("");
  useEffect(() => {
    api.book(slug).then(setBook, (failure: Error) => setError(failure.message));
  }, [slug]);
  const mark = async (chapter: number, status: "lido" | "pulado" | null) => {
    await api.chapterStatus(slug, chapter, status);
    setBook(await api.book(slug));
  };
  if (error) return <p role="alert">{error}</p>;
  if (!book) return <p role="status">Carregando…</p>;
  return (
    <>
      <p className="books-sub">
        {book.authors.join(", ")} · {book.edition && `${book.edition} · `}
        {book.pages} páginas · {book.read}/{book.chapterCount} lidos
        {book.translatedChapters > 0 && ` · ${book.translatedChapters}/${book.chapterCount} em português`}
      </p>
      <ol className="books-chapters">
        {book.chapters.map((chapter) => (
          <li key={chapter.number} data-status={chapter.status ?? undefined}>
            <button
              type="button"
              className="books-chapter-open"
              onClick={() => onOpen(chapter.number)}
            >
              <span className="books-number">{chapter.number}</span>
              <span className="books-title">{chapter.title}</span>
              <small>
                p. {chapter.printedPages.join("–")} · {chapter.minutes} min
              </small>
              {chapter.translated && <small aria-label="Tradução em português disponível">PT</small>}
              {chapter.highlights > 0 && <small>{chapter.highlights} grifos</small>}
              {chapter.status && <em>{statusLabel(chapter.status)}</em>}
            </button>
            <span className="books-chapter-actions">
              <button
                type="button"
                title="Marcar como lido"
                aria-label={`Marcar capítulo ${chapter.number} como lido`}
                onClick={() =>
                  void mark(chapter.number, chapter.status === "lido" ? null : "lido")
                }
              >
                <Check size={15} />
              </button>
              <button
                type="button"
                title="Pular (não preciso)"
                aria-label={`Pular capítulo ${chapter.number}`}
                onClick={() =>
                  void mark(chapter.number, chapter.status === "pulado" ? null : "pulado")
                }
              >
                <SkipForward size={15} />
              </button>
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}

function Chapter({
  slug,
  chapter,
  section,
  originalSection,
  page,
  onOpen,
  onBook,
}: {
  slug: string;
  chapter: number;
  onOpen: (chapter: number) => void;
  onBook: () => void;
} & BookLocation) {
  const [data, setData] = useState<BookChapterData>();
  const [error, setError] = useState("");
  const [lang, setLang] = useState<"en" | "pt">("pt");
  const [zoom, setZoomState] = useState(() => {
    const stored = Number(localStorage.getItem("forge.books.zoom"));
    return stored >= 70 && stored <= 220 ? stored : 110;
  });
  const setZoom = (next: number) => {
    const value = Math.min(220, Math.max(70, next));
    localStorage.setItem("forge.books.zoom", String(value));
    setZoomState(value);
  };
  const [ink, setInk] = useState<{ zoom: number; strokes: InkStroke[] }>({ zoom: 110, strokes: [] });
  const [drawMode, setDrawMode] = useState(false);
  const [pen, setPen] = useState<string>(inkColors[0]);
  const [eraser, setEraser] = useState(false);
  const inkSave = useRef<number>(0);
  const sheet = useRef<HTMLDivElement>(null);
  const [highlights, setHighlights] = useState<BookHighlight[]>([]);
  const [status, setStatus] = useState<"lido" | "pulado" | null>(null);
  const [pending, setPending] = useState<{
    start: number;
    end: number;
    quote: string;
    x: number;
    y: number;
  }>();
  const article = useRef<HTMLElement>(null);

  useEffect(() => {
    let active = true;
    api.bookChapter(slug, chapter, lang).then(
      (result) => {
        if (!active) return;
        setData(result);
        setHighlights(result.highlights);
        setStatus(result.status);
        setInk(result.drawing ?? { zoom: 0, strokes: [] });
      },
      (failure: Error) => active && setError(failure.message),
    );
    return () => {
      active = false;
    };
  }, [slug, chapter, lang]);

  // Aplica os grifos com a CSS Custom Highlight API: não altera o DOM do capítulo.
  useEffect(() => {
    const root = article.current;
    const registry = (CSS as unknown as { highlights?: HighlightRegistry }).highlights;
    if (!root || !registry || !data) return;
    for (const { id } of colors) {
      const ranges = highlights
        .filter((item) => item.color === id)
        .map((item) => rangeFromOffsets(root, item.start, item.end, item.quote))
        .filter((range): range is Range => Boolean(range));
      if (ranges.length) registry.set(`book-${id}`, new Highlight(...ranges));
      else registry.delete(`book-${id}`);
    }
    return () => colors.forEach(({ id }) => registry.delete(`book-${id}`));
  }, [highlights, data]);

  // Grifo sincronizado de outro computador chega sem a citação (o livro é privado
  // e não vai para o Git): reconstrói pelo texto deste capítulo e guarda no banco local.
  useEffect(() => {
    const root = article.current;
    if (!root || !data) return;
    const restored = highlights.flatMap((item) => {
      if (item.quote) return [];
      const quote = rangeFromOffsets(root, item.start, item.end, "")?.toString().trim();
      return quote ? [{ id: item.id, quote }] : [];
    });
    if (restored.length === 0) return;
    const quotes = new Map(restored.map((item) => [item.id, item.quote]));
    setHighlights((current) => current.map((item) => (quotes.has(item.id) ? { ...item, quote: quotes.get(item.id)! } : item)));
    for (const item of restored) void api.updateHighlight(item.id, { quote: item.quote }).catch(() => undefined);
  }, [highlights, data]);

  useEffect(() => {
    const root = article.current;
    if (!root || !data) return;
    const wanted = (data.lang === "en" ? originalSection : section)?.toLowerCase();
    const heading = wanted
      ? [...root.querySelectorAll("h1, h2, h3, h4")].find((node) =>
          node.textContent?.toLowerCase().includes(wanted),
        )
      : null;
    const target = heading ?? (page ? root.querySelector(`[data-pdf-page="${page}"]`) : null);
    if (target) target.scrollIntoView({ block: "start" });
    else root.closest(".books-body")?.scrollTo({ top: 0 });
  }, [data, section, originalSection, page]);

  const capture = () => {
    const selection = window.getSelection();
    const root = article.current;
    if (!root || !selection || selection.isCollapsed || !selection.rangeCount)
      return setPending(undefined);
    const range = selection.getRangeAt(0);
    if (!root.contains(range.commonAncestorContainer)) return setPending(undefined);
    const quote = range.toString().trim();
    if (!quote) return setPending(undefined);
    const rect = range.getBoundingClientRect();
    setPending({
      start: textOffset(root, range.startContainer, range.startOffset),
      end: textOffset(root, range.endContainer, range.endOffset),
      quote,
      x: rect.left + rect.width / 2,
      y: rect.top,
    });
  };

  const highlight = async (color: HighlightColor) => {
    if (!pending) return;
    const saved = await api.addHighlight(slug, chapter, { ...pending, color, lang: data?.lang });
    setHighlights((current) => [...current, saved].sort((a, b) => a.start - b.start));
    setPending(undefined);
    window.getSelection()?.removeAllRanges();
  };

  const mark = async (next: "lido" | "pulado" | null) => {
    await api.chapterStatus(slug, chapter, next);
    setStatus(next);
  };

  const draw = (strokes: InkStroke[]) => {
    setInk({ zoom, strokes });
    window.clearTimeout(inkSave.current);
    const language = data?.lang ?? "en";
    inkSave.current = window.setTimeout(() => {
      void api.saveDrawing(slug, chapter, { lang: language, zoom, strokes });
    }, 700);
  };
  const otherZoomInk = ink.strokes.length > 0 && ink.zoom !== zoom;

  const jump = (item: BookHighlight) => {
    const root = article.current;
    const range = root && rangeFromOffsets(root, item.start, item.end, item.quote);
    range?.startContainer.parentElement?.scrollIntoView({
      block: "center",
      behavior: "smooth",
    });
  };

  if (error) return <p role="alert">{error}</p>;
  if (!data) return <p role="status">Carregando capítulo…</p>;
  return (
    <div className="books-reader" onMouseUp={capture} onKeyUp={capture}>
      <div className="books-toolbar">
        <button type="button" onClick={onBook}>
          <ArrowLeft size={15} /> {data.book.title}
        </button>
        <span className="books-spacer" />
        <span className="books-zoom" role="group" aria-label="Tamanho do texto">
          <button type="button" aria-label="Diminuir texto" onClick={() => setZoom(zoom - 10)}>
            <Minus size={14} />
          </button>
          <button type="button" aria-label="Tamanho padrão" onClick={() => setZoom(110)}>
            {zoom}%
          </button>
          <button type="button" aria-label="Aumentar texto" onClick={() => setZoom(zoom + 10)}>
            <Plus size={14} />
          </button>
        </span>
        <button
          type="button"
          aria-pressed={drawMode}
          className={drawMode ? "is-on" : undefined}
          onClick={() => setDrawMode(!drawMode)}
        >
          <PenLine size={15} /> Desenhar
        </button>
        {drawMode && (
          <span className="books-pens">
            {inkColors.map((value) => (
              <button
                key={value}
                type="button"
                className="books-pen"
                aria-label={`Caneta ${value}`}
                aria-pressed={!eraser && pen === value}
                style={{ background: value }}
                onClick={() => {
                  setPen(value);
                  setEraser(false);
                }}
              />
            ))}
            <button
              type="button"
              aria-pressed={eraser}
              aria-label="Borracha"
              onClick={() => setEraser(!eraser)}
            >
              <Eraser size={15} />
            </button>
            <button
              type="button"
              aria-label="Apagar todo o desenho"
              disabled={!ink.strokes.length}
              onClick={() => draw([])}
            >
              <Trash2 size={15} />
            </button>
          </span>
        )}
        {data.translated && data.englishAvailable && (
          <span className="books-lang" role="group" aria-label="Idioma">
            <button type="button" aria-label="Português"
              aria-pressed={data.lang === "pt"} onClick={() => setLang("pt")}>
              PT
            </button>
            <button type="button" aria-label="Inglês" aria-pressed={data.lang === "en"}
              onClick={() => setLang("en")}>
              EN
            </button>
          </span>
        )}
        <button
          type="button"
          disabled={!data.previous}
          onClick={() => data.previous && onOpen(data.previous.number)}
        >
          <ChevronLeft size={15} /> Anterior
        </button>
        <button
          type="button"
          disabled={!data.next}
          onClick={() => data.next && onOpen(data.next.number)}
        >
          Próximo <ChevronRight size={15} />
        </button>
        {status ? (
          <button type="button" onClick={() => void mark(null)}>
            <Undo2 size={15} /> {statusLabel(status)} · desfazer
          </button>
        ) : (
          <>
            <button
              type="button"
              className="desktop-primary"
              onClick={() => void mark("lido")}
            >
              <Check size={15} /> Marcar como lido
            </button>
            <button type="button" onClick={() => void mark("pulado")}>
              <SkipForward size={15} /> Pular
            </button>
          </>
        )}
      </div>
      <div className="books-columns" style={{ "--book-zoom": zoom / 100 } as React.CSSProperties}>
        <div className="books-sheet" ref={sheet}>
        <BookInk
          target={sheet}
          strokes={ink.zoom === zoom ? ink.strokes : []}
          active={drawMode}
          color={pen}
          width={pen === inkColors[0] ? 14 : 3}
          eraser={eraser}
          onChange={draw}
        />
        {otherZoomInk && (
          <p className="books-untranslated" role="note">
            Há um desenho feito com o texto em {ink.zoom}%. Volte para esse zoom para vê-lo.
          </p>
        )}
        <article className="books-article" ref={article}>
          <p className="books-meta">
            Capítulo {data.chapter.number} · p. {data.chapter.printedPages.join("–")} ·{" "}
            {data.chapter.minutes} min
          </p>
          {!data.translated && (
            <p className="books-untranslated" role="note">
              Original em inglês. Tradução em português ainda indisponível.
            </p>
          )}
          <ChapterText markdown={data.markdown} />
          {data.next && (
            <button
              type="button"
              className="books-next"
              onClick={() => onOpen(data.next!.number)}
            >
              Próximo: {data.next.title} <ChevronRight size={16} />
            </button>
          )}
        </article>
        </div>
        <aside className="books-notes" aria-label="Grifos deste capítulo">
          <small>Grifos ({highlights.length})</small>
          {!highlights.length && (
            <p>Selecione um trecho do texto para grifar e anotar.</p>
          )}
          {highlights.map((item) => (
            <HighlightCard
              key={item.id}
              item={item}
              onJump={() => jump(item)}
              onChange={(next) =>
                setHighlights((current) =>
                  current.map((entry) => (entry.id === next.id ? next : entry)),
                )
              }
              onDelete={() =>
                setHighlights((current) =>
                  current.filter((entry) => entry.id !== item.id),
                )
              }
            />
          ))}
        </aside>
      </div>
      {pending && (
        <div
          className="books-picker"
          style={{ left: pending.x, top: pending.y }}
          onMouseUp={(event) => event.stopPropagation()}
        >
          {colors.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={`books-dot books-dot--${id}`}
              aria-label={`Grifar de ${label}`}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => void highlight(id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function HighlightCard({
  item,
  onJump,
  onChange,
  onDelete,
}: {
  item: BookHighlight;
  onJump: () => void;
  onChange: (item: BookHighlight) => void;
  onDelete: () => void;
}) {
  const [note, setNote] = useState(item.note);
  return (
    <div className={`books-card books-card--${item.color}`}>
      <button type="button" className="books-quote" onClick={onJump}>
        {item.quote.length > 220 ? `${item.quote.slice(0, 220)}…` : item.quote}
      </button>
      <textarea
        value={note}
        rows={2}
        placeholder="Anotação…"
        aria-label="Anotação do grifo"
        onChange={(event) => setNote(event.target.value)}
        onBlur={() =>
          note !== item.note && void api.updateHighlight(item.id, { note }).then(onChange)
        }
      />
      <div className="books-card-actions">
        {colors.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={`books-dot books-dot--${id}`}
            aria-label={`Mudar para ${label}`}
            aria-pressed={item.color === id}
            onClick={() =>
              void api.updateHighlight(item.id, { color: id }).then(onChange)
            }
          />
        ))}
        <button
          type="button"
          aria-label="Apagar grifo"
          onClick={() => void api.deleteHighlight(item.id).then(onDelete)}
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}

/** Biblioteca de livros por cima do app: lista, capítulos e leitor com grifos e anotações. */
export function BooksOverlay() {
  const [view, setView] = useState<View | null>(null);
  useEffect(
    () =>
      onOpenBook(({ slug, chapter, ...location }) =>
        setView(
          slug && chapter
            ? { kind: "chapter", slug, chapter, ...location }
            : slug
              ? { kind: "book", slug }
              : { kind: "library" },
        ),
      ),
    [],
  );
  useEffect(() => {
    if (!view) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setView(null);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [view]);
  if (!view) return null;
  return (
    <div className="books-overlay" role="dialog" aria-modal="true" aria-label="Livros">
      <header className="books-header">
        <button
          type="button"
          onClick={() => setView({ kind: "library" })}
          aria-label="Biblioteca"
        >
          <Library size={18} /> Livros
        </button>
        <span className="books-spacer" />
        <button type="button" onClick={() => setView(null)} aria-label="Fechar livros">
          <X size={18} /> Fechar
        </button>
      </header>
      <div className="books-body">
        {view.kind === "library" && (
          <BookList onOpen={(slug) => setView({ kind: "book", slug })} />
        )}
        {view.kind === "book" && (
          <Book
            key={view.slug}
            slug={view.slug}
            onOpen={(chapter) => setView({ kind: "chapter", slug: view.slug, chapter })}
          />
        )}
        {view.kind === "chapter" && (
          <Chapter
            key={`${view.slug}/${view.chapter}`}
            slug={view.slug}
            chapter={view.chapter}
            section={view.section}
            originalSection={view.originalSection}
            page={view.page}
            onOpen={(chapter) => setView({ kind: "chapter", slug: view.slug, chapter })}
            onBook={() => setView({ kind: "book", slug: view.slug })}
          />
        )}
      </div>
    </div>
  );
}
