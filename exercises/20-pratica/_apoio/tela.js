// Um navegador de mentira para os exercícios de HTML e React. Importe antes do React.
import { afterEach } from "node:test";
import { JSDOM } from "jsdom";

const dom = new JSDOM("<!doctype html><html lang=pt-BR><body></body></html>", { url: "http://localhost/", pretendToBeVisual: true });
for (const name of ["window", "document", "HTMLElement", "HTMLInputElement", "HTMLButtonElement", "HTMLFormElement", "HTMLSelectElement",
  "HTMLTextAreaElement", "Element", "Node", "Event", "CustomEvent", "KeyboardEvent", "MouseEvent", "SubmitEvent", "FormData", "MutationObserver",
  "getComputedStyle", "DocumentFragment", "localStorage", "sessionStorage", "requestAnimationFrame", "cancelAnimationFrame"]) {
  Object.defineProperty(globalThis, name, { value: name === "window" ? dom.window : dom.window[name], configurable: true, writable: true });
}
Object.defineProperty(globalThis, "navigator", { value: dom.window.navigator, configurable: true });
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

/** Abre uma página a partir de um texto HTML e devolve o document. */
export const abrir = (html) => new JSDOM(html, { url: "http://localhost/", runScripts: "outside-only" }).window.document;

afterEach(async () => {
  const { cleanup } = await import("@testing-library/react");
  cleanup();
});
