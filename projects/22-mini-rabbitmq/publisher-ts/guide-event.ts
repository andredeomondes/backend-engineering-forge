export type GuideEvent = { eventId: string; type: "guide.updated" | "guide.removed"; guideId: string; version: number; occurredAt: string };

/** Confere o contrato antes de publicar. Lança erro com o nome do campo errado. */
export function checkGuideEvent(input: unknown): GuideEvent {
  throw new Error("Escreva esta parte");
}
