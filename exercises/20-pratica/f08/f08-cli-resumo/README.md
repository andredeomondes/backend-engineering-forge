# Exercício · CLI que resume um chamado com JSON validado

Escreva a CLI que resume um chamado. O modelo é outro programa, indicado em `MODELO_CMD`; assim ela roda sem chave de API.

- Lê o texto da entrada padrão. Vazio: mensagem em stderr e código `2`.
- Executa `process.execPath` com o arquivo de `MODELO_CMD`, envia o texto pela entrada dele e lê a saída.
- A saída precisa ser JSON com `summary` (texto não vazio) e `priority` (`low`, `normal` ou `high`).
- Válido: imprime só esses dois campos em stdout, código `0`. Inválido, ou se o modelo falhar: stderr e código `1`, com stdout vazio.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f08-cli-resumo
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Quem usa a saída com `| jq` quer ver avisos misturados?
2. `spawnSync(process.execPath, [cmd], { input: texto, encoding: "utf8" })` devolve `status` e `stdout`.
3. Valide antes de imprimir qualquer coisa; imprima uma vez só, no fim.

## Leve para o projeto

Troque o modelo falso pela chamada real e resuma 5 chamados seus.
