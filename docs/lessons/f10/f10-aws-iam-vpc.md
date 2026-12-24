# IAM e rede básica na AWS

> **Pergunta central:** quem pode fazer o quê, e por onde o tráfego consegue passar?

## Ideia central

Duas perguntas protegem quase tudo na nuvem. O **IAM** responde "quem pode fazer o quê, em qual recurso". Uma permissão que não foi dada está negada, e uma **negação explícita** vence qualquer permissão. A **VPC** responde "por onde se chega". O banco fica em uma sub-rede **privada**, sem caminho vindo da internet.

As duas são independentes: ter acesso de rede ao banco não dá permissão, e ter permissão não abre a rede.

## Modelo mental

```mermaid
flowchart TB
  I([Internet]) --> LB
  subgraph vpc [VPC]
    subgraph pub [sub-rede pública]
      LB[balanceador · 443]
    end
    subgraph priv [sub-rede privada]
      T[tarefas da API]
      D[(RDS · 5432)]
    end
    LB -->|só do balanceador| T
    T -->|só das tarefas| D
  end
  T -.papel do IAM.-> S[Secrets Manager]
```

## Na prática

**Papel no lugar de chave.** A tarefa assume um **papel** e recebe credenciais temporárias. Não há chave para vazar no código ou no `.env`.

**Política mínima**, com ação e recurso exatos:

```json
{
  "Effect": "Allow",
  "Action": ["s3:GetObject"],
  "Resource": "arn:aws:s3:::ticketatlas-guias/*"
}
```

`"Action": "*"` com `"Resource": "*"` é acesso total, com outro nome.

**Security group** é um firewall por recurso. O do banco aceita a porta 5432 vinda **do grupo da API**, e não de uma faixa de IP.

> [!ATENCAO]
> Antes de criar qualquer coisa: MFA na conta raiz, um alerta no AWS Budgets e nunca usar a conta raiz no dia a dia. Um gateway NAT esquecido cobra por hora, mesmo parado.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f10/f10-aws-iam-vpc/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f10-aws-iam-vpc
```

## Erros comuns

- Chave de acesso no repositório ou na imagem.
- Banco com endereço público "só para testar".
- Copiar uma política com `*` e prometer apertar depois.

## Teste-se

1. O que vence: uma permissão ou uma negação explícita?
2. Por que usar papel em vez de chave de acesso?
3. Por que o banco fica numa sub-rede privada?

## Para registrar no seu resumo

- IAM: quem, o quê, em qual recurso.
- Negado por padrão; negação vence.
- Banco privado, acessível só pela API.

## Gabarito

1. A negação explícita.
2. Porque as credenciais são temporárias e não ficam guardadas no código.
3. Para não haver caminho da internet até ele.
