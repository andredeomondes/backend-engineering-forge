# Exercício · RAG híbrido com citação de fonte

Escreva a fusão e uma busca híbrida com as duas buscas falsas.

- `rrf(listas, k=60)`: recebe listas de ids e devolve `(id, nota)`, da maior nota para a menor. A posição começa em **1**. Id repetido na mesma lista conta só a primeira vez. Empate em ordem alfabética.
- `buscar(pergunta, papel, vetorial, textual, total)`: chama as duas com `(pergunta, papel, candidatos)`, pedindo `total * 4` candidatos. Devolve os `total` melhores ids.
  - Se **uma** falhar, usa a outra. Se as **duas** falharem, lança a exceção da vetorial.
  - Devolve `(ids, avisos)`, com `avisos` contendo `"vetorial indisponível"` ou `"textual indisponível"`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f35-rag-hibrido
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se o modelo de embedding cair, a busca precisa parar?
2. Some em um `defaultdict(float)`; percorra cada lista com `enumerate(..., start=1)`.
3. Guarde a exceção de cada lado numa variável e decida no fim.

## Leve para o projeto

Substitui a busca vetorial pura na Plateia.
