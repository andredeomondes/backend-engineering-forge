# Desenhos do Bloco 3: RAG e sistema de notificações

> **Pergunta central:** como desenho um sistema de dados que mudam o tempo todo, e outro que fala com muita gente sem incomodar?

## Ideia central

Os dois desenhos desta etapa são sobre **caminhos separados**. No RAG, um caminho escreve o conhecimento (ingestão, lento, em lotes) e outro lê (pergunta, rápido). Eles se encontram só no banco, e cada um falha sem derrubar o outro.

Nas notificações, um evento vira muitas mensagens. É aí que aparecem repetição, preferência do usuário e ordem de importância.

## Modelo mental

```mermaid
flowchart LR
  subgraph escrita [Escrita: minutos]
    G[guias] --> Q[[fila]] --> I[indexador] --> P[(trechos e vetores)]
  end
  subgraph leitura [Leitura: segundos]
    U[pergunta] --> B[busca com permissão] --> R[reranker] --> M[modelo]
  end
  P --> B
```

## Na prática

### Desenho 1 · Ingestão e busca do RAG

**Enunciado:** 8.000 guias, com média de 1.200 palavras. 200 mudam por dia. 3.000 perguntas por dia, metade em 3 horas.

- Uma mudança aparece na busca em até 10 minutos.
- Resposta completa em até 6 s no p95, com a primeira palavra em até 2 s.
- Um guia restrito nunca aparece para quem não pode, nem logo depois de mudar a permissão.
- Trocar o modelo de embedding não pode tirar a busca do ar.

**Entregue:** a conta de trechos e de espaço dos vetores; o orçamento dos 6 s por etapa; como a permissão muda sem esperar a reindexação; e como trocar o modelo com o sistema no ar.

### Desenho 2 · Sistema de notificações

**Enunciado:** 200.000 usuários, e-mail, celular e aviso no app. Média de 5 por pessoa por dia; às vezes um aviso geral vai para todos.

- Código de acesso chega em até 10 s. Resumo semanal pode levar horas.
- Ninguém recebe a mesma notificação duas vezes pelo mesmo canal.
- A pessoa escolhe os canais e o horário de silêncio.

**Entregue:** a conta do aviso geral; como o código de acesso não espera atrás dele; onde a repetição é barrada; o que acontece quando o provedor de e-mail cai; e quando a preferência é conferida.

Use o mesmo roteiro: requisitos, conta, desenho, falhas e três justificativas.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f50/f50-desenhos/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f50-desenhos
```

## Erros comuns

- Indexar dentro da requisição de quem editou o guia.
- Uma fila só para código de acesso e resumo semanal.
- Conferir a preferência ao criar, e não ao enviar.

## Teste-se

1. Por que separar escrita e leitura no RAG?
2. Por que o código de acesso tem fila própria?
3. Quando conferir a preferência do usuário?

## Para registrar no seu resumo

- Caminho de escrita e caminho de leitura.
- Prioridade é fila separada.
- O orçamento de tempo é dividido por etapa.

## Gabarito

1. Porque têm ritmos diferentes, e uma pode falhar sem derrubar a outra.
2. Para não esperar atrás de um envio em massa.
3. Na hora do envio, porque ela pode ter mudado depois da criação.
