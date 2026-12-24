# Busca híbrida: texto e vetor juntos

> **Pergunta central:** como acho tanto "erro E-502" quanto "a internet caiu" na mesma busca?

## Ideia central

A busca **vetorial** entende sinônimos e se perde em códigos, siglas e nomes. A busca **por texto** acerta o termo exato e não entende outra forma de dizer. Os erros são diferentes, e por isso juntar as duas costuma ganhar das duas.

O problema é somar as notas: uma vai de 0 a 1, e a outra pode ser 14,7. A saída simples é ignorar as notas e usar só a **posição** em cada lista. Isso se chama **fusão por posição recíproca**, ou RRF.

## Modelo mental

```mermaid
flowchart LR
  P[pergunta] --> V["vetorial: B, A, C"]
  P --> T["texto: C, B, D"]
  V --> F["RRF: soma 1 / (60 + posição)"]
  T --> F
  F --> R["B, C, A, D"]
```

## Veja em movimento

```animacao
busca-hibrida
```

## Na prática

Faça a conta com `k = 60`:

- B: 1º na vetorial e 2º no texto → `1/61 + 1/62 ≈ 0,0325`
- C: 3º e 1º → `1/63 + 1/61 ≈ 0,0323`
- A: 2º na vetorial, ausente no texto → `1/62 ≈ 0,0161`

Quem aparece bem nas **duas** listas sobe. O `k` suaviza a diferença entre o 1º e o 2º lugar; 60 é o valor mais comum, e raramente vale mexer.

No PostgreSQL, a busca por texto em português usa `to_tsvector('portuguese', body)` com índice GIN e `websearch_to_tsquery`. Para códigos como `E-502`, teste também a configuração `simple`, que não altera as palavras.

1. Peça mais candidatos do que precisa em cada lista, como 30, e funda.
2. As **duas** consultas aplicam o mesmo filtro de permissão.
3. Meça as três: só texto, só vetor e híbrida.

> [!DICA]
> Se a híbrida não ganhou, leia as perguntas em que ela perdeu. Muitas vezes o problema está no chunking.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f35/f35-rag-hibrido/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f35-rag-hibrido
```

## Erros comuns

- Somar notas de escalas diferentes.
- Esquecer o filtro de permissão em uma das consultas.
- Adotar a híbrida sem medir contra a mais simples.

## Teste-se

1. Por que não somar as notas das duas buscas?
2. O que o RRF usa no lugar das notas?
3. Quando a busca por texto ganha?

## Para registrar no seu resumo

- Vetor para sentido, texto para termo exato.
- RRF: soma de 1 / (k + posição).
- Mesmo filtro nas duas; medir as três.

## Gabarito

1. Porque elas têm escalas diferentes e uma dominaria a outra.
2. A posição de cada resultado em cada lista.
3. Em termos exatos, como códigos, siglas e nomes próprios.
