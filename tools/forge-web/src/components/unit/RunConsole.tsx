import type { CodeRun, RunLanguage } from "../../types";
import "./run-console.css";

/** Linguagem executável a partir do nome do arquivo, ou null. */
export function runLanguageOf(filename: string): RunLanguage | null {
  if (/\.(?:cpp|cc|cxx|hpp)$/i.test(filename)) return "cpp";
  if (/\.[ch]$/i.test(filename)) return "c";
  if (/\.py$/i.test(filename)) return "python";
  if (/\.java$/i.test(filename)) return "java";
  if (/\.(?:[cm]?js)$/i.test(filename)) return "javascript";
  if (/\.(?:[cm]?ts)$/i.test(filename)) return "typescript";
  return null;
}

type Props = {
  stdin: string;
  onStdin: (value: string) => void;
  busy: boolean;
  disabled: boolean;
  result?: CodeRun;
  error: string;
  onRun: () => void;
  onClear: () => void;
};

export function RunConsole({ stdin, onStdin, busy, disabled, result, error, onRun, onClear }: Props) {
  const empty = result && !result.compileError && !result.stdout && !result.stderr;
  return (
    <section className="code-console" aria-label="Console de execução">
      <div className="code-console-input">
        <label htmlFor="code-console-stdin">Entrada (stdin)</label>
        <textarea id="code-console-stdin" value={stdin} spellCheck={false} rows={3}
          placeholder="Digite a entrada do programa, se houver."
          onChange={(event) => onStdin(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.ctrlKey || event.metaKey) && event.shiftKey) {
              event.preventDefault();
              onRun();
            }
          }} />
      </div>
      <div className="code-console-actions">
        <button type="button" className="unit-btn is-primary" disabled={busy || disabled} onClick={onRun}
          aria-keyshortcuts="Control+Shift+Enter" title="Ctrl + Shift + Enter">
          {busy ? "Executando…" : "▶ Executar"}
        </button>
        {(result || error) && <button type="button" className="unit-btn" disabled={busy} onClick={onClear}>Limpar console</button>}
        <span className="code-console-hint">Ctrl + Shift + Enter executa. console.log, print, cout e cerr aparecem aqui.</span>
      </div>
      {(result || error) && <div className="code-console-output" role="log" aria-live="polite">
        {error && <pre className="is-error">{error}</pre>}
        {result?.compileError && <><strong>Erro de compilação</strong><pre className="is-error">{result.compileError}</pre></>}
        {result && !result.compileError && <>
          {result.stdout && <pre>{result.stdout}</pre>}
          {result.stderr && <pre className="is-stderr">{result.stderr}</pre>}
          {empty && <pre className="is-muted">(sem saída)</pre>}
          <p className="code-console-meta">
            {result.timedOut ? "Tempo limite excedido" : `Código de saída ${result.exitCode ?? "-"}`} · {result.timeMs} ms
          </p>
        </>}
      </div>}
    </section>
  );
}
