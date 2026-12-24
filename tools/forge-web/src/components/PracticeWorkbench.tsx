import { useEffect, useRef, useState, type CSSProperties } from "react";

import { api } from "../api";
import type { Practice, PracticeRun } from "../types";
import { RichMarkdown } from "./RichMarkdown";
import { CodePad } from "./unit/CodePad";

/** Exercício de um item da trilha: enunciado, dicas em etapas, editor e testes. */
export function PracticeWorkbench({ itemId }: { itemId: string }) {
  const [practice, setPractice] = useState<Practice>();
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState<"salvando" | "testando" | null>(null);
  const [run, setRun] = useState<PracticeRun>();
  const [hints, setHints] = useState(0);
  const code = useRef("");
  const revision = useRef("");
  const unsaved = useRef(false);
  const mark = (value: boolean) => {
    unsaved.current = value;
    setDirty(value);
  };

  useEffect(() => {
    let active = true;
    api.practice(itemId).then(
      (result) => {
        if (!active) return;
        code.current = result.file.content;
        revision.current = result.file.revision;
        setPractice(result);
        unsaved.current = false;
        setDirty(false);
        setError("");
      },
      (failure: Error) => active && setError(failure.message),
    );
    return () => {
      active = false;
    };
  }, [itemId, version]);

  // Trocar de aba com código não salvo grava antes de sair.
  useEffect(
    () => () => {
      if (unsaved.current) void api.savePractice(itemId, code.current, revision.current).catch(() => undefined);
    },
    [itemId],
  );

  async function act(test: boolean) {
    if (busy) return;
    setError("");
    try {
      if (unsaved.current) {
        setBusy("salvando");
        const sent = code.current;
        revision.current = (await api.savePractice(itemId, sent, revision.current)).revision;
        mark(code.current !== sent);
      }
      if (test) {
        setBusy("testando");
        setRun(undefined);
        setRun(await api.testPractice(itemId));
      }
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Não foi possível concluir.");
    } finally {
      setBusy(null);
    }
  }

  if (!practice)
    return (
      <p role={error ? "alert" : "status"} className="theory-state">
        {error || "Carregando exercício…"}
      </p>
    );
  return (
    <div className="practice">
      <section className="practice-text">
        <div className="theory-article">
          <RichMarkdown>{practice.statement}</RichMarkdown>
        </div>
        {practice.hints.slice(0, hints).map((hint, index) => (
          <div className="practice-hint" key={hint}>
            <strong>Dica {index + 1}</strong>
            <RichMarkdown>{hint}</RichMarkdown>
          </div>
        ))}
        {hints < practice.hints.length && (
          <button type="button" className="practice-button" onClick={() => setHints(hints + 1)}>
            {hints ? "Ver a próxima dica" : `Ver uma dica (tente antes por 25 min)`}
          </button>
        )}
        {practice.takeaway && (
          <div className="practice-takeaway">
            <strong>Leve para o projeto</strong>
            <RichMarkdown>{practice.takeaway}</RichMarkdown>
          </div>
        )}
      </section>
      <section className="practice-code">
        {!practice.ready && (
          <div className="practice-setup" role="note">
            <strong>Falta instalar uma vez</strong>
            <p>No terminal, na pasta do Forge:</p>
            <pre>{practice.install}</pre>
          </div>
        )}
        <header>
          <code>{practice.folder}/{practice.file.name}</code>
          <span role="status">
            {busy === "salvando" ? "Salvando…" : dirty ? "Mudanças não salvas" : "Salvo no arquivo"}
          </span>
        </header>
        <CodePad
          key={version}
          filename={practice.file.name}
          initial={practice.file.content}
          appearance="study"
          busy={Boolean(busy)}
          runnable={false}
          onChange={(value) => {
            code.current = value;
            mark(true);
          }}
          onRun={() => void act(true)}
          onSave={() => void act(false)}
        />
        <div className="practice-actions">
          <button type="button" className="desktop-primary" disabled={Boolean(busy)} onClick={() => void act(true)}>
            {busy === "testando" ? "Testando…" : "Rodar testes"}
          </button>
          <button type="button" className="practice-button" disabled={Boolean(busy) || !dirty} onClick={() => void act(false)}>
            Salvar
          </button>
          <button
            type="button"
            className="practice-button"
            disabled={Boolean(busy)}
            onClick={() => {
              if (!dirty || window.confirm("Descartar o que não foi salvo e ler o arquivo de novo?")) {
                mark(false);
                setVersion(version + 1);
              }
            }}
          >
            Recarregar arquivo
          </button>
        </div>
        {error && <p role="alert" className="practice-error">{error}</p>}
        {run && (
          <div className="practice-result" data-state={run.success ? "ok" : "falhou"}>
            {run.success && <span className="practice-sparks" aria-hidden="true">{[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => <i key={angle} style={{ "--a": `${angle}deg` } as CSSProperties} />)}</span>}
            <p role="status">
              {run.success
                ? `Tudo certo: ${run.passed} de ${run.total} testes passaram.`
                : run.executionError
                  ? "Os testes não chegaram a rodar. Veja a mensagem abaixo."
                  : `${run.passed} de ${run.total} testes passaram.`}
            </p>
            <details open={!run.success}>
              <summary>Saída dos testes</summary>
              <pre>{run.output}</pre>
            </details>
          </div>
        )}
        {practice.support.map((file) => (
          <details key={file.name} className="practice-support">
            <summary>
              Ver <code>{file.name}</code> (só leitura)
            </summary>
            <pre>{file.content}</pre>
          </details>
        ))}
      </section>
    </div>
  );
}
