export type BookLocation = { section?: string | null; originalSection?: string | null; page?: number | null };
export type OpenBook = BookLocation & { slug?: string; chapter?: number };

const EVENT = "forge:book";

/** Abre a biblioteca de livros (ou um livro/capítulo/seção) de qualquer ponto do app. */
export function openBook(target: OpenBook = {}) {
  window.dispatchEvent(new CustomEvent<OpenBook>(EVENT, { detail: target }));
}

export function onOpenBook(listener: (target: OpenBook) => void) {
  const handler = (event: Event) =>
    listener((event as CustomEvent<OpenBook>).detail ?? {});
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

/** Posição do nó de texto dentro do texto corrido de `root` (usada para ancorar grifos). */
export function textOffset(root: Node, node: Node, offset: number): number {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let total = 0;
  for (let current = walker.nextNode(); current; current = walker.nextNode()) {
    if (current === node) return total + offset;
    total += (current as Text).data.length;
  }
  return total;
}

/** Intervalo do DOM correspondente às posições de texto salvas; `null` se o texto mudou. */
export function rangeFromOffsets(
  root: Node,
  start: number,
  end: number,
  quote: string,
): Range | null {
  const located = (from: number, to: number) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    let total = 0;
    let started = false;
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const length = (node as Text).data.length;
      if (!started && from < total + length) {
        range.setStart(node, from - total);
        started = true;
      }
      if (started && to <= total + length) {
        range.setEnd(node, to - total);
        return range;
      }
      total += length;
    }
    return null;
  };
  const direct = located(start, end);
  // Sem citação: grifo vindo de outro computador (o texto do livro não é sincronizado).
  if (direct && (!quote || direct.toString() === quote)) return direct;
  if (!quote) return null;
  // O texto se deslocou (livro reconvertido): tenta achar a citação pelo conteúdo.
  const text = root.textContent ?? "";
  const found = text.indexOf(quote);
  return found >= 0 ? located(found, found + quote.length) : null;
}
