# Exercício · Timeout, retry e falha do provedor de IA

Escreva `comResiliencia(tarefa, opcoes)`, que protege a chamada ao provedor.

- `tarefa(signal)` recebe um `AbortSignal`. Cada tentativa tem `prazoMs`; ao vencer, o sinal é abortado, e a tentativa falha.
- Tenta de novo só em falha passageira: prazo vencido, `status` 429 ou 500 a 599. Os outros erros saem na hora.
- No máximo `tentativas` no total. A última falha é lançada.
- Entre as tentativas, espera `baseMs * 2 ** n`, com `n` começando em 0. Se o erro tiver `retryAfterMs`, usa esse valor.
- A espera passa por `opcoes.esperar(ms)`, para o teste não dormir.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f08-falha-provedor
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se só a sua função desiste, a chamada lá fora continua gastando?
2. `AbortSignal.timeout` é prático, mas um `AbortController` com `setTimeout` deixa você limpar o timer.
3. Corra a tarefa contra uma promessa que rejeita no abort, porque a tarefa pode ignorar o sinal.

## Leve para o projeto

Envolve toda chamada de IA da Plateia, no worker e na API.
