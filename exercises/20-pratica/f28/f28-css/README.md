# Exercício · CSS, box model e layout responsivo

Escreva `estilo.css` para a lista de chamados, seguindo as medidas da tela da aula. O teste lê o CSS e calcula o contraste.

- `box-sizing: border-box` em tudo.
- Cores em variáveis no `:root`: `--fundo`, `--texto`, `--suave` e `--destaque`, em `#rrggbb`. Contraste de pelo menos 4,5 de `--texto` e de `--suave` sobre `--fundo`.
- `.lista`: grade que cria colunas sozinha, com `auto-fill` ou `auto-fit` e `minmax`. A largura mínima fica dentro de `min(..., 100%)`, para não estourar em tela pequena. Use `gap`.
- `.titulo`: um título longo sem espaços quebra a linha (`overflow-wrap`).
- `:focus-visible` com `outline` visível. Nunca `outline: none`.
- `@media (prefers-reduced-motion: reduce)`.

Depois ligue o CSS à sua `pagina.html` e reduza a janela até 320 px.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f28-css
```

Você edita só `estilo.css`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que acontece com `minmax(320px, 1fr)` numa tela de 300 px?
2. `grid-template-columns: repeat(auto-fill, minmax(min(18rem, 100%), 1fr))`.
3. O teste mostra a razão de contraste calculada: escureça a cor até passar.

## Leve para o projeto

As mesmas variáveis viram o tema do front da Plateia.
