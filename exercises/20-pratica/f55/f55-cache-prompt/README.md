# Exercício · Cache de prompt: montar, medir e achar o que quebrou

O cache só vale para um começo **idêntico**. Escreva a montagem, o detetive e a conta.

- `montar({ ferramentas, regras, historico, pergunta })`: devolve os blocos `{ parte, texto, cache }` nesta ordem: uma `"ferramenta"` por item, `"regras"`, uma `"historico"` por mensagem e `"pergunta"`.
  - Ferramentas em ordem de `nome`, com `texto` igual a `JSON.stringify({ nome, descricao })`, sempre com os campos nessa ordem.
  - `cache` é `true` só em `"regras"`: tudo até ali é fixo. A lista recebida não muda.
- `ondeQuebrou(antes, depois)`: posição e `parte` do primeiro bloco diferente **até o bloco com `cache`** de `antes`, como `{ posicao, parte }`. Tudo igual até lá: `null`. Se `depois` acabou antes, vale a parte de `antes`.
- `resumir(usos, preco)`: cada uso tem `input_tokens`, `cache_creation_input_tokens` e `cache_read_input_tokens`. `preco` tem `entrada`, `escrita` e `leitura`, em dólares por milhão. Devolve `{ acerto, usd, semCache, ganho }`:
  - `acerto`: tokens lidos do cache divididos por toda a entrada; `0` sem entrada.
  - `usd`: o custo real. `semCache`: tudo pelo preço de `entrada`. `ganho`: `semCache - usd`, que pode ser negativo.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f55-cache-prompt
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se a ordem das ferramentas vem de um `Map` ou do banco, ela é a mesma em toda execução?
2. `[...lista].sort((a, b) => a.nome < b.nome ? -1 : 1)` não depende do idioma da máquina.
3. Some os três campos de cada uso para a entrada total: `input_tokens` traz só o que ficou fora do cache.

## Leve para o projeto

Fica no serviço que chama o modelo. Mostre `acerto` no painel da v3.
