# Consumo de API e estados de carregamento e erro

> **Pergunta central:** como busco dados de uma API sem deixar a tela mentir enquanto carrega, quando falha ou quando vem vazia?

## Ideia central

Toda chamada de rede tem pelo menos **quatro estados visíveis**: carregando, erro, vazio e com dados. Uma tela que só trata o caminho feliz mostra uma lista vazia quando, na verdade, a API caiu. Em TypeScript, modele isso como uma **união discriminada**. Assim o compilador obriga você a tratar cada caso. A resposta da API chega como `unknown` e deve ser validada antes de virar `Ticket[]`.

## Modelo mental

```mermaid
stateDiagram-v2
  [*] --> loading
  loading --> success: 200 + JSON válido
  loading --> error: rede caiu, 4xx/5xx ou JSON inválido
  success --> empty: lista vazia
  error --> loading: tentar de novo
  success --> loading: recarregar
```

```ts
type Remote<T> =
  | { state: "loading" }
  | { state: "error"; message: string }
  | { state: "success"; data: T };
```

## Na prática

```tsx
async function fetchTickets(signal: AbortSignal): Promise<Ticket[]> {
  const response = await fetch("/api/tickets", { signal });
  if (!response.ok) throw new Error(`A API respondeu ${response.status}`);
  const body: unknown = await response.json();
  return TicketList.parse(body);                 // Zod: unknown → Ticket[]
}

function TicketsPage() {
  const [remote, setRemote] = useState<Remote<Ticket[]>>({ state: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setRemote({ state: "loading" });
    fetchTickets(controller.signal)
      .then((data) => setRemote({ state: "success", data }))
      .catch((error) => {
        if (!controller.signal.aborted) setRemote({ state: "error", message: String(error.message ?? error) });
      });
    return () => controller.abort();             // cancela ao sair ou recarregar
  }, [attempt]);

  if (remote.state === "loading") return <p role="status">Carregando chamados…</p>;
  if (remote.state === "error") return <p role="alert">{remote.message} <button onClick={() => setAttempt((n) => n + 1)}>Tentar de novo</button></p>;
  if (!remote.data.length) return <p>Nenhum chamado ainda. Abra o primeiro.</p>;
  return <TicketList tickets={remote.data} />;
}
```

1. Cheque `response.ok`: o `fetch` só rejeita em falha de rede, não em 404 ou 500.
2. Valide o JSON: a API pode mudar, e `as Ticket[]` só esconde o problema.
3. Cancele com `AbortController` na limpeza do efeito.
4. Mostre o vazio com uma ação ("Abra o primeiro"), não só uma tela em branco.
5. Em projeto real, **TanStack Query** cuida de cache, nova tentativa e recarga. Ela aparece no marco de interface do TicketAtlas.

> [!DICA]
> Teste a tela desligando a API. Se aparecer "nenhum chamado" em vez de erro, o estado está mentindo.

> [!ATENCAO]
> `const data = await res.json() as Ticket[]` não valida nada: é só uma promessa para o compilador.

## Como fica a tela

![Os estados que toda tela precisa ter](../../telas/ticketatlas-estados.png)

As telas com medidas estão em [Telas do front](../../telas/README.md). Siga o conteúdo e os estados; o estilo pode ser seu.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f43/f06-consumo-api/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f06-consumo-api
```

## Erros comuns

- Tratar só sucesso.
- Achar que `fetch` rejeita em 500.
- Atualizar o estado depois que o componente saiu (sem cancelar).
- Confundir vazio com erro.

## Teste-se

1. Por que uma união discriminada é melhor que três booleanos (`loading`, `error`, `data`)?
2. Em que caso `fetch` rejeita a promise?
3. O que o `AbortController` evita?

## Para registrar no seu resumo

- Quatro estados: carregando, erro, vazio, dados.
- `response.ok` + validar o JSON.
- Cancelar na limpeza; TanStack Query para cache e nova tentativa.

## Gabarito

1. Porque torna impossíveis combinações sem sentido (carregando e erro ao mesmo tempo) e o compilador obriga a tratar cada caso.
2. Só em falha de rede ou cancelamento; respostas HTTP de erro resolvem normalmente.
3. Atualizar a tela com uma resposta antiga depois de a pessoa ter saído ou mudado o filtro, além de desperdício de rede.
