# Exercício · Agentes de código: revisão automática no CI, com teste como barreira

Escreva o filtro que fica entre a IA e o PR.

- `linhasDoDiff(diff)`: recebe um diff no formato do `git diff` e devolve `Map` de arquivo para `Set` das linhas **adicionadas**, na numeração nova. O cabeçalho `@@ -10,3 +12,4 @@` diz que o trecho novo começa na linha 12. Arquivo apagado (`+++ /dev/null`) fica fora.
- `filtrar(comentarios, { diff, jaPublicados, maximo })`: cada comentário tem `arquivo`, `linha`, `gravidade` (`alta`, `media` ou `baixa`), `entrada` e `texto`.
  - Fica só o que aponta uma linha adicionada, tem `entrada` preenchida e gravidade `alta` ou `media`.
  - Sai o que já foi publicado no mesmo arquivo e linha. Repetido no mesmo lote conta uma vez.
  - Altas primeiro, mantendo a ordem original, até `maximo`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f50-revisao-ci
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Uma linha que começa com `-` avança a numeração nova?
2. Linhas com espaço ou `+` avançam o contador novo; só as com `+` entram no conjunto. `\ No newline` não conta.
3. Não confunda `+++ b/arquivo` com uma linha adicionada: só trate como conteúdo o que vem depois de um `@@`.

## Leve para o projeto

Use no workflow de revisão, com o job de testes sendo o obrigatório.
