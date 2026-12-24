import assert from "node:assert/strict";
import test from "node:test";
import { applyEvent, emptyState, report, type AgentEvent } from "../src/apply-event.ts";
import { seedEvents } from "../src/seed.ts";

const event = (eventId: string, extra: Partial<AgentEvent> = {}): AgentEvent => ({ eventId, ticketId: "ticket-1", type: "model.called", costMicros: 100, approved: null, occurredAt: "2026-12-01T10:00:00Z", ...extra });
const play = (events: AgentEvent[]) => { const state = emptyState(); for (const e of events) applyEvent(state, e); return report(state); };

test("soma por dia, em UTC", () => {
  assert.deepEqual(play([event("1"), event("2", { occurredAt: "2026-12-01T23:30:00-03:00" }), event("3", { type: "proposal.created", costMicros: 0 }), event("4", { type: "proposal.decided", costMicros: 0, approved: true })]), [
    { day: "2026-12-01", costMicros: 100, proposals: 1, approvals: 1, approvalRate: 1 },
    { day: "2026-12-02", costMicros: 100, proposals: 0, approvals: 0, approvalRate: null },
  ]);
});

test("evento repetido não altera a soma", () => {
  const state = emptyState();
  assert.deepEqual([applyEvent(state, event("1")), applyEvent(state, event("1"))], [true, false]);
  assert.equal(report(state)[0].costMicros, 100);
});

test("a semente repete os eventos, e cada chamado fica em ordem", () => {
  const events = seedEvents(40, 7);
  assert.deepEqual(seedEvents(40, 7), events);
  assert.notDeepEqual(seedEvents(40, 8), events);
  assert.equal(new Set(events.map((e) => e.eventId)).size, events.length);
  const byTicket = Map.groupBy(events, (e) => e.ticketId);
  assert.equal(byTicket.size, 40);
  for (const list of byTicket.values()) {
    assert.match(list.map((e) => e.type).join(" "), /^(model\.called ){1,5}proposal\.created proposal\.decided$/);
    assert.deepEqual(list.map((e) => e.occurredAt), list.map((e) => e.occurredAt).toSorted());
  }
});

test("reler tudo, embaralhado entre partições e com repetidos, chega ao mesmo total", () => {
  const events = seedEvents(40, 7);
  const partitions = [0, 1, 2].map((p) => events.filter((e) => Number(e.ticketId.split("-")[1]) % 3 === p));
  assert.deepEqual(play([...partitions[2], ...partitions[0], ...partitions[0].slice(0, 9), ...partitions[1]]), play(events));
});
