const motionKey = "forge-motion-v1";

/** Animações do app: ligadas por padrão. O pedido de menos movimento do Windows vale sempre, pelo CSS. */
export function readMotion() {
  try { return localStorage.getItem(motionKey) !== "off"; } catch { return true; }
}

export function applyMotion(on: boolean) {
  document.documentElement.dataset.motion = on ? "on" : "off";
  try { localStorage.setItem(motionKey, on ? "on" : "off"); } catch { /* sem armazenamento: vale só agora */ }
}
