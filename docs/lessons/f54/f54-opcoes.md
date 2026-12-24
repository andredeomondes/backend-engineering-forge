# Apresentar opções: custo, prazo, risco e uma recomendação

> **Pergunta central:** como ajudo a pessoa a decidir sem empurrar a minha escolha nem jogar o problema no colo dela?

## Ideia central

Quem não é da área não decide entre "Redis ou PostgreSQL". Decide entre **resultados**: mais rápido, mais barato, menos risco. O seu trabalho é traduzir.

Leve de duas a três opções que você aceitaria fazer, e diga qual recomenda. Uma opção só parece imposição. Cinco opções parecem falta de trabalho.

## Modelo mental

```mermaid
flowchart LR
  D[dor combinada] --> O1[opção A: menor]
  D --> O2[opção B: equilíbrio]
  D --> O3[opção C: completa]
  O1 --> C[mesmos critérios]
  O2 --> C
  O3 --> C
  C --> R[recomendo B, porque...]
  R --> E[pessoa escolhe, e fica registrado]
```

## Na prática

| | A · Lista na porta | B · Mapa com reserva | C · Mapa e pagamento |
|---|---|---|---|
| resolve a cadeira dupla | não | sim | sim |
| fica pronto em | 1 semana | 6 semanas | 10 semanas |
| custo por mês | zero | baixo | baixo, mais taxa por venda |
| risco | continua manual | aprender a usar | dinheiro real e reembolso |

1. **Os mesmos critérios para todas.** Critério que só aparece na sua favorita é truque.
2. **Descarte antes** o que não resolve a dor principal, e diga que descartou.
3. **Recomende com um motivo** ligado à dor: "B, porque acaba com a cadeira dupla antes do próximo evento".
4. **Fale do que piora.** Toda opção tem um custo; quem o esconde perde a confiança depois.
5. **Registre a decisão** em três linhas: escolha, motivo e o que faria mudar de ideia. É um ADR em português comum.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f54/f54-opcoes/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f54-opcoes
```

## Erros comuns

- Explicar tecnologia em vez de consequência.
- Incluir uma opção ruim só para a sua parecer boa.
- Sair da conversa sem saber quem decidiu o quê.

## Teste-se

1. Quantas opções levar?
2. O que toda opção precisa mostrar?
3. O que registrar depois?

## Para registrar no seu resumo

- Consequência, não tecnologia.
- Mesmos critérios.
- Recomendar e registrar.

## Gabarito

1. Duas ou três que você aceitaria fazer, com uma recomendação.
2. O que piora, e não só o que melhora.
3. A escolha, o motivo e o que faria mudar de ideia.
