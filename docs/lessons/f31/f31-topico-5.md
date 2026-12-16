# `tsconfig` estrito e contratos externos

> **Pergunta central:** como faço o TypeScript me proteger de verdade — inclusive contra dados que vêm de fora e que ele não pode checar?

## Ideia central

Dois fatos que andam juntos:

1. **`"strict": true`** liga um pacote de verificações (`strictNullChecks`, `noImplicitAny`, `strictFunctionTypes`…). Sem ele, `null` e `any` passam batido e o TypeScript vira enfeite.
2. Tipos **só existem na compilação**. O JSON de uma API, o corpo de uma requisição ou o conteúdo de um `.env` chegam em tempo de execução como qualquer coisa. Declarar `as Usuario` não torna o dado um `Usuario`; só cala o compilador. Fronteiras exigem **validação em runtime**.

## Modelo mental

```text
dado externo (unknown) ──validar──▶ tipo confiável (Usuario)
   rede · arquivo · env        schema (Zod…)       resto do código
```

- Trate o que vem de fora como `unknown` e **estreite** com validação.
- Um *schema* é a fonte única: valida em runtime **e** gera o tipo (`z.infer`).
- Opções úteis além de `strict`: `noUncheckedIndexedAccess` (acesso a índice pode ser `undefined`), `exactOptionalPropertyTypes`, `noImplicitReturns`.

## Na prática

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true
  }
}
```

```ts
import { z } from "zod";

const Usuario = z.object({ id: z.string(), email: z.string().email() });
type Usuario = z.infer<typeof Usuario>;

async function carregar(): Promise<Usuario> {
  const resposta = await fetch("/api/eu");
  const bruto: unknown = await resposta.json();
  return Usuario.parse(bruto);   // lança se o formato estiver errado
}
```

> [!ATENCAO]
> `resposta.json()` devolve `any`. Atribuir direto a um tipo é uma **mentira confortável**. Passe por um schema.

> [!DICA]
> Ligue `strict` desde o primeiro dia. Ligar depois num projeto grande custa centenas de erros.

## Erros comuns

- Usar `as` para "resolver" erro de tipo em dado externo.
- Desligar uma regra do `strict` para um erro sumir.
- Validar na entrada mas deixar `any` vazar para dentro.

## Teste-se

1. Por que `as Usuario` não valida nada?
2. O que `strictNullChecks` impede?
3. Qual a vantagem de gerar o tipo a partir do schema?

## Para registrar no seu resumo

- `strict: true` sempre.
- Fronteira = `unknown` + validação em runtime.
- Schema como fonte única de tipo e validação.

## Gabarito

1. É só uma afirmação para o compilador; na execução nada é verificado e um dado errado passa.
2. Usar valor que pode ser `null` ou `undefined` sem checar antes.
3. Uma fonte da verdade: validação e tipo nunca divergem e mudam juntos.
