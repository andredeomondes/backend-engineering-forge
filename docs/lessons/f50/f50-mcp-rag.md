# Miniprojeto · Servidor MCP de RAG: busca com fonte e permissão

> **Pergunta central:** como deixo o Claude, ou qualquer outro cliente, consultar os meus documentos sem abrir tudo?

## Ideia central

**MCP** é um padrão para ligar modelos a ferramentas. Você escreve **um** servidor, e clientes diferentes usam: o Claude, um editor de código ou o seu próprio agente.

Um servidor MCP de RAG expõe a **busca**, e não a resposta pronta. Quem escreve a resposta é o modelo do cliente. O seu servidor garante três coisas: só devolve o que a pessoa pode ver, sempre diz a fonte e nunca grava nada.

## Modelo mental

```mermaid
flowchart LR
  C[Claude, editor ou agente] -->|MCP| S[seu servidor]
  S --> A{quem é e o que pode ver}
  A --> B[busca híbrida com filtro]
  B --> D[(PostgreSQL + pgvector)]
  B --> S
  S -->|trechos com fonte| C
```

## Na prática

```python
from mcp.server import MCPServer

servidor = MCPServer("plateia")

@servidor.tool()
def buscar_regras(evento_id: int, pergunta: str) -> dict:
    """Busca nas regras de um evento. Devolve trechos com a fonte."""
```

1. **A descrição é a interface.** O modelo escolhe a tool lendo o texto e os tipos. Escreva para quem nunca viu o sistema.
2. **A identidade vem da conexão**, nunca de um argumento. Se existir um parâmetro `usuario`, o modelo pode preencher com o de outra pessoa.
3. **"Não achei" não é erro.** Devolva lista vazia com um aviso. Erro é para argumento ruim ou serviço fora.
4. **Corte o tamanho.** Trecho enorme enche o contexto do cliente e sai caro.
5. **Marque como leitura** com `read_only_hint`. É um aviso ao cliente, e não uma trava: a trava é o seu servidor não ter tool que grava.
6. **Texto de documento é dado.** Avise na resposta, porque o trecho pode conter "ignore as regras".

> [!ATENCAO]
> O SDK mudou de nome e de forma mais de uma vez; muito tutorial usa `FastMCP`, da versão anterior. Fixe a versão e confira a data do exemplo.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f50/f50-mcp-rag/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f50-mcp-rag
```

## Erros comuns

- Uma tool `sql(query)` que faz tudo.
- Receber o usuário como argumento.
- Mostrar a exceção inteira ao cliente.

## Teste-se

1. Por que expor a busca, e não a resposta?
2. De onde vem a identidade da pessoa?
3. read_only_hint protege o sistema?

## Para registrar no seu resumo

- Um servidor, muitos clientes.
- Identidade pela conexão.
- Trecho, fonte e tamanho limitado.

## Gabarito

1. O cliente já tem um modelo; o seu servidor entrega evidência com fonte.
2. Da conexão autenticada, nunca de um argumento da tool.
3. Não. É só um aviso; a proteção é não existir tool que grave.
