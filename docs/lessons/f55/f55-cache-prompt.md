# Cache de prompt na prática: montar, medir e achar o que quebrou

> **Pergunta central:** você ligou o cache, e a conta não caiu. Onde está o erro?

## Ideia central

O provedor guarda o começo do pedido já processado. No próximo pedido, se o começo for **idêntico**, ele lê do cache, mais barato e mais rápido. Uma letra diferente no começo joga fora tudo dali em diante.

Por isso cache de prompt é um problema de **montagem**, e não de configuração. E ele falha calado: a resposta sai certa, só mais cara. Quem avisa são os números de uso.

## Modelo mental

```mermaid
flowchart LR
  subgraph fixo [fixo: vai para o cache]
    F[ferramentas em ordem] --> R[regras e exemplos]
  end
  R --> H[conversa]
  H --> P[pergunta nova]
  F -. mudou aqui .-> X[perde tudo depois]
```

## Na prática

**O que costuma quebrar**

| Causa | Conserto |
|---|---|
| data e hora no começo | mande no fim, junto da pergunta |
| ferramentas em ordem que varia | ordene pelo nome |
| nome da pessoa nas regras | mande depois das regras |
| JSON com campos em outra ordem | monte sempre do mesmo jeito |
| começo curto demais | cada modelo tem um mínimo; abaixo dele, nada é guardado |

**A conta.** Escrever no cache pode custar **mais** que a entrada comum, e ler custa bem menos. Então só compensa se o mesmo começo for lido de novo antes de vencer. Na API da Anthropic, o prazo comum é de 5 minutos, renovado a cada uso, e há opção de 1 hora. Mínimo, prazo e preço mudam por modelo: veja a [documentação](https://platform.claude.com/docs/en/build-with-claude/prompt-caching).

**Medir.** O uso vem em três números: entrada comum, escrita e leitura do cache. O **acerto** é a leitura dividida pela soma dos três. Coloque no painel, por rota. Se cair depois de uma publicação, alguém mexeu no começo.

**Na plate.ia:** ferramentas e regras do Ponto ficam no começo. Lugar livre, hora e pergunta vão no fim.

> [!ATENCAO]
> Não coloque dado de uma pessoa no trecho fixo para "aproveitar o cache". Além de quebrar o acerto, isso mistura o que é de todos com o que é de alguém.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f55/f55-cache-prompt/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f55-cache-prompt
```

## Erros comuns

- Ligar o cache e não olhar o uso.
- Comparar custo sem contar a escrita.
- Editar as regras dez vezes por dia e estranhar a conta.

## Teste-se

1. O que acontece se só a última palavra das regras mudar?
2. Quando o cache sai mais caro?
3. Qual número avisa que o cache quebrou?

## Para registrar no seu resumo

- Fixo no começo, novo no fim.
- O cache quebra calado; o acerto denuncia.
- Escrever e não ler custa mais.

## Gabarito

1. Tudo daquele ponto em diante precisa ser processado de novo.
2. Quando o começo é escrito e ninguém o lê antes de vencer.
3. O acerto: leitura do cache dividida pela entrada total.
