# Exercício · Pipeline CI com GitHub Actions

Escreva `auditar(yaml)`, um verificador de workflows para rodar nos seus projetos. Devolve uma lista de `{ regra, onde }`, com `onde` igual ao nome do job ou `"workflow"`:

- `permissoes`: falta `permissions` no topo, ou o valor é `write-all`;
- `prazo`: job sem `timeout-minutes`;
- `versao`: algum `uses` de terceiros sem commit de 40 caracteres. As de `actions/` podem usar `@v` com número; as locais (`./`) são livres;
- `injecao`: um `run` que contém `${{ github.event.` ou `${{ github.head_ref`;
- `alvo`: gatilho `pull_request_target` junto de um `actions/checkout` que usa `github.event.pull_request.head`.

No máximo um achado por regra em cada job. Ordem: as de `workflow` primeiro e depois por job, seguindo a ordem da lista acima.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f10-github-actions
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Quais dessas regras um atacante exploraria primeiro?
2. `parse` do pacote `yaml` devolve o objeto. `on` pode ser texto, lista ou objeto.
3. Para `alvo`, procure no JSON do passo: `JSON.stringify(passo.with ?? {})`.

## Leve para o projeto

Rode sobre os workflows da Plateia e corrija o que aparecer.
