# Painel local com SQLite

> **Pergunta central:** como um app guarda dados no seu computador sem perder nada quando fecha?

## Ideia central

O ForgeOS é um exemplo completo de app local: uma tela React conversa com um servidor Node na própria máquina, e o servidor grava em **SQLite**. O SQLite é um banco inteiro dentro de **um arquivo**. Não há servidor de banco para instalar, e ele tem SQL, transações e índices.

Ele serve muito bem para um usuário por vez. Quando muita gente grava ao mesmo tempo, pela rede, entra o PostgreSQL.

## Modelo mental

```mermaid
flowchart LR
  U([Você]) --> R[Tela · React]
  R -->|HTTP em 127.0.0.1| N[Servidor · Node]
  N -->|SQL| S[(forge.db · um arquivo)]
  N -->|executa| T[Testes dos exercícios]
```

## Na prática

O Node já traz SQLite:

```js
import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("estudo.db");
db.exec("CREATE TABLE IF NOT EXISTS sessoes (id INTEGER PRIMARY KEY, dia TEXT NOT NULL, minutos INTEGER NOT NULL)");
db.prepare("INSERT INTO sessoes (dia, minutos) VALUES (?, ?)").run("2026-12-24", 50);
```

```mermaid
erDiagram
  SESSOES {
    int id PK
    text dia
    int minutos
  }
```

Repare no `?`: o valor nunca é colado no texto do SQL. É a defesa contra SQL injection, e vale para qualquer banco.

O servidor escuta em `127.0.0.1`, e não em `0.0.0.0`. Assim só o próprio computador alcança o painel.

> [!ATENCAO]
> Não copie um arquivo SQLite com o app aberto. Parte dos dados pode estar em `forge.db-wal`.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f00/f00-painel-web-local/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f00-painel-web-local
```

## Erros comuns

- Montar SQL juntando texto com valor do usuário.
- Escutar em `0.0.0.0` num app que é só seu.
- Guardar progresso apenas no navegador.

## Teste-se

1. Por que o SQLite não precisa de servidor?
2. Para que serve o `?` no SQL?
3. Quando trocar por PostgreSQL?

## Para registrar no seu resumo

- Tela → servidor local → arquivo SQLite.
- Valor sempre como parâmetro.
- `127.0.0.1` fecha o acesso de fora.

## Gabarito

1. Porque o banco é uma biblioteca que lê e grava um arquivo dentro do próprio processo.
2. Para enviar o valor separado do comando e impedir SQL injection.
3. Quando várias pessoas ou processos gravam ao mesmo tempo, pela rede.
