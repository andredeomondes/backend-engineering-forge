# Exercício · Mudar uma regra, testar e depurar o fluxo com autonomia

Mudou a regra: um chamado `closed` agora pode **voltar** para `in_progress`. Faça a mudança sem IA, em até 45 minutos.

- Só um atendente reabre, e só até **7 dias** depois do fechamento (o sétimo dia ainda vale).
- A reabertura exige um motivo, sem contar espaços.
- O que já existia continua igual: `open → in_progress → closed`, e `open → closed` é recusado.
- `motivoDaRecusa` devolve o texto que a tela mostra, ou `null` se a mudança pode acontecer. Textos: `transição inválida`, `só atendente reabre`, `prazo de reabertura vencido` e `informe o motivo`, conferidos nessa ordem.

Antes de codar, escreva no seu resumo quais testes você espera que quebrem.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f26-autonomia
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Qual é o menor lugar do código que precisa mudar?
2. Trate a reabertura como um caso separado, depois de recusar as transições que não existem.
3. Compare milissegundos: `agora - closedAt <= 7 * 24 * 60 * 60 * 1000`.

## Leve para o projeto

Repita na Plateia: mude uma regra real, com o teste antes, e explique o diff em 5 linhas.
