import { createServer, type IncomingMessage } from "node:http";
import { handleTicketRequest, type Ticket } from "./exercises.ts";

const origin = "http://127.0.0.1:4325";
const tickets: Ticket[] = [];
const maxBodyBytes = 16 * 1024;

async function readBody(request: IncomingMessage) {
  let bytes = 0;
  const chunks: Buffer[] = [];
  for await (const chunk of request) {
    bytes += chunk.length;
    if (bytes <= maxBodyBytes) chunks.push(chunk);
  }
  return bytes > maxBodyBytes ? null : Buffer.concat(chunks).toString("utf8");
}

createServer(async (incoming, outgoing) => {
  try {
    const body = incoming.method === "POST" ? await readBody(incoming) : undefined;
    const url = new URL(incoming.url ?? "/", origin);
    const request = body === null
      ? null
      : new Request(url, { method: incoming.method, body });
    const result = request
      ? await handleTicketRequest(request, tickets)
      : Response.json({ error: "payload_too_large" }, { status: 413 });
    const payload = await result.text();
    outgoing.writeHead(result.status, Object.fromEntries(result.headers));
    outgoing.end(payload);
  } catch (error) {
    console.error(error);
    outgoing.writeHead(500, { "content-type": "application/json" });
    outgoing.end(JSON.stringify({ error: "internal_error" }));
  }
}).listen(4325, "127.0.0.1", () => console.log(`TicketAtlas em ${origin}/tickets`));
