# Escopo de uma página: o que entra, o que fica fora e a meta

> **Pergunta central:** como fecho um escopo pequeno sem prometer o que não vou entregar?

## Ideia central

Escopo é um acordo sobre o que **não** será feito. Uma página basta: o problema, quem sofre, o que entra na primeira versão, o que fica fora, como medir se ajudou e o que pode dar errado.

Cada item que entra aponta para uma dor da descoberta. Se não aponta, é vontade sua, e vontade custa semanas.

## Modelo mental

```mermaid
flowchart TD
  D[dores com evidência] --> E{cabe na v1?}
  E -->|sim| I[entra, ligado à dor]
  E -->|não| F[fora, dito por escrito]
  I --> M[meta: hoje é X, queremos Y]
  M --> O[organizador lê e concorda]
```

## Na prática

**Modelo de uma página:**

| Parte | Exemplo para a plate.ia |
|---|---|
| Problema | o lugar é vendido duas vezes, porque a planilha não trava |
| Para quem | grupo de teatro com 60 lugares e 2 eventos por mês |
| Entra | mapa de lugares, reserva com prazo, ingresso com código |
| Fora | pagamento, aplicativo de celular, várias salas |
| Meta | lugares duplicados por evento: hoje 2, queremos 0 |
| Riscos | internet ruim na porta; plano: lista impressa |

1. **Meta tem dois números**: o de hoje e o desejado. "Melhorar a experiência" não é meta.
2. **Cinco itens no máximo** na primeira versão.
3. **Diga o que fica fora em voz alta.** O silêncio vira cobrança depois.
4. Pedido novo no meio? Troque por um item do mesmo tamanho ou deixe para a próxima versão.

Este documento é também a **especificação** que você entrega ao Claude Code ou ao Codex. Um escopo vago gera código vago, só que mais rápido.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f54/f54-escopo/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f54-escopo
```

## Erros comuns

- Meta sem o número de hoje, que ninguém consegue comparar depois.
- Item que entra "porque todo sistema tem".
- Escopo que só você leu.

## Teste-se

1. Para que serve a lista do que fica fora?
2. O que uma boa meta precisa ter?
3. Chegou um pedido novo no meio. E agora?

## Para registrar no seu resumo

- Uma página.
- Cada item aponta para uma dor.
- Meta com antes e depois.

## Gabarito

1. Para combinar cedo o que não será entregue e evitar cobrança depois.
2. Um número de hoje, um número desejado e como medir.
3. Troca por outro item do mesmo tamanho ou vai para a próxima versão.
