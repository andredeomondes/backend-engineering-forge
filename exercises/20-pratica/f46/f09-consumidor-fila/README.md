# Exercício · Consumidor de fila no NestJS

Escreva `processarResumo(job, deps)`, a função que o worker chama. Ela pode rodar mais de uma vez para o mesmo chamado.

- `job` é `{ ticketId }`. `deps` tem `tickets.buscar(id)`, `resumos.buscar(id)`, `resumos.salvar(id, resumo)` e `gerar(texto)`.
- Chamado não existe mais: devolve `"ignorado"`, sem erro. Tentar de novo não o traria de volta.
- Já tem resumo para esta **versão** do texto (`ticket.version === resumo.version`): devolve `"repetido"`, sem chamar o modelo.
- Senão, gera e salva `{ texto, version }` com a versão **lida no começo**. Devolve `"feito"`.
- `salvar` devolve `false` se o chamado mudou no meio do caminho: lance erro, para a fila tentar de novo com o texto novo.
- Erro de `gerar` sobe para a fila cuidar.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f09-consumidor-fila
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O job foi entregue duas vezes. O que custa dinheiro e o que aparece para o usuário?
2. Consulte antes de gerar: chamadas ao modelo são a parte cara.
3. Só três coisas devem virar nova tentativa: modelo falhou, banco falhou e versão mudou.

## Leve para o projeto

É o processador do worker da Plateia.
