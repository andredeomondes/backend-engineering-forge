# Exercício · Saída estruturada validada com schema (Zod)

Escreva `gerarResumo(modelo, chamado)`, que só devolve dado válido.

- `resumoSchema` (Zod): `summary` com 1 a 200 caracteres sem contar espaços das pontas; `priority` igual a `low`, `normal` ou `high`; campo desconhecido é recusado.
- `modelo(mensagens)` devolve texto. O JSON pode vir dentro de um bloco cercado por três crases.
- Se vier inválido, tente **mais uma vez**, enviando a resposta ruim e a descrição do erro.
- Falhou de novo: lance `RespostaInvalida`. Erro do próprio `modelo` passa direto, sem nova tentativa.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f08-saida-estruturada
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que o modelo precisa saber para acertar na segunda vez?
2. `safeParse` devolve o erro sem lançar. `z.strictObject` recusa campo a mais.
3. Escreva uma função `ler(texto)` que devolve `{ dado }` ou `{ erro }` e use-a nas duas tentativas.

## Leve para o projeto

É a peça central do resumo da Plateia.
