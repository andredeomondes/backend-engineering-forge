# Lista de chamados e API com loading e erro

> **Pergunta central:** o que a tela mostra enquanto os dados não chegaram — e quando eles nunca chegam?

## Ideia central

Chamar uma API é **assíncrono**: o pedido sai, a tela continua viva e a resposta chega depois (ou falha). Uma tela honesta tem sempre **quatro estados** para qualquer dado remoto: *carregando*, *erro*, *vazio* e *com dados*. Esquecer algum deles é a origem da maior parte das telas "quebradas".

`fetch` devolve uma **Promise**; `async/await` deixa o código ler de cima para baixo.

## Modelo mental

```mermaid
stateDiagram-v2
  [*] --> Carregando
  Carregando --> Lista: 200 com itens
  Carregando --> Vazio: 200 sem itens
  Carregando --> Erro: rede ou status ruim
  Erro --> Carregando: tentar de novo
```

```text
estado = "carregando"
   │ fetch(...)
   ├─ rede caiu / servidor 5xx ─▶ estado = "erro"  (+ botão Tentar de novo)
   ├─ 200 e lista vazia ────────▶ estado = "vazio"
   └─ 200 com itens ────────────▶ estado = "pronto"
```

- `fetch` **só rejeita** em falha de rede. Um `404` ou `500` **não** lança erro: confira `response.ok`.
- Trate a resposta como **dado não confiável**: valide o formato antes de usar.
- Mostre o carregamento só se demorar, para a tela não piscar.

## Na prática

```js
async function carregarChamados() {
  render({ status: "carregando" });
  try {
    const resposta = await fetch("/api/chamados");
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
    const chamados = await resposta.json();
    render(chamados.length ? { status: "pronto", chamados } : { status: "vazio" });
  } catch (erro) {
    render({ status: "erro", mensagem: "Não foi possível carregar. Tente de novo." });
  }
}
```

> [!ATENCAO]
> Sem `if (!resposta.ok)`, um erro 500 vira "sucesso" e o `json()` quebra com uma mensagem confusa depois.

> [!NA PRATICA]
> Cancele pedidos antigos com `AbortController` quando o usuário muda o filtro; senão uma resposta lenta pode sobrescrever a nova.

## Como fica a tela

![Os estados que toda tela precisa ter](../../telas/ticketatlas-estados.png)

As telas com medidas estão em [Telas do front](../../telas/README.md). Siga o conteúdo e os estados; o estilo pode ser seu.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f28/f28-fetch/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f28-fetch
```

## Erros comuns

- Tratar só o caminho feliz.
- Confundir "lista vazia" com "erro".
- Chamar `json()` sem checar o status.
- Mostrar o texto técnico do erro ao usuário em vez de uma mensagem útil.

## Teste-se

1. Quando `fetch` rejeita e quando não?
2. Quais os quatro estados de um dado remoto?
3. Para que serve `AbortController`?

## Para registrar no seu resumo

- Carregando, erro, vazio, pronto.
- Checar `response.ok`.
- Mensagem de erro útil e botão para tentar de novo.

## Gabarito

1. Rejeita só em falha de rede ou cancelamento. Respostas 404 ou 500 resolvem normalmente, com `ok === false`.
2. Carregando, erro, vazio e com dados.
3. Cancelar uma requisição em andamento, ao sair da tela, ao trocar de filtro ou quando a pessoa clica em parar.
