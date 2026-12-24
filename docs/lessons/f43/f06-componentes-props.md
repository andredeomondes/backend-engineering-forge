# Componentes, props e estado (React com TypeScript)

> **Pergunta central:** como divido uma tela em peças que recebem dados (props), guardam o que muda (estado) e se redesenham sozinhas?

## Ideia central

Um componente React é **uma função que recebe props e devolve JSX**. Props são a entrada, como parâmetros de uma função, e o componente não deve alterá-las. Estado (`useState`) é a memória do componente entre renderizações. Quando o estado muda, o React chama a função de novo e atualiza só o que mudou na tela. TypeScript entra tipando as props, e assim o editor avisa se você esquecer um campo ou passar o tipo errado.

## Modelo mental

```mermaid
flowchart TD
  App["App · estado: tickets[]"] -->|props: tickets| List[TicketList]
  App -->|props: onCreate| Form[TicketForm · estado: title]
  List -->|props: ticket| Item1[TicketItem]
  List -->|props: ticket| Item2[TicketItem]
  Form -. "onCreate(title)" .-> App
```

- **Dados descem** por props, do pai para os filhos.
- **Eventos sobem** por funções recebidas como props (`onCreate`).
- O estado mora no **menor ancestral comum** de quem precisa dele.
- A UI é uma **função do estado**: `tela = f(estado)`.

## Na prática

```tsx
type Ticket = { id: number; title: string; status: "open" | "in_progress" | "closed" };

type TicketItemProps = { ticket: Ticket; onSelect?: (id: number) => void };

function TicketItem({ ticket, onSelect }: TicketItemProps) {
  return (
    <li>
      <button type="button" onClick={() => onSelect?.(ticket.id)}>
        #{ticket.id} {ticket.title} <small>{ticket.status}</small>
      </button>
    </li>
  );
}

function Counter() {
  const [count, setCount] = useState(0);          // tipo inferido: number
  return <button onClick={() => setCount((c) => c + 1)}>Cliques: {count}</button>;
}
```

1. Tipe as props com `type` ou `interface`. Use `?` para opcionais.
2. Use `useState<T>()` quando o valor inicial não revela o tipo: `useState<Ticket[]>([])`.
3. Para atualizar a partir do valor anterior, use a forma de função: `setCount((c) => c + 1)`.
4. Listas precisam de `key` estável: `tickets.map((t) => <TicketItem key={t.id} ticket={t} />)`.
5. Nunca altere o estado no lugar: crie um array ou objeto novo (`[...tickets, novo]`).

> [!DICA]
> Comece desenhando a tela em caixas. Cada caixa vira um componente, e a pergunta "quem precisa deste dado?" diz onde o estado mora.

> [!ATENCAO]
> `tickets.push(novo); setTickets(tickets)` não redesenha a tela: é o mesmo array. Use `setTickets([...tickets, novo])`.

## Como fica a tela

![A lista de chamados que você vai construir](../../telas/ticketatlas-lista.png)

As telas com medidas estão em [Telas do front](../../telas/README.md). Siga o conteúdo e os estados; o estilo pode ser seu.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f43/f06-componentes-props/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f06-componentes-props
```

## Erros comuns

- Copiar props para o estado "por garantia" e ficar com dois valores que divergem.
- Usar o índice como `key` em listas que mudam de ordem.
- Alterar o estado no lugar com `push`, `splice` ou atribuição.
- Props tipadas como `any` e perder a ajuda do editor.

## Teste-se

1. Qual a diferença entre props e estado?
2. Por que o filho avisa o pai com uma função em vez de alterar o dado?
3. O que acontece se duas linhas da lista tiverem a mesma `key`?

## Para registrar no seu resumo

- Componente = função(props) → JSX; estado = memória entre renders.
- Dados descem, eventos sobem.
- Estado imutável: sempre um valor novo no `set`.

## Gabarito

1. Props vêm do pai e o componente não as altera; estado é a memória do próprio componente, que ele muda com o `set`.
2. Para o dado ter um dono só; o pai muda o estado e repassa, e a tela fica coerente.
3. O React confunde os itens ao atualizar a lista: pode reaproveitar o elemento errado e trocar conteúdo, foco ou estado entre linhas.
