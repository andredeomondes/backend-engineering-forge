# Deploy em ECS com Fargate

> **Pergunta central:** como o meu contêiner passa a rodar na AWS, se recupera sozinho e troca de versão sem parar?

## Ideia central

No **ECS**, você descreve o que quer, e ele mantém assim. A **definição de tarefa** é a receita: imagem, CPU, memória, variáveis, segredos e papel. O **serviço** é o compromisso: "mantenha 2 cópias desta tarefa atrás do balanceador". Uma morreu? Ele sobe outra. O **Fargate** fornece as máquinas, e você não as administra.

Publicar é criar uma nova revisão da receita e apontar o serviço para ela. Voltar é apontar para a anterior.

## Modelo mental

```mermaid
sequenceDiagram
  participant CI
  participant E as ECS
  participant N as tarefa nova
  participant B as balanceador
  CI->>E: revisão 42 (imagem abc123)
  E->>N: sobe
  B->>N: GET /ready
  alt saudável
    B->>N: começa a mandar tráfego
    E->>E: SIGTERM na antiga, espera e encerra
  else falhou várias vezes
    E->>E: circuit breaker volta para a revisão 41
  end
```

## Na prática

| Campo | Cuidado |
|---|---|
| `image` | etiqueta com o commit, nunca `latest` |
| `secrets` | referência ao Secrets Manager; em `environment` o valor fica visível |
| `cpu` / `memory` | meça; passou da memória, a tarefa é encerrada |
| `executionRoleArn` | papel do ECS, para baixar a imagem e ler segredos |
| `taskRoleArn` | papel do **seu código**, com o mínimo |
| `stopTimeout` | tempo entre `SIGTERM` e o corte |

**Encerramento limpo:** ao receber `SIGTERM`, pare de aceitar conexões, termine as que estão abertas e saia. É o mesmo cuidado do worker.

**Duas tarefas em zonas diferentes** já sobrevivem à queda de uma máquina ou zona. Uma tarefa só não tem reserva.

> [!ATENCAO]
> Balanceador, tarefas, banco e NAT cobram por hora, mesmo sem uso. Crie o alerta de gasto antes e rode `terraform destroy` ao fim do ensaio.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f10/f10-aws-compute/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f10-aws-compute
```

## Erros comuns

- Migration dentro da inicialização, com duas tarefas subindo juntas.
- Senha em `environment`.
- Health check que testa o banco e derruba todas as tarefas quando ele cai.

## Teste-se

1. Qual a diferença entre definição de tarefa e serviço?
2. Para que servem os dois papéis?
3. Como voltar a versão?

## Para registrar no seu resumo

- Receita, serviço e balanceador.
- Segredo por referência; imagem pelo commit.
- `SIGTERM`: terminar e sair.

## Gabarito

1. A definição é a receita do contêiner; o serviço mantém a quantidade desejada rodando.
2. O de execução é do ECS, para baixar imagem e segredos; o da tarefa é do seu código.
3. Apontar o serviço para a revisão anterior da definição.
