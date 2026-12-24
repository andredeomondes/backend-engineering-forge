# Exercício · Alertas e health checks

Escreva a decisão de alerta.

- `queima(erros, total, slo)`: velocidade. `total` igual a 0 devolve `0.0`. `slo` fora de `0 < slo < 1` lança `ValueError`.
- `avaliar(janelas, slo, regras)`: `janelas` é `{"1h": (erros, total), ...}`. Cada regra é `{"nivel", "longa", "curta", "limite", "minimo"}`. Uma regra dispara se a queima das **duas** janelas for maior ou igual ao `limite` e a longa tiver ao menos `minimo` requisições. Devolve o `nivel` da **primeira** regra que dispara ou `None`.
- `dias_restantes(orcamento_usado, velocidade, periodo=30)`: `orcamento_usado` de 0 a 1. Devolve os dias até acabar: `(1 - usado) * periodo / velocidade`. Velocidade zero: `inf`; já acabou: `0.0`.
- `silencio(ultimo, agora, esperado, dentro_do_horario)`: `True` se passou **mais** que `esperado` desde o último evento e está dentro do horário.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f10-alertas
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Às 3 da manhã houve 2 requisições, e 1 falhou. Isso é 50% de erro ou é ruído?
2. O orçamento é `1 - slo`. Cuidado com decimais: use uma folga de `1e-9` ao comparar com o limite.
3. Confira o mínimo antes da velocidade.

## Leve para o projeto

Vira o alerta da Plateia, com o runbook ao lado.
