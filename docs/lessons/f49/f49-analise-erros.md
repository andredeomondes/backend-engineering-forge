# Análise de erros

> **Pergunta central:** de 12 respostas erradas, o que eu conserto primeiro?

## Ideia central

A nota diz **que** algo está errado. A análise de erros diz **o quê**. É um trabalho manual e o de maior retorno: ler as falhas, uma a uma, escrever o que aconteceu e agrupar por causa.

Quase sempre poucas causas explicam a maioria. Sem essa leitura, a tendência é mexer no prompt, porque é fácil, mesmo quando o defeito está em um guia mal cortado.

## Modelo mental

```mermaid
flowchart TB
  F[resposta errada] --> A{"o trecho certo existe na base?"}
  A -->|não| C1[falta conteúdo]
  A -->|sim| B{"veio entre os candidatos?"}
  B -->|não| C2[busca ou chunking]
  B -->|sim| D{"chegou aos enviados?"}
  D -->|não| C3[ordenação]
  D -->|sim| E{"a resposta usou o trecho?"}
  E -->|não| C4[prompt ou modelo]
  E -->|sim| C5[a nota está errada]
```

## Na prática

1. Pegue de 20 a 50 falhas. Leia a entrada, os trechos e a saída. Não peça ao modelo para ler por você: a surpresa é o que ensina.
2. Escreva uma frase livre por falha. Só **depois** crie as categorias.
3. Ache a **primeira** etapa que errou. O resto é consequência.
4. Conte e ordene por quantidade × gravidade.
5. Conserte **uma** causa, rode a avaliação de novo e veja se outra piorou.

| Causa | Quantas | Gravidade | Prioridade |
|---|---|---|---|
| código de erro não encontrado | 7 | 2 | 14 |
| guia velho citado | 3 | 3 | 9 |
| resposta longa demais | 8 | 1 | 8 |

> [!DICA]
> Reserve lugar para "a nota está errada". Às vezes o caso de teste é que tinha a resposta desatualizada.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f49/f49-analise-erros/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f49-analise-erros
```

## Erros comuns

- Criar as categorias antes de ler.
- Consertar a falha mais recente ou a mais curiosa.
- Mudar três coisas de uma vez e não saber qual ajudou.

## Teste-se

1. Por que procurar a primeira etapa que errou?
2. Como priorizar as causas?
3. Por que consertar uma causa por vez?

## Para registrar no seu resumo

- Ler, anotar, agrupar, contar.
- Primeira etapa que falhou.
- Uma causa por vez, com a avaliação rodada de novo.

## Gabarito

1. Porque os erros seguintes costumam ser consequência dela.
2. Pela quantidade de casos multiplicada pela gravidade.
3. Para saber o efeito de cada mudança, inclusive os ruins.
