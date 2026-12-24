# Exercício · Tela de chat com IA: resposta aos poucos, fonte e parada

Escreva a tela `Chat`. As chamadas chegam por parâmetro.

- `Chat({ perguntar, avaliar })` tem um campo com o rótulo `Pergunta` e o botão `Enviar`. Pergunta vazia não envia.
- `perguntar(texto, sinal)` devolve um `AsyncIterable` de `{ tipo: "texto", texto }`, `{ tipo: "fontes", fontes: [{ titulo, url }] }` e `{ tipo: "fim", id }`.
- Enquanto responde: `role="status"` com `Respondendo…`, o botão `Enviar` some e aparece `Parar`.
- O texto aparece conforme chega, em um elemento com `data-testid="resposta"`.
- Ao terminar com fontes: links com os títulos. Sem fontes: `Resposta sem fonte`.
- `Parar` cancela o sinal, mantém o texto e mostra `Resposta interrompida`.
- Erro: mantém o texto, mostra `role="alert"` com `A resposta parou no meio` e o botão `Tentar de novo`, que refaz a mesma pergunta.
- Depois do fim: botões `Ajudou` e `Não ajudou` chamam `avaliar(id, true | false)` uma vez e viram `Obrigado pelo retorno`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f43-chat-ia
```

Você edita só `exercicio.tsx`. O arquivo de teste mostra o que se espera.

## Dicas

1. Quantos estados não podem acontecer juntos? Eles cabem em um campo só?
2. Use `for await (const parte of perguntar(texto, controle.signal))` e atualize com `setTela((t) => ({ ...t, texto: t.texto + parte.texto }))`.
3. No `catch`, `controle.signal.aborted` separa parar de falhar.

## Leve para o projeto

É a tela de respostas da Plateia no Bloco 3; com o cartão de confirmação.
