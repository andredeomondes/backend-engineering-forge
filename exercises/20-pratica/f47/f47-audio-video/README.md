# Exercício · Áudio e vídeo na busca, com o minuto certo

A transcrição já veio pronta, em pedaços com tempo. Prepare-a para a busca.

Cada segmento é `{"inicio", "fim", "texto", "confianca"}`, com tempo em segundos.

- `limpar(segmentos, minimo)`: tira os que têm `confianca` menor que `minimo` ou texto vazio. Depois, de uma sequência de textos **iguais** seguidos, fica só o primeiro: o modelo costuma repetir frase em trecho de silêncio. A lista recebida não muda.
- `agrupar(segmentos, maximo)`: junta segmentos seguidos, com um espaço entre eles, sem passar de `maximo` letras. Não corta segmento: um maior que `maximo` fica sozinho. Devolve `{"inicio", "fim", "texto"}`.
- `quando(segundos)`: `"02:05"`, ou `"1:02:05"` a partir de uma hora. Ignora a fração.
- `citar(trecho, url)`: `{"texto", "quando", "link"}`. O link recebe `t` com o segundo inteiro do começo, e preserva os outros parâmetros. Se `t` já existe, troca.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f47-audio-video
```

Você edita só `exercicio.py`. O arquivo de teste mostra o que se espera.

## Dicas

1. Agrupar é guardar um trecho aberto e decidir, a cada segmento, se ele ainda cabe.
2. `divmod(125, 60)` dá os minutos e os segundos de uma vez.
3. `urllib.parse` tem `urlsplit`, `parse_qsl`, `urlencode` e `urlunsplit`. Colar `?t=` no fim quebra um link que já tem `?v=`.

## Leve para o projeto

Se um organizador mandar um áudio com as regras, a plate.ia responde e abre no segundo certo.
