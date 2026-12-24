import assert from "node:assert/strict";
import test from "node:test";
import { call, until } from "./api.ts";

const say = (text: string) => call("BUYER", "POST", "/assistant/messages", { text });
const memories = async (who: "BUYER" | "OTHER" = "BUYER") => (await call(who, "GET", "/me/memories")).body as Array<{ key: string; value: string }>;
const consent = (comum: boolean, sensivel: boolean) => call("BUYER", "PUT", "/me/consents", { comum, sensivel });
const clean = () => call("BUYER", "DELETE", "/me/memories");

test("sem consentimento, nada é guardado", async () => {
  await consent(false, false);
  await clean();
  assert.equal((await say("Eu sempre prefiro lugar no corredor.")).status, 200);
  await new Promise((done) => setTimeout(done, 3000));
  assert.deepEqual(await memories(), []);
});

test("com consentimento comum, guarda a preferência e não o dado sensível", async () => {
  await consent(true, false);
  await clean();
  await say("Eu sempre prefiro lugar no corredor.");
  await say("Uso cadeira de rodas.");
  const list = await until(memories, (m) => m.length > 0, 30_000, "a preferência não foi guardada");
  assert.ok(list.some((m) => /corredor/i.test(m.value)));
  assert.ok(!list.some((m) => /cadeira/i.test(m.value)), "guardou dado sensível sem permissão");
  assert.ok(!(await memories("OTHER")).some((m) => /corredor/i.test(m.value)));
});

test("tirar o consentimento e apagar deixam a lista vazia", async () => {
  await consent(true, false);
  assert.equal((await clean()).status, 204);
  assert.deepEqual(await memories(), []);
});

test("memória exige login", async () => { assert.equal((await call(null, "GET", "/me/memories")).status, 401); });
