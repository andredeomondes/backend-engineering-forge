# Redes neurais: a ideia por dentro

> **Pergunta central:** o que significa dizer que uma rede "aprende"?

## Ideia central

Uma rede neural é uma conta com muitos números ajustáveis, os **pesos**. Aprender é repetir quatro passos: fazer uma previsão, medir o erro, descobrir em que direção cada peso reduz esse erro e dar um passo pequeno nessa direção.

Essa direção se chama **gradiente**, e o tamanho do passo é a **taxa de aprendizado**. Um LLM faz o mesmo, com bilhões de pesos, tentando prever o próximo token.

## Modelo mental

```mermaid
flowchart LR
  E[entrada] --> P[previsão = peso × entrada + viés]
  P --> L[erro]
  L --> G[gradiente de cada peso]
  G --> A["peso −= taxa × gradiente"]
  A --> P
```

## Na prática

Com um peso só dá para ver tudo. Queremos aprender `y = 2x`:

- `peso = 0`, `x = 3`, `y = 6`. Previsão: `0`. Erro: `0 − 6 = −6`.
- Perda: `(−6)² = 36`. Gradiente: `2 × erro × x = −36`.
- Com taxa `0,01`: `peso = 0 − 0,01 × (−36) = 0,36`. Foi na direção certa.

Entre as camadas entra uma função **não linear**, como a ReLU (`max(0, x)`). Sem ela, dez camadas equivalem a uma só, e a rede aprende apenas retas.

| Sintoma | Causa provável |
|---|---|
| a perda explode | taxa alta demais |
| a perda quase não muda | taxa baixa demais |
| ótima no treino, ruim em dados novos | sobreajuste |

> [!DICA]
> Confira um gradiente mudando o peso um pouquinho e vendo quanto a perda muda. Se não bater, há um erro na conta.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f40/f40-redes-neurais/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f40-redes-neurais
```

## Erros comuns

- Achar que mais camadas sempre ajudam.
- Não acompanhar a perda em dados que não estão no treino.
- Tratar a rede como mágica: são multiplicações e somas.

## Teste-se

1. O que é o gradiente?
2. Por que existe uma função não linear entre as camadas?
3. O que acontece com taxa de aprendizado alta demais?

## Para registrar no seu resumo

- Prever, medir, achar a direção, dar um passo.
- Taxa: nem alta nem baixa.
- Não linearidade entre camadas.

## Gabarito

1. A direção e a força com que mudar um peso altera o erro.
2. Porque sem ela várias camadas equivalem a uma só conta linear.
3. Os passos passam do ponto, e a perda pode explodir.
