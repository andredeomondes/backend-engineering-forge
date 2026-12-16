import { lazy, Suspense, useEffect, useState } from "react";

import { api } from "../api";
import type { AlgorithmCase, AlgorithmCases, AlgorithmRun } from "../types";
import { practiceDraftKey, practiceFiles, practiceLanguageLabels, practiceLanguages, type PracticeLanguage } from "../lib/dsa-practice";
import { CodePad } from "./unit/CodePad";
import { TerminalHeader } from "./unit/ExerciseWorkbench";
import "./unit/run-console.css";

const InkConsole = lazy(async () => ({ default: (await import("./unit/InkConsole")).InkConsole }));

const customKey = (practiceId: string) => `forge-algorithm-cases-v1:${practiceId}`;

function readCustom(practiceId: string): AlgorithmCase[] {
  try {
    const saved = JSON.parse(localStorage.getItem(customKey(practiceId)) ?? "[]");
    return Array.isArray(saved)
      ? saved.filter((item) => typeof item?.input === "string" && typeof item?.expected === "string")
      : [];
  } catch {
    return [];
  }
}

export function AlgorithmWorkbench({ practiceId, onSolved, appearance }: { practiceId: string; onSolved?: (id: string) => void; appearance?: "study" }) {
  const [language, setLanguage] = useState<PracticeLanguage>("cpp");
  const [info, setInfo] = useState<AlgorithmCases>();
  const key = practiceDraftKey(practiceId, language);
  const { filename, command } = practiceFiles[language];
  const templateFor = (entry: PracticeLanguage, cases = info) =>
    (entry === "cpp" && cases?.templates.cpp) || practiceFiles[entry].template;
  const load = (draftKey: string, fallback: string) => {
    try { return localStorage.getItem(draftKey) ?? fallback; } catch { return fallback; }
  };
  const [code, setCode] = useState(() => load(key, practiceFiles[language].template));
  const [editorVersion, setEditorVersion] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AlgorithmRun>();
  const [custom, setCustom] = useState<AlgorithmCase[]>(() => readCustom(practiceId));
  const [draftCase, setDraftCase] = useState({ input: "", expected: "" });
  const [panel, setPanel] = useState<"tests" | "mine">("tests");

  useEffect(() => {
    let active = true;
    api.algorithmCases(practiceId).then((cases) => {
      if (!active) return;
      setInfo(cases);
      // Problemas no formato LeetCode trazem um main pronto em C++.
      if (cases.templates.cpp && language === "cpp") {
        if (load(practiceDraftKey(practiceId, "cpp"), "") === "") {
          setCode(cases.templates.cpp);
          setEditorVersion((value) => value + 1);
        }
      }
    }).catch(() => { if (active) setInfo({ cases: [], anyAnswer: false, note: "", source: "", templates: {} }); });
    return () => { active = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [practiceId]);

  function choose(next: PracticeLanguage) {
    if (busy || next === language) return;
    setLanguage(next);
    setResult(undefined);
    setError("");
    setCode(load(practiceDraftKey(practiceId, next), templateFor(next)));
  }

  function change(value: string) {
    setCode(value);
    try { localStorage.setItem(key, value); } catch { setError("O navegador não conseguiu guardar o rascunho."); }
  }

  function saveCustom(next: AlgorithmCase[]) {
    setCustom(next);
    try { localStorage.setItem(customKey(practiceId), JSON.stringify(next)); } catch { setError("O navegador não conseguiu guardar seus casos."); }
  }

  function addCase() {
    if (!draftCase.input.trim() && !draftCase.expected.trim()) return;
    saveCustom([...custom, { input: draftCase.input.replace(/\s+$/, ""), expected: draftCase.expected.replace(/\s+$/, "") }]);
    setDraftCase({ input: "", expected: "" });
  }

  async function run() {
    if (busy) return;
    if (!info?.cases.length && !custom.length) {
      setPanel("mine");
      setError("Este problema ainda não tem casos. Cole o exemplo do enunciado em Meus casos ou use ▶ Executar para testar à mão.");
      return;
    }
    setBusy(true);
    setError("");
    setResult(undefined);
    try {
      const run = await api.runAlgorithm(practiceId, code, language, custom);
      setResult(run);
      setPanel("tests");
      if (run.cases.length && run.cases.every((item) => item.passed)) onSolved?.(practiceId);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Não foi possível executar.");
    } finally {
      setBusy(false);
    }
  }

  const builtIn = info?.cases ?? [];
  const total = builtIn.length + custom.length;
  const firstInput = builtIn[0]?.input ?? custom[0]?.input ?? "";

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
      <CodePad key={`${language}:${editorVersion}:${firstInput ? 1 : 0}`} appearance={appearance} filename={filename} initial={code}
        busy={busy} stdin={firstInput} onChange={change} onRun={() => void run()} />
      <div className="forge-terminal-controls">
        <button className="unit-btn is-primary" type="button" disabled={busy || !info} onClick={() => void run()}>
          {busy ? "Executando…" : `Rodar casos de teste${total ? ` (${total})` : ""}`}
        </button>
        <p className="terminal-keys">
          <kbd>Ctrl</kbd> + <kbd>Enter</kbd> roda os casos · <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Enter</kbd> executa no console. Seu rascunho é salvo neste dispositivo.
        </p>
      </div>
      {info?.note ? <p className="terminal-message">{info.note}</p> : null}
      {info?.anyAnswer ? <p className="terminal-message">Este problema aceita mais de uma resposta correta. Se um caso “falhar” com uma resposta válida, confira à mão.</p> : null}

      <div className="algo-cases" aria-label="Casos de teste">
        <div className="algo-cases-tabs" role="tablist">
          <button type="button" role="tab" aria-selected={panel === "tests"} className={panel === "tests" ? "is-active" : ""}
            onClick={() => setPanel("tests")}>Testes ({builtIn.length})</button>
          <button type="button" role="tab" aria-selected={panel === "mine"} className={panel === "mine" ? "is-active" : ""}
            onClick={() => setPanel("mine")}>Meus casos ({custom.length})</button>
        </div>
        {panel === "tests" && <div role="tabpanel">
          {!info ? <p role="status">Carregando casos…</p>
            : !builtIn.length ? <p>
              Nenhum caso embutido para este problema (o juiz não permite baixar os exemplos).
              Abra o enunciado original, copie o exemplo e cole em <button type="button" className="algo-link" onClick={() => setPanel("mine")}>Meus casos</button>.
            </p>
            : !result && builtIn.map((item, index) => <details key={index}>
              <summary>Caso {index + 1} · {item.origin ?? "Forge"}</summary>
              <dl className="terminal-case">
                <div><dt>Entrada</dt><dd><pre>{item.input}</pre></dd></div>
                <div><dt>Esperada</dt><dd><pre>{item.expected}</pre></dd></div>
              </dl>
            </details>)}
        </div>}
        {panel === "mine" && <div role="tabpanel" className="algo-mine">
          {custom.map((item, index) => <details key={index}>
            <summary>Meu caso {index + 1}
              <button type="button" className="algo-link" disabled={busy}
                onClick={(event) => { event.preventDefault(); saveCustom(custom.filter((_, position) => position !== index)); }}>remover</button>
            </summary>
            <dl className="terminal-case">
              <div><dt>Entrada</dt><dd><pre>{item.input}</pre></dd></div>
              <div><dt>Esperada</dt><dd><pre>{item.expected}</pre></dd></div>
            </dl>
          </details>)}
          <div className="algo-new-case">
            <label>Entrada<textarea rows={3} spellCheck={false} value={draftCase.input}
              onChange={(event) => setDraftCase({ ...draftCase, input: event.target.value })} /></label>
            <label>Saída esperada<textarea rows={3} spellCheck={false} value={draftCase.expected}
              onChange={(event) => setDraftCase({ ...draftCase, expected: event.target.value })} /></label>
          </div>
          <button type="button" className="unit-btn" disabled={busy || (!draftCase.input.trim() && !draftCase.expected.trim())}
            onClick={addCase}>Adicionar caso</button>
          <p className="terminal-keys">Seus casos ficam salvos neste dispositivo e rodam junto com os testes.</p>
        </div>}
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
        {result.cases.map((item, index) => <details key={index} open={!item.passed || undefined}>
          <summary>Caso {index + 1} · {item.origin ?? "Forge"} · {item.passed ? "Passou" : "Falhou"}{item.timeMs !== undefined ? ` · ${item.timeMs} ms` : ""}</summary>
          <dl className="terminal-case">
            <div><dt>Entrada</dt><dd><pre>{item.input}</pre></dd></div>
            <div><dt>Esperada</dt><dd><pre>{item.expected}</pre></dd></div>
            <div><dt>Obtida</dt><dd><pre>{item.actual || "Sem saída"}</pre></dd></div>
            {item.stderr && item.passed !== undefined && !item.error ? <div><dt>stderr (debug)</dt><dd><pre>{item.stderr}</pre></dd></div> : null}
          </dl>
          {item.error ? <pre>{item.error}</pre> : null}
        </details>)}
      </div> : null}
    </section>
  );
}
