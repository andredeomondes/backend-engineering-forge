# Tokenização, embeddings e transformers

> **Pergunta central:** o que acontece com o meu texto entre a tela e o modelo?

## Ideia central

O modelo não lê letras nem palavras: lê **tokens**, pedaços comuns de texto. Palavras frequentes viram um token; palavras raras viram vários. É por isso que o custo, o limite de contexto e até alguns erros, como contar letras, dependem de tokens.

Cada token vira um vetor. Dentro do modelo, cada vetor é atualizado olhando os vizinhos, e assim "banco" fica diferente em "banco de dados" e "banco da praça". Um **modelo de embedding** resume o texto inteiro em um vetor só, feito para comparar.

## Modelo mental

```mermaid
flowchart LR
  T["reiniciar o roteador"] --> K["rein · iciar · o · rote · ador"]
  K --> I[números de identificação]
  I --> V[um vetor por token]
  V --> A[camadas de atenção]
  A --> G[LLM: próximo token]
  A --> E[modelo de embedding: um vetor do texto]
```

## Na prática

O método mais usado, **BPE**, aprende os pedaços a partir de um texto:

1. comece com letras;
2. conte os pares vizinhos;
3. junte o par mais comum num símbolo novo;
4. repita até ter o tamanho de vocabulário desejado.

**Consequências no dia a dia:**

- Português costuma gastar mais tokens que inglês para dizer o mesmo. Meça com o contador do provedor.
- Conte a **saída** também: ela é mais cara.
- Embedding tem limite próprio. Texto maior pode ser cortado **sem aviso**.
- Trocou de modelo de embedding? Gere **todos** os vetores de novo. Vetores de modelos diferentes não se comparam.

> [!DICA]
> Guarde, junto de cada vetor, o nome e a versão do modelo que o gerou.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f40/f40-tokenizacao-embeddings/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f40-tokenizacao-embeddings
```

## Erros comuns

- Estimar tokens por número de palavras e estourar o limite.
- Misturar vetores de dois modelos no mesmo índice.
- Usar um LLM de conversa para gerar embedding.

## Teste-se

1. O que é um token?
2. Por que reindexar tudo ao trocar o modelo de embedding?
3. Qual a diferença entre LLM e modelo de embedding?

## Para registrar no seu resumo

- Custo e limite são em tokens.
- BPE junta os pares mais comuns.
- Um índice, um modelo.

## Gabarito

1. Um pedaço de texto do vocabulário do modelo; pode ser uma palavra ou parte dela.
2. Porque vetores de modelos diferentes não estão no mesmo espaço.
3. O LLM gera o próximo token; o de embedding resume o texto em um vetor para comparar.
