# Exercício · Desenhos: ingestão e busca do RAG e sistema de notificações

Faça a conta dos dois desenhos.

- `trechosDaBase({ guias, palavrasPorGuia, palavrasPorTrecho, sobreposicao })`: o passo é `palavrasPorTrecho - sobreposicao`; arredonde para cima os trechos **por guia**. O primeiro trecho cobre `palavrasPorTrecho` palavras.
- `espacoDosVetoresMB({ trechos, dimensoes })`: 4 bytes por número, em MB de 10⁶ bytes.
- `cabeNoOrcamento(etapas, limiteMs)`: `etapas` é `[{ nome, ms, paralelo? }]`. Etapas com o mesmo valor de `paralelo` rodam juntas e contam só a mais lenta. Devolve `{ total, cabe, maior }`, com o nome da etapa mais demorada.
- `minutosDoAvisoGeral({ usuarios, porSegundo, reservado })`: `reservado` é a fração da capacidade guardada para mensagens urgentes.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f50-desenhos
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. As duas buscas da híbrida somam tempo ou rodam lado a lado?
2. Trechos por guia: `1 + ceil((palavras - trecho) / passo)`, com mínimo de 1.
3. Agrupe as etapas paralelas num `Map` guardando o maior tempo.

## Leve para o projeto

O orçamento por etapa vira o painel de latência do Bloco 4.
