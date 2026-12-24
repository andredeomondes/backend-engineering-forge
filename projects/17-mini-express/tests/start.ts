import type { AddressInfo } from "node:net";
import { createApp } from "../src/app.ts";

/** Sobe o app numa porta livre. O Balcão Nest tem o próprio start.ts, e o contrato é o mesmo. */
export async function start(): Promise<{ url: string; stop(): Promise<void> }> {
  const server = createApp().listen(0, "127.0.0.1");
  await new Promise((done) => server.once("listening", done));
  return {
    url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`,
    stop: async () => { server.closeAllConnections(); await new Promise((done) => server.close(done)); },
  };
}
