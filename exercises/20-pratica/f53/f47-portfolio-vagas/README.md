# Exercício · Portfólio: README, demo, currículo e primeiras candidaturas

Escreva `README.en.md`, a versão em inglês do README do seu projeto. O teste confere a estrutura; uma pessoa confere se convence.

- Título e, logo abaixo, uma frase com o problema (até 200 caracteres).
- Seções, nesta ordem: `## Demo`, `## Architecture`, `## Run it`, `## Results`, `## A decision`, `## Limits`.
- `Architecture` com um diagrama Mermaid; `Run it` com um bloco de comando.
- `Results` com pelo menos dois números **com unidade** e a palavra `measured`, dizendo como mediu.
- Nenhum `TODO`, `lorem` ou texto entre `<` e `>` por preencher.

Depois peça a alguém que nunca viu o projeto para ler por 2 minutos e explicar o que ele faz.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f47-portfolio-vagas
```

Você edita só `README.en.md`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se apagarem o nome das tecnologias, ainda dá para entender por que o projeto existe?
2. Escreva primeiro `Results` e `Limits`: são as partes que ninguém copia de tutorial.
3. Exemplo de forma: "p95 180 ms, measured with k6, 50 users, local Docker".

## Leve para o projeto

Publique e use o link nas 5 primeiras candidaturas.
