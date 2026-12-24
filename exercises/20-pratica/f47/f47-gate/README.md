# Exercício · Gate: desligar o provedor de IA e recuperar o trabalho pendente

Marque **45 minutos**, sem IA. Escreva `recuperar({ resumos, fila, agora, limite })`:

- `resumos.pendentes()` devolve `[{ ticketId, status, pedidoEm, tentativas }]`, com status `pending`, `failed` ou `done`.
- Entram: `pending` pedidos há **5 minutos ou mais** e `failed` com **menos de 5** tentativas.
- Mais antigos primeiro, no máximo `limite` por vez.
- Para cada um, `fila.adicionar({ ticketId }, { jobId })`, com `jobId` igual a `summary-7`. Para `failed`, acrescente a tentativa: `summary-7-r3`. O id antigo já foi usado na fila e seria ignorado.
- Se um `adicionar` falhar, os outros continuam.
- Devolva `{ enfileirados: [ids], falhas: [ids] }`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f47-gate
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Um resumo pedido há 10 segundos está perdido ou só esperando a vez?
2. Filtre, ordene, corte e só então enfileire, um por vez, com `try/catch`.
3. Teste o limite exato de 5 minutos e o de 5 tentativas.

## Leve para o projeto

É a varredura que roda no worker da Plateia.
