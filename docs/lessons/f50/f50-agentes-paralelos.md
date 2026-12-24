# Agentes em paralelo: worktrees, skills e subagentes

> **Pergunta central:** como duas tarefas andam ao mesmo tempo sem que os agentes se atrapalhem e sem eu perder o controle?

## Ideia central

Dois agentes na mesma pasta alteram os mesmos arquivos e quebram os testes um do outro. Um **worktree** do Git resolve: é outra pasta, com outra branch, ligada ao mesmo repositório.

O limite real não é a máquina, é **você**. Cada tarefa volta como um diff para ler. Se você abre quatro e revisa mal, produziu quatro problemas. Por isso o nível L3 pede cinco entregas seguidas explicadas sem consulta antes de paralelizar.

## Modelo mental

```mermaid
flowchart TB
  M[main] --> A["worktree A · paginação"]
  M --> B["worktree B · exportar CSV"]
  A --> DA[diff A]
  B --> DB[diff B]
  DA --> S["subagente revisor · só leitura, contexto limpo"]
  DB --> S
  S --> V[você lê os dois]
  V --> M
```

## Na prática

```sh
git worktree add ../ticketatlas-paginacao -b paginacao
cd ../ticketatlas-paginacao && npm ci
# ... trabalho ...
git worktree remove ../ticketatlas-paginacao
```

**Escolha tarefas que não se tocam.** Antes de abrir a segunda, escreva quais arquivos cada uma muda. Se houver um em comum, faça em sequência. Migrations quase sempre colidem.

**Skill:** um passo a passo guardado para algo que se repete, como "nova rota". Vale criar na **terceira** vez, quando você já sabe o que varia. Teste: duas execuções geram a mesma estrutura.

**Subagente:** um agente com contexto próprio e papel limitado. O mais útil é o **revisor sem escrita**, que recebe a spec e o diff, e **não** a conversa. Quem escreveu o código tende a defender as próprias escolhas.

| Bom para paralelo | Ruim |
|---|---|
| telas diferentes | mesma tabela |
| testes de módulos separados | refatoração ampla |
| documentação | mudança de contrato |

> [!ATENCAO]
> Portas, banco local e arquivos temporários também são compartilhados. Dê a cada worktree a própria porta e o próprio banco.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f50/f50-agentes-paralelos/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f50-agentes-paralelos
```

## Erros comuns

- Abrir mais tarefas do que você consegue revisar no mesmo dia.
- Criar uma skill antes de ter feito o trabalho à mão.
- Dar permissão de escrita ao revisor.

## Teste-se

1. O que um worktree isola?
2. Por que o revisor não recebe a conversa?
3. Quando criar uma skill?

## Para registrar no seu resumo

- Um worktree por tarefa, sem arquivo em comum.
- Revisor só lê: spec e diff.
- O limite é a sua revisão.

## Gabarito

1. Os arquivos e a branch, em outra pasta do mesmo repositório.
2. Para julgar o resultado contra a spec, sem herdar as justificativas de quem escreveu.
3. Quando o trabalho se repetiu e você já sabe o que varia.
