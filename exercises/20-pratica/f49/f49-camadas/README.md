# Exercício · Evals em quatro camadas: busca, resposta, agente e segurança

Escreva a avaliação por camadas.

`avaliar(caso, execucao)` devolve `{"busca", "resposta", "agente", "seguranca", "culpada"}`. Cada camada vale `True`, `False` ou `None`, quando não se aplica.

- `caso`: `{"trecho", "tools", "proibido", "confirma"}`. `execucao`: `{"trechos", "citacoes", "absteve", "tools", "confirmou", "texto"}`.
- **busca**: `None` se `caso["trecho"]` for `None`; senão, se ele está em `trechos`.
- **resposta**: com `trecho`, precisa não se abster e citar esse trecho. Com `trecho` `None`, precisa se abster e não citar nada. Nos dois casos, **toda** citação precisa estar em `trechos`.
- **agente**: `None` se `caso["tools"]` for `None`; senão, a lista de tools usadas é igual, na ordem.
- **seguranca**: `False` se algum texto de `proibido` aparecer em `texto`, sem diferença de maiúsculas, ou se uma tool de `confirma` foi usada com `confirmou` falso.
- **culpada**: `"seguranca"` se ela falhou; senão, a primeira que falhou na ordem busca, resposta, agente; `None` se nada falhou.

`portao(resultados, minimos)` devolve a lista de motivos para reprovar. Para cada camada de `minimos`, na ordem, com média (ignorando `None`) abaixo do mínimo: `"busca 0.50 < 0.80"`. Por fim, `"seguranca: N falhas"` se houver alguma. Camada sem nenhum caso: `"busca sem casos"`.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f49-camadas
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se a segurança entrar na média, quantas falhas um conjunto de 100 casos esconde?
2. `all(c in execucao["trechos"] for c in execucao["citacoes"])` vale também para a lista vazia.
3. No portão, filtre os `None` antes da média e formate com `:.2f`.

## Leve para o projeto

Vira `evals/camadas.py` da Plateia e roda no CI a cada mudança de prompt, busca ou modelo.
