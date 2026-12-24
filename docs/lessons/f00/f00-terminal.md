# Terminal, processos, arquivos e permissões

> **Pergunta central:** o que acontece entre eu digitar um comando e o computador responder?

## Ideia central

O terminal é uma conversa por texto com o sistema operacional. Você escreve uma linha, um programa chamado **shell** (Bash, PowerShell, Zsh) interpreta essa linha, encontra o programa pedido, o executa e mostra a saída. Tudo que o editor faz por botões — criar pasta, rodar teste, instalar pacote — o terminal faz por comando, e **comandos podem ser repetidos, combinados e automatizados**. Por isso todo fluxo profissional passa por ele.

## Modelo mental

```mermaid
flowchart LR
  T[Teclado ou arquivo] -->|stdin| P[Processo]
  P -->|stdout: resultado| S[Tela, arquivo ou próximo programa]
  P -->|stderr: avisos e erros| E[Tela]
  P -->|código de saída: 0 deu certo| Q[Quem chamou]
```

Pense em três coisas separadas:

1. **Arquivos e pastas** formam uma árvore. Você sempre está *em algum lugar* dela: o **diretório atual**.
2. **Programas** são arquivos executáveis. O shell os procura nas pastas listadas na variável `PATH`.
3. **Processos** são programas *em execução*. Cada um tem um número (PID), um dono e entrada/saída próprias.

Um comando tem sempre a mesma forma:

```text
programa  --opção  argumento
git       --version
ls        -la       src
```

Cada programa lê o que está à direita como instruções. A **saída** vai para a tela; o **código de saída** (0 = sucesso, outro número = erro) vai para quem chamou, e é isso que testes e CI usam.

## Na prática

### Andar pela árvore

```bash
pwd              # onde estou?
ls -la           # o que há aqui (inclusive ocultos)?
cd src           # entrar em src
cd ..            # subir um nível
cd ~             # ir para a pasta pessoal
```

### Criar, copiar, mover e apagar

```bash
mkdir -p docs/notas      # cria a pasta e as intermediárias
touch README.md          # cria um arquivo vazio
cp README.md copia.md    # copia
mv copia.md docs/        # move (ou renomeia)
rm docs/copia.md         # apaga — não há lixeira
```

> [!ATENCAO]
> `rm` não manda para a lixeira. `rm -rf` apaga uma pasta inteira sem perguntar. Leia o comando duas vezes antes de apertar Enter, principalmente se houver uma variável ou um `*`.

### Olhar e filtrar texto

```bash
cat package.json              # mostra o arquivo todo
head -n 20 log.txt            # primeiras 20 linhas
grep -n "erro" log.txt        # linhas que contêm "erro"
git log --oneline | head -5   # a saída de um vira a entrada do outro
```

O `|` (pipe) liga a saída de um programa à entrada do próximo. É a ideia mais poderosa do terminal: programas pequenos, combinados.

### Processos

```bash
node servidor.js &    # roda em segundo plano
ps                    # lista processos
kill 12345            # pede para o processo 12345 encerrar
```

`Ctrl+C` interrompe o processo que está na frente. Se uma porta está "em uso", quase sempre é um processo antigo que ficou rodando.

### Permissões

Em sistemas Unix cada arquivo tem dono, grupo e três permissões (ler `r`, escrever `w`, executar `x`):

```text
-rwxr-xr--  1 ana  dev  1204  script.sh
 │└┬┘└┬┘└┬┘
 │ │  │  └─ outros: só ler
 │ │  └──── grupo: ler e executar
 │ └─────── dono: ler, escrever e executar
 └───────── tipo (- arquivo, d pasta)
```

```bash
chmod +x script.sh    # torna o script executável
```

> [!DICA]
> No Windows, use WSL ou Git Bash para ter esses comandos. Em PowerShell os nomes mudam (`Get-ChildItem` no lugar de `ls`), mas as ideias são as mesmas.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f00/f00-terminal/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f00-terminal
```

## Erros comuns

- **"command not found":** o programa não está instalado ou não está no `PATH`. Confira com `which nome` (ou `Get-Command nome`).
- **"permission denied":** falta permissão de execução ou de escrita. Veja `ls -l` antes de usar `sudo`.
- **Estar na pasta errada:** muitos erros de "arquivo não encontrado" são só `pwd` diferente do esperado.
- **Espaços em nomes:** `cd Meus Documentos` são dois argumentos. Use aspas: `cd "Meus Documentos"`.
- **Copiar e colar comandos que você não leu.** Entenda o que cada parte faz.

## Teste-se

1. Qual a diferença entre um programa e um processo?
2. O que o `|` faz em `git log --oneline | head -5`?
3. O que significa `-rwxr-xr--` para o dono, o grupo e os outros?
4. Por que `rm -rf` exige cuidado maior que `rm`?
5. Um comando terminou com código de saída `1`. O que isso quer dizer para um script ou para o CI?

## Para registrar no seu resumo

Escreva com suas palavras: o que é o shell, o que é o `PATH`, o que o pipe faz e quando um processo "fica preso". O mapa mental pode ligar *shell → programa → processo → saída/código de saída*.

## Gabarito

1. Programa é o arquivo executável no disco. Processo é uma execução dele, com memória, PID e estado próprios.
2. Liga a saída do primeiro comando à entrada do segundo: o `head` recebe o histórico e mostra só as 5 primeiras linhas.
3. Dono: ler, escrever e executar. Grupo: ler e executar. Outros: só ler.
4. Porque apaga pastas inteiras recursivamente, sem perguntar e sem lixeira. Um caminho errado apaga muita coisa.
5. Que falhou: zero é sucesso e qualquer outro valor é erro. O script com `set -e` para, e o CI marca a etapa como falha.
