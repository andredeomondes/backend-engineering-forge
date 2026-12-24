# Vetores, produto escalar e similaridade de cosseno

> **Pergunta central:** como um computador decide que dois textos falam da mesma coisa?

## Ideia central

Um **vetor** é uma lista de números que representa algo: um texto vira, por exemplo, 384 números. Textos com sentido parecido ficam apontando para direções parecidas. Comparar textos passa a ser comparar **direções**.

O **produto escalar** multiplica posição por posição e soma. Ele cresce quando os vetores apontam para o mesmo lado, mas também quando são grandes. O **cosseno** divide pelo tamanho dos dois e deixa só a direção: `1` é a mesma, `0` é sem relação e `-1` é oposta.

## Modelo mental

```mermaid
flowchart LR
  T1["não consigo entrar"] --> V1["[0,9 · 0,1 · 0,2]"]
  T2["esqueci a senha"] --> V2["[0,8 · 0,2 · 0,1]"]
  T3["impressora sem papel"] --> V3["[0,1 · 0,9 · 0,3]"]
  V1 ---|cosseno alto| V2
  V1 ---|cosseno baixo| V3
```

## Na prática

Faça uma conta à mão, com `a = [3, 4]` e `b = [6, 8]`:

- produto escalar: `3×6 + 4×8 = 50`;
- tamanhos: `√(9+16) = 5` e `√(36+64) = 10`;
- cosseno: `50 / (5 × 10) = 1`. Mesma direção, tamanhos diferentes.

Uma **matriz** é uma pilha de vetores. Multiplicar a matriz de trechos pela pergunta faz todos os produtos escalares de uma vez.

Se os vetores já têm tamanho 1, o cosseno **é** o produto escalar. Por isso muitos sistemas normalizam ao gravar e economizam conta na busca.

> [!ATENCAO]
> Um cosseno de `0,8` não significa "80% parecido". A escala muda de um modelo para outro. Compare notas do **mesmo** modelo e escolha o corte medindo.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f40/f40-algebra-linear/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f40-algebra-linear
```

## Erros comuns

- Comparar vetores de modelos diferentes.
- Usar produto escalar sem normalizar e favorecer vetores grandes.
- Copiar um corte de `0,7` de um tutorial.

## Teste-se

1. O que o cosseno ignora que o produto escalar considera?
2. Quando o cosseno é igual ao produto escalar?
3. Por que não copiar um corte pronto?

## Para registrar no seu resumo

- Texto → vetor → direção.
- Cosseno = produto escalar dividido pelos tamanhos.
- Corte se escolhe medindo.

## Gabarito

1. O tamanho dos vetores; ele olha só a direção.
2. Quando os dois vetores têm tamanho 1.
3. Porque a escala das notas muda entre modelos e dados.
