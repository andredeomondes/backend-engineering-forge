# Exercício · Análise de erros: ler falhas, agrupar causas e decidir o que corrigir

Escreva o diagnóstico que a árvore da aula descreve.

- `causa(caso)`: `caso` tem `certos`, `na_base`, `candidatos`, `enviados` e `citados` (conjuntos de ids), `correta` (`bool`) e `sem_resposta` (`bool`). Devolve:
  - `None` se está correta;
  - para pergunta **sem resposta** respondida mesmo assim: `"deveria_se_abster"`;
  - a primeira que se aplica, olhando se **algum** trecho certo passou por cada etapa: `"falta_conteudo"`, `"busca"`, `"ordenacao"`, `"geracao"`; se passou por todas, `"conferir_nota"`.
- `priorizar(casos, gravidade)`: `gravidade` é `{causa: peso}`, com padrão 1. Devolve `[{"causa", "quantas", "prioridade", "exemplos"}]`, da maior prioridade para a menor; empate em ordem alfabética. `exemplos` traz até 3 ids, na ordem dos casos.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f49-analise-erros
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Um trecho que não veio na busca também não foi enviado. Qual das duas é a causa?
2. Use a interseção de conjuntos: `certos & candidatos`.
3. Percorra as etapas em ordem e devolva na primeira interseção vazia.

## Leve para o projeto

Faça com 20 falhas reais do seu RAG antes do gate do Bloco 3.
