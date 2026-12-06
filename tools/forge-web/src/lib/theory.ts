export type Heading = { id: string; text: string; level: 2 | 3 };

export type CalloutKind = "dica" | "atencao" | "pratica";

export const calloutLabels: Record<CalloutKind, string> = {
  dica: "Dica",
  atencao: "Atenção",
  pratica: "Na prática",
};

const calloutMarkers: Record<string, CalloutKind> = {
  DICA: "dica",
  ATENCAO: "atencao",
  "NA PRATICA": "pratica",
};

const COMBINING_MARKS = new RegExp("[\\u0300-\\u036f]", "g");

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(COMBINING_MARKS, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Gera ids únicos por título (repetições ganham -2, -3). Sumário e renderização usam a mesma ordem. */
export function createIdFactory() {
  const seen = new Map<string, number>();
  return (text: string) => {
    const base = slugify(text) || "secao";
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count ? `${base}-${count + 1}` : base;
  };
}

/** Títulos de nível 2 e 3 (fora de blocos de código), com os ids que o leitor usa. */
export function extractHeadings(markdown: string): Heading[] {
  const nextId = createIdFactory();
  const headings: Heading[] = [];
  let fence = "";
  for (const line of markdown.split(/\r?\n/)) {
    const marker = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
    if (marker) {
      if (!fence) fence = marker[0];
      else if (marker[0] === fence) fence = "";
      continue;
    }
    if (fence) continue;
    const match = /^(#{2,3})\s+(.+?)\s*#*$/.exec(line);
    if (!match) continue;
    const text = match[2].replace(/[`*_]/g, "");
    headings.push({ id: nextId(text), text, level: match[1].length as 2 | 3 });
  }
  return headings;
}

/** Reconhece `[!DICA]`, `[!ATENCAO]` ou `[!NA PRATICA]` no começo de um bloco de citação. */
export function parseCallout(
  firstText: string,
): { kind: CalloutKind; rest: string } | null {
  const match = /^\s*\[!(DICA|ATENCAO|NA PRATICA)\]\s*/.exec(firstText);
  return match
    ? { kind: calloutMarkers[match[1]], rest: firstText.slice(match[0].length) }
    : null;
}
