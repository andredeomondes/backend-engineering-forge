# Git e GitHub: branches, commits, PRs e conflitos

> **Pergunta central:** como várias pessoas (ou você, em momentos diferentes) mudam o mesmo código sem se atropelar?

## Ideia central

**Git** guarda a história do projeto como uma sequência de **commits**: fotografias do código com autor, data e mensagem. Com isso você volta no tempo, compara versões e trabalha em linhas paralelas chamadas **branches**. **GitHub** é um servidor que hospeda o repositório e adiciona a conversa em volta dele: **pull requests**, revisão de código e testes automáticos.

Git é local e funciona sem internet. GitHub é só um lugar compartilhado.

## Modelo mental

```mermaid
gitGraph
  commit id: "inicio"
  branch fechar-chamado
  commit id: "teste que falha"
  commit id: "regra"
  checkout main
  commit id: "ajuste no titulo"
  merge fechar-chamado id: "conflito resolvido"
```

O código passa por três áreas:

```text
 diretório de trabalho  ──git add──▶  área de preparação  ──git commit──▶  repositório
 (arquivos que você edita)           (o que entra no próximo commit)       (história)
```

- Um **commit** aponta para o commit anterior, formando uma corrente.
- Uma **branch** é só um *nome que aponta para um commit*. Criar branch é barato.
- `HEAD` é o ponto em que você está agora.

```text
main:     A ── B ── C
                     \
funcionalidade:       D ── E
```

## Na prática

### O ciclo diário

```bash
git status                    # o que mudou?
git switch -c feat/login      # cria e entra numa branch nova
# ...edita arquivos...
git add src/login.ts          # prepara só o que pertence a este commit
git commit -m "feat(login): valida e-mail antes de enviar"
git push -u origin feat/login # envia a branch para o GitHub
```

### Commits pequenos, mensagens úteis

> [!DICA]
> Um commit deve fazer **uma coisa** e caber numa frase. A mensagem responde *o que mudou e por quê*, não *como*. Um bom padrão: `tipo(escopo): resumo` — `fix(api): impede pedido duplicado`.

Mantenha a área de preparação limpa: `git add -p` deixa escolher trechos, e `git diff --staged` mostra o que vai entrar.

### Pull request

1. Envie a branch (`git push`).
2. No GitHub, abra o **PR** descrevendo o problema, a solução e como testar.
3. Os **checks** (testes, lint) rodam sozinhos.
4. Alguém revisa, você ajusta com novos commits na mesma branch.
5. Ao aprovar, o PR é **mergeado** na `main`.

### Atualizar sua branch

```bash
git fetch origin              # traz novidades sem mexer no seu trabalho
git switch main && git pull   # atualiza a main
git switch feat/login
git rebase main               # reaplica seus commits por cima da main nova
```

`merge` junta as histórias; `rebase` reescreve a sua para ficar em linha reta. **Nunca faça rebase de uma branch que outras pessoas já usam.**

### Conflitos

Um conflito acontece quando duas pessoas mudaram as mesmas linhas. Git não adivinha e marca o arquivo:

```text
<<<<<<< HEAD
const limite = 10;
=======
const limite = 25;
>>>>>>> feat/login
```

Você escolhe (ou combina) o resultado, remove as marcas, depois:

```bash
git add src/config.ts
git rebase --continue   # ou: git commit, se foi um merge
```

> [!NA PRATICA]
> Rode os testes **depois** de resolver um conflito. Um conflito resolvido sem erro de sintaxe ainda pode estar logicamente errado.

### Desfazer sem pânico

```bash
git restore arquivo        # descarta mudanças não preparadas (irreversível!)
git restore --staged arquivo   # tira da área de preparação
git revert abc1234         # cria um commit que desfaz o abc1234 (seguro em branch compartilhada)
git reflog                 # histórico de onde o HEAD já esteve — salva commits "perdidos"
```

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f00/f00-git-github/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f00-git-github
```

## Erros comuns

- **Commitar na `main` por engano.** Crie a branch *antes* de editar.
- **Commitar segredos** (`.env`, chaves). Depois de enviado, considere o segredo vazado e troque-o. Use `.gitignore`.
- **Commits gigantes** ("ajustes"). Ninguém consegue revisar nem reverter.
- **`git push --force`** em branch compartilhada. Prefira `--force-with-lease` e só em branch sua.
- **Confundir Git com GitHub.** Apagar o repositório do GitHub não apaga o seu local, e vice-versa.

## Teste-se

1. Qual a diferença entre `git add` e `git commit`?
2. O que *é* uma branch, tecnicamente?
3. Quando usar `revert` em vez de `reset`?
4. Por que não se faz rebase de uma branch que outras pessoas usam?
5. Descreva os passos de um PR do primeiro commit até o merge.

## Para registrar no seu resumo

Desenhe as três áreas (trabalho, preparação, repositório) com os comandos entre elas, e uma branch saindo da `main`. Anote seu padrão de mensagem de commit.

## Gabarito

1. `git add` coloca mudanças na área de preparação (staging). `git commit` grava o que está preparado como um ponto permanente no histórico.
2. Um ponteiro com nome para um commit, que anda para a frente a cada commit novo feito nela.
3. `revert` cria um commit que desfaz outro, sem reescrever o histórico: é o certo para o que já foi publicado. `reset` move o ponteiro e reescreve, só para mudanças locais.
4. Rebase reescreve os commits (novos hashes). Quem já baseou trabalho nos antigos fica com um histórico divergente e conflitos difíceis.
5. Criar a branch a partir da principal atualizada, commits pequenos, `push`, abrir o PR com descrição e testes, responder à revisão, CI verde, merge e apagar a branch.
