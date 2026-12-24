/* global __ENV, __VU, open */
// 200 pessoas, 50 lugares. Passa só se saírem exatamente 50 ingressos.
import http from "k6/http";
import { check, sleep } from "k6";
import { Counter, Gauge } from "k6/metrics";
import { SharedArray } from "k6/data";

const BASE = __ENV.BASE_URL;
const LUGARES = 50;
const PESSOAS = Number(__ENV.PESSOAS || 200);
const pessoas = new SharedArray("pessoas", () => JSON.parse(open(__ENV.PESSOAS_ARQUIVO)));

const ingressos = new Counter("ingressos");
const vendidos = new Gauge("lugares_vendidos");
const disputas = new Counter("lugar_ja_tomado");

// Perder a cadeira é resposta certa, e não falha do servidor.
http.setResponseCallback(http.expectedStatuses({ min: 200, max: 299 }, 409));

export const options = {
  scenarios: { disputa: { executor: "per-vu-iterations", vus: PESSOAS, iterations: 1, maxDuration: "2m" } },
  thresholds: {
    ingressos: [`count==${LUGARES}`],
    lugares_vendidos: [`value==${LUGARES}`],
    checks: ["rate==1"],
    http_req_failed: ["rate<0.01"],
    "http_req_duration{etapa:segurar}": ["p(95)<500"],
  },
};

export const entrar = (auth, etapa) => ({
  headers: { "content-type": "application/json", [auth.startsWith("Bearer ") ? "authorization" : "cookie"]: auth },
  tags: { etapa },
});

export function setup() {
  if (pessoas.length < PESSOAS) throw new Error(`faltam pessoas no arquivo: ${pessoas.length} de ${PESSOAS}`);
  const dono = entrar(__ENV.AUTH_ORGANIZER, "preparar");
  const corpo = { title: "Teste de carga", startsAt: new Date(Date.now() + 86400000).toISOString(), rows: 5, seatsPerRow: LUGARES / 5 };
  const criado = http.post(`${BASE}/events`, JSON.stringify(corpo), dono);
  if (criado.status !== 201) throw new Error(`POST /events respondeu ${criado.status}`);
  http.post(`${BASE}/events/${criado.json("id")}/publish`, null, dono);
  return { evento: criado.json("id") };
}

export default function ({ evento }) {
  const eu = pessoas[__VU - 1];
  for (let tentativa = 0; tentativa < 60; tentativa++) {
    const mapa = http.get(`${BASE}/events/${evento}/seats`, { tags: { etapa: "mapa", name: "/events/:id/seats" } }).json();
    if (mapa.every((lugar) => lugar.status === "sold")) return;
    const livres = mapa.filter((lugar) => lugar.status === "free");
    if (!livres.length) { sleep(0.3); continue; }
    const lugar = livres[Math.floor(Math.random() * livres.length)];
    const reserva = http.post(`${BASE}/events/${evento}/holds`, JSON.stringify({ seatIds: [lugar.id] }), entrar(eu, "segurar"));
    if (reserva.status === 409) { disputas.add(1); continue; }
    if (!check(reserva, { "segurar responde 201 ou 409": (r) => r.status === 201 })) return;
    const params = entrar(eu, "confirmar");
    params.tags.name = "/holds/:id/confirm";
    const compra = http.post(`${BASE}/holds/${reserva.json("id")}/confirm`, null, params);
    if (check(compra, { "quem segurou consegue confirmar": (r) => r.status === 201 })) ingressos.add(compra.json("tickets").length);
    return;
  }
}

export function teardown({ evento }) {
  vendidos.add(http.get(`${BASE}/events/${evento}/sales`, entrar(__ENV.AUTH_ORGANIZER, "conferir")).json("sold"));
}
