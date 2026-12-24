# Pipeline de CI com GitHub Actions

> **Pergunta central:** como faço o CI ser rápido, confiável e difícil de abusar?

## Ideia central

Na v1 você montou o primeiro fluxo. Aqui ele amadurece. Um CI de 20 minutos deixa de ser usado; um que falha à toa deixa de ser levado a sério; e um com permissão demais é uma porta de entrada, porque ele executa código e guarda segredos.

São três eixos: **tempo** (cache, paralelo, cancelar o que ficou velho), **confiança** (sem teste instável) e **segurança** (permissão mínima, versões travadas).

## Modelo mental

```mermaid
flowchart LR
  P[push] --> C{"commit novo na mesma branch?"}
  C -->|sim| X[cancela o anterior]
  P --> L[lint e tipos · 1 min]
  P --> U[testes · 2 min]
  P --> I[integração com banco · 3 min]
  L --> F[fecha o PR verde]
  U --> F
  I --> F
```

## Na prática

```yaml
permissions:
  contents: read
concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true
jobs:
  testes:
    timeout-minutes: 10
```

1. **Trave as actions de terceiros pelo commit**, e não pela etiqueta. Uma etiqueta pode ser movida para um código malicioso: `uses: org/acao@<sha de 40 caracteres> # v3.1.0`.
2. **`timeout-minutes`** em todo job. O padrão é de 6 horas, e um teste travado queima minutos.
3. **Nunca interpole texto do PR no shell.** `run: echo "${{ github.event.pull_request.title }}"` executa o que alguém escrever no título. Passe por variável de ambiente.
4. **OIDC no lugar de chave fixa:** o job troca uma identidade temporária por acesso à nuvem.
5. **Um job final obrigatório** que depende dos outros simplifica a regra de proteção da branch.

> [!ATENCAO]
> Não cancele deploys em andamento com `cancel-in-progress`. Isso serve para testes; um deploy interrompido pode ficar pela metade.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f10/f10-github-actions/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f10-github-actions
```

## Erros comuns

- Rodar tudo em sequência num job só.
- Dar `write-all` porque uma etapa precisou de escrita.
- Repetir o teste até passar.

## Teste-se

1. Por que travar uma action pelo commit?
2. Qual o risco de usar o título do PR direto no `run`?
3. O que o OIDC substitui?

## Para registrar no seu resumo

- Paralelo, cache, cancelar o velho, limite de tempo.
- Permissão mínima e action travada.
- Texto do PR nunca vira comando.

## Gabarito

1. Porque uma etiqueta pode ser movida para outro código.
2. Quem abre o PR pode injetar comandos.
3. Chaves de acesso fixas guardadas como segredo.
