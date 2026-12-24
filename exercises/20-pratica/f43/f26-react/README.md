# Exercício · Lista e formulário React conectados à API

Junte a lista e o formulário: a tela Chamados completa.

- `TicketsScreen({ api })`, com `api.list()` e `api.create(title)`.
- Campo com label `Título` e botão `Abrir chamado`. Enquanto envia, o botão fica desabilitado: dois cliques abrem **um** chamado.
- Deu certo: limpa o campo e **busca a lista de novo**. A lista antiga continua na tela durante a busca, sem piscar.
- Falhou: `role="alert"` com o motivo, e o texto digitado continua no campo.
- Erro ao carregar também aparece em `role="alert"`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f26-react
```

Você edita só `exercicio.tsx`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que o usuário vê entre o clique e a resposta?
2. Uma função `carregar()` que serve tanto para a abertura da tela quanto para depois de criar.
3. `setEnviando(true)`, `try/catch/finally`, e só limpe o campo dentro do `try`, depois do `await`.

## Leve para o projeto

É a primeira versão da tela Lista; na próxima aula o TanStack Query assume a busca.
