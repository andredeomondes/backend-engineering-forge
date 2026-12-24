# Exercício · Segurança de aplicações web

Escreva quatro defesas pequenas. Em produção, frameworks fazem parte disso; aqui você entende o que eles fazem.

- `escaparHtml(texto)`: troca `&`, `<`, `>`, `"` e `'` por entidades.
- `destinoSeguro(url)`: depois do login, só redireciona para um caminho **do próprio site**. Qualquer outra coisa vira `/`.
- `origemPermitida(origem, permitidas)`: compara a origem inteira para o CORS, sem usar `includes` de texto.
- `podeAlterar(sessao, token)`: compara o token CSRF da sessão com o recebido, em tempo constante. Token ausente ou de outro tamanho devolve `false`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f42-seguranca-aplicacao
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Como o navegador lê `//site-falso.com`? E `/\site-falso.com`?
2. Troque o `&` primeiro. Para o destino, `new URL(url, "https://app.local")` resolve as formas estranhas.
3. Compare `resultado.origin` com a base e devolva só caminho, busca e hash.

## Leve para o projeto

Vira parte dos testes de segurança da Plateia.
