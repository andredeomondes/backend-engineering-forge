# Exercício · Inferência, KV cache, quantização, custo e latência

Escreva a calculadora de decisão.

- `latencia(entrada, saida, em_cache, prefill_tps, decode_tps)`: devolve `(ttft, total)` em segundos. Tokens em cache não entram no prefill.
- `memoria_gb(parametros_bi, bits)`: só os pesos, em GB de 10⁹ bytes.
- `prefixo_comum(prompts)`: quantos **tokens** iniciais são iguais em todos. Cada prompt é uma lista de tokens.
- `ponto_de_equilibrio(custo_gpu_hora, preco_por_milhao)`: tokens por hora a partir dos quais a GPU própria empata com a API.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f40-inferencia-custo
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Se metade do prompt está em cache, qual parte do tempo cai?
2. Tokens divididos por tokens por segundo dá segundos.
3. Um parâmetro de 4 bits ocupa meio byte.

## Leve para o projeto

Use para escolher o que otimizar na Plateia.
