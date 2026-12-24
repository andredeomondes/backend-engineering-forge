# Exercício · SOLID, coesão e acoplamento

`avisar` mistura três canais num `if`, e cada canal novo obriga a mexer nela. Refaça para que um canal novo entre **sem editar** o que já existe.

- `criarAvisador(canais)` recebe um objeto `{ nome: canal }` e devolve `{ avisar(destinatario, texto) }`.
- Cada canal tem `aceita(destinatario)` e `enviar(destinatario, texto)`.
- O aviso sai por **todos** os canais que aceitam o destinatário. Devolva `{ enviados: [nomes], falhas: [nomes] }`.
- A falha de um canal não impede os outros.
- Sem nenhum canal compatível, lance erro.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f11-solid-coesao
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Que parte muda quando chega um canal novo? E que parte nunca muda?
2. O avisador conhece só o formato do canal, não o nome de nenhum.
3. Percorra `Object.entries(canais)`, filtre por `aceita` e proteja cada envio com `try/catch`.

## Leve para o projeto

Serve para o aviso de chamado resolvido, que começa por e-mail e depois ganha outros canais.
