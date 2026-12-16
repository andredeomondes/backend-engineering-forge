import { lazy, Suspense, useState } from "react";

import { api } from "../api";
import type { AlgorithmRun } from "../types";
import { practiceDraftKey, practiceFiles, practiceLanguageLabels, practiceLanguages, type PracticeLanguage } from "../lib/dsa-practice";
import { CodePad } from "./unit/CodePad";
import { TerminalHeader } from "./unit/ExerciseWorkbench";

const InkConsole = lazy(async () => ({ default: (await import("./unit/InkConsole")).InkConsole }));


export function AlgorithmWorkbench({ practiceId, onSolved, appearance }: { practiceId: string; onSolved?: (id: string) => void; appearance?: "study" }) {
  const [language, setLanguage] = useState<PracticeLanguage>("cpp");
  const key = practiceDraftKey(practiceId, language);
  const { filename, command, template } = practiceFiles[language];
  const load = (draftKey: string, fallback: string) => {
    try { return localStorage.getItem(draftKey) ?? fallback; } catch { return fallback; }
  };
  const [code, setCode] = useState(() => load(key, template));

  function choose(next: PracticeLanguage) {
    if (busy || next === language) return;
    setLanguage(next);
    setResult(undefined);
    setError("");
    setCode(load(practiceDraftKey(practiceId, next), practiceFiles[next].template));
  }
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AlgorithmRun>();

  function change(value: string) {
    setCode(value);
    try { localStorage.setItem(key, value); } catch { setError("O navegador não conseguiu guardar o rascunho."); }
  }

  async function run() {
    if (busy) return;
    setBusy(true);
    setError("");
    setResult(undefined);
    try {
      const run = await api.runAlgorithm(practiceId, code, language);
      setResult(run);
      if (run.cases.length && run.cases.every((item) => item.passed)) onSolved?.(practiceId);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Não foi possível executar.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className={appearance === "study" ? "forge-terminal desktop-codeglass desktop-dsa" : "forge-terminal"} aria-labelledby="algorithm-terminal-title">
      {appearance === "study" ? <header id="algorithm-terminal-title">{filename}</header>
        : <TerminalHeader id="algorithm-terminal-title" label="Terminal de algoritmos" filename={filename} />}
      <div className="forge-terminal-controls" role="radiogroup" aria-label="Linguagem" onKeyDown={(event) => {
        const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1
          : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
        if (!direction || busy) return;
        event.preventDefault();
        const index = (practiceLanguages.indexOf(language) + direction + practiceLanguages.length) % practiceLanguages.length;
        choose(practiceLanguages[index]);
        event.currentTarget.querySelectorAll("button")[index]?.focus();
      }}>
        {practiceLanguages.map((entry) => <button key={entry} type="button" role="radio"
          aria-checked={entry === language} tabIndex={entry === language ? 0 : -1} className={`unit-btn${entry === language ? " is-primary" : ""}`}
          disabled={busy} onClick={() => choose(entry)}>
          {practiceLanguageLabels[entry]}
        </button>)}
      </div>
      <CodePad key={language} appearance={appearance} filename={filename} initial={code} busy={busy} onChange={change} onRun={() => void run()} />
      <div className="forge-terminal-controls">
        <button className="unit-btn is-primary" type="button" disabled={busy} onClick={() => void run()}>
          {busy ? "Executando…" : "Rodar casos de teste"}
        </button>
        <p className="terminal-keys">Execute com <kbd>Ctrl</kbd> + <kbd>Enter</kbd>. Seu rascunho é salvo neste dispositivo.</p>
      </div>
      {appearance !== "study" && <Suspense fallback={<p className="terminal-message" role="status">Carregando console…</p>}>
        <InkConsole busy={busy} label={command}
          output={error || result?.compileError || (result && result.cases.map((item, index) =>
            `Caso ${index + 1} · ${item.passed ? "passou" : "falhou"}`).join("\n"))}
          onRun={() => void run()} onClear={() => { setResult(undefined); setError(""); }} />
      </Suspense>}
      {error ? <p className="terminal-message" role="alert">{error}</p> : null}
      {result?.compileError ? <div className="terminal-message" role="alert"><strong>{language === "java" || language === "cpp" ? "Erro de compilação" : "Erro"}</strong><pre>{result.compileError}</pre></div> : null}
      {result && !result.compileError ? <div className="terminal-message">
        <p role="status">{result.cases.filter((item) => item.passed).length} de {result.cases.length} casos executados passaram.</p>
        {result.cases.map((item, index) => <details key={item.input} open={!item.passed || undefined}>
          <summary>Caso {index + 1} · {item.passed ? "Passou" : "Falhou"}</summary>
          <dl className="terminal-case">
            <div><dt>Entrada</dt><dd><pre>{item.input}</pre></dd></div>
            <div><dt>Esperada</dt><dd><pre>{item.expected}</pre></dd></div>
            <div><dt>Obtida</dt><dd><pre>{item.actual || "Sem saída"}</pre></dd></div>
          </dl>
          {item.error ? <pre>{item.error}</pre> : null}
        </details>)}
      </div> : null}
    </section>
  );
}
