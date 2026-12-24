# Exercício · Grafo de conhecimento e GraphRAG: quando o grafo vence a busca vetorial

Escreva um grafo pequeno.

- `Grafo(ligacoes)` recebe tuplas `(de, tipo, para, fonte)`.
- `caminho(origem, destino, maximo)`: o caminho mais curto, andando **nos dois sentidos**, como lista de `(de, tipo, para, fonte)`, cada ligação como foi escrita. Com mais de `maximo` passos ou sem ligação, devolve `None`. Origem igual ao destino: `[]`.
- `vizinhanca(no, passos)`: conjunto de nós alcançados em até `passos`, sem o próprio nó.
- Ligações em círculo não podem travar. Entre caminhos do mesmo tamanho, vale o que usa as ligações na ordem em que foram dadas.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f35-graphrag
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Que estrutura garante que o primeiro caminho achado é o mais curto?
2. Busca em largura: uma fila (`collections.deque`) e um conjunto de visitados.
3. Guarde, para cada nó, a ligação usada para chegar e de onde veio; depois volte do destino à origem.

## Leve para o projeto

Só leve à Plateia se achar 10 perguntas que precisem disso.
