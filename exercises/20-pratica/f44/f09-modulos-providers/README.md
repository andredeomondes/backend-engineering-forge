# Exercício · Módulos, controllers e providers

Monte o primeiro módulo Nest do TicketAtlas, com dados em memória.

- `TicketsService`: `list()` e `open(title)`. Os ids começam em 1, e o status inicial é `open`.
- `TicketsController`: `GET /tickets` devolve a lista; `POST /tickets` recebe `{ title }` e responde 201 com o chamado.
- `TicketsModule` liga os dois.

O controller só traduz HTTP: nenhuma regra mora nele. O service chega pelo **construtor**.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f09-modulos-providers
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Quem cria o `TicketsService`? Procure por `new` no seu código: não deveria haver.
2. Decorators: `@Injectable`, `@Controller("tickets")`, `@Get`, `@Post`, `@Body` e `@Module({ controllers, providers })`.
3. Se o Nest disser que não consegue resolver a dependência, o provider não está na lista do módulo.

## Leve para o projeto

Faça o Balcão Nest em seguida: ele usa esta mesma forma.
