# Indexed access e utility types

> **Pergunta central:** como derivo um tipo novo de outro existente, sem copiar e sem deixar os dois divergirem?

## Ideia central

Escrever o mesmo formato duas vezes cria dois lugares para errar. TypeScript permite **derivar** tipos: `T["campo"]` extrai o tipo de uma propriedade (*indexed access*) e os **utility types** (`Partial`, `Pick`, `Omit`, `Required`, `Readonly`, `Record`, `ReturnType`) transformam um tipo em outro. A fonte de verdade fica num lugar só.

## Modelo mental

```text
Usuario ──Pick──▶ { id, nome }           (só o que preciso)
        ──Omit──▶ tudo menos { senha }    (esconde)
        ──Partial▶ todos opcionais        (atualização parcial)
        ──["id"]─▶ string                 (tipo de um campo)
```

- `Pick<T, "a" | "b">` mantém só essas chaves; `Omit<T, "a">` remove.
- `Partial<T>` torna tudo opcional; `Required<T>` o inverso.
- `Record<K, V>` = objeto com chaves `K` e valores `V`.
- `ReturnType<typeof fn>` = o que a função devolve, sem repetir.

## Na prática

```ts
type Usuario = { id: string; nome: string; email: string; senhaHash: string };

type UsuarioPublico = Omit<Usuario, "senhaHash">;
type AtualizarUsuario = Partial<Pick<Usuario, "nome" | "email">>;
type IdDeUsuario = Usuario["id"];                     // string

const papeis: Record<"admin" | "membro", string[]> = {
  admin: ["ler", "escrever"],
  membro: ["ler"],
};

function criarUsuario(nome: string) {
  return { id: crypto.randomUUID(), nome };
}
type Criado = ReturnType<typeof criarUsuario>;       // { id: string; nome: string }
```

> [!NA PRATICA]
> Numa API, use `Omit` para o que **sai** (sem `senhaHash`) e `Pick`/`Partial` para o que **entra**. Se o modelo ganha um campo, os derivados acompanham.

> [!ATENCAO]
> Utility types existem só no **tempo de compilação**. `Omit` não remove nada do objeto real; você ainda precisa copiar apenas os campos permitidos em tempo de execução.

## Erros comuns

- Copiar e colar o tipo e esquecer de atualizar uma das cópias.
- Achar que `Omit` protege dados em produção.
- Usar `Partial` onde campos são obrigatórios, aceitando objetos incompletos.

## Teste-se

1. Como pegar o tipo do campo `email` de `Usuario` sem escrevê-lo?
2. Qual a diferença entre `Pick` e `Omit`?
3. Por que `Omit<Usuario, "senhaHash">` não impede o vazamento da senha sozinho?

## Para registrar no seu resumo

- Derive, não copie.
- `Pick/Omit/Partial/Record/ReturnType` e `T["campo"]`.
- Tipos somem em tempo de execução.

## Gabarito

1. Com indexed access: `Usuario["email"]`.
2. `Pick` escolhe as chaves que entram; `Omit` escolhe as que saem.
3. Porque tipos somem na execução; o objeto ainda pode ter o campo. É preciso montar o objeto de resposta (ou um DTO) sem o campo.
