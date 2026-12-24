# Deploy da API: imagem, variáveis, health check e CI

> **Pergunta central:** o que precisa acontecer entre o meu `git push` e a versão nova atendendo gente, sem eu torcer para dar certo?

## Ideia central

Publicar bem é repetir sempre os mesmos passos, na mesma ordem, e parar no primeiro que falhar. A **integração contínua** (CI) prova que o código está saudável em uma máquina limpa. O **deploy** troca a versão em uso e só manda tráfego para a nova depois que ela responde ao **health check**.

A mesma imagem que passou nos testes é a que vai para produção. Só as **variáveis** mudam entre os ambientes.

## Modelo mental

```mermaid
flowchart LR
  P[push] --> L[lint e tipos]
  L --> T[testes com PostgreSQL]
  T --> B[build da imagem · etiqueta = commit]
  B --> M[migration compatível]
  M --> D[sobe a versão nova]
  D --> H{"/ready responde?"}
  H -->|sim| V[recebe tráfego]
  H -->|não| R[a versão antiga continua]
```

## Na prática

Dois endereços, dois significados:

- `/health`: o processo está vivo. Se falhar, reinicie.
- `/ready`: consegue atender agora, com banco conectado. Se falhar, só tire do tráfego.

Se `/health` testar o banco, uma queda do banco reinicia todas as instâncias sem resolver nada.

**Migration em duas etapas:** durante a troca, as duas versões usam o mesmo banco. Acrescente a coluna, publique o código que a usa e só depois remova a antiga.

**No CI:** permissão mínima (`contents: read`), versão fixa do Node, `npm ci` e banco como serviço.

> [!ATENCAO]
> Segredo não vai em `echo`, em argumento de build nem dentro da imagem. Quem baixa a imagem lê tudo que está nela.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f53/f53-deploy-ci/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f53-deploy-ci
```

## Erros comuns

- Reconstruir a imagem para produção em vez de promover a que foi testada.
- Etiqueta `latest`: não dá para saber o que está no ar nem voltar.
- Migration que apaga coluna no mesmo deploy que para de usá-la.

## Teste-se

1. Qual a diferença entre `/health` e `/ready`?
2. Por que etiquetar a imagem com o commit?
3. Por que a migration precisa ser compatível com a versão antiga?

## Para registrar no seu resumo

- CI limpo → imagem única → migration → health check → tráfego.
- Só variáveis mudam entre ambientes.
- Reverter precisa ser um passo treinado.

## Gabarito

1. O primeiro diz se o processo vive; o segundo, se ele consegue atender agora.
2. Para saber exatamente o que está no ar e poder voltar.
3. Porque as duas versões rodam juntas durante a troca.
