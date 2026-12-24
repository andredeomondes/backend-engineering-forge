# Exercício · Chunking: tamanho, sobreposição e metadados

Escreva `dividir(guia, maximo, sobreposicao)`. `guia` é `{"id", "title", "text", "roles"}`, com o texto em Markdown. As medidas são em **palavras**.

- Uma linha `## Título` começa uma seção nova. O texto antes do primeiro `##` fica na seção `None`.
- Dentro da seção, junte parágrafos inteiros (separados por linha vazia) enquanto couberem em `maximo`.
- Um parágrafo maior que `maximo` é cortado por palavras, com `sobreposicao` palavras repetidas entre os pedaços.
- Nunca misture duas seções no mesmo trecho. Seção vazia não gera trecho.
- Cada trecho: `{"guide_id", "position", "heading", "text", "roles"}`. `heading` é `"Reembolso › Prazo"` ou só o título do guia. `position` começa em 0 e segue no guia inteiro.
- `sobreposicao >= maximo` lança `ValueError`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f35-chunking
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que acontece com seu laço se a sobreposição for igual ao tamanho?
2. Passo do corte: `maximo - sobreposicao`. Pare quando o pedaço alcançar o fim do parágrafo.
3. Faça uma função para cada nível: seções, parágrafos e corte de um parágrafo longo.

## Leve para o projeto

Rode sobre 5 guias seus e leia os trechos em voz alta.
