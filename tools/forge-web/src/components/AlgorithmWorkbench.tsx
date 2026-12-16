import { lazy, Suspense, useEffect, useState } from "react";

import { api } from "../api";
import type { AlgorithmCase, AlgorithmCases, AlgorithmRun } from "../types";
import { practiceDraftKey, practiceFiles, practiceLanguageLabels, practiceLanguages, type DsaAccepted, type PracticeLanguage } from "../lib/dsa-practice";
import { CodePad } from "./unit/CodePad";
import { TerminalHeader } from "./unit/ExerciseWorkbench";
import "./unit/run-console.css";

const InkConsole = lazy(async () => ({ default: (await import("./unit/InkConsole")).InkConsole }));

const customKey = (practiceId: string) => `forge-algorithm-cases-v1:${practiceId}`;
const submissionsKey = (practiceId: string) => `forge-algorithm-submissions-v1:${practiceId}`;

type Verdict = "Aceito" | "Resposta errada" | "Tempo limite excedido" | "Erro de execução" | "Erro de compilação";
type Submission = { at: string; language: PracticeLanguage; verdict: Verdict; passed: number; total: number; timeMs: number; failedCase?: number };

function verdictOf(run: AlgorithmRun): { verdict: Verdict; failedCase?: number } {
  if (run.compileError) return { verdict: "Erro de compilação" };
  const index = run.cases.findIndex((item) => !item.passed);
  if (index < 0) return { verdict: "Aceito" };
  const failed = run.cases[index];
  const verdict = /tempo limite/i.test(failed.error) ? "Tempo limite excedido" : failed.error ? "Erro de execução" : "Resposta errada";
  return { verdict, failedCase: index + 1 };
}

function readSubmissions(practiceId: string): Submission[] {
  try {
    const saved = JSON.parse(localStorage.getItem(submissionsKey(practiceId)) ?? "[]");
    return Array.isArray(saved) ? saved.filter((item) => typeof item?.verdict === "string") : [];
  } catch {
    return [];
  }
}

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

export function AlgorithmWorkbench({ practiceId, onSolved, appearance }: { practiceId: string; onSolved?: (id: string, accepted?: DsaAccepted) => void; appearance?: "study" }) {
  const [startedAt] = useState(() => Date.now());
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
  const [panel, setPanel] = useState<"tests" | "mine" | "subs">("tests");
  const [submissions, setSubmissions] = useState<Submission[]>(() => readSubmissions(practiceId));
  const [lastSubmission, setLastSubmission] = useState<Submission>();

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
      setLastSubmission(undefined);
      setPanel("tests");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Não foi possível executar.");
    } finally {
      setBusy(false);
    }
  }

  // Submissão: roda todos os casos, registra o veredito e só o Aceito marca o problema como resolvido.
  async function submit() {
    if (busy) return;
    if (!info?.cases.length && !custom.length) {
      setPanel("mine");
      setError("Para enviar, o problema precisa de pelo menos um caso. Cole o exemplo do enunciado em Meus casos.");
      return;
    }
    setBusy(true);
    setError("");
    setResult(undefined);
    try {
      const run = await api.runAlgorithm(practiceId, code, language, custom);
      const { verdict, failedCase } = verdictOf(run);
      const entry: Submission = {
        at: new Date().toISOString(),
        language,
        verdict,
        passed: run.cases.filter((item) => item.passed).length,
        total: (info?.cases.length ?? 0) + custom.length,
        timeMs: Math.max(0, ...run.cases.map((item) => item.timeMs ?? 0)),
        failedCase,
      };
      const next = [entry, ...submissions].slice(0, 30);
      setSubmissions(next);
      try { localStorage.setItem(submissionsKey(practiceId), JSON.stringify(next)); } catch { /* histórico é opcional */ }
      setResult(run);
      setLastSubmission(entry);
      setPanel("tests");
      if (verdict === "Aceito")
        onSolved?.(practiceId, {
          language, passed: entry.passed, total: entry.total, timeMs: entry.timeMs,
          minutes: Math.round((Date.now() - startedAt) / 60_000),
        });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Não foi possível enviar.");
    } finally {
      setBusy(false);
    }
  }

  const judgeUrl = info?.source && /^https?:\/\//.test(info.source) ? info.source : "";
  const openJudge = () => { void navigator.clipboard.writeText(code).catch(() => undefined); };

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
        busy={busy} stdin={firstInput} onChange={change} onRun={() => void run()} onSubmit={() => void submit()} />
      <div className="forge-terminal-controls">
        <button className="unit-btn" type="button" disabled={busy || !info} onClick={() => void run()}>
          {busy ? "Executando…" : `Rodar casos de teste${total ? ` (${total})` : ""}`}
        </button>
        <button className="unit-btn is-primary" type="button" disabled={busy || !info} title="Ctrl + '" aria-keyshortcuts="Control+'" onClick={() => void submit()}>
          {busy ? "Avaliando…" : "Enviar submissão"}
        </button>
        {judgeUrl && <a className="unit-btn" href={judgeUrl} target="_blank" rel="noreferrer" onClick={openJudge}
          title="Copia seu código e abre a página do problema no juiz oficial">Copiar código e abrir o juiz oficial</a>}
        <p className="terminal-keys">
          <kbd>Ctrl</kbd> + <kbd>Enter</kbd> roda os casos · <kbd>Ctrl</kbd> + <kbd>'</kbd> envia a submissão · <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Enter</kbd> executa no console. Seu rascunho é salvo neste dispositivo.
        </p>
      </div>
      {lastSubmission ? <div className={`algo-verdict ${lastSubmission.verdict === "Aceito" ? "is-ok" : "is-bad"}`} role="status">
        <strong>{lastSubmission.verdict}</strong>
        <span>{lastSubmission.failedCase ? `no caso ${lastSubmission.failedCase} · ` : ""}{lastSubmission.passed}/{lastSubmission.total} casos · {lastSubmission.timeMs} ms · {practiceLanguageLabels[lastSubmission.language]}</span>
        {lastSubmission.verdict === "Aceito" && judgeUrl ? <a href={judgeUrl} target="_blank" rel="noreferrer" onClick={openJudge}>Enviar também no juiz oficial (código copiado)</a> : null}
      </div> : null}
      {info?.note ? <p className="terminal-message">{info.note}</p> : null}
      {info?.anyAnswer ? <p className="terminal-message">Este problema aceita mais de uma resposta correta. Se um caso “falhar” com uma resposta válida, confira à mão.</p> : null}

      <div className="algo-cases" aria-label="Casos de teste">
        <div className="algo-cases-tabs" role="tablist">
          <button type="button" role="tab" aria-selected={panel === "tests"} className={panel === "tests" ? "is-active" : ""}
            onClick={() => setPanel("tests")}>Testes ({builtIn.length})</button>
          <button type="button" role="tab" aria-selected={panel === "mine"} className={panel === "mine" ? "is-active" : ""}
            onClick={() => setPanel("mine")}>Meus casos ({custom.length})</button>
          <button type="button" role="tab" aria-selected={panel === "subs"} className={panel === "subs" ? "is-active" : ""}
            onClick={() => setPanel("subs")}>Submissões ({submissions.length})</button>
        </div>
        {panel === "subs" && <div role="tabpanel">
          {!submissions.length ? <p>Nenhuma submissão ainda. Use <strong>Enviar submissão</strong> quando achar que resolveu.</p>
            : <table className="algo-submissions">
              <thead><tr><th>Quando</th><th>Veredito</th><th>Casos</th><th>Tempo</th><th>Linguagem</th></tr></thead>
              <tbody>{submissions.map((item) => <tr key={item.at} className={item.verdict === "Aceito" ? "is-ok" : "is-bad"}>
                <td>{new Date(item.at).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}</td>
                <td>{item.verdict}{item.failedCase ? ` (caso ${item.failedCase})` : ""}</td>
                <td>{item.passed}/{item.total}</td>
                <td>{item.timeMs} ms</td>
                <td>{practiceLanguageLabels[item.language]}</td>
              </tr>)}</tbody>
            </table>}
        </div>}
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
