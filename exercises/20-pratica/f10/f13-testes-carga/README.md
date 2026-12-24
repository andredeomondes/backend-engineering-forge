# Exercício · Testes de carga, stress, spike e soak

Você recebeu o registro de um teste de carga da plate.ia. Escreva as três contas que decidem se ele passou.

- `percentil(tempos, p)`: ordena e devolve o tempo na posição `teto(p / 100 × quantidade)`, contando a partir de 1. Não muda a lista recebida. Lista vazia ou `p` fora de 1 a 100 lança erro.
- `avaliar(respostas)`: cada resposta é `{ status, ms, seatId? }`. Devolve `{ p95, taxaDeErro, vendidos, vendaDupla }`.
  - Erro é `status` 0, que é tempo esgotado, ou 500 para cima. Um 409 **não** é erro.
  - Venda é `status` 201 com `seatId`. `vendidos` conta cadeiras **diferentes**; `vendaDupla` lista, em ordem, as que saíram mais de uma vez.
- `limite(degraus, meta)`: cada degrau é `{ ritmo, p95, taxaDeErro }`, e a meta é `{ p95, taxaDeErro }`. Devolve o maior ritmo aprovado **antes da primeira falha**, ou 0. Passa quem fica **abaixo** das duas metas. Os degraus podem chegar fora de ordem.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f13-testes-carga
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. `sort()` sem função compara números como texto: 100 vem antes de 20.
2. Um `Map` de cadeira para quantidade responde `vendidos` e `vendaDupla` de uma vez.
3. Um degrau que passa depois de outro que falhou não vale: a carga já tinha quebrado o sistema.

## Leve para o projeto

Rode `projects/24-plateia/carga/disputa.js` contra a sua v1 e guarde o resultado no README.
