# Guardrails de entrada e saída

> **Pergunta central:** que verificações fazem sentido antes e depois do modelo, sem transformar o produto em um interrogatório?

## Ideia central

**Guardrails** são verificações em volta do modelo. Antes: tamanho, dado pessoal, assunto fora do escopo. Depois: formato, vazamento, citação falsa. A lista da **OWASP** para aplicações com LLM é um bom roteiro dos riscos conhecidos.

Cada verificação pode errar para os dois lados. Bloquear demais irrita e faz as pessoas contornarem o sistema. Por isso existem três respostas possíveis, e não duas: **passar**, **corrigir** e **bloquear**.

## Modelo mental

```mermaid
flowchart LR
  E[entrada] --> G1{"tamanho, dado pessoal, escopo"}
  G1 -->|corrige| M[modelo]
  G1 -->|passa| M
  G1 -->|bloqueia| X[mensagem clara, com saída]
  M --> G2{"formato, vazamento, fonte"}
  G2 -->|passa| U[usuário]
  G2 -->|corrige| U
  G2 -->|bloqueia| X
```

## Na prática

| Risco | Verificação barata | Se achar |
|---|---|---|
| dado pessoal na entrada | expressão regular com dígito verificador | mascarar e seguir |
| texto enorme | limite de tamanho | bloquear e dizer o limite |
| segredo na saída | padrões de chave, trecho do prompt | bloquear e registrar |
| link estranho na saída | lista de domínios | remover o link |
| afirmação sem fonte | conferir a citação | abstenção |

1. Ponha primeiro o que é **código**: rápido, grátis e previsível. Um classificador com modelo vem depois, só no que sobrar.
2. **Valide o CPF** pelos dígitos. Sem isso, qualquer número de 11 dígitos vira "dado pessoal".
3. A mensagem de bloqueio diz **o que fazer** e não revela a regra exata.
4. Registre a decisão, **sem** guardar o dado que você acabou de proteger.
5. Meça os dois erros: o que passou e não devia, e o que foi bloqueado à toa.

> [!ATENCAO]
> Guardrail não substitui permissão. Se o usuário não pode ver um dado, o caminho certo é ele nunca chegar ao modelo.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f41/f35-guardrails/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f35-guardrails
```

## Erros comuns

- Bloquear a palavra "senha" e impedir "esqueci minha senha".
- Gravar no log o CPF que foi mascarado.
- Usar um modelo para algo que uma expressão resolve.

## Teste-se

1. Quais são as três respostas de um guardrail?
2. Por que validar os dígitos do CPF?
3. O que medir em um guardrail?

## Para registrar no seu resumo

- Passar, corrigir, bloquear.
- Código antes de modelo.
- Log sem o dado protegido.

## Gabarito

1. Passar, corrigir e bloquear.
2. Para não tratar qualquer número de 11 dígitos como dado pessoal.
3. O que passou sem dever e o que foi bloqueado sem necessidade.
