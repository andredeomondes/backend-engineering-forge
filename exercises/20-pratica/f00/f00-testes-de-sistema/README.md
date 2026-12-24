# Exercício · Testes de sistema separados dos exercícios incompletos

Escreva `resumir(resultados)`, que decide se o envio pode seguir. Cada resultado é `{ nome, grupo, situacao }`, com grupo `"sistema"` ou `"exercicio"` e situação `"passou"`, `"falhou"` ou `"pulado"`.

Devolva `{ liberado, motivo }`:

- falha de **sistema** bloqueia, e o motivo cita os nomes;
- falha de exercício não bloqueia;
- se **nenhum** teste de sistema rodou de verdade, bloqueie com o motivo `nenhum teste de sistema executado`;
- liberado tem motivo `null`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f00-testes-de-sistema
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Um teste pulado conta como executado?
2. Filtre primeiro o grupo do sistema e trate o caso vazio antes das falhas.
3. "Rodou de verdade" é passou ou falhou; pulado não conta.

## Leve para o projeto

O CI da Plateia usa a mesma regra para liberar a imagem.
