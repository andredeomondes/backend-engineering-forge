# Reranking: reordenar candidatos e medir o ganho

> **Pergunta central:** o trecho certo está entre os 30 primeiros, mas em 12º. Como ele chega ao topo?

## Ideia central

A busca vetorial compara dois resumos feitos **separadamente**: o da pergunta e o do trecho. É rápida e um pouco grosseira. Um **reranker** lê a pergunta e o trecho **juntos** e dá uma nota mais precisa. É lento demais para a base inteira, mas cabe em 30 candidatos.

São dois papéis. A busca garante que o trecho certo **esteja na lista** (recall). O reranker o leva **ao topo** (precisão). Se o trecho nem está entre os 30, nenhum reranker resolve.

## Modelo mental

```mermaid
flowchart LR
  B["10.000 trechos"] -->|busca, rápida| C[30 candidatos]
  C -->|reranker, precisa| T[5 melhores]
  T --> M[modelo responde]
```

## Na prática

**Antes de adotar, faça duas perguntas:**

1. O recall@30 é bem maior que o recall@5? Se não for, há pouco a ganhar.
2. O ganho paga a espera? Um reranker acrescenta de dezenas a centenas de milissegundos.

| Sintoma | O que atacar |
|---|---|
| certo fora dos 30 | chunking, busca híbrida |
| certo entre 6 e 30 | reranking |
| certo no topo, resposta ruim | prompt ou modelo |

**Falha:** o reranker é um extra. Se ele cair ou demorar, devolva a ordem da busca e registre o aviso.

**Corte por nota:** o reranker também ajuda a **se abster**. Se a melhor nota for baixa, talvez não haja resposta. Escolha o corte com o conjunto de validação.

> [!ATENCAO]
> Verifique o limite de tokens do reranker. Um trecho longo pode ser cortado sem aviso, e a nota sai errada.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f35/f35-reranking/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f35-reranking
```

## Erros comuns

- Usar reranker para compensar um chunking ruim.
- Enviar 200 candidatos e triplicar o tempo de resposta.
- Deixar a busca inteira cair porque o reranker caiu.

## Teste-se

1. Por que o reranker é mais preciso que a busca vetorial?
2. Em que caso ele não ajuda?
3. O que fazer se ele falhar?

## Para registrar no seu resumo

- Busca traz, reranker ordena.
- Recall@30 contra recall@5 diz se vale.
- Falhou: segue com a ordem da busca.

## Gabarito

1. Porque lê a pergunta e o trecho juntos.
2. Quando o trecho certo nem está entre os candidatos.
3. Usar a ordem original da busca e registrar o aviso.
