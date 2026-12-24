import net from "node:net";

/** Servidor que responde "OK <LINHA>" para cada linha recebida. */
export function criarServidor() {
  return net.createServer((conexao) => {
// Trate os eventos da conexão aqui.
  });
}
