// O app desktop recebe tudo por JSON e a CSP só aceita imagens "data:". Por isso as imagens
// locais do Markdown viram data URI aqui, na leitura.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { WORKSPACE_ROOT } from "./paths.js";

const types = { ".svg": "image/svg+xml", ".png": "image/png" };
const ALLOWED = path.join(WORKSPACE_ROOT, "docs", "telas") + path.sep;

export function inlineImages(markdown, directory) {
  return markdown.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (whole, alt, target) => {
    const file = path.resolve(directory, target);
    const type = types[path.extname(file).toLowerCase()];
    if (!type || !file.startsWith(ALLOWED) || !existsSync(file)) return whole;
    return `![${alt}](data:${type};base64,${readFileSync(file).toString("base64")})`;
  });
}
