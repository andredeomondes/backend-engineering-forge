import assert from "node:assert/strict";
import test from "node:test";
import { fleetState, planViolations, type FleetEvent } from "./frota.ts";

const events: FleetEvent[] = [
  { id: "e1", vehicle: "v1", type: "position", at: 100, lat: -12.97, lng: -38.5 },
  { id: "e2", vehicle: "v1", type: "position", at: 200, lat: -12.98, lng: -38.51 },
  { id: "e3", vehicle: "v1", type: "delivered", at: 150, stop: "b" },
  { id: "e4", vehicle: "v2", type: "delivered", at: 160, stop: "a" },
  { id: "e5", vehicle: "v1", type: "delivered", at: 90, stop: "a" },
  { id: "e6", vehicle: "v1", type: "position", at: 200, lat: -12.99, lng: -38.52 },
];

test("usa a hora em que aconteceu, não a de chegada", () => {
  assert.deepEqual(fleetState(events), {
    v1: { position: { lat: -12.99, lng: -38.52, at: 200 }, delivered: ["a", "b"] },
    v2: { position: null, delivered: ["a"] },
  });
});

test("embaralhar e repetir não muda o estado final", () => {
  const expected = JSON.stringify(fleetState(events));
  for (let i = 0; i < events.length; i += 1) {
    const shuffled = [...events.slice(i), ...events.slice(0, i).reverse(), events[i], events[0]];
    assert.equal(JSON.stringify(fleetState(shuffled)), expected);
  }
});

const stops = [{ id: "a", load: 4, from: 480, to: 600 }, { id: "b", load: 5, from: 540, to: 720 }];

test("plano válido não tem violações, e o limite do horário vale", () => {
  assert.deepEqual(planViolations([{ stop: "a", arrive: 480 }, { stop: "b", arrive: 720 }], stops, 9), []);
});

test("aponta tudo o que está errado, não só o primeiro erro", () => {
  assert.deepEqual(planViolations([{ stop: "a", arrive: 601 }, { stop: "a", arrive: 610 }, { stop: "x", arrive: 620 }], stops, 3), ["capacidade", "desconhecido:x", "faltou:b", "fora_do_horario:a", "repetido:a"]);
  assert.deepEqual(planViolations([], stops, 9), ["faltou:a", "faltou:b"]);
});
