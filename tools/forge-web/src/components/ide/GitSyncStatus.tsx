import { CloudCheck, CloudOff, CloudUpload, GitBranch, LoaderCircle, RefreshCw, TriangleAlert } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { api } from "../../api";
import type { GitSyncStatus as Status } from "../../types";

const POLL_ACTIVE_MS = 3000;
const POLL_IDLE_MS = 15000;

function timeAgo(iso: string | null) {
  if (!iso) return "nunca";
  const seconds = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  if (seconds < 60) return "agora há pouco";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `há ${minutes} min`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `há ${hours} h`;
  return new Date(iso).toLocaleDateString("pt-BR");
}

function summary(status: Status | null, loadError: string) {
  if (loadError) return { icon: <TriangleAlert />, label: "Git indisponível", tone: "error" };
  if (!status) return { icon: <GitBranch />, label: "Git", tone: "idle" };
  if (!status.enabled) return { icon: <CloudOff />, label: "Sync desligado", tone: "off" };
  if (status.running) return { icon: <LoaderCircle className="git-sync-spin" />, label: "Enviando…", tone: "busy" };
  if (status.pending) return { icon: <CloudUpload />, label: "Aguardando…", tone: "busy" };
  if (status.lastError) return { icon: <TriangleAlert />, label: "Sync falhou", tone: "error" };
  return { icon: <CloudCheck />, label: status.lastRunAt ? "Sincronizado" : "Sync ligado", tone: "ok" };
}

/** Indicador do rodapé: mostra o estado do autosync do Git e permite sincronizar ou desligar. */
export function GitSyncStatus() {
  const [status, setStatus] = useState<Status | null>(null);
  const [loadError, setLoadError] = useState("");
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  const refresh = useCallback(async () => {
    try {
      setStatus(await api.gitSync());
      setLoadError("");
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : String(error));
    }
  }, []);

  const active = Boolean(status?.pending || status?.running || busy);
  useEffect(() => {
    const first = window.setTimeout(() => void refresh(), 0);
    const timer = window.setInterval(() => void refresh(), active || open ? POLL_ACTIVE_MS : POLL_IDLE_MS);
    const onFocus = () => void refresh();
    window.addEventListener("focus", onFocus);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
      window.removeEventListener("focus", onFocus);
    };
  }, [refresh, active, open]);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", outside);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("pointerdown", outside);
      window.removeEventListener("keydown", escape);
    };
  }, [open]);

  async function act(action: () => Promise<Status>) {
    setBusy(true);
    try {
      setStatus(await action());
      setLoadError("");
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : String(error));
    } finally {
      setBusy(false);
    }
  }

  const view = summary(status, loadError);

  return (
    <div className="git-sync" ref={root} data-tone={view.tone}>
      <button
        type="button"
        className="git-sync-trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
        title="Sincronização automática com o Git"
        onClick={() => setOpen((value) => !value)}
      >
        {view.icon}
        <span>{view.label}</span>
      </button>
      {open && (
        <div className="git-sync-panel" role="dialog" aria-label="Sincronização com o Git">
          <header>
            <GitBranch />
            <strong>Sincronização com o Git</strong>
          </header>
          {loadError ? (
            <p className="git-sync-error" role="alert">{loadError}</p>
          ) : status ? (
            <dl>
              <dt>Situação</dt>
              <dd>
                {!status.enabled
                  ? "Desligado"
                  : status.running
                    ? "Enviando agora…"
                    : status.pending
                      ? `Commit em ${Math.round(status.delayMs / 1000)} s sem novas gravações`
                      : (status.lastResult ?? "Aguardando a próxima gravação")}
              </dd>
              {status.pendingReasons.length > 0 && (
                <>
                  <dt>Na fila</dt>
                  <dd>{status.pendingReasons.join(", ")}</dd>
                </>
              )}
              <dt>Última vez</dt>
              <dd>{timeAgo(status.lastRunAt)}</dd>
              {status.lastCommit && (
                <>
                  <dt>Último commit</dt>
                  <dd className="git-sync-commit">{status.lastCommit}</dd>
                </>
              )}
              {status.lastError && (
                <>
                  <dt>Erro</dt>
                  <dd className="git-sync-error">{status.lastError}</dd>
                </>
              )}
            </dl>
          ) : (
            <p>Carregando…</p>
          )}
          <footer>
            <button
              type="button"
              disabled={busy || !status || status.running}
              onClick={() => void act(api.gitSyncNow)}
            >
              <RefreshCw className={busy ? "git-sync-spin" : undefined} />
              {busy ? "Sincronizando…" : "Sincronizar agora"}
            </button>
            <label>
              <input
                type="checkbox"
                checked={Boolean(status?.enabled)}
                disabled={busy || !status}
                onChange={(event) => void act(() => api.setGitSync(event.target.checked))}
              />
              Automático
            </label>
          </footer>
        </div>
      )}
    </div>
  );
}
