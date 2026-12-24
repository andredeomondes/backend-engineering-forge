# Hooks e efeitos colaterais

> **Pergunta central:** onde coloco o código que fala com o mundo de fora (API, timer, título da página) sem quebrar o ciclo de renderização?

## Ideia central

Renderizar deve ser **puro**: a mesma entrada gera o mesmo JSX, sem chamar API nem mexer no DOM. O que conversa com o mundo de fora é um **efeito colateral** e vai em `useEffect`, que roda *depois* que a tela foi desenhada. Hooks (`useState`, `useEffect`, `useRef`, `useMemo` e os seus próprios `useAlgo`) são funções que só podem ser chamadas no topo de um componente ou de outro hook, sempre na mesma ordem.

## Modelo mental

```mermaid
sequenceDiagram
  participant R as React
  participant C as Componente
  participant E as useEffect
  R->>C: render (calcula o JSX)
  R->>R: atualiza o DOM
  R->>E: roda o efeito (deps mudaram)
  Note over E: busca dados, timer, assinatura
  C-->>R: setState(novo valor)
  R->>C: novo render
  R->>E: limpeza do efeito anterior + efeito de novo
```

- O array de dependências diz **quando** o efeito roda de novo: `[]` só na montagem, `[id]` quando `id` muda.
- A função devolvida pelo efeito é a **limpeza**: cancela o timer, a assinatura ou a requisição antiga.
- Se algo pode ser calculado a partir de props e estado, **não é efeito**: calcule durante o render.

## Na prática

```tsx
function TicketCounter({ tickets }: { tickets: Ticket[] }) {
  const open = tickets.filter((t) => t.status === "open").length; // derivado: sem efeito

  useEffect(() => {
    document.title = `${open} chamados abertos`;
  }, [open]);

  return <p>{open} abertos</p>;
}

function useNow(intervalMs = 1000) {               // hook próprio
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(timer);              // limpeza
  }, [intervalMs]);
  return now;
}
```

1. Pergunte: "isso sincroniza com algo de fora?". Se não, não use `useEffect`.
2. Liste nas dependências tudo o que o efeito lê de props e estado (o lint `react-hooks/exhaustive-deps` ajuda).
3. Sempre limpe o que o efeito criou.
4. Extraia lógica repetida para um hook `useAlgo` que devolve dados e funções.

> [!DICA]
> No modo de desenvolvimento (`StrictMode`) o React monta, desmonta e monta de novo cada componente. Se o efeito quebra com isso, falta limpeza.

> [!ATENCAO]
> `useEffect(() => setX(algo))` sem dependências gera um laço infinito: o efeito muda o estado, o estado re-renderiza, o efeito roda de novo.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f43/f06-hooks-efeitos/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f06-hooks-efeitos
```

## Erros comuns

- Guardar no estado um valor que dá para calcular (e esquecer de atualizar).
- Esquecer dependências e usar valores antigos ("stale closure").
- Chamar hook dentro de `if` ou laço.
- Não cancelar requisição ao trocar de tela e atualizar um componente que já saiu.

## Teste-se

1. Por que render deve ser puro?
2. O que muda entre `[]`, `[id]` e não passar o array?
3. Quando um `useEffect` é desnecessário?

## Para registrar no seu resumo

- Efeito = sincronizar com fora; roda depois do render.
- Dependências corretas + limpeza.
- Derivado não vai para estado nem para efeito.

## Gabarito

1. Porque o React pode chamar o render várias vezes, a qualquer momento; efeitos ali repetiriam ações e deixariam a tela imprevisível.
2. `[]`: roda só na montagem. `[id]`: roda na montagem e quando `id` muda. Sem o array: roda depois de todo render.
3. Quando o valor pode ser calculado durante o render a partir de props e estado, ou quando a ação pertence a um evento (clique, envio).
