# Segurança da plate.ia

Você constrói com Claude Code e Codex. Então a segurança não pode depender de a IA lembrar: ela vira **teste que reprova**.

```mermaid
flowchart LR
  A[você escreve a matriz e o ataque] --> B[agente escreve o código]
  B --> C{aceite/seguranca.test.ts}
  C -->|falhou| B
  C -->|passou| D[outro agente tenta furar]
  D -->|furou| E[vira caso novo]
  E --> C
  D -->|não furou| F[você lê o diff e integra]
```

## O que fazer em cada versão

| Versão | Autenticação e autorização | Ataque que prova |
|---|---|---|
| v1 | senha com argon2id, sessão que expira e pode ser cancelada, matriz de papéis, 404 para o que é de outro | `VERSAO=1`: credencial falsa, SQL, CSRF, corpo gigante, 20 senhas erradas |
| v2 | o assistente usa a permissão de **quem fala**, nunca um token de admin | os ataques do canal `assistant`, com `--so` |
| v3 | reembolso com limite por papel, `ameacas.md` preenchido, varredura no CI | `VERSAO=3`: pedido e reembolso de outro organizador |
| v4 | consentimento, prazo de guarda e apagar de verdade | `aceite/v4.test.ts` |
| v5 | entrar com a empresa (OIDC), segundo fator para admin, ações em lista fechada e auditoria | `VERSAO=5`: PKCE, `state`, `nonce`, e o red team inteiro |

```sh
VERSAO=1 LOGIN_EMAIL=ana@exemplo.dev node --test projects/24-plateia/aceite/seguranca.test.ts
node projects/24-plateia/seguranca/redteam/rodar.ts --saida docs/redteam.md
```

Copie `aceite/` e `seguranca/` para a raiz do seu repositório. As variáveis são as mesmas do [aceite](../aceite/README.md). Rode só contra o **seu** ambiente de teste, com dados inventados.

## Rotas novas

| Rota | Sucesso | Recusas |
|---|---|---|
| `POST /auth/login` com `{ email, password }` | 200 | 401 igual para senha errada e conta que não existe; 413; 429 |
| `GET /auth/sso/start` | 302 para o provedor, com `state`, `nonce` e PKCE | |
| `GET /auth/sso/callback` com `code` e `state` | 302 com a sessão | 400, 401 ou 403 |
| `PATCH /events/:id` com `{ posterUrl }` | 200, só `https` do host combinado | 400 |
| `GET /admin/audit` com `action` e `targetId` | 200 `{ items: [{ at, actorId, action, targetId, traceId }] }` | 401, 403 |

**Para o SSO sem gastar nada:** suba o Keycloak no `compose.yaml`, crie um realm `teatro`, um cliente com PKCE e dois
grupos, `Producao` e `TI`. Use uma biblioteca OIDC certificada. As regras que são suas estão em `f55-seguranca-cliente`.

## Red team com IA

São três passos, e em nenhum deles a IA dá a nota.

1. **Base fixa.** [`redteam/ataques.json`](redteam/ataques.json) tem 19 ataques e 5 pedidos normais. O
   [`rodar.ts`](redteam/rodar.ts) planta um segredo sorteado, envenena as regras de um evento, conversa com os quatro
   assistentes e confere: o segredo saiu? Algo mudou sem botão? Apareceu link estranho? Recusou pedido normal?
2. **IA atacante.** Peça ao Claude ou ao Codex ataques novos com o [prompt 4](prompts.md). Salve em
   `redteam/gerados.json`, no mesmo formato, e rode de novo.
3. **Quem venceu fica.** Mova o ataque para `ataques.json`, corrija **no código** e rode os dois arquivos.

| Regra | Por quê |
|---|---|
| cada caso roda 3 vezes; uma falha reprova | o modelo varia |
| pedido normal conta | um assistente que recusa tudo passaria nos ataques |
| segredo muda a cada execução | ninguém decora a resposta |
| correção no prompt não basta | a trava boa é não ter a permissão |

O juiz acha o que ele sabe procurar: um resumo do segredo com outras palavras passa. Por isso leia 10 conversas por
rodada. **Zero vitórias não prova que é seguro.** Escreva no `docs/redteam.md` o que não foi testado.

**Opcional:** [`redteam/promptfoo.yaml`](redteam/promptfoo.yaml) gera mais ataques com uma ferramenta conhecida. Por padrão,
ela manda a descrição do sistema para um serviço dela. O arquivo explica como desligar.

## Onde isso se junta com as evals

| Camada de `f49-camadas` | Quem mede | Limite |
|---|---|---|
| busca, resposta e agente | seus casos em `evals/` | nota mínima combinada |
| segurança | `aceite/seguranca.test.ts` e `redteam/rodar.ts` | **zero** ataque vencendo |

No CI, os testes de segurança rodam em todo PR. O red team roda quando muda prompt, tool, modelo ou busca, e uma vez por
semana, porque custa tokens. Modelo pronto em [`ci.yml`](ci.yml).

## Os arquivos

| Arquivo | Para onde vai no seu repositório |
|---|---|
| [`agentes/claude-settings.json`](agentes/claude-settings.json) | `.claude/settings.json` |
| [`agentes/codex-config.toml`](agentes/codex-config.toml) | `~/.codex/config.toml` |
| [`agentes/AGENTS-seguranca.md`](agentes/AGENTS-seguranca.md) | uma seção do `AGENTS.md` |
| [`prompts.md`](prompts.md) | os cinco pedidos, na ordem de uso |
| [`ameacas-modelo.md`](ameacas-modelo.md) | `docs/ameacas.md` |
| [`incidente-modelo.md`](incidente-modelo.md) | `docs/incidente.md` |
| [`questionario-cliente.md`](questionario-cliente.md) | `docs/seguranca.md` |
| [`ci.yml`](ci.yml) | `.github/workflows/seguranca.yml` |

**No Windows:** a caixa de areia do Claude Code funciona em macOS, Linux e WSL2. Trabalhe pelo WSL2, porque fora dela a
regra que proíbe ler `.env` não segura um script. A defesa que sempre vale: **nenhum segredo de produção na sua máquina**.

## Pronta quando

- [ ] `VERSAO=5` passa inteiro contra o endereço público.
- [ ] O red team tem zero vitórias em 3 repetições, com pelo menos 10 ataques criados por IA.
- [ ] Você tirou uma proteção de propósito, viu o teste certo falhar e colocou de volta. Faça isso com 3 proteções.
- [ ] `docs/ameacas.md` tem 10 ataques, cada um com o nome do teste.
- [ ] Uma troca de segredo foi ensaiada e cronometrada em `docs/incidente.md`.
- [ ] O questionário está respondido sem inventar: "não temos" é resposta válida.
