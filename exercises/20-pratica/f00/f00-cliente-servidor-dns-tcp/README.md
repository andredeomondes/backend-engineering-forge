# Exercício · Cliente/servidor, DNS e TCP em nível conceitual

Escreva um servidor TCP com `node:net` que responde por linha. O TCP entrega **bytes**, não mensagens: uma linha pode chegar em dois pedaços, e duas linhas podem chegar juntas.

- `criarServidor()` devolve um `net.Server` ainda fechado.
- Para cada linha terminada em `\n`, responda `OK <linha em maiúsculas>\n`.
- Guarde o pedaço incompleto até o `\n` chegar.
- Cada conexão tem o próprio pedaço guardado.

Depois rode o servidor, abra outro terminal e use `ncat localhost 5000` ou um `net.connect` para conversar com ele.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f00-cliente-servidor-dns-tcp
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. O evento `data` corresponde a uma mensagem do cliente?
2. Guarde um texto por conexão, some cada pedaço e só processe o que tem `\n`.
3. `const partes = buffer.split("\n")`: a última parte é sempre o que ainda não terminou.

## Leve para o projeto

É por isso que o HTTP tem `Content-Length`: alguém precisa dizer onde a mensagem acaba.
