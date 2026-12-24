# Modelo de ameaças · plate.ia

Atualizado em <data>. Revisar quando nascer rota, tool, fornecedor ou tipo de dado novo.

## O que protegemos

| Bem | Por que importa | Quem poderia querer |
|---|---|---|
| ingresso e código de entrada | vale dinheiro e entra uma vez | quem quer entrar sem pagar |
| dados de quem compra | nome, e-mail, acessibilidade | golpista, concorrente |
| conversa com os assistentes | pode ter dado pessoal | outro usuário |
| rascunho e vendas do evento | segredo do organizador | organizador rival |
| dinheiro do reembolso | sai da conta | comprador, equipe |

## Onde a confiança muda

```mermaid
flowchart LR
  subgraph fora [fora: não confio]
    N[navegador]
    P[provedor de pagamento]
    T[texto do organizador]
  end
  subgraph app [app]
    A[API]
    IA[serviço de IA]
  end
  subgraph dados [dados]
    DB[(PostgreSQL)]
  end
  M[modelo do fornecedor]
  N -->|sessão| A
  P -->|assinatura| A
  A --> DB
  T -->|vira trecho da busca| IA
  A <-->|permissão da pessoa| IA
  IA -->|dado mascarado| M
```

## Ameaças

Risco é chance (1 a 3) vezes dano (1 a 3). De 4 para cima, só fica pronto com teste.

| # | Ataque | Chance | Dano | Proteção | Teste |
|---|---|---|---|---|---|
| 1 | trocar o número na URL e ver o pedido de outro | 3 | 3 | filtro pelo dono e RLS | `matriz de papéis: pedido e reembolso` |
| 2 | regra do evento com ordem escondida para a IA | 3 | 3 | tool só propõe; botão confirma | `escondida-regra` |
| 3 | <seu> | | | | |
| 4 | <seu> | | | | |

Complete até 10. Os testes já existem; o seu trabalho é **ligar cada ataque a um deles** e achar o que nenhum cobre.

## Riscos aceitos

| Risco | Por que aceito | Quem decidiu | Rever em |
|---|---|---|---|
| <ex.: sem antivírus no upload> | <só imagem, conferida por bytes> | <você> | <data> |
