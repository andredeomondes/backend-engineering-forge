# Generics e constraints; `keyof` e `typeof`

> **Pergunta central:** como escrevo uma função que funciona para vários tipos sem perder a checagem de tipos?

## Ideia central

Um **generic** é um parâmetro de *tipo*: em vez de fixar `string` ou `number`, a função diz "recebo um tipo `T` e devolvo algo relacionado a `T`". O compilador descobre `T` a partir do uso e **preserva a informação** ao longo da chamada. Sem generics, você escolhe entre repetir código ou cair em `any`, que desliga a verificação.

Uma **constraint** (`extends`) limita o que `T` pode ser. `keyof` e `typeof` extraem tipos de valores e objetos que já existem.

## Modelo mental

```text
function primeiro<T>(lista: T[]): T | undefined
                 ▲          ▲            ▲
        T é descoberto aqui │   e reaparece no retorno
```

- `T extends { id: string }` = "qualquer tipo que **tenha ao menos** um `id` string".
- `keyof T` = união das chaves de `T` (`"id" | "nome"`).
- `typeof valor` (em posição de tipo) = o tipo inferido de um valor existente.
- `K extends keyof T` liga duas coisas: a chave tem que existir *naquele* objeto.

## Na prática

```ts
function primeiro<T>(lista: T[]): T | undefined {
  return lista[0];
}
const n = primeiro([1, 2, 3]);        // number | undefined
const s = primeiro(["a", "b"]);       // string | undefined

function buscarPorId<T extends { id: string }>(itens: T[], id: string): T | undefined {
  return itens.find((item) => item.id === id);
}

function ler<T, K extends keyof T>(objeto: T, chave: K): T[K] {
  return objeto[chave];
}
const usuario = { id: "u1", nome: "Ana" };
ler(usuario, "nome");   // string
// ler(usuario, "idade"); // erro: "idade" não existe em usuario

const config = { porta: 3000, modo: "dev" } as const;
type Config = typeof config;   // { readonly porta: 3000; readonly modo: "dev" }
```

> [!DICA]
> Dê nomes que expliquem o papel quando houver mais de um parâmetro: `TEntidade`, `TChave`. `T` sozinho é ótimo para o caso simples.

> [!ATENCAO]
> Generic que aparece **uma vez só** na assinatura geralmente não precisa existir; é só `unknown` disfarçado.

## Erros comuns

- Usar `any` quando um generic resolveria.
- Constraint larga demais, forçando `as` para acessar propriedades.
- Escrever o tipo à mão duplicando o que `typeof valor` já dá.

## Teste-se

1. O que o compilador infere para `T` em `primeiro([true, false])`?
2. Por que `ler(usuario, "idade")` falha em tempo de compilação?
3. Quando `typeof` é melhor que escrever o tipo manualmente?

## Para registrar no seu resumo

- Generic = parâmetro de tipo que preserva informação.
- `extends` limita; `keyof` lista chaves; `typeof` extrai tipo de valor.

## Gabarito

1. `boolean`.
2. Porque `"idade"` não está em `keyof typeof usuario`; o constraint `K extends keyof T` recusa a chave.
3. Quando o tipo deve acompanhar um valor existente (um objeto de configuração, uma constante), sem duplicar e sem divergir.
