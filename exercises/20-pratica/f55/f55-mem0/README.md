# Exercício · Mem0: memória entre conversas, comparada com a versão simples

Escreva o adaptador e a comparação. O cliente do Mem0 é falso, com os mesmos métodos do real.

`MemoriaMem0(cliente, autorizou)`, com `autorizou(pessoa) -> bool`:

- `lembrar(pessoa, texto)`: sem autorização, devolve `False` e não chama o cliente. Senão, `cliente.add([{"role": "user", "content": texto}], user_id=pessoa)` e devolve `True`.
- `buscar(pessoa, pergunta, k=3)`: `cliente.search(pergunta, top_k=k, filters={"user_id": pessoa})`, que devolve `{"results": [{"id", "memory", "score"}]}`. Devolve só os textos. Sem autorização, ou se o cliente falhar, `[]`: o assistente continua sem memória.
- `esquecer(pessoa)`: `cliente.delete_all(user_id=pessoa)`, mesmo **sem** autorização. Se falhar, o erro **sobe**: a pessoa precisa saber que não apagou.
- `pessoa` vazia ou só com espaços lança `ValueError` nos três.

`comparar(casos, memorias)`: `casos` é `[{"conversa": [textos], "pergunta", "esperado"}]`, e `memorias`, `{nome: criar}`, com `criar()` devolvendo uma memória nova. Para cada caso, use a pessoa `"caso-N"` (a partir de 0), grave a conversa e veja se `esperado` aparece em algum texto da busca, sem diferença de maiúsculas. Devolve `{nome: {"acertos", "total"}}`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f55-mem0
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se `delete_all` falhar e você engolir o erro, o que a tela diz à pessoa?
2. Uma função `_conferir(pessoa)` com `if not pessoa.strip(): raise ValueError` evita repetir a regra.
3. Em `comparar`, crie **uma** memória por nome e use a pessoa para separar os casos.

## Leve para o projeto

Rode com 20 conversas fictícias da Plateia e registre no ADR: acertos, custo por conversa e a decisão.
