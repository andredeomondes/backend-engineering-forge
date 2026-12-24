# Exercício · Desenvolvimento com IA guiado por spec: spec → plano → teste → código

Escreva a **spec** da tarefa "Fechar chamado" como dados e depois a regra que ela descreve. Não use IA para escrever a spec.

Em `criterios`, escreva pelo menos 5 casos com `dado`, `quando` e `entao`. Cada um tem também `entrada` e `esperado`, para virar teste sozinho. Cubra: fechamento válido, quem não é atendente, chamado ainda `open`, chamado já `closed` e motivo vazio.

Em `fecharChamado(ticket, usuario, motivo)`:

- só `agent` fecha: senão, `{ ok: false, erro: "papel" }`;
- só a partir de `in_progress`: senão, `erro: "status"`;
- motivo obrigatório, sem contar espaços: senão, `erro: "motivo"`;
- sucesso devolve `{ ok: true, status: "closed" }`. Confira os erros nessa ordem.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f08-dev-spec-driven
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Alguém que não falou com você conseguiria testar cada critério?
2. Um critério bom tem um valor concreto: "motivo com 3 espaços", não "motivo inválido".
3. Escreva os cinco casos antes de abrir a função e rode: todos devem falhar.

## Leve para o projeto

Peça a um agente o **plano** desta tarefa na Plateia e ache uma falha nele antes de aprovar.
