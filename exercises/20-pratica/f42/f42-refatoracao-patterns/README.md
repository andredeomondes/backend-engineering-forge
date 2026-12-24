# Exercício · Refatoração e design patterns

O cálculo de prazo nasceu como um `if` dentro do outro e tem um defeito escondido. Refatore em passos pequenos, com os testes verdes entre eles.

- Troque os `if` aninhados por uma **tabela** `prazos`, com horas por prioridade e plano:
  - `high`: 4 h no plano `pro`, 8 h no `free`;
  - `normal`: 24 h e 48 h;
  - `low`: 72 h e 120 h.
- `prazoEm(chamado)` lê a tabela. Combinação que não existe lança erro; hoje ela vira um prazo silencioso.
- `vencido(chamado, agora)`: no instante exato do prazo ainda **não** está vencido.

O teste usa a sua tabela `prazos` para acrescentar uma prioridade nova sem mexer nas funções.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f42-refatoracao-patterns
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que o código atual devolve para uma prioridade que ninguém previu?
2. Uma tabela é um objeto dentro de outro: `prazos[prioridade]?.[plano]`.
3. Compare com `===  undefined` antes de somar horas.

## Leve para o projeto

Regras de prazo da Plateia mudam muito: tabela é mais fácil de revisar que `if`.
