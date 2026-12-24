import assert from "node:assert/strict";
import test from "node:test";
import { setTimeout as esperar } from "node:timers/promises";

import {
  carregarPainel, comPrazo, comReserva, enviarEmOrdem, lerConfig, previsao, salvarPedido, somarSemTravar,
} from "./diagnostico.js";

test("1 · js-18 · callback chamado uma vez, com erro primeiro", () => {
  const chamadas = [];
  lerConfig((cb) => cb(null, '{"porta":3000}'), (...args) => chamadas.push(args));
  assert.equal(chamadas.length, 1);
  assert.equal(chamadas[0][0], null);
  assert.deepEqual(chamadas[0][1], { porta: 3000 });

  const falha = new Error("sem permissão");
  const erros = [];
  lerConfig((cb) => cb(falha), (erro) => erros.push(erro));
  lerConfig((cb) => cb(null, "{porta"), (erro) => erros.push(erro));
  assert.equal(erros.length, 2);
  assert.equal(erros[0], falha);
  assert.ok(erros[1] instanceof SyntaxError);

  let vezes = 0;
  assert.throws(() => lerConfig((cb) => cb(null, "{}"), () => { vezes += 1; throw new Error("erro de quem chamou"); }), /erro de quem chamou/);
  assert.equal(vezes, 1);
});

test("2 · js-19 · reserva só quando a principal falha", async () => {
  let usouReserva = 0;
  const reserva = () => { usouReserva += 1; return Promise.resolve("reserva"); };
  assert.equal(await comReserva(() => Promise.resolve("ok"), reserva), "ok");
  assert.equal(usouReserva, 0);
  assert.equal(await comReserva(() => Promise.reject(new Error("x")), reserva), "reserva");
  assert.equal(await comReserva(() => { throw new Error("na hora"); }, reserva), "reserva");
  await assert.rejects(comReserva(() => Promise.reject(new Error("a")), () => Promise.reject(new Error("b"))), /^Error: b$/);
});

test("3 · js-20 · um por vez, e para no primeiro erro", async () => {
  let abertos = 0;
  const iniciados = [];
  const falha = new Error("recusado");
  const enviar = async (item) => {
    iniciados.push(item);
    abertos += 1;
    assert.equal(abertos, 1, "dois envios ao mesmo tempo");
    await esperar(2);
    abertos -= 1;
    if (item === "c") throw falha;
    return `recibo-${item}`;
  };
  assert.deepEqual(await enviarEmOrdem(["a", "b"], enviar), ["recibo-a", "recibo-b"]);
  iniciados.length = 0;
  await assert.rejects(enviarEmOrdem(["a", "b", "c", "d"], enviar), (erro) => {
    assert.equal(erro, falha);
    assert.equal(erro.enviados, 2);
    return true;
  });
  assert.deepEqual(iniciados, ["a", "b", "c"]);
});

test("4 · js-21 · tudo ao mesmo tempo, com falhas separadas", async () => {
  const iniciadas = [];
  const fonte = (nome, acao) => async () => { iniciadas.push(nome); await esperar(5); return acao(); };
  const promessa = carregarPainel({
    chamados: fonte("chamados", () => 7),
    equipe: fonte("equipe", () => { throw new Error("fora do ar"); }),
    guias: fonte("guias", () => 3),
  });
  await Promise.resolve();
  assert.deepEqual(iniciadas, ["chamados", "equipe", "guias"], "as fontes não começaram juntas");
  assert.deepEqual(await promessa, { dados: { chamados: 7, guias: 3 }, falhas: { equipe: "fora do ar" } });
});

test("5 · js-21 · prazo sem temporizador esquecido", async () => {
  const ligados = () => process.getActiveResourcesInfo().filter((tipo) => tipo === "Timeout").length;
  const antes = ligados();
  assert.equal(await comPrazo(async () => "rápida", 60_000), "rápida");
  assert.equal(ligados(), antes, "o temporizador continuou ligado");
  await assert.rejects(comPrazo(async () => { throw new Error("falhou antes"); }, 60_000), /falhou antes/);
  assert.equal(ligados(), antes, "o temporizador continuou ligado depois do erro");
  await assert.rejects(comPrazo(() => esperar(40), 5), /Prazo esgotado/);
});

test("6 · js-22 · fecha sempre e preserva a causa", async () => {
  let fechadas = 0;
  const original = new Error("chave duplicada");
  const banco = (salvar) => ({ abrir: async () => ({ salvar, fechar: async () => { await esperar(1); fechadas += 1; } }) });
  assert.equal(await salvarPedido({ total: 10 }, banco(async (pedido) => pedido.total + 1)), 11);
  assert.equal(fechadas, 1);
  await assert.rejects(salvarPedido({}, banco(async () => { throw original; })), (erro) => {
    assert.equal(erro.message, "Falha ao salvar pedido");
    assert.equal(erro.cause, original);
    return true;
  });
  assert.equal(fechadas, 2);
});

test("7 · js-23 · previsão da ordem", async () => {
  const real = [];
  const registrar = (letra) => real.push(letra);
  registrar("A");
  setTimeout(() => registrar("B"), 0);
  Promise.resolve().then(() => {
    registrar("C");
    queueMicrotask(() => registrar("D"));
  }).then(() => registrar("E"));
  (async () => {
    registrar("F");
    await null;
    registrar("G");
  })();
  registrar("H");
  await esperar(10);
  // A mensagem não mostra a ordem certa: explique o motivo antes de tentar de novo.
  assert.ok(previsao.join("") === real.join(""), "a previsão não corresponde à execução");
});

test("8 · js-23 · trabalho longo cede a vez", async () => {
  let eventos = 0;
  let rodando = true;
  const outroTrabalho = () => { if (rodando) { eventos += 1; setImmediate(outroTrabalho); } };
  setImmediate(outroTrabalho);
  try {
    const numeros = Array.from({ length: 1000 }, (_, i) => i);
    assert.equal(await somarSemTravar(numeros, 100), 499_500);
    assert.ok(eventos >= 5, `o event loop só atendeu ${eventos} evento(s)`);
    assert.equal(await somarSemTravar([], 10), 0);
  } finally {
    rodando = false;
  }
});
