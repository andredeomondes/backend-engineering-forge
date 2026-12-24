# Exercício · Imagem e PDF: modelo de visão com validação

Escreva a leitura de recibos com o modelo recebido por parâmetro.

- `tipoReal(bytes)`: devolve `"image/png"`, `"image/jpeg"`, `"application/pdf"` ou `null`, pela assinatura.
- `montarPedido(bytes, maxBytes)`: tipo desconhecido lança `/tipo/`, e arquivo grande demais lança `/tamanho/`. Senão, devolve `{ mediaType, data }`, com `data` em base64.
- `lerRecibo(bytes, modelo)`: chama `modelo(pedido)`, que devolve um texto JSON, e classifica:
  - `{ status: "ok", recibo }` quando o schema vale e a soma dos itens é igual ao total;
  - `{ status: "revisar", motivos }` com `"ilegivel:<campo>"` para `data` ou `totalCents` em `null` e `"soma"` quando não bate;
  - `{ status: "falhou" }` se não vier JSON ou não seguir o schema.
- O recibo tem `data` (`AAAA-MM-DD` ou `null`), `totalCents` (inteiro ou `null`) e `itens: [{ nome, cents }]`. O limite é 5 MB.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f08-imagem-pdf
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que deve acontecer antes de gastar uma chamada ao modelo?
2. `Buffer.from(bytes.subarray(0, 5)).toString("latin1")` mostra o começo do arquivo como texto.
3. Com Zod, use `z.iso.date().nullable()` e `safeParse`. Só confira a soma quando o total não for `null`.

## Leve para o projeto

É a base do NotaCerta e serve para anexos na Plateia.
