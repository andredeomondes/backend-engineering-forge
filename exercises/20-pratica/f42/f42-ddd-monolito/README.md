# Exercício · Domain-Driven Design e monólito modular

Modele o chamado como um **agregado**: uma classe que nunca fica num estado inválido, porque só muda pelos próprios métodos.

- `Chamado.abrir({ id, titulo, solicitanteId })`: título de 1 a 80 depois de tirar os espaços; senão, erro.
- `assumir(atendenteId)`: só se estiver `open`.
- `comentar(autorId, texto)`: recusa se estiver `closed` ou se o texto for vazio.
- `fechar(atendenteId)`: só quem assumiu fecha.
- `status` e `comentarios` podem ser lidos, mas não alterados de fora.
- Cada mudança guarda um evento. `retirarEventos()` devolve os eventos e esvazia a lista. Tipos: `ChamadoAberto`, `ChamadoAssumido`, `ComentarioAdicionado` e `ChamadoFechado`, todos com `chamadoId`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f42-ddd-monolito
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se alguém fizer `chamado.comentarios.push(...)`, o que acontece com a sua regra?
2. Campos privados com `#` e `get` que devolve uma cópia.
3. Guarde o evento **depois** da validação: uma mudança recusada não gera evento.

## Leve para o projeto

Os eventos retirados vão para a outbox no Bloco 4.
