# Streaming de respostas

> **Pergunta central:** como mostro a resposta enquanto ela está sendo gerada, em vez de deixar a pessoa olhando uma tela parada?

## Ideia central

Como o modelo gera **um token por vez**, esperar a resposta inteira faz o usuário aguardar todo o tempo de geração. Com **streaming**, o servidor devolve pedaços conforme saem, normalmente via *Server-Sent Events* (SSE). O tempo total é o mesmo, mas o **tempo até ver algo** cai muito, e a interface parece viva.

## Modelo mental

```mermaid
sequenceDiagram
  participant T as Tela
  participant A as API
  participant M as Modelo
  T->>A: pergunta
  A->>M: stream: true
  loop cada pedaço
    M-->>A: evento com um trecho
    A-->>T: repassa na hora
  end
  T->>A: usuário fecha a página
  A->>M: cancela (para de gastar)
```

```text
modelo ─token─token─token─▶ seu backend ─evento─evento─▶ navegador (acumula e desenha)
                                  │
                       (também precisa lidar com: cancelar, erro no meio, fim)
```

- SSE: resposta HTTP com `Content-Type: text/event-stream`, que fica aberta e envia linhas `data: …`.
- O cliente **acumula** os pedaços de texto numa string e redesenha.
- Streaming muda o tratamento de erro: a falha pode vir **no meio** da resposta, depois de parte já exibida.
- Se o usuário sai ou cancela, **aborte** a chamada ao provedor para não pagar por tokens que ninguém lerá.

## Na prática

```ts
// SDK da Anthropic: eventos de texto conforme chegam
const fluxo = cliente.messages.stream({
  model: "claude-sonnet-5-5",
  max_tokens: 1024,
  messages: [{ role: "user", content: pergunta }],
});

for await (const evento of fluxo) {
  if (evento.type === "content_block_delta" && evento.delta.type === "text_delta") {
    resposta.write(`data: ${JSON.stringify(evento.delta.text)}\n\n`);
  }
}
resposta.end();
```

No cliente, `EventSource` ou `fetch` com leitura do corpo (`response.body.getReader()`) recebem os eventos.

> [!ATENCAO]
> Se a conexão do cliente cai, o servidor precisa **notar** (`req.on("close")`) e cancelar o fluxo; senão o provedor continua gerando e cobrando.

> [!DICA]
> Valide a saída **depois** do fim do stream. JSON parcial não faz parse; para saída estruturada, acumule tudo antes de validar.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f08/f08-streaming/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f08-streaming
```

## Erros comuns

- Não tratar erro no meio do stream.
- Não cancelar a chamada ao provedor quando o cliente desconecta.
- Tentar fazer `JSON.parse` de pedaços.
- Bufferização de proxy engolindo os eventos.

## Teste-se

1. O que melhora com streaming: tempo total ou tempo até o primeiro conteúdo?
2. Como o servidor percebe que deve parar de gerar?
3. Por que não validar JSON a cada pedaço?

## Para registrar no seu resumo

- Streaming = menor espera percebida, mesmo custo.
- SSE: conexão aberta com eventos.
- Cancele ao desconectar; trate erro no meio.

## Gabarito

1. O tempo até o primeiro conteúdo: a pessoa começa a ler antes. O tempo total quase não muda.
2. Pelo fechamento da conexão (`close`) ou por um sinal de cancelamento, que deve abortar a chamada ao provedor.
3. Porque o JSON só fica válido quando termina; valide no fim, ou use um parser incremental próprio para isso.
