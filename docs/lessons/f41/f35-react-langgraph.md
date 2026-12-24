# Agente ReAct feito à mão, depois LangGraph

> **Pergunta central:** o que um framework de agentes faz por mim, e o que eu perco se não souber fazer sem ele?

## Ideia central

**ReAct** é um padrão simples: o modelo **raciocina**, escolhe uma **ação**, vê o **resultado** e repete até responder. Em código é um laço de vinte linhas. Escreva esse laço primeiro.

Depois vem o que cresce: guardar o estado para continuar amanhã, pausar para uma pessoa aprovar, voltar a um passo anterior. É isso que um framework como o **LangGraph** oferece. Ele descreve o agente como um **grafo**: nós são passos, arestas são decisões, e um **checkpoint** guarda o estado a cada nó.

## Modelo mental

```mermaid
stateDiagram-v2
  [*] --> modelo
  modelo --> leitura: pediu uma consulta
  leitura --> modelo: resultado
  modelo --> aprovacao: pediu uma escrita
  aprovacao --> pausado: espera uma pessoa
  pausado --> modelo: aprovado ou recusado
  modelo --> [*]: resposta final
  modelo --> [*]: limite de passos
```

## Veja em movimento

```animacao
agente-grafo
```

## Na prática

**Estado explícito.** Tudo que o agente precisa para continuar fica em um objeto que vira JSON: mensagens, passo atual, o que espera aprovação. Se está só em variáveis, uma queda perde tudo.

**Pausar e retomar.** Ao pedir algo sensível, o agente **para** e devolve o controle. Horas depois, outra requisição retoma com a decisão. O código não fica esperando com a conexão aberta.

| À mão | LangGraph |
|---|---|
| você vê cada linha | menos código para checkpoint e pausa |
| fácil de testar | visualização e streaming prontos |
| você escreve a persistência | mais uma dependência que muda |

Comece à mão. Troque quando a persistência e as pausas começarem a dominar o código.

> [!ATENCAO]
> Ao retomar, um passo pode rodar de novo. Uma tool com efeito precisa de chave de idempotência, com ou sem framework.

## Fluxo ou agente?

Antes do grafo, faça uma pergunta: **eu sei os passos?** Se sabe, escreva um fluxo. O agente é para quando o caminho depende do que ele encontra.

| | Fluxo | Agente |
|---|---|---|
| quem decide o próximo passo | o seu código | o modelo |
| custo e tempo | previsíveis | variam |
| teste | cada passo sozinho | o caminho inteiro, várias vezes |
| na plate.ia | importar planilha, indexar regra, avisar pagamento | achar sessão pelo pedido da pessoa |

O meio do caminho costuma ganhar: um fluxo fixo com **um** passo de agente dentro.

**Durável** quer dizer que o fluxo sobrevive a uma queda: cada passo terminado fica gravado, e a retomada começa no próximo. A fila com estado no banco já faz isso. Ferramentas como o Temporal existem para quando há dezenas de fluxos longos; com três, a fila basta.

**E vários agentes?** Só quando as partes são independentes e um agente já bateu no limite, com nota medida. Cada agente a mais traz custo, espera e um lugar novo para errar.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f41/f35-react-langgraph/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f35-react-langgraph
```

## Erros comuns

- Adotar o framework antes de entender o laço.
- Guardar no estado coisas que não viram JSON, como conexões.
- Esperar a aprovação dentro da mesma requisição.

## Teste-se

1. O que é o padrão ReAct?
2. O que um checkpoint permite?
3. Por que uma tool com efeito precisa de idempotência ao retomar?

## Para registrar no seu resumo

- Laço à mão primeiro.
- Estado que vira JSON.
- Pausa devolve o controle; retomada pode repetir.

## Gabarito

1. Um laço em que o modelo raciocina, age, observa o resultado e repete.
2. Parar e continuar depois do mesmo ponto, mesmo após uma queda.
3. Porque o passo pode ser executado de novo.
