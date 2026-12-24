import assert from "node:assert/strict";
import test from "node:test";

import { celula, guardarImagem, ipPublico, urlPermitida } from "./exercicio.ts";

const HOST = "image.tmdb.org";
const abrir = (url: string, ips: string[] = ["8.8.8.8"]) => urlPermitida(url, [HOST], async () => ips);

test("endereço interno não passa", () => {
  const internos = ["0.0.0.0", "10.1.2.3", "100.64.0.1", "127.0.0.1", "169.254.169.254", "172.31.0.1", "192.168.0.10", "::", "::1", "fd00::1", "fe80::1", "::ffff:127.0.0.1", "::ffff:7f00:1", "texto", ""];
  assert.deepEqual(internos.filter(ipPublico), []);
  assert.deepEqual(["8.8.8.8", "172.32.0.1", "100.128.0.1", "2606:4700::1111"].map(ipPublico), [true, true, true, true]);
});
test("só https, só o host da lista", async () => {
  assert.equal(await abrir(`https://${HOST}/p/a.jpg`), `https://${HOST}/p/a.jpg`);
  for (const url of [`http://${HOST}/a`, "file:///etc/passwd", `https://${HOST}.mal.com/a`, `https://mal.com/${HOST}`, `https://${HOST}@mal.com/a`, `https://ana:1@${HOST}/a`, `https://${HOST}:8443/a`, "https://2130706433/", "sem url"])
    assert.equal(await abrir(url), null, url);
});
test("host certo que aponta para dentro também cai", async () => {
  assert.equal(await abrir(`https://${HOST}/a`, ["8.8.8.8", "169.254.169.254"]), null);
  assert.equal(await abrir(`https://${HOST}/a`, []), null);
  assert.equal(await urlPermitida(`https://${HOST}/a`, [HOST], async () => { throw new Error("DNS fora"); }), null);
});
test("o tipo vem dos bytes, e o nome é sorteado", () => {
  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2]);
  const a = guardarImagem(png, 100);
  const b = guardarImagem(png, 100);
  assert.equal(a?.tipo, "image/png");
  assert.match(a!.chave, /^[\w-]{16,}\.png$/);
  assert.notEqual(a!.chave, b!.chave);
  assert.match(guardarImagem(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]), 100)!.chave, /\.jpg$/);
  const svg = new TextEncoder().encode("<svg onload=alert(1)>");
  assert.deepEqual([guardarImagem(svg, 100), guardarImagem(new Uint8Array(), 100), guardarImagem(png, 9), guardarImagem(png.slice(0, 4), 100)], [null, null, null, null]);
});
test("a planilha exportada não executa nada", () => {
  assert.deepEqual(["=HYPERLINK(1)", "+1", "-1", "@SOMA", "\t=1", "\r=1"].map(celula), ["'=HYPERLINK(1)", "'+1", "'-1", "'@SOMA", "'\t=1", "'\r=1"]);
  assert.deepEqual(["Ana", "a=1", ""].map(celula), ["Ana", "a=1", ""]);
});
