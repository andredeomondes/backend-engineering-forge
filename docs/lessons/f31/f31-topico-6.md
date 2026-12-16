# Estados de domínio com uniões discriminadas

> **Pergunta central:** como faço o tipo tornar *impossível* representar um estado inválido?

## Ideia central

Um objeto com vários campos opcionais (`{ carregando?: boolean; erro?: string; dados?: X }`) permite combinações absurdas: carregando **e** com erro **e** com dados. Em vez de checar tudo em `if`s, modele os estados válidos como uma **união discriminada**: cada variante tem um campo literal (o *discriminante*, como `status`) e só os campos que fazem sentido para ela. **Make illegal states unrepresentable.**

## Modelo mental

```text
type Pedido =
  | { status: "rascunho" }
  | { status: "pago";      pagoEm: Date }
  | { status: "cancelado"; motivo: string }
```

- O TypeScript **estreita** a variante dentro de `if (p.status === "pago")` ou de um `switch`.
- Um `switch` sobre o discriminante, com `never` no `default`, vira **checagem de exaustividade**: se você adicionar uma variante e esquecer de tratá-la, compila com erro.
- Transições viram funções que recebem uma variante e devolvem outra.

## Na prática

```ts
type Pedido =
  | { status: "rascunho" }
  | { status: "pago"; pagoEm: Date }
  | { status: "cancelado"; motivo: string };

function descrever(p: Pedido): string {
  switch (p.status) {
    case "rascunho":  return "Ainda não pago";
    case "pago":      return `Pago em ${p.pagoEm.toISOString()}`;
    case "cancelado": return `Cancelado: ${p.motivo}`;
    default: {
      const _nunca: never = p;   // erro de compilação se faltar um caso
      return _nunca;
    }
  }
}

function pagar(p: Pedido): Pedido {
  if (p.status !== "rascunho") throw new Error("Só rascunho pode ser pago");
  return { status: "pago", pagoEm: new Date() };
}
```

> [!NA PRATICA]
> Use o mesmo padrão para telas: `{status:"carregando"} | {status:"erro", mensagem} | {status:"pronto", dados}`. Acabam os estados contraditórios.

> [!DICA]
> Prefira `status` literal a vários booleanos (`isPago`, `isCancelado`). Booleanos combinam em estados que não existem.

## Erros comuns

- Campos opcionais em vez de variantes.
- `default` genérico que engole variantes novas sem aviso.
- Validar o estado só por convenção, em comentários.

## Teste-se

1. Que problema as uniões discriminadas resolvem em relação a campos opcionais?
2. Como o `never` garante exaustividade?
3. Dê um exemplo de transição de estado como função.

## Para registrar no seu resumo

- Modele estados válidos como variantes com discriminante.
- `switch` + `never` = exaustividade.
- Poucos estados, sem booleanos soltos.

## Gabarito

1. Combinações impossíveis ("carregando" com "erro" preenchido): cada estado declara só os campos que fazem sentido nele.
2. No `default` do `switch`, atribuir o valor a uma variável `never`; se faltar um caso, o compilador acusa erro.
3. `function fechar(t: EmAndamento): Fechado { return { ...t, status: "closed", fechadoEm: new Date() }; }`, que só aceita um chamado em andamento.
