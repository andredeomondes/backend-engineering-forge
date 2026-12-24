# Exercício · RBAC, empresas separadas e segurança por linha (RLS)

Escreva as duas travas. O banco é um PostgreSQL embutido.

- `permitido(papel, permissao)`: usa a tabela abaixo. Papel ou permissão desconhecidos: `false`.

  | Papel | Permissões |
  |---|---|
  | `requester` | `ticket:create` |
  | `agent` | as do `requester`, mais `ticket:update` e `refund:propose` |
  | `manager` | as do `agent`, mais `refund:approve` |

- `migracao`: o SQL que liga a segurança por linha em `tickets`, válida também para o dono da tabela. Cada empresa lê e grava **só** as próprias linhas. Sem empresa definida, não aparece nada.
- `naEmpresa(db, sessao, acao)`: roda `acao(tx)` em uma transação com a empresa da sessão e devolve o resultado.
- `mudarTitulo(db, sessao, id, titulo)`: devolve `401` sem sessão, `403` sem `ticket:update`, `404` se o chamado não existe **para aquela empresa** e `200` se mudou.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f42-rbac-rls
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se um `agent` pode tudo que um `requester` pode, dá para escrever isso sem repetir a lista?
2. `db.transaction(async (tx) => { ... })` abre a transação. `set_config` aceita parâmetro; `SET LOCAL` não.
3. A política sem `WITH CHECK` usa o `USING` também para gravar. Compare `current_setting('app.tenant_id', true)` com `tenant_id::text` para não converter texto vazio em número.

## Leve para o projeto

Troca o guard de papel da Plateia e protege os trechos do RAG.
