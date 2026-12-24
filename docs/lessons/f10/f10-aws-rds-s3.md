# RDS, S3 e ECR

> **Pergunta central:** onde ficam os dados, os arquivos e as imagens, e o que preciso configurar em cada um antes de confiar?

## Ideia central

Três serviços guardam coisas diferentes. O **RDS** é o PostgreSQL administrado: a AWS cuida de disco, backup e atualização. O **S3** guarda arquivos, como PDFs de guias e notas. O **ECR** guarda as imagens de contêiner.

"Administrado" não quer dizer "seguro por padrão para o seu caso". Backup, criptografia, acesso público e prazo de guarda são decisões suas.

## Modelo mental

```mermaid
flowchart LR
  A[API] -->|SQL com TLS| R[(RDS)]
  R -->|backup diário + log contínuo| B[(restaurar em qualquer minuto)]
  U[Navegador] -->|"URL assinada, 5 minutos"| S[(S3)]
  A -->|gera a URL| U
  CI -->|imagem por commit| E[(ECR)]
  E --> A
```

## Na prática

**RDS:** sem acesso público, criptografia ligada, backups por 7 dias ou mais e proteção contra exclusão. A **restauração** cria um banco **novo**: a aplicação precisa saber trocar de endereço. O limite de conexões é real; com muitas tarefas, some os pools.

**S3:** bloqueie o acesso público na conta. Para o usuário enviar ou baixar, gere uma **URL assinada** com prazo curto. O arquivo não passa pela sua API, e o bucket continua fechado. Confira tamanho e tipo **depois** do envio: o que o navegador declara não é prova.

**ECR:** etiquetas imutáveis, para `abc123` ser sempre a mesma imagem; varredura de vulnerabilidade ligada; e uma regra que apaga as antigas, sem apagar as que estão em uso.

> [!DICA]
> Nomes de arquivo no S3 vêm de você, como um UUID, e nunca do usuário. `../../etc` e nomes repetidos deixam de ser problema.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f10/f10-aws-rds-s3/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f10-aws-rds-s3
```

## Erros comuns

- Bucket público porque a URL assinada pareceu complicada.
- Somar 10 tarefas com pool de 20 em um banco que aceita 100 conexões.
- Ter backup e nunca ter restaurado.

## Teste-se

1. O que a restauração do RDS cria?
2. Para que serve uma URL assinada?
3. Por que etiquetas imutáveis no ECR?

## Para registrar no seu resumo

- RDS: privado, cifrado, com backup testado.
- S3: fechado, com URL assinada curta.
- ECR: etiqueta imutável.

## Gabarito

1. Um banco novo, com outro endereço.
2. Para dar acesso temporário a um arquivo sem abrir o bucket.
3. Para que a mesma etiqueta aponte sempre para a mesma imagem.
