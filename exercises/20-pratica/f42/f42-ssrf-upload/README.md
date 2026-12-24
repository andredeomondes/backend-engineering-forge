# Exercício · URL, arquivo e planilha que vêm de fora

Três portas por onde o ataque entra com cara de dado comum.

- `ipPublico(ip)`: `false` para endereço interno, inválido ou reservado. Bloqueie `0.0.0.0/8`, `10.0.0.0/8`, `100.64.0.0/10`, `127.0.0.0/8`, `169.254.0.0/16`, `172.16.0.0/12`, `192.168.0.0/16`, `::`, `::1`, `fc00::/7`, `fe80::/10` e IPv4 escrito dentro de IPv6, como `::ffff:127.0.0.1`.
- `urlPermitida(texto, hosts, resolver)`: devolve a URL como texto, ou `null`. Exige `https`, sem usuário e senha, porta padrão, host **igual** a um da lista e **todos** os endereços de `resolver(host)` públicos. Lista vazia de endereços ou `resolver` com erro também dá `null`.
- `guardarImagem(bytes, maximo)`: olha os **primeiros bytes**, não o nome. PNG começa com `89 50 4E 47 0D 0A 1A 0A`, e JPEG, com `FF D8 FF`. Devolve `{ tipo: "image/png" | "image/jpeg", chave }`, com `chave` sorteada e extensão `.png` ou `.jpg`. Outro tipo, vazio ou maior que `maximo`: `null`.
- `celula(texto)`: põe `'` na frente se o texto começar com `=`, `+`, `-`, `@`, tabulação ou `\r`. Assim a planilha exportada não executa fórmula.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f42-ssrf-upload
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. `new BlockList()` de `node:net` tem `addSubnet` e `check`. O `check` precisa saber se é `"ipv4"` ou `"ipv6"`.
2. `new URL(texto)` já troca `https://2130706433` por `127.0.0.1` e separa `username`, `port` e `hostname`.
3. `image.tmdb.org.mal.com` termina diferente, mas começa igual. Compare o host inteiro.

## Leve para o projeto

Protege `posterUrl`, a importação da planilha e o relatório que o organizador baixa.
