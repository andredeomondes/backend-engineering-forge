# Grafo de conhecimento e GraphRAG

> **Pergunta central:** quando a resposta está na ligação entre documentos, e não dentro de um deles?

## Ideia central

"Quem aprova o reembolso da equipe da Ana?" pode exigir três fatos em três lugares: Ana é do time de Vendas, Vendas responde a Bruno, e reembolso é aprovado pelo gestor. Nenhum trecho sozinho se parece com a pergunta.

Um **grafo** guarda coisas (nós) e ligações (arestas). Em vez de procurar parecidos, você **anda** pelas ligações. O preço é alto: extrair as ligações com um modelo custa, erra e precisa ser refeito quando o documento muda.

## Modelo mental

```mermaid
flowchart LR
  A((Ana)) -->|trabalha em| V((Vendas))
  B((Bruno)) -->|gerencia| V
  B -->|aprova| R((Reembolso))
  V -->|usa| P((Política de viagens))
```

## Na prática

| A pergunta é... | Use |
|---|---|
| "o que diz o guia sobre X?" | busca híbrida |
| "quem ou o quê se liga a X por Y?" | grafo, ou um `JOIN` |
| "quais os temas de toda a base?" | resumos por comunidade, o GraphRAG completo |

**Antes de um banco de grafos, tente SQL.** Uma tabela `ligacoes (de, tipo, para, fonte)` e uma consulta recursiva (`WITH RECURSIVE`) resolvem muita coisa no PostgreSQL que você já tem.

1. Cada ligação guarda a **fonte**: o trecho de onde saiu. Sem isso não há citação.
2. Limite a profundidade. Em dois ou três passos, quase tudo se liga a quase tudo.
3. Nomes iguais podem ser pessoas diferentes, e nomes diferentes, a mesma. Resolver isso é a parte mais difícil.

> [!DICA]
> Separe 10 perguntas que a busca híbrida erra e que dependem de ligações. Se você não achar 10, ainda não precisa de grafo.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f35/f35-graphrag/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f35-graphrag
```

## Erros comuns

- Adotar grafo por moda, sem perguntas que precisem dele.
- Extrair ligações sem guardar a fonte.
- Caminhar sem limite e juntar metade da base.

## Teste-se

1. Que tipo de pergunta pede um grafo?
2. Qual alternativa testar antes de um banco de grafos?
3. Por que cada ligação guarda a fonte?

## Para registrar no seu resumo

- Parecido: busca. Ligado: grafo.
- Tabela de ligações antes de banco novo.
- Fonte e limite de profundidade sempre.

## Gabarito

1. A que depende de ligar fatos de lugares diferentes.
2. Uma tabela de ligações com consulta recursiva no PostgreSQL.
3. Para poder citar e conferir de onde ela saiu.
