import assert from "node:assert/strict";
import test from "node:test";
import "reflect-metadata";
import { Inject, Injectable, NotFoundException } from "@nestjs/common";

import { TICKETS, NOTIFIER, verificar } from "./exercicio.ts";

@Injectable()
class Certa {
  constructor(@Inject(TICKETS) protected tickets: any, @Inject(NOTIFIER) protected notifier: any) {}
  async close(id: number) {
    const ticket = await this.tickets.find(id);
    if (!ticket) throw new NotFoundException();
    await this.tickets.save({ ...ticket, status: "closed" });
    await this.notifier.closed(ticket);
  }
}
@Injectable()
class AvisaAntes extends Certa {
  async close(id: number) {
    const ticket = await this.tickets.find(id);
    if (!ticket) throw new NotFoundException();
    await this.notifier.closed(ticket);
    await this.tickets.save({ ...ticket, status: "closed" });
  }
}
@Injectable()
class NaoMudaStatus extends Certa {
  async close(id: number) {
    const ticket = await this.tickets.find(id);
    if (!ticket) throw new NotFoundException();
    await this.tickets.save(ticket);
    await this.notifier.closed(ticket);
  }
}
@Injectable()
class IgnoraAusente extends Certa {
  async close(id: number) {
    const ticket = await this.tickets.find(id);
    if (ticket) await super.close(id);
  }
}

for (const [nome, Errada] of [["avisa antes de gravar", AvisaAntes], ["grava sem mudar o status", NaoMudaStatus], ["fica quieto se não existe", IgnoraAusente]] as const) {
  test(`seu teste percebe a versão que ${nome}`, async () => {
    await verificar(Certa as any);
    await assert.rejects(async () => verificar(Errada as any), "o defeito passou despercebido");
  });
}
