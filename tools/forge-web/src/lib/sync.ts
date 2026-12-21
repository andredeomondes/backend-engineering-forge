// Leva o localStorage do Forge para o servidor (e dali para o GitHub) e traz o
// que veio de outro computador. A regra das chaves espelha sync-state.js.
import { api } from "../api";

const BASE_KEY = "forge-sync-client-base";
const DEVICE_LOCAL_KEYS = [/^forge-boot-day/, /^forge-pomodoro/, /^forge-sound-/, /^forge\.books\.zoom$/, /^forge-sync-/];

export function isSyncedClientKey(key: string) {
  return key.startsWith("forge") && !DEVICE_LOCAL_KEYS.some((pattern) => pattern.test(key));
}

const nativeSet = Storage.prototype.setItem;
const nativeRemove = Storage.prototype.removeItem;

function snapshot() {
  const values: Record<string, string> = {};
  for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index);
    if (key && isSyncedClientKey(key)) values[key] = localStorage.getItem(key) ?? "";
  }
  return values;
}

function readBase(): Record<string, string> | null {
  try {
    return JSON.parse(localStorage.getItem(BASE_KEY) ?? "null");
  } catch {
    return null;
  }
}

let inFlight: Promise<boolean> | null = null;

/** Mescla localStorage ⇄ servidor. Devolve true quando chegaram valores de outro computador. */
export function syncClientStorage(): Promise<boolean> {
  inFlight ??= (async () => {
    try {
      const local = snapshot();
      const { values } = await api.syncClientState({ base: readBase(), local });
      let changed = false;
      // Chave gravada enquanto a requisição viajava: o valor novo fica e sobe na próxima rodada.
      const untouched = (key: string) => localStorage.getItem(key) === (local[key] ?? null);
      for (const [key, value] of Object.entries(values)) {
        if (local[key] !== value && untouched(key)) {
          nativeSet.call(localStorage, key, value);
          changed = true;
        }
      }
      for (const key of Object.keys(local)) {
        if (!(key in values) && untouched(key)) {
          nativeRemove.call(localStorage, key);
          changed = true;
        }
      }
      nativeSet.call(localStorage, BASE_KEY, JSON.stringify(values));
      return changed;
    } finally {
      inFlight = null;
    }
  })();
  return inFlight;
}

let pending: ReturnType<typeof setTimeout> | undefined;
let watching = false;

/** Toda gravação do app no localStorage agenda um envio, sem mexer nas telas. */
export function watchLocalStorage() {
  if (watching) return;
  watching = true;
  const schedule = (storage: Storage, key: string) => {
    if (storage !== localStorage || !isSyncedClientKey(key)) return;
    clearTimeout(pending);
    pending = setTimeout(() => void syncClientStorage().catch(() => undefined), 2_000);
  };
  Storage.prototype.setItem = function setItem(key: string, value: string) {
    nativeSet.call(this, key, value);
    schedule(this, key);
  };
  Storage.prototype.removeItem = function removeItem(key: string) {
    nativeRemove.call(this, key);
    schedule(this, key);
  };
}
