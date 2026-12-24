# Avaliação em produção: amostra, feedback e canário

> **Pergunta central:** os evals passaram no CI; como descubro que a qualidade caiu com usuários de verdade?

## Ideia central

O conjunto de avaliação é uma foto do passado. Em produção aparecem perguntas novas, guias mudam e o provedor atualiza o modelo. A **avaliação online** olha uma amostra do tráfego real e avisa quando algo piora.

São três fontes: o que o **código** mede em tudo, como abstenção e erro de schema; o que um **juiz** avalia em uma amostra; e o que o **usuário** faz, como clicar em "não ajudou". Uma mudança entra primeiro como **canário**: uma parte pequena usa a versão nova, e você compara.

## Modelo mental

```mermaid
flowchart LR
  T[tráfego] --> D{canário?}
  D -->|"5%"| N[versão nova]
  D -->|"95%"| V[versão atual]
  N --> S["amostra, feedback e custo"]
  V --> S
  S --> C{comparação}
  C -->|melhor ou igual| P[aumenta]
  C -->|pior| R[volta]
  S -->|caso ruim| G[vira caso do conjunto de avaliação]
```

## Na prática

1. **Sorteio estável.** A mesma pessoa cai sempre na mesma versão. Use um hash do id, não `random()`.
2. **Regra de parada antes de começar.** "Volta se a nota cair 3 pontos ou se houver 1 vazamento." Escolher o limite depois de ver o número é se enganar.
3. **Poucos dados não provam nada.** Com 10 respostas de cada lado, uma diferença de 10 pontos pode ser acaso. Defina um mínimo.
4. **Falha grave não entra na média.** Um vazamento derruba a versão, mesmo com nota alta.
5. **Feche o ciclo.** Todo caso ruim, depois de limpo de dados pessoais, vira um caso do conjunto que roda no CI.

| Ferramenta | Serve para |
|---|---|
| Langfuse, LangSmith, Phoenix | traces, notas e conjuntos no mesmo lugar |
| Ragas, DeepEval, promptfoo | métricas e execução de evals prontas |

Elas economizam tempo. A definição do que é uma resposta boa continua sendo sua.

> [!PRATICA]
> Quem clica em "não ajudou" é uma minoria. Use o feedback para **achar** casos, não como nota do sistema.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f49/f49-evals-producao/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f49-evals-producao
```

## Erros comuns

- Trocar de versão a cada pergunta e confundir o usuário.
- Aumentar o canário porque "parece melhor".
- Guardar a pergunta real no repositório de evals.

## Teste-se

1. Por que o sorteio do canário usa hash do usuário?
2. O que fazer com uma falha grave e média alta?
3. O que acontece com um caso ruim de produção?

## Para registrar no seu resumo

- Código em tudo, juiz na amostra, usuário como pista.
- Regra de parada escrita antes.
- Caso ruim vira teste.

## Gabarito

1. Para a mesma pessoa ver sempre a mesma versão.
2. Voltar a versão, porque falha grave não entra na média.
3. É limpo e entra no conjunto de avaliação.
