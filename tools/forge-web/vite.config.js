import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const directory = path.dirname(fileURLToPath(import.meta.url));

const { version } = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8"));

export default defineConfig({
  define: { __FORGE_VERSION__: JSON.stringify(version) },
  root: path.join(directory, "src"),
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.join(directory, "src"),
    },
    dedupe: ["react", "react-dom", "@codemirror/state", "@codemirror/view", "@codemirror/language"],
  },
  optimizeDeps: {
    // Pre-bundle the editor together so language and theme extensions share EditorState.
    include: [
      "codemirror", "@codemirror/state", "@codemirror/view", "@codemirror/language",
      "@codemirror/lang-javascript", "@codemirror/lang-java", "@lezer/highlight",
      "ink-web", "@xterm/xterm",
    ],
  },
  build: {
    outDir: path.join(directory, "dist"),
    emptyOutDir: true,
  },
});
