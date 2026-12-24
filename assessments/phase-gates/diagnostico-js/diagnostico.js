/* eslint-disable no-unused-vars */
// Diagnóstico de JavaScript assíncrono. 60 minutos, sem IA e sem abrir as unidades.
// Rode: node --test assessments/phase-gates/diagnostico-js/diagnostico.test.js

/**
 * 1 · js-18 · callbacks
 * `ler(callback)` chama `callback(erro, texto)`. Converta o texto de JSON e chame
 * `callback(erro, config)` exatamente uma vez, inclusive se o JSON for inválido.
 * Se o próprio `callback` lançar um erro, ele não pode ser chamado de novo.
 */
export function lerConfig(ler, callback) {
  throw new Error("Não implementado");
}

/**
 * 2 · js-19 · promises (sem async/await)
 * Devolva o resultado de `principal()`. Se falhar, use `reserva()`.
 * Uma função que lança na hora conta como falha. Se as duas falharem, vale o erro da reserva.
 */
export function comReserva(principal, reserva) {
  throw new Error("Não implementado");
}

/**
 * 3 · js-20 · async/await
 * Envie um item por vez, na ordem. Devolva a lista de recibos.
 * No primeiro erro, pare e lance esse mesmo erro com a propriedade `enviados`
 * (quantos deram certo).
 */
export async function enviarEmOrdem(itens, enviar) {
  throw new Error("Não implementado");
}

/**
 * 4 · js-21 · combinadores
 * `fontes` é um objeto { nome: funçãoAssíncrona }. Inicie todas ao mesmo tempo e devolva
 * { dados: { nome: valor }, falhas: { nome: mensagem } }. Uma falha não derruba as outras.
 */
export async function carregarPainel(fontes) {
  throw new Error("Não implementado");
}

/**
 * 5 · js-21 · combinadores
 * Devolva o resultado de `tarefa()`. Se passar de `ms`, rejeite com Error("Prazo esgotado").
 * Não deixe nenhum temporizador ligado depois que a tarefa terminar.
 */
export async function comPrazo(tarefa, ms) {
  throw new Error("Não implementado");
}

/**
 * 6 · js-22 · erros assíncronos
 * Abra uma conexão com `banco.abrir()`, chame `conexao.salvar(pedido)` e devolva o id.
 * Feche a conexão sempre. Se salvar falhar, lance Error("Falha ao salvar pedido")
 * com o erro original em `cause`.
 */
export async function salvarPedido(pedido, banco) {
  throw new Error("Não implementado");
}

/**
 * 7 · js-23 · event loop
 * Escreva a ordem em que este trecho registra as letras, sem executá-lo:
 *
 *   registrar("A");
 *   setTimeout(() => registrar("B"), 0);
 *   Promise.resolve().then(() => {
 *     registrar("C");
 *     queueMicrotask(() => registrar("D"));
 *   }).then(() => registrar("E"));
 *   (async () => {
 *     registrar("F");
 *     await null;
 *     registrar("G");
 *   })();
 *   registrar("H");
 */
export const previsao = [];

/**
 * 8 · js-23 · event loop
 * Some os números em blocos de `tamanho`. Entre um bloco e outro, deixe o event loop
 * atender outros eventos (temporizadores, requisições).
 */
export async function somarSemTravar(numeros, tamanho) {
  throw new Error("Não implementado");
}
