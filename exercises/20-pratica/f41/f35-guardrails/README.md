# Exercício · Guardrails de entrada e saída (OWASP LLM Top 10)

Escreva guardrails de entrada e de saída.

- `cpf_valido(texto)`: aceita com ou sem pontuação e confere os dois dígitos. `111.111.111-11` é inválido.
- `entrada(texto, maximo)`: devolve `{"acao", "texto", "achados"}`.
  - Mais que `maximo` caracteres: `"bloquear"`, com `texto` vazio e achado `"tamanho"`.
  - CPF **válido** vira `[CPF]`; e-mail vira `[E-MAIL]`. Ação `"corrigir"`, e `achados` lista os tipos (`"cpf"`, `"email"`), sem repetir e nessa ordem. Nunca o valor.
  - Senão, `"passar"`.
- `saida(texto, segredos, dominios)`:
  - contém algum texto de `segredos`, mesmo com espaços ou hifens no meio ou em outra caixa: `"bloquear"`, `texto` vazio, achado `"segredo"`;
  - link `http(s)` para host fora de `dominios`: troque o endereço por `[link removido]`; `"corrigir"`, achado `"link"`;
  - senão, `"passar"`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f35-guardrails
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Quem lê os `achados` no log precisa saber qual era o CPF?
2. Primeiro dígito: some os 9 números × 10 até 2; o dígito é `(soma * 10 % 11) % 10`. O segundo usa 10 números × 11 até 2.
3. `re.sub` aceita uma função: devolva o próprio texto quando o CPF não for válido.

## Leve para o projeto

Ficam em volta do serviço de IA na Plateia.
