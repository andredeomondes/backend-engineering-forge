# Mem0: memória entre conversas, comparada com a versão simples

> **Pergunta central:** quando vale trocar a minha tabela de preferências por uma biblioteca de memória?

## Ideia central

A tabela só guarda o que você previu. O **Mem0** usa um modelo para **extrair** fatos da conversa ("a mãe vai junto", "prefere sábado"), guarda como vetores e acha os que combinam com a pergunta atual.

O ganho é lembrar do inesperado. O preço é uma chamada de modelo a cada gravação, fatos extraídos errados e menos controle sobre o que foi guardado. Por isso ele entra **por trás da mesma interface** da versão simples e só fica se vencer na medida.

## Modelo mental

```mermaid
flowchart LR
  A[assistente] --> I{{interface Memoria}}
  I --> S[tabela no PostgreSQL]
  I --> M[Mem0]
  M --> L[modelo extrai fatos]
  M --> V[(vetores)]
  C[mesmos casos de teste] --> S
  C --> M
```

## Na prática

```python
from mem0 import Memory

memoria = Memory.from_config(config)          # pode usar o seu PostgreSQL com pgvector
memoria.add(mensagens, user_id="7")
memoria.search("qual lugar sugerir?", filters={"user_id": "7"}, top_k=3)
memoria.delete_all(user_id="7")
```

| | Tabela | Mem0 |
|---|---|---|
| lembra do que não foi previsto | não | sim |
| custo por gravação | zero | uma chamada de modelo |
| erro de extração | não existe | acontece |
| explicar à pessoa o que foi guardado | fácil | precisa de tela com a lista |

1. **O filtro por pessoa é a segurança.** Uma busca sem `user_id` mistura memórias de todo mundo.
2. **Grave fora da requisição**, na fila. A pessoa não espera a memória.
3. **Compare com os mesmos casos**: acertos, erros e custo.

> [!ATENCAO]
> Em versões antigas, `search` recebia `user_id` direto; na atual, vai em `filters`. Fixe a versão e leia a documentação dela.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f55/f55-mem0/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f55-mem0
```

## Erros comuns

- Colocar o Mem0 direto no agente, sem interface no meio.
- Buscar sem filtrar a pessoa.
- Manter porque "é o que as empresas usam".

## Teste-se

1. O que o Mem0 faz que a tabela não faz?
2. Qual erro vaza a memória de outra pessoa?
3. Quando tirar o Mem0?

## Para registrar no seu resumo

- Mesma interface, duas implementações.
- Filtro por pessoa sempre.
- Fica se ganhar.

## Gabarito

1. Extrai e acha fatos que ninguém previu.
2. Buscar sem o filtro de user_id.
3. Quando ele não acertar mais que a tabela pelo custo extra.
