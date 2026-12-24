# Exercício · Alucinação: por que acontece e como permitir "não sei"

Escreva o conferente que fica entre o modelo e a tela.

`conferir(resposta, trechos)` recebe `{ text, citations: [{ id, quote }], abstained }` e a lista `[{ id, text }]` que foi entregue ao modelo. Devolva `{ ok, motivo }`:

- `abstained: true` com texto vazio e sem citações é válido: `{ ok: true, motivo: null }`;
- resposta sem citação: `sem_fonte`;
- citação de um id que não foi entregue: `fonte_inexistente`;
- `quote` que não aparece no trecho, ignorando diferença de maiúsculas e de espaços repetidos, ou que está vazia: `citacao_falsa`;
- número no texto que não aparece em nenhum trecho **citado**: `numero_sem_fonte`.

Confira nessa ordem.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f08-alucinacao
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Um número pode estar no guia certo e na frase errada. O que sua conferência garante, e o que não garante?
2. Normalize os dois lados com a mesma função antes de comparar.
3. `text.match(/\d+(?:[.,]\d+)*/g)` pega os números; compare números inteiros, para `5` não casar com `15`.

## Leve para o projeto

Fica entre o serviço Python e a API na Plateia.
