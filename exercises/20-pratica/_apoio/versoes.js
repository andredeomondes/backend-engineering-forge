// Abre um módulo codificado (ver "versoes.js" nos exercícios de revisão).
import { gunzipSync } from "node:zlib";

export const abrirVersoes = (texto) =>
  import(`data:text/javascript;base64,${gunzipSync(Buffer.from(texto, "base64")).toString("base64")}`);
