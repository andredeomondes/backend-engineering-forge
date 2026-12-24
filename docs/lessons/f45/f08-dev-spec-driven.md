# Desenvolvimento com IA guiado por spec: spec → plano → teste → código

> **Pergunta central:** como uso um assistente de código para ir mais rápido sem aceitar código que ninguém entendeu?

## Ideia central

Pedir "faça a funcionalidade X" a um assistente e aceitar o resultado é a forma mais rápida de acumular código frágil. O **desenvolvimento guiado por spec** troca o pedido vago por uma sequência em que **você mantém o julgamento**: escreve a especificação, o assistente propõe um plano, você aprova, os **testes vêm antes do código**, e só então a implementação — revisada por você.

A IA acelera a digitação; a responsabilidade de saber o que é correto continua sendo sua.

## Modelo mental

```mermaid
flowchart LR
  S[Spec · critérios verificáveis] --> P[Plano · sem mexer em arquivo]
  P --> T[Teste que falha]
  T --> C[Código em diff pequeno]
  C --> R[Você lê o diff]
  R -->|não explico| P
  R -->|explico| M[Integra]
```

```text
spec (o quê e por quê) ─▶ plano (passos, arquivos) ─▶ testes (o que prova que funciona)
                                                          │
                                           implementação ◀┘ ─▶ rodar testes ─▶ revisar diff ─▶ commit
```

- **Spec**: problema, comportamento esperado, casos de borda e o que está **fora** do escopo.
- **Plano**: passos pequenos e verificáveis; discordar aqui é barato, depois é caro.
- **Teste primeiro**: ele é o critério de aceite objetivo que a IA tem de satisfazer.
- **Revisão de diff**: você lê o que mudou, procura mudanças fora do pedido e justifica cada trecho.
- **Commits pequenos**: facilitam reverter o que a IA errou.

## Na prática

Um bom pedido tem contexto e critério de aceite:

```text
Objetivo: endpoint GET /chamados/:id que devolve 404 se não existir.
Restrições: não alterar o schema do banco; seguir o padrão de src/chamados.
Aceite: testes em chamados.test.ts passam; novo teste cobre o 404.
Antes de codar: me mostre o plano.
```

> [!DICA]
> Peça ao assistente para **explicar** o que escreveu e **apontar riscos**. Se você não consegue explicar o trecho, ele não está pronto para entrar.

> [!ATENCAO]
> O assistente pode inventar APIs que não existem, ignorar convenções do projeto ou "consertar" um teste em vez do código. Rode tudo e leia o diff.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f45/f08-dev-spec-driven/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f08-dev-spec-driven
```

## Erros comuns

- Aceitar grandes diffs sem ler.
- Deixar a IA alterar os testes para passarem.
- Pular o plano e descobrir tarde que a direção estava errada.
- Pedir muita coisa de uma vez.

## Teste-se

1. Por que escrever o teste antes da implementação ajuda ao usar IA?
2. O que deve constar numa spec?
3. Cite dois sinais de que o assistente "trapaceou".

## Para registrar no seu resumo

- Spec → plano → teste → código → revisão.
- Passos pequenos, commits pequenos.
- Eu sou responsável por entender e aprovar cada mudança.

## Gabarito

1. O teste define o comportamento esperado de forma verificável; você confere o resultado da IA rodando o teste, não lendo e confiando.
2. Objetivo, entradas e saídas com exemplos, regras e casos de borda, o que está fora do escopo e o critério de pronto.
3. Mudar o teste para passar, ou devolver um valor fixo que só atende o caso testado (hardcode).
