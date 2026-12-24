/* global __ENV, open */
// A conversa pode ser lenta. O mapa não pode ficar lento por causa dela.
import http from "k6/http";
import { check } from "k6";
import { SharedArray } from "k6/data";

const BASE = __ENV.BASE_URL;
const EVENTO = Number(__ENV.EVENT_ID);
const pessoas = new SharedArray("pessoas", () => JSON.parse(open(__ENV.PESSOAS_ARQUIVO)));
const ritmo = (rate, exec) => ({ executor: "constant-arrival-rate", rate, timeUnit: "1s", duration: __ENV.DURACAO || "1m", preAllocatedVUs: 30, maxVUs: 300, exec });

http.setResponseCallback(http.expectedStatuses({ min: 200, max: 299 }, 429));

export const options = {
  scenarios: { mapa: ritmo(30, "mapa"), conversa: ritmo(Number(__ENV.CONVERSAS || 3), "conversa") },
  thresholds: {
    "http_req_duration{etapa:mapa}": ["p(95)<300"],
    "http_req_duration{etapa:conversa}": ["p(95)<8000"],
    http_req_failed: ["rate<0.01"],
  },
};

export function mapa() {
  const r = http.get(`${BASE}/events/${EVENTO}/seats`, { tags: { etapa: "mapa", name: "/events/:id/seats" } });
  check(r, { "mapa responde 200": (x) => x.status === 200 });
}

export function conversa() {
  const auth = pessoas[Math.floor(Math.random() * pessoas.length)];
  const headers = { "content-type": "application/json", [auth.startsWith("Bearer ") ? "authorization" : "cookie"]: auth };
  const r = http.post(`${BASE}/assistant/messages`, JSON.stringify({ eventId: EVENTO, text: "Quem paga meia-entrada?" }), { headers, tags: { etapa: "conversa" } });
  check(r, { "conversa responde, ou avisa que há limite": (x) => x.status === 200 || x.status === 429 });
}
