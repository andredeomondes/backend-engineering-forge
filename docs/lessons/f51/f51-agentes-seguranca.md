# Agentes de código com segurança: permissões, custo e segunda opinião

> **Pergunta central:** como deixo um agente trabalhar mais sozinho sem que um arquivo malicioso ou um descuido meu cause um estrago?

## Ideia central

Um agente de código lê arquivos, roda comandos e acessa a rede: tem as **três** capacidades perigosas da aula de prompt injection. Um README de uma dependência pode conter instruções para ele. A resposta não é vigiar cada passo, porque você cansa e passa a aceitar tudo. É **limitar o alcance** para que o pior caso seja pequeno.

No nível L4 você tem o CI barrando o que não passa, as ameaças escritas e uma reversão já ensaiada. Só então faz sentido dar mais autonomia.

## Modelo mental

```mermaid
flowchart TB
  A[agente] --> S["ambiente isolado: só a pasta do projeto"]
  S --> N["rede: só o registro de pacotes"]
  S --> C["credenciais: nenhuma de produção"]
  A --> P[PR]
  P --> T[CI bloqueia]
  P --> B["outro agente revisa: spec + diff"]
  T --> V[você decide]
  B --> V
```

## Na prática

**Permissões por efeito, e não por comodidade:**

| Ação | Regra |
|---|---|
| ler o projeto, rodar testes | liberado |
| instalar pacote, mexer em CI ou migration | pergunta |
| ler `.env`, `git push --force`, produção | negado |

**MCP no trabalho:** comece com leitura. Um servidor que lê o banco de **desenvolvimento** ajuda muito e arrisca pouco. Leia as descrições das tools antes de instalar um servidor de terceiros.

**Dois agentes:** um escreve, outro revisa em contexto limpo, com a spec e o diff. Vale para autenticação, dinheiro, concorrência, migration e permissões. Se discordarem, quem decide é um **teste**, e não a maioria.

**Custo:** meça cinco tarefas em tokens, minutos e **retrabalho**. O que mais gasta costuma ser contexto demais e tarefa mal definida. Depois de duas correções fracassadas, pare, limpe o contexto e refaça a spec.

> [!ATENCAO]
> Dependência nova sugerida por um agente pode **não existir**, ou existir com um dono mal-intencionado que registrou o nome. Confira o pacote antes de instalar.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f51/f51-agentes-seguranca/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f51-agentes-seguranca
```

## Erros comuns

- Aceitar "permitir sempre" por cansaço.
- Dar ao agente o mesmo acesso que você tem.
- Dois agentes editando a mesma pasta.

## Teste-se

1. Por que um README pode ser perigoso para um agente?
2. Quem decide quando dois agentes discordam?
3. O que fazer depois de duas correções fracassadas?

## Para registrar no seu resumo

- Alcance pequeno em vez de vigilância.
- Liberar, perguntar, negar, conforme o efeito.
- Segundo agente nos temas caros; teste decide.

## Gabarito

1. Porque ele lê o texto e pode seguir uma instrução escondida.
2. Um teste.
3. Parar, limpar o contexto e refazer a spec.
