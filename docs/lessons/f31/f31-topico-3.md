# Mapped e conditional types; overloads

> **Pergunta central:** como o TypeScript calcula tipos a partir de outros tipos, como se fossem funções?

## Ideia central

Tipos podem ter **lógica**. *Mapped types* percorrem as chaves de um tipo e geram um novo (é assim que `Partial` e `Readonly` são feitos). *Conditional types* escolhem um tipo conforme uma condição (`T extends U ? X : Y`). *Overloads* declaram várias assinaturas para uma mesma função, cada uma com seu retorno. São ferramentas poderosas — e fáceis de exagerar.

## Modelo mental

```text
mapped:       { [K in keyof T]: Transformação<T[K]> }   ← "para cada chave…"
conditional:  T extends string ? "texto" : "outro"      ← "se… então… senão"
infer:        T extends Promise<infer U> ? U : T        ← "extraia a parte que casou"
```

- Conditional types **distribuem** sobre uniões: `Nome<string | number>` vira `Nome<string> | Nome<number>`.
- `infer` captura um pedaço do tipo durante o casamento.
- Overload: a lista de assinaturas é o que o chamador vê; a implementação é uma só e mais larga.

## Na prática

```ts
type SoLeitura<T> = { readonly [K in keyof T]: T[K] };
type Anulavel<T> = { [K in keyof T]: T[K] | null };

type Desembrulhar<T> = T extends Promise<infer U> ? U : T;
type A = Desembrulhar<Promise<number>>;   // number
type B = Desembrulhar<string>;            // string

function ler(entrada: string): string;
function ler(entrada: number): number;
function ler(entrada: string | number) {
  return typeof entrada === "string" ? entrada.trim() : entrada * 2;
}
const x = ler("a ");  // string
const y = ler(21);    // number
```

> [!DICA]
> Antes de um conditional type, tente **union discriminada** ou um generic simples. Tipos muito espertos viram código ilegível e erros de compilação de 40 linhas.

> [!ATENCAO]
> Overloads não adicionam checagem à implementação: o corpo precisa tratar todos os casos por conta própria.

## Erros comuns

- Criar tipos "mágicos" que ninguém da equipe consegue manter.
- Esquecer a distribuição sobre uniões e se surpreender com o resultado.
- Usar overload quando um generic ou uma união resolveria.

## Teste-se

1. O que é `{ [K in keyof T]: T[K] | null }`?
2. O que `infer U` faz em `T extends Promise<infer U>`?
3. Quando preferir overload a união de parâmetros?

## Para registrar no seu resumo

- Mapped = percorre chaves; conditional = escolhe tipo; `infer` extrai.
- Use com moderação; legibilidade vence esperteza.

## Gabarito

1. Um mapped type: o mesmo objeto com todo campo aceitando também `null`.
2. Extrai o tipo que a Promise resolve: para `Promise<string>` dá `string`.
3. Quando o tipo de retorno depende do tipo do argumento e uma união faria o retorno ficar genérico demais.
