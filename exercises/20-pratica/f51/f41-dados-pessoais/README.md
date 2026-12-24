# Exercício · Dados pessoais na IA: mascarar, devolver e apagar

Escreva a proteção em volta do modelo.

- `mascarar(texto)` devolve `(texto_mascarado, mapa)`. E-mails viram `[EMAIL_1]`, `[EMAIL_2]`… e CPFs com pontuação viram `[CPF_1]`…, na ordem em que aparecem. O **mesmo** valor recebe a mesma etiqueta; e-mail não diferencia maiúsculas. O mapa liga etiqueta ao valor da primeira aparição.
- Se o texto original já tiver algo com cara de etiqueta (`[EMAIL_7]`, `[CPF_1]`), troque os colchetes dele por parênteses antes de tudo.
- `restaurar(texto, mapa)` devolve os valores. Etiqueta que não está no mapa vira `[dado removido]`.
- `responder(texto, modelo, log)` mascara, chama `modelo`, guarda em `log` **só** textos mascarados (`{"entrada", "saida"}`) e devolve a resposta restaurada.
- `apagar_pessoa(pessoa, armazens)`: `armazens` é uma lista de dicionários `{id: {"pessoa": ...}}`. Remove tudo dela em todos e devolve quantos itens saíram.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f41-dados-pessoais
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. O que acontece com `[EMAIL_1]` e `[EMAIL_10]` se você usar `str.replace` em sequência?
2. Um único `re.sub` com função resolve a ida, e outro resolve a volta.
3. Guarde `{(tipo, valor.lower()): etiqueta}` para reconhecer repetições.

## Leve para o projeto

Fica entre a sua API e o provedor na Plateia, e no apagamento de conta.
