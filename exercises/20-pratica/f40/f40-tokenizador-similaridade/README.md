# Exercício · Projeto: tokenizador didático e motor de similaridade textual

Escreva o motor em Python puro.

- `palavras(texto)`: minúsculas, sem acentos, só letras e números. `"Conexão E-502!"` vira `["conexao", "e", "502"]`.
- `Motor(textos)` recebe `{id: texto}` e calcula o IDF: `ln(total / textos com a palavra)`.
- `motor.buscar(pergunta, k)`: lista de `(id, nota)`, do maior cosseno para o menor, sem notas zero. Empate por id.
- `motor.explicar(pergunta, id)`: palavras em comum que mais pesaram, em ordem decrescente de contribuição (peso na pergunta × peso no texto). Palavra com peso zero não entra; empate em ordem alfabética.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f40-tokenizador-similaridade
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Uma palavra que existe em todos os textos deveria mudar a ordem?
2. `unicodedata.normalize("NFD", texto)` separa a letra do acento; remova os caracteres da categoria `Mn`.
3. Guarde o peso de cada texto como `dict`; o cosseno só precisa das palavras em comum.

## Leve para o projeto

Vira a linha de base da sua tabela de métricas na Plateia.
