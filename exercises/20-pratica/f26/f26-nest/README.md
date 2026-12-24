# Exercício · Evoluir um módulo em NestJS e preservar o contrato

O contrato do `ts-09` responde erro como `{ "error": "mensagem" }`. O Nest, sozinho, responde outro formato. Escreva um **exception filter** que preserva o contrato antigo.

- `HttpException`: mantém o status; `error` é a mensagem dela.
- Erro do `ValidationPipe`, cuja mensagem é uma **lista**: junte com `; `.
- Qualquer outro erro: 500 com `Erro interno`, sem detalhe na resposta.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f26-nest
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que `exception.getResponse()` devolve em cada caso: texto ou objeto?
2. `@Catch()` sem argumento captura tudo. A resposta sai por `host.switchToHttp().getResponse()`.
3. No Fastify, a resposta usa `.status(codigo).send(corpo)`.

## Leve para o projeto

Com este filtro, o teste de contrato do `ts-09` passa no Nest sem edição.
