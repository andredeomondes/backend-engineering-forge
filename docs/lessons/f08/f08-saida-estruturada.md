# Saída estruturada validada com schema (Zod)

> **Pergunta central:** como faço o programa depender da resposta do modelo sem confiar cegamente no texto que ele devolve?

## Ideia central

Código precisa de **dados**, não de prosa. Peça ao modelo um formato fixo (JSON) e valide a resposta contra um **schema** antes de usá-la. O modelo pode devolver JSON quebrado, campo faltando, tipo errado ou texto extra. Tratar a saída como **entrada externa não confiável** é a mesma regra de um formulário ou de uma API de terceiros.

## Modelo mental

```mermaid
flowchart LR
  M[Texto do modelo] --> J{É JSON?}
  J -->|não| R[Tenta uma vez mais, com o erro]
  J -->|sim| Z{Passa no schema?}
  Z -->|não| R
  Z -->|sim| D[Dado tipado]
  R --> F[Falhou de novo: erro tratado]
```

```text
prompt + schema ──▶ modelo ──▶ texto/JSON ──parse──▶ validar (Zod)
                                                  ├─ ok ──▶ dado tipado, segue o fluxo
                                                  └─ falha ─▶ reparar ou tentar de novo (limitado) ─▶ erro claro
```

- Descreva o formato no prompt **e** valide no código; um não substitui o outro.
- Um schema Zod vira o tipo TypeScript (`z.infer`) e a regra de validação ao mesmo tempo.
- Quando a validação falha, devolva ao modelo a mensagem de erro e tente de novo **poucas vezes**; depois, falhe de forma explícita.
- Provedores oferecem modos de saída estruturada/ferramentas que reduzem erros de formato, mas a validação no seu código continua.

## Na prática

```ts
import { z } from "zod";

const Resumo = z.object({
  titulo: z.string().min(1).max(80),
  prioridade: z.enum(["baixa", "media", "alta"]),
  proximosPassos: z.array(z.string()).max(5),
});
type Resumo = z.infer<typeof Resumo>;

function lerResumo(texto: string): Resumo {
  const json = JSON.parse(texto);          // pode lançar
  return Resumo.parse(json);               // pode lançar ZodError
}
```

> [!NA PRATICA]
> Use `safeParse` e trate os dois caminhos: sucesso devolve o dado; falha devolve `error.issues`, útil para pedir correção ao modelo.

> [!ATENCAO]
> JSON válido não é dado válido. `{"prioridade":"urgentíssima"}` faz parse sem erro e ainda assim viola o contrato.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f08/f08-saida-estruturada/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f08-saida-estruturada
```

## Erros comuns

- Fazer `JSON.parse` e usar direto com `as`.
- Tentar de novo sem limite e sem custo controlado.
- Schema frouxo demais (`z.any()`), que valida nada.
- Esquecer de tratar texto ao redor do JSON (cercas de código, explicações).

## Teste-se

1. Por que validar mesmo quando o prompt pede um formato?
2. O que `z.infer` entrega?
3. Quantas tentativas de reparo são razoáveis e por quê?

## Para registrar no seu resumo

- Saída do modelo = dado externo.
- Schema = tipo + validação.
- Tentativas limitadas, depois erro claro.

## Gabarito

1. Porque o modelo pode errar o formato mesmo instruído; validar transforma texto incerto em dado confiável ou em erro tratável.
2. O tipo TypeScript derivado do schema, sem escrever o tipo de novo nem deixá-lo divergir da validação.
3. Uma ou duas, com a mensagem de erro de validação no pedido; depois disso, falhe de forma controlada para não gastar sem limite.
