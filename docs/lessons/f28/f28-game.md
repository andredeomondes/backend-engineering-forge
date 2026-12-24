# Pedra/papel/tesoura com rodada, placar e reinício

> **Pergunta central:** como modelo um programa interativo pequeno sem que a lógica fique espalhada pela tela?

## Ideia central

Um jogo é o melhor exemplo de **estado + regras + exibição**. O estado diz *onde estamos* (placar, rodada, última jogada). As regras são **funções puras**: dadas duas jogadas, devolvem o resultado, sem tocar na tela. A exibição só lê o estado e desenha. Quando essas três partes são separadas, você consegue **testar a regra sem abrir o navegador**.

## Modelo mental

```mermaid
stateDiagram-v2
  [*] --> Jogando
  Jogando --> Jogando: rodada sem vencedor final
  Jogando --> Fim: alguém fez 3 pontos
  Fim --> Jogando: reiniciar
```

```text
clique do jogador ──▶ jogar(escolha)
                         │  computador escolhe
                         ▼
                  decidir(a, b) → "vitoria" | "derrota" | "empate"   (pura, testável)
                         │
                         ▼
                  atualiza estado { placar, rodada } ──▶ render()
```

- **Função pura**: mesma entrada, mesma saída, sem efeitos colaterais. É a parte fácil de testar.
- **Estado único**: um objeto com tudo que a tela precisa. "Reiniciar" vira apenas voltar ao estado inicial.
- A aleatoriedade fica **isolada** (`escolherComputador()`), para você poder trocar por um valor fixo nos testes.

## Na prática

```js
const vence = { pedra: "tesoura", tesoura: "papel", papel: "pedra" };

export function decidir(jogador, computador) {
  if (jogador === computador) return "empate";
  return vence[jogador] === computador ? "vitoria" : "derrota";
}

export function estadoInicial() {
  return { rodada: 0, placar: { vitoria: 0, derrota: 0, empate: 0 } };
}

export function jogar(estado, jogador, computador) {
  const resultado = decidir(jogador, computador);
  return {
    rodada: estado.rodada + 1,
    placar: { ...estado.placar, [resultado]: estado.placar[resultado] + 1 },
  };
}
```

`jogar` **devolve um estado novo** em vez de alterar o antigo; isso facilita comparar antes/depois e desfazer.

> [!NA PRATICA]
> Teste `decidir` com os 9 pares possíveis. Uma tabela de casos pega qualquer regra invertida.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f28/f28-game/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f28-game
```

## Erros comuns

- Misturar `Math.random()` com a regra, tornando-a impossível de testar.
- Esquecer de desabilitar ou reiniciar o jogo no fim, deixando placar inconsistente.
- Mutar o estado em vários lugares da tela.
- Validar a escolha só na interface; a função deve rejeitar jogada inválida também.

## Teste-se

1. O que torna `decidir` uma função pura?
2. Como reiniciar o jogo sem recarregar a página?
3. Por que isolar a escolha aleatória do computador?

## Para registrar no seu resumo

- Regra pura + estado + `render`.
- Estado novo a cada jogada, sem mutar o antigo.
- Aleatoriedade isolada para poder testar.

## Gabarito

1. Recebe as jogadas e devolve o resultado, sem ler nem mudar nada de fora e sempre igual para a mesma entrada.
2. Voltando o estado ao inicial e redesenhando a tela a partir dele.
3. Para testar a regra com jogadas fixas; o sorteio entra como parâmetro ou função injetada.
