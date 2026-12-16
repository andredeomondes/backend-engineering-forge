# Tela de chat com a resposta da IA em streaming

> **Pergunta central:** como mostro a resposta da IA aparecendo aos poucos, como num chat, em vez de esperar 10 segundos por um texto inteiro?

## Ideia central

LLMs geram texto token a token. Em vez de esperar o fim, a API **repassa os pedaços** ao navegador assim que chegam, e a tela vai acrescentando. Os jeitos mais comuns são **Server-Sent Events (SSE)**, um canal de mão única do servidor para o navegador por HTTP, e ler o **corpo da resposta como stream** com `fetch`. A tela precisa tratar estados novos: digitando, recebendo, concluído, interrompido e erro no meio do caminho, além do botão "Parar".

## Modelo mental

```mermaid
sequenceDiagram
  actor U as Usuário
  participant W as Tela de chat
  participant API as API TS
  participant LLM as Provedor
  U->>W: "resuma o chamado 7"
  W->>API: POST /chat (fetch, stream)
  API->>LLM: pedido com stream ligado
  loop cada pedaço
    LLM-->>API: token
    API-->>W: data: {"delta":"O chamado"}
    W->>W: acrescenta ao texto
  end
  API-->>W: data: {"done":true}
  U->>W: Parar (AbortController)
```

```mermaid
classDiagram
  direction LR
  class ChatMessage {
    +id: string
    +role: string
    +content: string
    +status: MessageStatus
  }
  class MessageStatus {
    <<enumeration>>
    streaming
    done
    stopped
    error
  }
  class ChatStream {
    <<service>>
    -controller: AbortController
    +send(text) void
    +stop() void
  }
  ChatMessage --> MessageStatus
  ChatStream ..> ChatMessage : atualiza
  style ChatMessage fill:#bbf7d0,stroke:#15803d,color:#052e16
  style MessageStatus fill:#fef9c3,stroke:#a16207,color:#422006
  style ChatStream fill:#bfdbfe,stroke:#1d4ed8,color:#172554
```

## Na prática

Servidor (Express) repassando com SSE:

```ts
app.post("/chat", async (req, res) => {
  res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive" });
  const controller = new AbortController();
  req.on("close", () => controller.abort());          // usuário parou ou fechou
  for await (const delta of llm.stream(req.body.message, { signal: controller.signal })) {
    res.write(`data: ${JSON.stringify({ delta })}\n\n`);
  }
  res.end(`data: ${JSON.stringify({ done: true })}\n\n`);
});
```

Navegador lendo o stream:

```ts
const response = await fetch("/api/chat", { method: "POST", body: JSON.stringify({ message }), signal });
const reader = response.body!.pipeThrough(new TextDecoderStream()).getReader();
for (;;) {
  const { value, done } = await reader.read();
  if (done) break;
  for (const line of value.split("\n").filter((l) => l.startsWith("data: "))) {
    const event = JSON.parse(line.slice(6));
    if (event.delta) setText((text) => text + event.delta);
  }
}
```

1. Botão "Parar" com `AbortController`, que também cancela a chamada ao provedor.
2. A área da resposta usa `aria-live="polite"`, sem anunciar cada token.
3. Erro no meio mantém o texto parcial e mostra o que houve.
4. Role a tela junto, mas pare de rolar se a pessoa subir para ler.

> [!DICA]
> Teste com um provedor falso que manda tokens com atraso. Assim dá para ver os estados sem gastar chamadas reais.

> [!ATENCAO]
> Proxies (Nginx) costumam guardar a resposta inteira antes de repassar, e o streaming "some". Desligue o buffering para a rota (`X-Accel-Buffering: no`).

## Erros comuns

- Esperar a resposta inteira.
- Não cancelar o provedor quando a pessoa para.
- Leitor de tela anunciando cada pedaço.
- Perder o texto parcial no erro.

## Teste-se

1. Que vantagem o streaming dá para quem usa?
2. Como o "Parar" chega até o provedor?
3. Que estados uma mensagem em streaming tem?

## Para registrar no seu resumo

- SSE ou `fetch` com stream; acrescenta pedaços.
- Parar = `AbortController` até o provedor.
- Estados: streaming, done, stopped, error.

## Gabarito

1. A pessoa começa a ler em menos de um segundo, em vez de olhar uma tela parada esperando a resposta inteira.
2. O `AbortController` do navegador cancela o `fetch`; o servidor percebe o `close` da requisição e aborta a chamada ao provedor.
3. Recebendo (streaming), concluída, interrompida pela pessoa e com erro no meio, mantendo o texto parcial.
