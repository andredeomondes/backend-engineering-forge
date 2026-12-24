/* global __ENV */
// Pessoas olhando a lista e o mapa. TIPO escolhe a forma da carga.
import http from "k6/http";
import { check } from "k6";

const BASE = __ENV.BASE_URL;
const EVENTO = __ENV.EVENT_ID;
const TIPO = __ENV.TIPO || "fumaca";
const RITMO = Number(__ENV.RITMO || 50); // visitas por segundo no dia normal

const formas = {
  fumaca: [[5, "20s"]], // confere se o roteiro funciona
  carga: [[RITMO, "1m"], [RITMO, "3m"], [0, "30s"]], // o dia normal
  pico: [[RITMO, "30s"], [RITMO * 4, "10s"], [RITMO * 4, "1m"], [RITMO, "10s"], [RITMO, "1m"]], // abriu a venda
  resistencia: [[RITMO, "1m"], [RITMO, "1h"]], // vazamento de memória e de conexão
  limite: [1, 2, 4, 8, 16].flatMap((vezes) => [[RITMO * vezes, "20s"], [RITMO * vezes, "1m"]]), // sobe até quebrar
};
if (!formas[TIPO]) throw new Error(`TIPO precisa ser um de: ${Object.keys(formas).join(", ")}`);
const parar = TIPO === "limite";
const regra = (threshold) => [{ threshold, abortOnFail: parar, delayAbortEval: "20s" }];

export const options = {
  scenarios: {
    visitas: {
      executor: "ramping-arrival-rate", startRate: 1, timeUnit: "1s", preAllocatedVUs: 50, maxVUs: 1000,
      stages: formas[TIPO].map(([target, duration]) => ({ target, duration })),
    },
  },
  thresholds: {
    http_req_failed: regra("rate<0.01"),
    "http_req_duration{etapa:mapa}": regra("p(95)<300"),
    "http_req_duration{etapa:lista}": regra("p(95)<300"),
    dropped_iterations: regra("count<10"),
  },
};

export default function () {
  const [lista, mapa] = http.batch([
    ["GET", `${BASE}/events`, null, { tags: { etapa: "lista" } }],
    ["GET", `${BASE}/events/${EVENTO}/seats`, null, { tags: { etapa: "mapa", name: "/events/:id/seats" } }],
  ]);
  check(lista, { "lista responde 200": (r) => r.status === 200 });
  check(mapa, { "mapa responde 200": (r) => r.status === 200 });
}
