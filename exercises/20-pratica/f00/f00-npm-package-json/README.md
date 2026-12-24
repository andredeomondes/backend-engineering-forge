# Exercício · Npm e `package.json`, versionamento semântico

Escreva `aceita(faixa, versao)`, que diz se uma versão cabe na faixa do `package.json`. Implemente três formas:

- `2.3.0`: só ela mesma;
- `~2.3.0`: aceita correções (`2.3.9`), não aceita `2.4.0`;
- `^2.3.0`: aceita recursos e correções da mesma versão principal. Com versão `0.x`, o `^` só aceita correções: `^0.3.0` não aceita `0.4.0`.

Depois, na prática: rode `npm outdated` neste repositório e explique uma linha da saída.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f00-npm-package-json
```

Você edita só `exercicio.js`. O arquivo de teste mostra o que se espera.

## Dicas

1. Por que `0.x` é tratado com mais cuidado?
2. Separe em três números e compare um por vez, nunca como texto: `"10" < "9"`.
3. Primeiro confira se a versão é menor que a base; depois, quais posições podem mudar.

## Leve para o projeto

O `package-lock.json` vai para o Git, e o CI usa `npm ci`.
