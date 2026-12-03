import { lazy, Suspense, useState } from "react";

import { api } from "../api";
import type { AlgorithmRun } from "../types";
import { CodePad } from "./unit/CodePad";
import { TerminalHeader } from "./unit/ExerciseWorkbench";

const InkConsole = lazy(async () => ({ default: (await import("./unit/InkConsole")).InkConsole }));

const template = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        // Escreva sua tentativa aqui.
    }
}
`;

export function AlgorithmWorkbench({ practiceId }: { practiceId: string }) {
  const key = `forge-algorithm-draft-v1:${practiceId}`;
  const [code, setCode] = useState(() => {
    try { return localStorage.getItem(key) ?? template; } catch { return template; }
  });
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
      setResult(await api.runAlgorithm(practiceId, code));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Não foi possível executar.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="forge-terminal" aria-labelledby="algorithm-terminal-title">
      <TerminalHeader id="algorithm-terminal-title" label="Terminal de algoritmos" filename="Main.java" />
      <CodePad filename="Main.java" initial={code} busy={busy} onChange={change} onRun={() => void run()} />
      <div className="forge-terminal-controls">
        <button className="unit-btn is-primary" type="button" disabled={busy} onClick={() => void run()}>
          {busy ? "Executando…" : "Rodar casos de teste"}
        </button>
        <p className="terminal-keys">Execute com <kbd>Ctrl</kbd> + <kbd>Enter</kbd>. O rascunho fica neste navegador.</p>
      </div>
      <Suspense fallback={<p className="terminal-message" role="status">Carregando console…</p>}>
        <InkConsole busy={busy} label="java Main"
          output={error || result?.compileError || (result && result.cases.map((item, index) =>
            `Caso ${index + 1} · ${item.passed ? "passou" : "falhou"}`).join("\n"))}
          onRun={() => void run()} onClear={() => { setResult(undefined); setError(""); }} />
      </Suspense>
      {error ? <p className="terminal-message" role="alert">{error}</p> : null}
      {result?.compileError ? <div className="terminal-message" role="alert"><strong>Erro de compilação</strong><pre>{result.compileError}</pre></div> : null}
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
