# Ambiente, custos e repositórios

Checklist com data-limite. Marque ao concluir. Nada aqui é instalado ou
contratado pelo Forge: cada item é decisão e ação sua.

**Teto mensal de gastos (nuvem + APIs): R$ ___**

## Ambiente

| Item | Até | Por quê | Feito |
|---|---|---|---|
| Python 3.12+ no PATH (`python --version`) | Semana 1 | DSA em Python roda no terminal de algoritmos | [ ] |
| `uv` (gerenciador de projetos Python) | Semana 15 | Bloco Python e Estação 2 | [ ] |
| Docker Desktop | Semana 7 | Postgres e Redis locais no checkpoint CRUD | [ ] |
| Chave da Claude API com **limite mensal** definido no console | Semana 5 | Checkpoint CLI com LLM | [ ] |
| Conta AWS com **alarme de gasto** (Budgets) antes do primeiro deploy | Semana 20 | Estação 2 sobe 2 serviços | [ ] |
| Langfuse no plano gratuito (ou self-hosted no Docker) | Semana 21 | Observabilidade de IA | [ ] |

Regras:

- Segredos só em variáveis de ambiente e `.env` fora do Git; nunca em código,
  teste ou commit.
- Testes nunca chamam provedores reais; usam provedor simulado.
- Recurso de nuvem sem uso é desligado no mesmo dia; o alarme de gasto vem
  **antes** do primeiro recurso.

## Repositórios públicos por estação

Decisão: cada estação ganha um **repositório público próprio**, que é o
portfólio que o recrutador abre. O Forge continua sendo o lugar de estudo e
aponta para eles.

| Estação | Repositório | Criar quando |
|---|---|---|
| 1–2 · TicketAtlas (produto TS + cérebro de IA Python) | `ticketatlas` | Início da Estação 1 (semana 10) |
| 3 · App de treino | `app-treino` | Início da Estação 3 (semana 26) |

Os repositórios **não** são criados agora. No início de cada estação: README
com problema, arquitetura e como rodar; CI desde o primeiro commit; link no
`projects/` do Forge e no `PROGRESS.md`.
