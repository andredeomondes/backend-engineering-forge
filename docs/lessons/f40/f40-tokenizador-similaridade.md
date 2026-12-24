# Projeto: motor de similaridade textual

> **Pergunta central:** até onde dá para ir na busca de textos sem nenhum modelo de IA?

## Ideia central

Antes dos embeddings, a busca já funcionava bem com contagem de palavras, e ainda funciona. O **TF-IDF** dá peso alto a uma palavra que aparece muito **neste** texto e pouco nos **outros**. "O" e "de" aparecem em todos e quase não contam; "roteador" aparece em poucos e distingue.

É a sua linha de base. Se a busca com embeddings não ganha dela nas suas perguntas, a complexidade a mais não se paga.

## Modelo mental

```mermaid
flowchart LR
  T[texto] --> N[minúsculas, sem acento, só palavras]
  N --> F["TF: frequência no texto"]
  N --> I["IDF: raridade na coleção"]
  F --> P["peso = TF × IDF"]
  I --> P
  P --> C[cosseno entre pergunta e textos]
```

## Na prática

Três textos: "reiniciar o roteador", "trocar o toner" e "reiniciar o computador".

- "o" aparece nos 3: `ln(3/3) = 0`. Não ajuda em nada.
- "roteador" aparece em 1: `ln(3/1) ≈ 1,10`.
- "reiniciar" aparece em 2: `ln(3/2) ≈ 0,41`.

Uma pergunta com "roteador" encontra o primeiro com folga. Uma pergunta com "wifi" não encontra **nada**, porque a palavra não existe na coleção. É aí que os embeddings ajudam: eles aproximam significados.

| | TF-IDF | Embeddings |
|---|---|---|
| código de erro, nome próprio | ótimo | fraco |
| sinônimo, outra forma de dizer | fraco | ótimo |
| explicar o resultado | fácil | difícil |

Por isso a plate.ia combina os dois.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f40/f40-tokenizador-similaridade/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f40-tokenizador-similaridade
```

## Erros comuns

- Pular a linha de base e não saber quanto o embedding melhorou.
- Calcular o IDF incluindo a pergunta.
- Esquecer acentos: "conexao" e "conexão" viram palavras diferentes.

## Teste-se

1. O que significa um IDF alto?
2. Onde o TF-IDF ganha dos embeddings?
3. Onde ele falha?

## Para registrar no seu resumo

- Peso alto: frequente aqui, raro nos outros.
- Linha de base antes do modelo.
- Exato e sentido se completam.

## Gabarito

1. Que a palavra é rara na coleção e ajuda a distinguir textos.
2. Em termos exatos, como códigos de erro e nomes.
3. Quando a pergunta usa outra palavra para a mesma ideia.
