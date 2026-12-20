import { useEffect, useRef, useState } from "react";

import { api } from "../api";
import { syncClientStorage, watchLocalStorage } from "../lib/sync";
import type { SyncStatus } from "../types";
import "../styles/sync-indicator.css";

const POLL_MS = 15_000;
const RELOADED_KEY = "forge-sync-reloaded";

const labels: Record<SyncStatus["state"], string> = {
  starting: "Sincronizando…",
  syncing: "Sincronizando…",
  synced: "Sincronizado",
  pending: "Envio pendente",
  offline: "Offline",
  conflict: "Conflito no Git",
  error: "Erro ao sincronizar",
  disabled: "Sincronização desligada",
};

function since(iso: string | null) {
  if (!iso) return "";
  const minutes = Math.round((Date.now() - Date.parse(iso)) / 60_000);
  return minutes < 1 ? "agora" : minutes < 60 ? `há ${minutes} min` : `há ${Math.round(minutes / 60)} h`;
}

/** Selo discreto com o estado da sincronização entre computadores. */
export function SyncIndicator() {
  const [status, setStatus] = useState<SyncStatus | null>(null);
  const [incoming, setIncoming] = useState(false);
  const revision = useRef<number | null>(null);

  useEffect(() => {
    watchLocalStorage();
    let active = true;

    // Dados de outro computador chegaram com a tela aberta: o localStorage já é
    // atualizado, mas a tela só recarrega quando você pedir (não perde rascunhos).
    const receive = async () => {
      await syncClientStorage().catch(() => false);
      if (active) setIncoming(true);
    };

    const poll = async () => {
      try {
        const next = await api.syncStatus();
        if (!active) return;
        if (revision.current !== null && next.revision !== revision.current) await receive();
        revision.current = next.revision;
        setStatus(next);
      } catch {
        // Servidor reiniciando: tenta de novo no próximo ciclo.
      }
    };

    // Na abertura, se o localStorage mudou, recarrega uma vez para as telas lerem os valores novos.
    void syncClientStorage()
      .then((changed) => {
        if (changed && active && !sessionStorage.getItem(RELOADED_KEY)) {
          sessionStorage.setItem(RELOADED_KEY, "1");
          window.location.reload();
        }
      })
      .catch(() => undefined)
      .finally(() => {
        // A trava evita recarregar em laço; some depois que a tela estabiliza.
        setTimeout(() => sessionStorage.removeItem(RELOADED_KEY), 10_000);
      });
    void poll();
    const timer = setInterval(() => void poll(), POLL_MS);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  if (!status) return null;

  if (incoming) {
    return (
      <button type="button" className="sync-indicator sync-indicator--incoming" onClick={() => window.location.reload()}>
        <span className="sync-indicator__dot" aria-hidden="true" />
        Chegaram dados de outro computador · Recarregar
      </button>
    );
  }

  const detail = status.message || (status.lastSyncAt ? `Última sincronização ${since(status.lastSyncAt)}` : "");
  return (
    <button
      type="button"
      className={`sync-indicator sync-indicator--${status.state}`}
      title={detail ? `${labels[status.state]}. ${detail}` : labels[status.state]}
      aria-label={`${labels[status.state]}. ${detail} Clique para sincronizar agora.`}
      onClick={() => {
        setStatus({ ...status, state: "syncing" });
        void api.syncNow().catch(() => undefined);
        setTimeout(() => void api.syncStatus().then(setStatus).catch(() => undefined), 3_000);
      }}
    >
      <span className="sync-indicator__dot" aria-hidden="true" />
      {labels[status.state]}
    </button>
  );
}
