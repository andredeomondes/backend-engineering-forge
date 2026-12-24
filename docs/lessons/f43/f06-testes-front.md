# Testes de componente

> **Pergunta central:** como provo que a tela faz o que a pessoa espera sem depender de clicar tudo à mão a cada mudança?

## Ideia central

Um teste de componente **renderiza o componente, age como a pessoa** (digita, clica) e **verifica o que aparece na tela**. Ele não verifica detalhes de implementação. A Testing Library busca elementos como um usuário os encontra: pelo papel (`button`), pelo rótulo (`Título`) e pelo texto. Se você renomear uma variável interna, o teste continua passando. Se o botão sumir, ele falha. A API é **substituída** por uma versão falsa, para o teste ser rápido e previsível.

## Modelo mental

```mermaid
flowchart LR
  A[Arrange: render com API falsa] --> B[Act: userEvent digita e clica]
  B --> C[Assert: screen.findByText / getByRole]
  C --> D{passou?}
  D -- não --> E[a tela não faz o que promete]
```

| Nível | Exemplo | Velocidade |
|---|---|---|
| Unidade | `canChangeStatus("open","closed")` | muito rápida |
| Componente | formulário mostra erro de título vazio | rápida |
| Ponta a ponta | navegador real abre chamado na API real (Playwright) | lenta |

## Na prática

Instalação no projeto Vite (`web/`):

```sh
npm install -D vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom
```

```tsx
// TicketForm.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { test, expect, vi } from "vitest";

test("mostra erro e não envia com título vazio", async () => {
  const onCreate = vi.fn();
  render(<TicketForm onCreate={onCreate} />);
  await userEvent.click(screen.getByRole("button", { name: /abrir chamado/i }));
  expect(await screen.findByRole("alert")).toHaveTextContent("Escreva um título");
  expect(onCreate).not.toHaveBeenCalled();
});

test("envia o título sem espaços nas pontas", async () => {
  const onCreate = vi.fn().mockResolvedValue(undefined);
  render(<TicketForm onCreate={onCreate} />);
  await userEvent.type(screen.getByLabelText("Título"), "  Impressora parada  ");
  await userEvent.click(screen.getByRole("button", { name: /abrir chamado/i }));
  expect(onCreate).toHaveBeenCalledWith({ title: "Impressora parada" });
});
```

1. Busque por papel e rótulo (`getByRole`, `getByLabelText`). Use `data-testid` só em último caso.
2. Use `findBy…` (assíncrono) para o que aparece depois de um `await`.
3. Teste os estados de rede com a API falsa: carregando, erro, vazio e dados.
4. Um teste por comportamento, com nome que diz o que a pessoa vê.

> [!DICA]
> Se o teste é difícil de escrever porque não acha o campo pelo rótulo, provavelmente a tela também está difícil de usar com leitor de tela.

> [!ATENCAO]
> Testar o valor de um `useState` interno ou o nome de uma classe CSS deixa o teste frágil: ele quebra em refatorações que não mudam nada para o usuário.

## Como fica a tela

![Detalhe do chamado, com o resumo da IA](../../telas/ticketatlas-detalhe.png)

As telas com medidas estão em [Telas do front](../../telas/README.md). Siga o conteúdo e os estados; o estilo pode ser seu.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f43/f06-testes-front/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f06-testes-front
```

## Erros comuns

- Testar implementação em vez de comportamento.
- `getBy` para algo que aparece depois de uma promise (use `findBy`).
- Chamar a API real no teste de componente.
- Só testar o caminho feliz.

## Teste-se

1. Por que buscar pelo papel e pelo rótulo?
2. Quando usar `findBy` em vez de `getBy`?
3. Que teste pertence ao Playwright e não à Testing Library?

## Para registrar no seu resumo

- Render → agir como usuário → verificar a tela.
- API falsa; estados de rede cobertos.
- Pirâmide: muitos de unidade, alguns de componente, poucos de ponta a ponta.

## Gabarito

1. Porque é como as pessoas, inclusive com leitor de tela, encontram os elementos; o teste fica estável a refatorações e ainda cobra acessibilidade.
2. Quando o elemento aparece depois de algo assíncrono (resposta da API, `await`).
3. Fluxos com navegador real, várias telas, roteamento, cookies e a API de verdade, como logar e abrir um chamado.
