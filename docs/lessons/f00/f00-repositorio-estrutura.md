# Repositório com estrutura clara

> **Pergunta central:** alguém que nunca viu seu projeto consegue rodá-lo e achar cada coisa em cinco minutos?

## Ideia central

Um repositório é lido muito mais vezes do que é escrito: por você daqui a três meses, por um colega, por um recrutador e por agentes de código. Uma estrutura previsível responde a três perguntas sem conversa: **o que é isto**, **como eu rodo** e **onde fica cada coisa**.

Tão importante quanto o que entra é o que **não entra**: dependências instaladas, arquivos gerados e segredos. O `.gitignore` cuida disso, mas só vale para o que ainda não foi versionado.

## Modelo mental

```mermaid
flowchart TB
  R[raiz] --> D[README · o que é e como rodar]
  R --> S[src/ · código]
  R --> T[tests/ · provas]
  R --> A[docs/adr/ · decisões e motivos]
  R --> C[configuração: package.json, tsconfig, compose]
  R -.fora do Git.-> X["node_modules/ · dist/ · .env"]
```

## Na prática

Um README que funciona tem, nesta ordem: uma frase sobre o problema, um comando para rodar, um comando para testar, um diagrama e os limites conhecidos.

```text
node_modules/
dist/
.env
.env.*
!.env.example
```

A última linha é uma exceção: o exemplo, sem valores reais, deve ir para o Git.

> [!ATENCAO]
> Um segredo que entrou num commit continua no histórico mesmo depois de apagado. A correção é **trocar o segredo**, não só remover a linha.

1. Rode `git status --ignored` e confira se só o que devia está ignorado.
2. Clone o próprio repositório em outra pasta e siga o README ao pé da letra.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f00/f00-repositorio-estrutura/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f00-repositorio-estrutura
```

## Erros comuns

- README que descreve a tecnologia e não diz como rodar.
- Pasta `utils/` que vira depósito.
- `.gitignore` criado depois de versionar o `.env`.

## Teste-se

1. Quais três perguntas a estrutura precisa responder?
2. Por que `.env.example` vai para o Git e `.env` não?
3. Um segredo foi commitado. Apagar resolve?

## Para registrar no seu resumo

- README: problema, rodar, testar, diagrama e limites.
- Fora do Git: dependências, gerados e segredos.
- Testar clonando em outra pasta.

## Gabarito

1. O que é, como rodar e onde fica cada coisa.
2. O exemplo mostra só os nomes das variáveis; o `.env` tem valores secretos.
3. Não. Ele continua no histórico; é preciso trocar o segredo.
