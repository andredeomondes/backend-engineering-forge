# Exercício · Consumidor idempotente

Escreva um consumidor que aguenta a mesma mensagem duas vezes, com PostgreSQL embutido.

A tabela `consumed (consumer, event_id)` tem chave primária composta, e `daily_counts (day, total)` guarda quantos chamados foram abertos por dia. As duas já existem no teste.

`contarAbertura(db, evento)`, com `evento` igual a `{ eventId, day }`:

- numa **transação**: registra o evento para o consumidor `"daily-counts"` e soma 1 no dia;
- evento repetido não soma e devolve `"repetido"`; o novo devolve `"contado"`;
- se a soma falhar, o registro também é desfeito, para a próxima tentativa funcionar;
- o mesmo evento em **outro** consumidor é independente.

Não use `SELECT` para saber se já existe: duas entregas simultâneas passariam as duas.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f07-idempotencia-consumidor
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se você conferir antes e gravar depois, o que pode acontecer no meio?
2. `INSERT ... ON CONFLICT DO NOTHING` e olhe quantas linhas entraram.
3. `INSERT INTO daily_counts ... ON CONFLICT (day) DO UPDATE SET total = daily_counts.total + 1`.

## Leve para o projeto

Todo consumidor da Plateia segue esta forma.
