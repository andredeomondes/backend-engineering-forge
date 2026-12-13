import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const directory = path.dirname(fileURLToPath(import.meta.url));

const { version } = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8"));

const fonts = fileURLToPath(new URL("../../node_modules/@excalidraw/excalidraw/dist/prod/fonts/", import.meta.url));

const excalidrawFonts = {
  name: "forge-excalidraw-fonts",
  configureServer(server) {
    server.middlewares.use("/excalidraw/fonts", (request, response, next) => {
      const relative = new URL(request.url, "http://localhost").pathname.slice(1);
      if (!/^[\w-]+\/[\w.-]+\.woff2$/.test(relative)) return next();
      try {
        const body = readFileSync(path.join(fonts, relative));
        response.setHeader("Content-Type", "font/woff2");
        response.end(body);
      } catch {
        next();
      }
    });
  },
  generateBundle() {
    for (const file of readdirSync(fonts, { recursive: true }).filter((name) => name.endsWith(".woff2"))) {
      this.emitFile({ type: "asset", fileName: "excalidraw/fonts/" + file.split(path.sep).join("/"),
        source: readFileSync(path.join(fonts, file)) });
    }
  },
};

export default defineConfig({
  define: { __FORGE_VERSION__: JSON.stringify(version) },
  root: path.join(directory, "src"),
  plugins: [react(), tailwindcss(), excalidrawFonts],
  resolve: {
    alias: {
      "@": path.join(directory, "src"),
    },
    dedupe: ["react", "react-dom", "@codemirror/state", "@codemirror/view", "@codemirror/language", "@codemirror/autocomplete", "@codemirror/lint"],
  },
  optimizeDeps: {
    // Pre-bundle the editor together so language and theme extensions share EditorState.
    include: [
      "codemirror", "@codemirror/state", "@codemirror/view", "@codemirror/language",
      "@codemirror/autocomplete", "@codemirror/lint",
      "@codemirror/lang-javascript", "@codemirror/lang-java", "@lezer/highlight",
      "ink-web", "@xterm/xterm",
    ],
  },
  build: {
    outDir: path.join(directory, "dist"),
    emptyOutDir: true,
  },
});
