# Exercício · Git e GitHub (branches, commits, PRs, conflitos)

O teste cria um repositório temporário com a branch `main` e o arquivo `status.txt`. Escreva em `passos` os comandos Git que fazem isto, na ordem:

1. criar a branch `fechar-chamado` e trocar o conteúdo de `status.txt` para `closed`, em **um** commit;
2. voltar para `main` e trocar o mesmo arquivo para `in_progress`, em outro commit;
3. integrar a branch em `main`, resolver o conflito deixando `closed` e concluir o merge.

Cada passo é uma lista de argumentos do Git, como `["add", "status.txt"]`, ou `{ escrever: "texto" }` para gravar em `status.txt`. O merge pode sair com erro: é o conflito aparecendo.

Depois refaça à mão num repositório seu e abra um PR no GitHub com título, motivo e como testar.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f00-git-github
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que o Git precisa saber depois que você edita um arquivo em conflito?
2. A ordem é: `switch -c`, escrever, `add`, `commit`, `switch main`, escrever, `add`, `commit`, `merge`, resolver, `add`, `commit`.
3. Para resolver, escreva o conteúdo final, dê `add` e conclua com `commit --no-edit`.

## Leve para o projeto

Todo passo da Plateia é uma branch curta com um PR que explica o porquê.
