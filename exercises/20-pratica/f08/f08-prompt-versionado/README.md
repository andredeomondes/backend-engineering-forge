# Exercício · Prompt como código versionado

Escreva um registro de prompts.

- `criarRegistro(prompts)` recebe `[{ nome, versao, texto }]`. Versão repetida do mesmo nome lança erro.
- `renderizar(nome, valores, versao?)`: usa a versão pedida ou a **maior**. Troca cada `{{campo}}` pelo valor.
- Campo sem valor lança erro com o nome dele. Valor que não existe no texto também lança: costuma ser erro de digitação.
- Um valor que contém `{{outro}}` entra como está, sem nova troca.
- Devolva `{ texto, etiqueta }`, com a etiqueta `nome@versao`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f08-prompt-versionado
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que o usuário consegue se o texto dele for trocado de novo?
2. Troque tudo numa passada só, com `replace(/\{\{(\w+)\}\}/g, função)`.
3. Compare os nomes do texto com as chaves de `valores`, nos dois sentidos, antes de trocar.

## Leve para o projeto

A etiqueta vai para a coluna `prompt_version` de `ai_summaries`.
