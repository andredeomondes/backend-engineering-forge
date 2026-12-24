# Exercício · Gate do Bloco 3: explicar e corrigir um erro do RAG com números

Marque **45 minutos**, sem IA. Dois sistemas de busca responderam às mesmas perguntas. Escreva o núcleo do relatório.

`relatorio(perguntas, antes, depois, k)`:

- `perguntas`: `[{"id", "certos": conjunto, "proibidos": conjunto, "critica": bool}]`. `antes` e `depois`: `{id: [ids de trechos, em ordem]}`.
- Perguntas com `certos` vazio não entram no recall nem no MRR, mas entram no vazamento.
- Devolva um `dict` com:
  - `recall` e `mrr`: tuplas `(antes, depois)`, considerando os `k` primeiros. Aqui o recall de uma pergunta é 1 se **algum** trecho certo aparece, e 0 se nenhum;
  - `vazamentos`: ids, em ordem, em que `depois` trouxe algum proibido entre os `k`;
  - `melhoraram` e `pioraram`: ids, em ordem, em que o recall mudou;
  - `decisao`: `"recusar"` se houver vazamento ou se uma pergunta crítica piorou; `"aceitar"` se o recall subiu, ou ficou igual e o MRR subiu; senão, `"sem ganho"`.
- Falta resposta para alguma pergunta: `ValueError`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f50-gate
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Em que ordem as regras da decisão precisam ser conferidas?
2. Uma função que dá a nota de **uma** pergunta em **um** sistema evita repetir a conta quatro vezes.
3. Compare os valores médios com `>`; as duas médias usam o mesmo divisor.

## Leve para o projeto

Rode sobre a sua mudança real e cole a saída no PR.
