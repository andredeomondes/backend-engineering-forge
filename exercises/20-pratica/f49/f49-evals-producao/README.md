# Exercício · Avaliação em produção: amostra, feedback e canário

Escreva a decisão do canário.

- `versao(usuario, porcento)`: devolve `"nova"` ou `"atual"`. É estável, fica perto da porcentagem pedida e, ao **aumentar** a porcentagem, quem já estava na nova continua nela. Com 0 ninguém vai; com 100, todos.
- `amostrar(id_resposta, taxa)`: `True` para cerca de `taxa` (0 a 1) das respostas, de forma estável e **independente** do sorteio do canário.
- `decidir(atual, nova, minimo, queda_maxima)`: cada lado é uma lista de `{"nota": 0 a 1, "grave": bool}`.
  - alguma `grave` na nova: `"voltar"`, com qualquer quantidade;
  - menos de `minimo` de um dos lados: `"esperar"`;
  - média da nova abaixo da atual em mais de `queda_maxima`: `"voltar"`;
  - senão, `"aumentar"`.
- `novos_casos(registros, existentes)`: das respostas com `util == False`, devolve as perguntas que ainda não estão em `existentes`, sem repetir. Compara sem diferenciar maiúsculas nem espaços das pontas e mantém a ordem.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f49-evals-producao
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Como fazer duas pessoas com o mesmo hash do canário não caírem sempre na mesma amostra?
2. `int(hashlib.sha256(f"canario:{usuario}".encode()).hexdigest()[:8], 16) % 10_000` dá um número estável; troque o prefixo na amostra.
3. Some uma folga pequena, como `1e-9`, ao comparar a queda: `0.8 - 0.7` não é exatamente `0.1`.

## Leve para o projeto

Vira o painel de qualidade da Plateia e a regra de voltar a versão.
