# Gestão de segredos

> **Pergunta central:** onde fica cada segredo, quem consegue ler e quanto tempo levo para trocar um que vazou?

## Ideia central

Um segredo tem uma vida inteira: é criado, entregue ao programa, usado, **trocado** e apagado. A maioria dos projetos só cuida da entrega. A pergunta que mostra maturidade é outra: "vazou agora; em quantos minutos ele deixa de valer, sem derrubar o sistema?".

O melhor segredo é o que não existe. Papel do IAM e OIDC trocam uma chave fixa por uma credencial que vence sozinha.

## Modelo mental

```mermaid
flowchart LR
  C[cria o novo] --> D[os dois valem]
  D --> P[aplicações passam a usar o novo]
  P --> V{"alguém ainda usa o velho?"}
  V -->|sim| P
  V -->|não| R[revoga o velho]
```

## Na prática

| Lugar | Serve para |
|---|---|
| `.env` local, fora do Git | desenvolvimento, com valores de teste |
| segredos do GitHub | o que o CI precisa, e só o que o OIDC não resolve |
| Secrets Manager | produção, com registro de quem leu |

**Trocar sem parar:** aceite dois valores durante a transição. Para verificar assinaturas, uma lista de chaves com identificador. Para senha de banco, dois usuários que se alternam.

**Vazou:**

1. **Revogue ou troque já.** Apagar o commit não resolve: robôs varrem o GitHub em segundos.
2. Veja no registro se foi usado.
3. Descubra como saiu e feche o caminho.

**Prevenção:** varredura no commit e no CI, e `toString` que não revela. Um objeto de configuração impresso num log é a fuga mais comum.

> [!ATENCAO]
> Variável de ambiente aparece em relatórios de erro e em telas de diagnóstico. Não registre `process.env` inteiro, em nenhuma circunstância.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f10/f10-segredos/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f10-segredos
```

## Erros comuns

- Um segredo só para todos os ambientes.
- Nunca ter testado a troca.
- Imprimir a configuração "só para conferir".

## Teste-se

1. O que fazer primeiro quando um segredo vaza?
2. Como trocar sem parar o sistema?
3. Por que OIDC é melhor que uma chave guardada?

## Para registrar no seu resumo

- Criar, entregar, usar, trocar, revogar.
- Dois valores durante a troca.
- Vazou: revogar antes de investigar.

## Gabarito

1. Revogar ou trocar imediatamente.
2. Aceitando o valor novo e o antigo por um período.
3. Porque a credencial é temporária e não há nada fixo para vazar.
