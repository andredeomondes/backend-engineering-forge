# Exercício · Terminal, processos, arquivos e permissões

Escreva um programa de terminal que conta linhas de chamados. Ele lê da entrada padrão, como `cat` e `grep`.

- `node exercicio.js open < chamados.txt` imprime só o número de linhas que começam com `open`.
- Sem argumento, conta todas as linhas não vazias.
- O resultado vai para **stdout**; mensagens de erro vão para **stderr**.
- Termina com código `0` se achou algo, `1` se não achou nada e `2` se recebeu mais de um argumento.

Depois, no terminal: crie `chamados.txt` com 5 linhas, rode com `<`, encadeie com `|` e veja o código de saída (`echo $?` no Bash, `$LASTEXITCODE` no PowerShell).

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f00-terminal
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que muda para quem encadeia programas se o erro sair em stdout?
2. Leia tudo de `process.stdin` com `for await` e defina `process.exitCode` em vez de chamar `process.exit`.
3. Um `wc -l` parecido faria: junta os pedaços, separa por `\n`, filtra e imprime um número.

## Leve para o projeto

O worker e os scripts de migração da Plateia também dizem se deram certo pelo código de saída.
