import { BookMarked, Check, SkipForward } from "lucide-react";
import { useEffect, useState } from "react";

import { api } from "../api";
import { openBook } from "../lib/books";
import type { Readings as ReadingsData } from "../types";

const priorities: Record<string, string> = {
  essential: "essencial",
  recommended: "recomendado",
  optional: "opcional",
};

/** O que ler nos livros para este tema: capítulos e seções, com o estado de cada um. Abre o leitor do ForgeOS. */
export function Readings({ id, track }: { id: string; track?: string }) {
  const [data, setData] = useState<ReadingsData>();
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    api.readings(id, track).then(
      (result) => active && setData(result),
      (failure: Error) => active && setError(failure.message),
    );
    return () => {
      active = false;
    };
  }, [id, track]);

  if (error)
    return (
      <p role="alert" className="theory-state">
        {error}
      </p>
    );
  if (!data)
    return (
      <p role="status" className="theory-state">
        Carregando leituras…
      </p>
    );
  if (!data.available) {
    return (
      <p className="theory-state">
        A biblioteca de livros não está nesta máquina (<code>knowledge/private</code>).
        Rode <code>npm run kb -- build</code>.
      </p>
    );
  }
  return (
    <div className="readings">
      {data.entries.map((entry) => (
        <section key={`${entry.book}-${entry.topic}-${entry.competency}`} className="readings-entry">
          <header>
            <strong>{entry.competency}</strong>
            <span className="readings-priority" data-priority={entry.priority}>
              {priorities[entry.priority] ?? entry.priority}
            </span>
          </header>
          <p>{entry.application}</p>
          <small>{entry.bookTitle}</small>
          <ul>
            {entry.pointers.map((pointer) => (
              <li
                key={`${pointer.chapter}-${pointer.section ?? ""}-${pointer.page ?? ""}`}
              >
                <button
                  type="button"
                  onClick={() =>
                    openBook({
                      slug: entry.book,
                      chapter: pointer.chapter,
                      section: pointer.section,
                      originalSection: pointer.originalSection,
                      page: pointer.page,
                    })
                  }
                >
                  <BookMarked size={15} />
                  <span>
                    Cap. {pointer.chapter} · {pointer.chapterTitle}
                    {pointer.section ? ` › ${pointer.section}` : ""}
                  </span>
                  {pointer.page && <small>PDF p. {pointer.page}</small>}
                  {pointer.status === "lido" && <Check size={14} aria-label="lido" />}
                  {pointer.status === "pulado" && (
                    <SkipForward size={14} aria-label="pulado" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {!data.entries.length && data.books.length > 0 && (
        <section className="readings-entry">
          <header>
            <strong>Livros para este tema</strong>
          </header>
          <p>
            Ainda não há capítulos mapeados para este tema. Estes livros cobrem a área;
            veja o sumário e escolha o que ler.
          </p>
          <ul>
            {data.books.map((book) => (
              <li key={book.slug}>
                <button type="button" onClick={() => openBook({ slug: book.slug })}>
                  <BookMarked size={15} />
                  <span>{book.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      {!data.entries.length && !data.books.length && (
        <p className="theory-state">Sem leitura mapeada para este tema ainda.</p>
      )}
      <button type="button" className="desktop-secondary" onClick={() => openBook()}>
        <BookMarked size={15} /> Abrir biblioteca
      </button>
    </div>
  );
}
