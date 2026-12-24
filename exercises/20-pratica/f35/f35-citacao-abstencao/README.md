# Exercício · Resposta com fonte, permissão por documento e abstenção

Escreva `responder(pergunta, papel, buscar, gerar)`, que devolve `{"status", "text", "sources"}`.

- `buscar(pergunta, papel)` devolve trechos `{"id", "guide", "text", "roles"}`. Descarte os que não têm o `papel` em `roles`, mesmo que a busca devia ter filtrado.
- Sem trechos permitidos: `status` `"nao_encontrado"`, sem chamar `gerar`.
- `gerar(pergunta, contexto)`: o contexto é um texto com cada trecho em uma linha, `[1] texto`, `[2] texto`...
- A saída `NAO_ENCONTRADO`, sem nenhuma citação, ou com número fora da lista, vira `"nao_encontrado"`, com `text` vazio.
- Válida: `status` `"ok"`, `text` como veio e `sources` com os **guias** citados, sem repetir, na ordem em que aparecem no texto.
- Exceção em `buscar` ou `gerar`: `"indisponivel"`, sem detalhe do erro.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f35-citacao-abstencao
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Que diferença a pessoa vê entre "não existe" e "deu problema"?
2. `re.findall(r"\[(\d+)\]", texto)` pega os números citados.
3. Um trecho pode ter quebra de linha: troque por espaço ao montar o contexto, para ninguém forjar um `[9]` no começo de uma linha.

## Leve para o projeto

É a rota `POST /answers` completa, na Plateia.
