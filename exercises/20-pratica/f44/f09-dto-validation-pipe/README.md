# Exercício · DTOs e ValidationPipe

Escreva o DTO de abertura de chamado e a configuração do `ValidationPipe`.

- `title`: texto de 1 a 80 caracteres **depois** de tirar os espaços das pontas.
- `priority`: opcional; `low`, `normal` ou `high`.
- Campo desconhecido é **recusado** com 400. Assim ninguém manda `status` ou `requesterId` escondido.
- O controller recebe uma instância de `OpenTicketDto` já com o título limpo.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f09-dto-validation-pipe
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se você só ignorar o campo extra, quem mandou descobre que ele não valeu?
2. `@Transform` do `class-transformer` roda antes da validação quando `transform: true`.
3. Olhe as opções `whitelist` e `forbidNonWhitelisted` do pipe.

## Leve para o projeto

Vale para todas as rotas de escrita da Plateia.
