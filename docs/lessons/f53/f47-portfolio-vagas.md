# Portfólio, currículo e primeiras candidaturas

> **Pergunta central:** em dois minutos, um recrutador entende o que você fez, como provar e por que importa?

## Ideia central

Quem avalia abre seu repositório por pouco tempo. Um projeto fundo e demonstrável vale mais que dez parecidos com tutorial. O que diferencia não é a lista de tecnologias: é **um problema claro, um resultado medido e um limite assumido**.

Candidatar-se não é o prêmio do fim. É uma fonte de dados: as vagas mostram o que pedem, e as entrevistas mostram onde você trava. Por isso começa agora, antes de se sentir pronto.

## Modelo mental

```mermaid
flowchart LR
  P[Projeto demonstrável] --> R[README em inglês + demo curta]
  R --> C[Currículo de 1 página]
  C --> V[5 candidaturas por semana]
  V --> E[Entrevistas e recusas]
  E --> A[O que pediram e onde travei]
  A --> P
```

## Na prática

**Uma linha de currículo** tem ação, tecnologia e número com contexto:

- Fraca: "Desenvolvi uma API com NestJS, Redis e IA."
- Forte: "Construí uma central de chamados (NestJS, PostgreSQL, BullMQ) em que abrir chamado continua respondendo em 180 ms no p95 com o provedor de IA fora do ar. Teste de carga local, 50 usuários."

**README, nesta ordem:** problema em uma frase, demo, diagrama, como rodar, resultados medidos, uma decisão com a alternativa, limites conhecidos.

**Demo de 2 minutos:** o problema (15 s), o fluxo principal (45 s), **uma falha provocada** (40 s) e o que vem depois (20 s). Desligar o provedor ao vivo prova mais que qualquer texto.

**Leia 20 vagas** e conte quantas pedem cada coisa. Só estude algo novo por causa de vaga se aparecer em pelo menos um terço delas.

> [!ATENCAO]
> Não escreva número que você não mediu. A primeira pergunta da entrevista será "como você mediu?".

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f47/f47-portfolio-vagas/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f47-portfolio-vagas
```

## Erros comuns

- Listar 25 tecnologias sem dizer o que fez com elas.
- Esconder os limites do projeto: quem avalia percebe.
- Esperar estar pronto para se candidatar.

## Teste-se

1. O que uma boa linha de currículo tem?
2. Por que provocar uma falha na demo?
3. Para que servem as recusas?

## Para registrar no seu resumo

- Problema, número medido e limite.
- README e demo antes do currículo.
- Contagem das 20 vagas.

## Gabarito

1. Ação, tecnologia e um resultado com número e contexto.
2. Porque mostra que o sistema foi pensado para dar errado.
3. Como dados sobre o que o mercado pede e onde você trava.
