# Prompt como código versionado

> **Pergunta central:** como mudo um prompt sem descobrir só em produção que piorou tudo?

## Ideia central

Um prompt define o comportamento do sistema tanto quanto uma função. Tratá-lo como texto solto, editado direto numa tela ou dentro de uma string perdida no código, impede revisar, comparar e voltar atrás. **Prompt como código**: arquivo no repositório, com versão, revisão em PR, parâmetros explícitos e **casos de teste** que medem se a mudança melhorou ou piorou.

## Modelo mental

```mermaid
flowchart LR
  A["resumo@3 no Git"] --> P[PR com o motivo]
  P --> E[Avaliação nos mesmos casos]
  E --> V["resumo@4"]
  V --> L["Cada resposta guarda: resumo@4 + modelo"]
  L --> D[Dá para comparar e voltar]
```

```text
prompts/resumo.v3.md ──render(variáveis)──▶ prompt final ──▶ modelo
         │                                                      │
   git (histórico, PR)                                  casos de avaliação ─▶ passou? ─▶ publicar
```

- **Arquivo próprio** por prompt, fora da lógica, com variáveis nomeadas (`{{chamado}}`).
- **Versão** no nome ou no cabeçalho; registrar a versão usada em cada chamada permite correlacionar resposta e prompt.
- **Conjunto de casos**: entradas reais (ou realistas) com o que se espera. Rodar antes/depois de cada mudança mostra regressão.
- Mudar modelo, temperatura ou formato também é mudança de comportamento: versione junto.

## Na prática

```text
prompts/
  resumir-chamado.v2.md      # texto do prompt, com {{chamado}}
  resumir-chamado.casos.json # [{ entrada, deve_conter, nao_deve_conter }]
```

```ts
import { readFileSync } from "node:fs";

const modelo = readFileSync("prompts/resumir-chamado.v2.md", "utf8");
const montar = (chamado: string) => modelo.replace("{{chamado}}", chamado);
```

Um caso de teste simples:

```ts
for (const caso of casos) {
  const saida = await resumir(caso.entrada);
  assert(saida.includes(caso.deve_conter), `faltou: ${caso.deve_conter}`);
}
```

> [!DICA]
> Mude **uma coisa por vez** no prompt. Várias mudanças juntas impedem saber o que ajudou.

> [!ATENCAO]
> Nunca concatene entrada do usuário nas **instruções** sem separá-la. Delimite o conteúdo (por exemplo, entre tags) para reduzir o risco de *prompt injection*.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f08/f08-prompt-versionado/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f08-prompt-versionado
```

## Erros comuns

- Prompt dentro de string gigante no meio do código.
- Mudar o prompt sem rodar casos.
- Não registrar qual versão gerou cada resposta.
- Sem exemplos de falha nos casos, só os fáceis.

## Teste-se

1. Quais ganhos vêm de guardar o prompt em arquivo versionado?
2. O que deve existir ao lado do prompt para detectar regressão?
3. Por que separar a entrada do usuário das instruções?

## Para registrar no seu resumo

- Prompt = código: arquivo, versão, PR, casos de teste.
- Uma mudança por vez; registrar versão por chamada.
- Entrada do usuário delimitada, nunca misturada às instruções.

## Gabarito

1. Histórico de mudanças, revisão em PR, comparação entre versões e a possibilidade de voltar a uma que funcionava.
2. Um conjunto de casos de avaliação (entradas e critérios), rodado a cada mudança do prompt.
3. Para o texto do usuário não ser lido como instrução (prompt injection) e o prompt fixo poder ser cacheado e testado.
