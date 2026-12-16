# Demonstrar o fluxo e registrar como reproduzir

> **Pergunta central:** como mostro o que construí de um jeito que outra pessoa (ou um recrutador) consiga ver funcionando e repetir sozinha?

## Ideia central

Um projeto só conta no portfólio se alguém consegue **ver funcionando** e **reproduzir**. A demonstração tem três partes: um **roteiro curto** (o que mostrar e em que ordem, incluindo uma falha tratada), um **README de reprodução** (do clone ao app rodando, com um comando) e uma **evidência gravada** (GIF ou vídeo curto, prints e saída dos testes). Mostrar um erro bem tratado vale mais que só o caminho feliz.

## Modelo mental

```mermaid
flowchart LR
  A[git clone] --> B[cp .env.example .env]
  B --> C[docker compose up]
  C --> D[npm run seed]
  D --> E[Abrir http://localhost:5173]
  E --> F[Roteiro: criar, listar, detalhe, mudar status, falha tratada]
  F --> G[npm test · tudo verde]
```

## Na prática

Roteiro de 3 minutos:

| Passo | Mostrar | Por que importa |
|---|---|---|
| 1 | Entrar como solicitante e abrir um chamado | fluxo principal |
| 2 | Título vazio → mensagem no campo | validação nos dois lados |
| 3 | Entrar como atendente e mudar status | regra de transição |
| 4 | Tentar `open → closed` → recusa com motivo | regra explicada |
| 5 | Derrubar a API → erro e tentar de novo | estado de erro |
| 6 | Rodar os testes | evidência automatizada |

Modelo de seção "Como rodar" no README do projeto:

```sh
git clone https://github.com/<você>/ticketatlas.git
cd ticketatlas
cp .env.example .env
docker compose up -d
npm install
npm run seed      # cria maria@exemplo.dev e joao@exemplo.dev (senha: dev12345)
npm run dev       # API em :3000 e front em :5173
npm test
```

Gravar um GIF curto:

```text
Windows: ScreenToGif · Mac: Kap · Linux: Peek → docs/demo.gif (até 20 s, um fluxo por GIF)
```

1. Teste o README num clone limpo (outra pasta, sem nada instalado do projeto).
2. Usuários de demonstração no seed, senha em texto só para o ambiente local.
3. Diagrama de arquitetura e o UML do domínio no README (já estão no guia do projeto).
4. Uma seção "Decisões" com 3 escolhas e o porquê.

> [!DICA]
> Grave a demo com dados realistas ("Impressora do 2º andar parada"), não "teste 123". Quem assiste entende o produto em segundos.

> [!ATENCAO]
> "Funciona na minha máquina" não é demonstração. Se o README não sobe o projeto num clone limpo, ele não está pronto.

## Erros comuns

- README que pula passos (variáveis de ambiente, seed).
- Demo só do caminho feliz.
- Vídeo de 15 minutos sem roteiro.
- Credenciais reais no repositório.

## Teste-se

1. Quais são as três partes de uma boa demonstração?
2. Por que mostrar uma falha tratada?
3. Como verificar que o README realmente funciona?

## Para registrar no seu resumo

- Roteiro curto, README reproduzível, evidência gravada.
- Clone limpo prova a reprodução.
- Falha tratada e decisões explicadas.

## Gabarito

1. Um roteiro curto, um README que reproduz o projeto num clone limpo e evidência gravada (GIF, prints e saída dos testes).
2. Mostra que o sistema foi pensado para o mundo real, onde coisas falham, e que você sabe tratar isso.
3. Clonando numa pasta nova, sem nada pronto, e seguindo os passos ao pé da letra até o app e os testes rodarem.
