# Debugging: reproduzir, formular hipótese e teste de regressão

> **Pergunta central:** como acho a causa de um bug em vez de ficar mudando código até "parecer funcionar"?

## Ideia central

Debugar é **método científico em miniatura**. Mudar coisas ao acaso até o erro sumir não prova nada: o bug pode ter só se escondido. O ciclo confiável é: **reproduzir** de forma consistente, **observar** o que realmente acontece, **formular uma hipótese** que prevê algo verificável, **testar a hipótese**, corrigir e deixar um **teste de regressão** que falha sem a correção.

## Modelo mental

```text
reproduzir ─▶ observar ─▶ hipótese ─▶ experimento ─▶ corrigir ─▶ teste de regressão
   ▲                                       │
   └────────── hipótese refutada ◀─────────┘
```

- Sem reprodução confiável, você não sabe se consertou.
- **Reduza** o caso: remova código até restar o menor exemplo que ainda falha.
- Uma hipótese boa diz "se X for a causa, então ao logar Y verei Z".
- O erro mais perto do sintoma raramente é a causa; siga o dado para trás até onde ele ficou errado.

## Na prática

1. **Reproduza** com entrada fixa. Escreva o caso como um teste que falha.
2. **Leia a mensagem de erro e o stack trace** de cima para baixo; o primeiro frame seu é o melhor ponto de partida.
3. **Observe**: `console.log` com rótulo, ou o depurador (`node --inspect`, breakpoints no editor) para inspecionar valores reais.
4. **Bisecte**: comente metade do fluxo, ou use `git bisect` para achar o commit que introduziu o problema.
5. **Corrija** a causa, não o sintoma.
6. **Mantenha o teste**: ele agora impede o bug de voltar.

```ts
test("não divide por zero ao calcular média de lista vazia", () => {
  expect(media([])).toBe(0);   // escrito ANTES da correção, falhava
});
```

> [!DICA]
> Explique o problema em voz alta (ou por escrito) para outra pessoa — ou para um patinho de borracha. Muitas vezes a causa aparece no meio da explicação.

> [!ATENCAO]
> "Funcionou na minha máquina" sem entender por quê é um bug adiado. Descubra a diferença entre os ambientes.

## Erros comuns

- Mudar várias coisas de uma vez.
- Corrigir o sintoma (tratar `null`) sem achar de onde veio.
- Fechar o bug sem teste de regressão.
- Ignorar o stack trace.

## Teste-se

1. Por que reproduzir vem antes de corrigir?
2. O que torna uma hipótese testável?
3. Para que serve o teste de regressão?

## Para registrar no seu resumo

- Reproduzir → hipótese → experimento → correção → regressão.
- Reduza o caso; bisecte; um passo por vez.

## Gabarito

1. Sem reproduzir, você não sabe se a correção funcionou ou se o bug só se escondeu.
2. Prever algo observável: "se a causa for X, ao registrar Y verei Z". Se a previsão falhar, a hipótese cai.
3. Impedir que o bug volte: ele falha sem a correção e passa com ela.
