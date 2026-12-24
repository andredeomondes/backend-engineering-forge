# Deploy com evals, teste de fumaça, rollback e alarme de gasto

> **Pergunta central:** a versão nova subiu e está respondendo. Como eu sei que ela funciona, e quem decide voltar?

## Ideia central

Um deploy não termina quando a versão nova responde. Termina quando você **provou** que ela funciona com tráfego de verdade. Entre uma coisa e outra há quatro portões: avaliação antes, **teste de fumaça** logo depois, comparação com a versão antiga por alguns minutos e um alarme de gasto, porque uma mudança de prompt pode dobrar a conta sem dar erro nenhum.

A decisão de voltar é **automática**, com números combinados antes. No meio de um problema, as pessoas tendem a esperar "só mais um pouco".

## Modelo mental

```mermaid
flowchart LR
  E[evals passam] --> D[sobe para 10%]
  D --> F{fumaça ok?}
  F -->|não| R[volta]
  F -->|sim| C{"erro, p95 e custo parecidos com a antiga?"}
  C -->|pior| R
  C -->|poucos dados| D
  C -->|sim| T[100%]
  R --> P[postmortem curto]
```

## Na prática

**Teste de fumaça:** de 3 a 5 verificações, em menos de um minuto, contra o endereço real: entrar, abrir um chamado marcado como teste, ler, perguntar algo de resposta conhecida. Depois, limpe os dados.

**Comparação:** olhe as duas versões na **mesma** janela de tempo. Comparar com ontem mistura o efeito da mudança com o do horário.

**Voltar precisa ser possível.** Uma migration que apaga uma coluna impede o retorno. Por isso, acrescentar e remover ficam em deploys separados.

**Gasto:** dois alarmes. Um no provedor de IA e outro na AWS, com **corte** e não só aviso: acima do teto diário, a IA para, e o produto continua sem ela, como no Bloco 3.

> [!DICA]
> Ensaie a volta em um dia tranquilo e cronometre. Um rollback que nunca foi feito é uma hipótese.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f10/f10-recovery-validation/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f10-recovery-validation
```

## Erros comuns

- Declarar sucesso porque `/health` respondeu.
- Comparar 40 requisições da nova com 4 milhões da antiga.
- Alarme de gasto que só manda e-mail.

## Teste-se

1. O que um teste de fumaça verifica?
2. Por que comparar na mesma janela de tempo?
3. Por que a decisão de voltar é automática?

## Para registrar no seu resumo

- Evals, fumaça, comparação e gasto.
- Números combinados antes; volta automática.
- Rollback ensaiado e cronometrado.

## Gabarito

1. Que os poucos caminhos principais funcionam na versão que acabou de subir.
2. Para não confundir o efeito da mudança com o do horário.
3. Porque, na hora do problema, a tendência é esperar demais.
