import { NestFactory } from "@nestjs/core";
import { adapter, configure } from "./app.ts";
import { TicketsModule } from "./tickets/tickets.module.ts";

const port = Number(process.env.PORT ?? 3000);
const app = configure(await NestFactory.create(TicketsModule, adapter()));
await app.listen(port);
console.log(`Balcão Nest em http://localhost:${port}`);
