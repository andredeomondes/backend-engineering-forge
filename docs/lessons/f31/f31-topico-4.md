# Declarações e módulos

> **Pergunta central:** como o TypeScript sabe o tipo de código que ele não escreveu — bibliotecas JavaScript, variáveis globais, arquivos?

## Ideia central

O compilador só conhece o que lhe foi **declarado**. Bibliotecas escritas em JavaScript trazem (ou ganham) arquivos `.d.ts` com apenas os tipos. Quando algo não tem tipos, você os descreve com `declare`. E o **sistema de módulos** (`import`/`export`) define o que cada arquivo expõe: um arquivo com `import` ou `export` de topo é um *módulo*; sem isso é *script global*, e seus nomes vazam para o projeto inteiro.

## Modelo mental

```text
biblioteca.js  +  biblioteca.d.ts   ← o .d.ts descreve, não executa
@types/express                      ← tipos da comunidade (DefinitelyTyped)
declare module "x"                  ← "confie em mim: este módulo existe e é assim"
```

- `.d.ts` contém **só tipos**; some na compilação.
- `import type { Foo } from "./foo"` garante que a importação desaparece do JavaScript gerado.
- `export type` / `export interface` exportam tipos; valores exportam com `export const/function`.
- `module` e `moduleResolution` no `tsconfig` decidem como `import` é resolvido (ESM vs CommonJS).

## Na prática

```ts
// tipos.d.ts — descreve uma variável global injetada em runtime
declare const __VERSAO__: string;

// vendor.d.ts — biblioteca sem tipos
declare module "lib-antiga" {
  export function somar(a: number, b: number): number;
}

// usuario.ts
export type Usuario = { id: string; nome: string };
export function nomeCompleto(u: Usuario) { return u.nome; }

// outro.ts
import type { Usuario } from "./usuario";
import { nomeCompleto } from "./usuario";
```

> [!DICA]
> Procure `@types/<pacote>` no npm antes de escrever um `declare module` à mão.

> [!ATENCAO]
> `declare` **não cria** nada em tempo de execução. Declarar uma variável global que não existe compila e quebra na execução.

## Erros comuns

- Declarar `declare module "x" { const x: any; export default x }` e perder toda a segurança.
- Misturar import de valor e de tipo e inflar o bundle.
- Mudar `module` sem entender o efeito em `import` e extensões `.js`.

## Teste-se

1. O que um `.d.ts` contém e o que ele não faz?
2. Quando um arquivo é módulo e quando é script global?
3. Por que `import type` é útil?

## Para registrar no seu resumo

- `.d.ts` = só tipos; `declare` promete, não cria.
- `import type` para tipos; procure `@types/*` primeiro.

## Gabarito

1. Contém só declarações de tipos (de funções, classes, módulos); não gera código nem implementação.
2. É módulo quando tem `import` ou `export` no nível de topo; sem isso, as declarações vão para o escopo global.
3. Importa só o tipo e é apagado na compilação, sem carregar o módulo na execução nem criar dependência circular.
