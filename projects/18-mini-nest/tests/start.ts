import { Test } from "@nestjs/testing";
import { adapter, configure } from "../src/app.ts";
import { TICKET_REPOSITORY, type TicketRepository } from "../src/tickets/ticket.repository.ts";
import { TicketsModule } from "../src/tickets/tickets.module.ts";

/** Sobe o app numa porta livre. Com `repository`, troca o de verdade pelo falso. */
export async function start(repository?: Partial<TicketRepository>): Promise<{ url: string; stop(): Promise<void> }> {
  const builder = Test.createTestingModule({ imports: [TicketsModule] });
  if (repository) builder.overrideProvider(TICKET_REPOSITORY).useValue(repository);
  const app = configure((await builder.compile()).createNestApplication(adapter(), { logger: false }));
  await app.listen(0, "127.0.0.1");
  return { url: (await app.getUrl()).replace("[::1]", "127.0.0.1"), stop: () => app.close() };
}
