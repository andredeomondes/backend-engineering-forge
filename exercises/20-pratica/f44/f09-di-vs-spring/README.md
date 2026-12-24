# Exercício · Injeção de dependência: container, escopos e testes com mocks

Para entender o container do Nest, escreva um pequeno.

- `registrar(token, fabrica, { escopo })`: escopo `"unico"` (padrão) ou `"novo"`.
- `resolver(token)`: chama a fábrica com o próprio container, para ela pedir o que precisa.
- `"unico"` cria uma vez e reaproveita; `"novo"` cria a cada pedido.
- Token não registrado lança erro que cita o token.
- Dependência circular lança erro que mostra o caminho, como `a -> b -> a`.
- Registrar de novo o mesmo token **substitui**. É assim que um teste troca o banco por um falso.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f09-di-vs-spring
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que precisa ser lembrado entre uma chamada e outra?
2. Guarde num `Map` a fábrica, o escopo e a instância pronta.
3. Para achar o ciclo, mantenha a lista de tokens que estão sendo resolvidos agora e limpe-a com `finally`.

## Leve para o projeto

No Nest, `provide`, `useFactory` e `overrideProvider` fazem isso por você.
