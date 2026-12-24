# Exercício · Componentes, props e estado

Dois componentes precisam do mesmo dado. Suba o estado para o pai.

- `StatusTabs({ value, onChange, counts })` não guarda estado. Desenha um botão por status, `Todos`, `Abertos`, `Em atendimento` e `Fechados`, com a contagem entre parênteses e `aria-pressed` no escolhido.
- `Board({ tickets })` guarda o filtro, calcula as contagens e mostra `StatusTabs` e a lista filtrada.
- Os valores são `"all"`, `"open"`, `"in_progress"` e `"closed"`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f06-componentes-props
```

Você edita só `exercicio.tsx`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se as abas guardassem o próprio filtro, como a lista saberia?
2. `onChange(valor)` avisa o pai; o valor novo volta pela prop `value`.
3. Conte com `tickets.filter(...).length` na renderização, sem outro estado.

## Leve para o projeto

É a barra de filtros da tela Lista.
