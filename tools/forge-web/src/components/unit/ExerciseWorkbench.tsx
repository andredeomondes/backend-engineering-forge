import { Terminal } from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";

import { api } from "../../api";
import type { ExerciseEdit, ExerciseSource, TestResponse } from "../../types";
import { useHero } from "../rpg/hero";
import { Sprite } from "../rpg/Sprite";
import { CodePad } from "./CodePad";
import { RunOutput } from "./MissionCard";

const InkConsole = lazy(async () => ({ default: (await import("./InkConsole")).InkConsole }));

type Props = {
  unitId: string;
  exerciseId: string;
  onTest: (response: TestResponse, exerciseId: string) => void;
};

function loadDraft(key: string): ExerciseEdit | undefined {
  try {
    const saved = localStorage.getItem(key);
    if (saved) {
      const draft = JSON.parse(saved);
      if (typeof draft.content === "string" && typeof draft.revision === "string") return draft;
    }
  } catch {
    // The editor can still use the file when browser storage is unavailable.
  }
}

function discardDraft(key: string) {
  try { localStorage.removeItem(key); } catch { /* Browser storage may be disabled. */ }
}

export function ExerciseWorkbench({ unitId, exerciseId, onTest }: Props) {
  const [source, setSource] = useState<ExerciseSource>();
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);
  const draftKey = `forge-code-draft-v2:${unitId}:${exerciseId}`;
  const [legacyDraft] = useState(() => loadDraft(`forge-code-draft-v1:${unitId}`));
  const [legacyStatus, setLegacyStatus] = useState("");

  useEffect(() => {
    let active = true;
    api.exerciseSource(unitId, exerciseId).then((file) => {
      if (active) setSource(file);
    }).catch((caught: Error) => {
      if (active) setError(caught.message);
    });
    return () => { active = false; };
  }, [unitId, exerciseId, version]);

  return (
    <section className="forge-terminal" aria-labelledby="exercise-terminal-title">
      <TerminalHeader label="Laboratório de código" id="exercise-terminal-title" filename={source?.filename} />
      {legacyDraft ? <div className="forge-terminal-controls">
        <button className="unit-btn" type="button" onClick={async () => {
          try {
            await navigator.clipboard.writeText(legacyDraft.content);
            setLegacyStatus("Rascunho anterior copiado.");
          } catch {
            setLegacyStatus("Não foi possível copiar. Ative o acesso à área de transferência.");
          }
        }}>Copiar rascunho anterior da unidade</button>
        {legacyStatus ? <span role="status">{legacyStatus}</span> : null}
      </div> : null}
      {error ? <p className="terminal-message" role="alert">{error}</p> : null}
      {!source && !error ? <p className="terminal-message" role="status">Carregando arquivo…</p> : null}
      {source ? <SourceEditor
        key={version}
        unitId={unitId}
        exerciseId={exerciseId}
        source={source}
        draftKey={draftKey}
        onTest={onTest}
        onReload={() => {
          discardDraft(draftKey);
          setSource(undefined);
          setError("");
          setVersion((value) => value + 1);
        }}
      /> : null}
    </section>
  );
}

export function TerminalHeader({ label, id, filename }: { label: string; id: string; filename?: string }) {
  const { hero, label: heroLabel } = useHero();
  return (
    <header className="forge-terminal-head">
      <Sprite name={hero} width={16} height={28} scale={1} label={heroLabel} fps={4} />
      <div>
        <h3 id={id}><Terminal size={16} aria-hidden="true" />{label}</h3>
        {filename ? <code>{filename}</code> : null}
      </div>
    </header>
  );
}

function SourceEditor({ source, draftKey, unitId, exerciseId, onReload, onTest }: Props & {
  source: ExerciseSource;
  draftKey: string;
  onReload: () => void;
}) {
  const [draft, setDraft] = useState(() => loadDraft(draftKey) ?? source);
  const [saved, setSaved] = useState(source);
  const [action, setAction] = useState<"save" | "test" | null>(null);
  const [run, setRun] = useState<{ exerciseId: string; response: TestResponse }>();
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const isDirty = draft.content !== saved.content;
  const stale = draft.revision !== saved.revision;
  const lastRun = run?.exerciseId === exerciseId ? run.response : undefined;
  const consoleOutput = error || (lastRun?.noTests ? "Missão sem teste individual." : lastRun
    ? `${lastRun.result.passed}/${lastRun.result.total} testes passaram.\n${lastRun.result.output}`
    : status);

  function change(content: string) {
    const next = { content, revision: draft.revision };
    setDraft(next);
    setStatus("");
    try {
      if (content === saved.content && !stale) discardDraft(draftKey);
      else localStorage.setItem(draftKey, JSON.stringify(next));
    } catch {
      setStatus("Rascunho na tela. Salve o arquivo antes de sair.");
    }
  }

  async function execute(nextAction: "save" | "test") {
    if (action || stale) return;
    setAction(nextAction);
    setStatus("");
    setError("");
    try {
      let file: ExerciseSource;
      if (nextAction === "test") {
        const response = await api.testExerciseSource(unitId, exerciseId, draft);
        file = response.source;
        setRun({ exerciseId, response });
        onTest(response, exerciseId);
      } else {
        file = await api.saveExerciseSource(unitId, exerciseId, draft);
        setStatus("Exercício salvo.");
      }
      setSaved(file);
      setDraft(file);
      discardDraft(draftKey);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "A operação não foi concluída.");
    } finally {
      setAction(null);
    }
  }

  return (
    <>
      <CodePad filename={source.filename} initial={draft.content} busy={Boolean(action)}
        context={saved.context} onChange={change} onRun={() => void execute("test")} />
      <div className="forge-terminal-controls">
        <button className="unit-btn is-primary" type="button" disabled={Boolean(action) || stale}
          onClick={() => void execute("test")}>{action === "test" ? "Rodando testes…" : "Rodar teste da missão"}</button>
        <button className="unit-btn" type="button" disabled={Boolean(action) || !isDirty || stale}
          onClick={() => void execute("save")}>{action === "save" ? "Salvando…" : "Salvar exercício"}</button>
        {(stale || error) && <button className="unit-btn" type="button" disabled={Boolean(action)} onClick={onReload}>
          {isDirty ? "Descartar rascunho e recarregar" : "Recarregar arquivo"}
        </button>}
        <p className="terminal-keys"><kbd>Ctrl</kbd> + <kbd>Enter</kbd> salva e testa este exercício.</p>
      </div>
      {stale ? <p className="terminal-message" role="alert">O arquivo mudou no disco. Copie o rascunho antes de recarregar.</p> : null}
      {status ? <p className="terminal-message" role="status">{status}</p> : null}
      {error ? <p className="terminal-message" role="alert">{error}</p> : null}
      <Suspense fallback={<p className="terminal-message" role="status">Carregando console…</p>}>
        <InkConsole busy={Boolean(action)} label={exerciseId} output={consoleOutput}
          onRun={() => void execute("test")} onClear={() => { setRun(undefined); setError(""); setStatus(""); }} />
      </Suspense>
      {lastRun ? (
        <section className="terminal-message" aria-label="Resultado dos testes">
          {lastRun.noTests ? <p role="status">Esta missão não tem teste próprio. Confira o código e use a marcação manual quando concluir.</p>
            : <RunOutput result={lastRun.result} expandFailure />}
        </section>
      ) : null}
    </>
  );
}
