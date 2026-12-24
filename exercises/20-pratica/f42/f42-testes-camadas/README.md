# Exercício · Testes unitários, de integração e E2E

Um repositório falso só ajuda se ele se comporta **como o real**. Escreva `contrato(criar)`: uma lista de verificações que qualquer `TicketRepository` precisa cumprir. `criar()` devolve um repositório novo e vazio.

A interface tem `create({ title })`, que devolve `{ id, title, status }`, e `list(status?)`. As regras:

1. ids são diferentes entre si, e o status inicial é `open`;
2. `list()` devolve do mais novo para o mais antigo;
3. `list("closed")` não traz os abertos;
4. mexer num objeto devolvido não altera o que está guardado.

Sua função roda sobre uma versão em memória certa e outra com PostgreSQL, que precisam passar, e sobre quatro versões falsas com defeito, que precisam falhar.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f42-testes-camadas
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Que diferença entre memória e banco já enganou um teste seu?
2. Crie dois chamados e compare com `deepEqual`. Depois altere um objeto devolvido e liste de novo.
3. Lance o erro com `assert`; não é preciso usar `test` dentro da função.

## Leve para o projeto

Rode o mesmo contrato sobre os dois repositórios da Plateia.
