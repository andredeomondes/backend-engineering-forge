# Exercício · Gate do Bloco 2: refazer a reserva sem IA e defender em 5 minutos

Marque **45 minutos**, feche a IA e o seu repositório. Escreva `criarApp()` em Fastify, com dados em memória e estas rotas:

- `PATCH /tickets/:id/status` com `{ "status": "..." }`. Os chamados iniciais vêm por parâmetro.
- O usuário vem nos headers `x-user-id` e `x-role`. Sem eles: 401.
- Só `agent` muda o status: 403.
- Chamado inexistente: 404. Id que não é número inteiro positivo: 400.
- Status desconhecido ou corpo inválido: 400.
- Transição fora de `open → in_progress → closed`: 409.
- Sucesso: 200 com o chamado atualizado. Todo erro responde `{ "error": "..." }`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f53-gate
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Em que ordem um servidor deve conferir identidade, papel, entrada e regra?
2. Escreva uma função que recusa com status e texto, e saia cedo em cada caso.
3. `reply.code(409).send({ error: "..." })` e `return` logo em seguida.

## Leve para o projeto

Terminou no tempo? Marque o critério do nível L1 na tela Hoje.
