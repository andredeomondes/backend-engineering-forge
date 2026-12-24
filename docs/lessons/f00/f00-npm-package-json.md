# npm, `package.json` e versionamento semântico

> **Pergunta central:** como um projeto sabe do que depende e como outra pessoa reproduz exatamente o mesmo ambiente?

## Ideia central

**npm** é o gerenciador de pacotes do ecossistema Node. Ele baixa bibliotecas escritas por outras pessoas, as coloca no seu projeto e registra *quais* e *quais versões* no arquivo **`package.json`**. O `package.json` é a identidade do projeto: nome, scripts, dependências. Quem clona o repositório roda um comando e recebe o mesmo conjunto.

## Modelo mental

```mermaid
flowchart LR
  P["package.json · faixa aceita: ^2.3.0"] --> I[npm install]
  L["package-lock.json · versão exata: 2.4.1"] --> C[npm ci]
  I -->|resolve e grava| L
  C --> N[node_modules igual em toda máquina]
```

Três peças trabalham juntas:

| Peça | Papel | Vai para o Git? |
|---|---|---|
| `package.json` | Declara o que o projeto **quer** (`"express": "^4.19.0"`) | Sim |
| `package-lock.json` | Registra o que foi **instalado de fato**, versão exata de cada pacote | Sim |
| `node_modules/` | Os pacotes baixados | **Não** (recriável) |

O `package.json` diz *"qualquer 4.x a partir de 4.19"*; o lock diz *"4.21.2, e este é o pacote exato"*. É o lock que garante ambientes iguais.

## Na prática

### Criar e instalar

```bash
npm init -y                 # cria um package.json básico
npm install express         # instala e registra em dependencies
npm install -D vitest       # dependência só de desenvolvimento
npm install                 # instala tudo o que o package.json lista
npm ci                      # instala exatamente o lock (CI e builds limpos)
```

### Scripts

```json
{
  "name": "order-workbench",
  "version": "1.0.0",
  "scripts": {
    "test": "node --test",
    "lint": "eslint .",
    "dev": "node src/index.js"
  },
  "dependencies": { "express": "^4.19.0" },
  "devDependencies": { "eslint": "^9.0.0" }
}
```

```bash
npm test          # atalho para o script "test"
npm run lint      # scripts com outro nome usam "run"
```

> [!DICA]
> Os scripts são o **contrato do projeto**: qualquer pessoa roda `npm test` sem saber qual ferramenta há por baixo. Coloque ali tudo o que se repete.

### `dependencies` ou `devDependencies`?

- **dependencies:** o programa precisa delas para rodar em produção (Express, um driver de banco).
- **devDependencies:** só ajudam a desenvolver (testes, lint, formatador, TypeScript).

## Versionamento semântico

Uma versão tem três números: **MAJOR.MINOR.PATCH**.

```text
  4  .  19  .  2
  │     │      └─ PATCH: corrige um bug, nada muda para quem usa
  │     └──────── MINOR: ganha recurso novo, mantém compatibilidade
  └────────────── MAJOR: quebra compatibilidade — leia o changelog
```

Os prefixos no `package.json` dizem o quanto você aceita atualizar:

| Escrita | Aceita | Exemplo |
|---|---|---|
| `4.19.2` | só essa | exata |
| `^4.19.2` | `4.x.x` ≥ 4.19.2 | até antes de 5.0.0 |
| `~4.19.2` | `4.19.x` ≥ 4.19.2 | até antes de 4.20.0 |

> [!NA PRATICA]
> `npm outdated` mostra o que está defasado e `npm audit` lista vulnerabilidades conhecidas. Atualize aos poucos, rode os testes e faça um commit por atualização relevante.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f00/f00-npm-package-json/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f00-npm-package-json
```

## Erros comuns

- **Versionar `node_modules`.** Pesado e inútil; ponha no `.gitignore`.
- **Apagar o lock** "para resolver um problema". Você perde a reprodutibilidade.
- **Instalar pacote que você não conhece** só porque resolve rápido. Pacotes executam código na sua máquina — confira autor, downloads e manutenção.
- **Editar o `package.json` e esquecer de instalar.** Rode `npm install` depois de mudar dependências à mão.
- **Misturar gerenciadores** (npm, yarn, pnpm) no mesmo projeto. Escolha um.

## Teste-se

1. Qual a diferença entre `package.json` e `package-lock.json`?
2. Por que `node_modules` fica fora do Git?
3. O que `^2.3.4` aceita e o que ele recusa?
4. Quando uma mudança vira MAJOR?
5. Qual a diferença entre `npm install` e `npm ci`?

## Para registrar no seu resumo

Monte uma tabela sua: os três arquivos e o papel de cada um, mais os três números da versão. No mapa mental, ligue *package.json → lock → node_modules* e *scripts → contrato do projeto*.

## Gabarito

1. O `package.json` declara as dependências e as faixas aceitas. O `package-lock.json` registra as versões exatas instaladas, para todos terem o mesmo.
2. É grande, específico do sistema e pode ser recriado a partir do lock com `npm ci`.
3. Aceita `>=2.3.4 <3.0.0`: correções e funcionalidades novas compatíveis. Recusa a 3.x, que pode quebrar.
4. Quando a mudança quebra quem já usa: remover ou renomear algo público, mudar um formato ou um comportamento esperado.
5. `npm install` resolve versões e pode atualizar o lock. `npm ci` instala exatamente o lock, do zero, e falha se lock e `package.json` divergirem: é o certo para o CI.
