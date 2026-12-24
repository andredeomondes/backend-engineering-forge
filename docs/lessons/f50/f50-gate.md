# Gate do Bloco 3: corrigir um erro do RAG com números

> **Pergunta central:** você consegue pegar uma resposta errada, achar a causa e provar que a correção melhorou o todo?

## Ideia central

Este gate junta tudo da etapa: ler uma falha, achar a primeira etapa que errou, mudar **uma** coisa e mostrar, com as mesmas perguntas, que o resultado melhorou sem piorar o que importa.

A prova não é o caso consertado. É a **tabela antes e depois**, com a faixa de incerteza e os casos que pioraram.

## Modelo mental

```mermaid
flowchart LR
  F[uma falha real] --> D[primeira etapa que errou]
  D --> H[hipótese escrita]
  H --> M[uma mudança]
  M --> T["tabela antes e depois, mesmas perguntas"]
  T --> R{melhorou sem piorar o crítico?}
  R -->|sim| P[PR com o relatório]
  R -->|não| X[desfaz e registra o que aprendeu]
```

## Na prática

**O relatório, em uma página:**

1. A pergunta, a resposta errada e o que era esperado.
2. O que entrou e saiu em **cada etapa**: candidatos, enviados, citados.
3. A hipótese, escrita **antes** da mudança.
4. A mudança, em uma frase.
5. A tabela: recall@5, MRR, fidelidade, abstenção correta, vazamento, p95 e custo.
6. O que piorou, e por que você aceita ou não.

**Critérios da etapa:** o relatório acima; uma piora plantada reprova o PR; ninguém vê guia proibido em nenhum caso.

**Refaça sem IA, em 45 minutos:** o exercício ao lado.

> [!DICA]
> Um resultado negativo bem explicado passa no gate. "Tentei, piorou nestas quatro perguntas, e por isto" mostra mais domínio que um ganho sem explicação.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f50/f50-gate/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f50-gate
```

## Erros comuns

- Mostrar só a pergunta que foi consertada.
- Mudar chunking e prompt juntos.
- Escrever a hipótese depois de ver o resultado.

## Teste-se

1. O que prova que uma correção funcionou?
2. Por que escrever a hipótese antes?
3. Um resultado negativo passa no gate?

## Para registrar no seu resumo

- Uma falha, uma causa, uma mudança.
- Tabela com o que melhorou e o que piorou.
- Hipótese antes, decisão depois.

## Gabarito

1. A tabela antes e depois, nas mesmas perguntas, incluindo o que piorou.
2. Para não inventar uma explicação que combine com o resultado.
3. Sim, se a causa e a decisão estiverem bem explicadas.
