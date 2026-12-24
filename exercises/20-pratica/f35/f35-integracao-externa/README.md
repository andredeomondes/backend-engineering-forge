# Exercício · Integrar com sistema externo: webhook assinado, API de terceiro e OAuth/SSO

Escreva `receberWebhook(pedido, deps)`.

- `pedido` é `{ fornecedor, headers, corpo }`, com `corpo` em `Buffer`. Headers: `x-timestamp` (segundos) e `x-signature` (hexadecimal).
- A assinatura é HMAC-SHA256 de `timestamp + "." + corpo`. `deps.segredos` traz `{ fornecedor: [segredos] }`: **qualquer** um da lista vale.
- Fornecedor desconhecido, assinatura ausente, malformada ou errada: 401. Horário a mais de **300 s** de `deps.agora`, para qualquer lado: 401.
- Depois disso, corpo que não é JSON com `id` em texto: 400.
- `deps.gravar(fornecedor, id, corpo)` devolve `true` se gravou ou `false` se já existia. Nos dois casos: 202.
- Se `gravar` lançar erro: 500, para o fornecedor tentar de novo.
- Devolve só o número do status.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f35-integracao-externa
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Em que ordem conferir, para um desconhecido não descobrir nada nem gastar seu banco?
2. `createHmac("sha256", segredo).update(`${ts}.`).update(corpo).digest()` assina sem converter o corpo.
3. `Buffer.from("zz", "hex")` devolve vazio: confira o tamanho antes do `timingSafeEqual`.

## Leve para o projeto

Serve para receber reservas de outro sistema na Plateia.
