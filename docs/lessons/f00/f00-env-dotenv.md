# Variáveis de ambiente e `.env`

> **Pergunta central:** onde guardo o que muda de máquina para máquina — ou o que não pode aparecer no código?

## Ideia central

Uma **variável de ambiente** é um par `NOME=valor` que o sistema entrega a cada processo quando ele começa. O programa lê o valor sem que ele esteja escrito no código. Assim o *mesmo código* roda no seu notebook, no servidor de testes e em produção, mudando só a **configuração**: endereço do banco, porta, chave de API, modo de execução.

Regra de ouro: **código e configuração são coisas separadas.** O que é segredo ou muda por ambiente não entra no repositório.

## Modelo mental

```mermaid
flowchart LR
  E[".env no seu PC · fora do Git"] --> P[process.env]
  S[Segredos do servidor ou do CI] --> P
  P --> V{lerConfig valida na subida}
  V -->|ok| A[App inicia com config tipada]
  V -->|faltou algo| X[Para na hora e diz o nome, nunca o valor]
```

```text
  sistema operacional ──▶ ambiente do processo ──▶ seu programa
  (PORT=3000, DB_URL=…)    (cópia herdada)          process.env.PORT
```

- Um processo **herda** uma cópia das variáveis de quem o iniciou.
- Mudar uma variável num terminal **não** afeta processos já em execução, nem outros terminais.
- Um valor é sempre **texto**. `"3000"` não é o número `3000`; converta na leitura.

## Na prática

### Ler no Node

```js
const porta = Number(process.env.PORT ?? 3000);
const bancoUrl = process.env.DATABASE_URL;

if (!bancoUrl) {
  throw new Error("DATABASE_URL não definida");
}
```

> [!DICA]
> Valide as variáveis **na partida** do programa e falhe cedo, com uma mensagem clara. Descobrir uma variável faltando só na primeira requisição é muito mais caro.

### Definir no terminal

```bash
export PORT=4000          # Bash/Zsh: vale para este terminal
PORT=4000 node servidor.js   # só para este comando
```

```powershell
$env:PORT = "4000"        # PowerShell
```

### O arquivo `.env`

Digitar variáveis a cada sessão cansa. O `.env` é um arquivo de texto com uma por linha:

```text
PORT=3000
DATABASE_URL=postgres://forge:senha-local@localhost:5432/forge
LOG_LEVEL=debug
```

Uma biblioteca (ou a opção `--env-file=.env` do Node moderno) lê o arquivo e preenche `process.env`:

```bash
node --env-file=.env servidor.js
```

### O trio de arquivos

| Arquivo | Conteúdo | No Git? |
|---|---|---|
| `.env` | valores **reais** da sua máquina | **Nunca** |
| `.env.example` | os mesmos nomes, com valores falsos ou vazios | Sim |
| `.gitignore` | lista `.env` para o Git ignorar | Sim |

O `.env.example` documenta quais variáveis o projeto exige: quem clona copia para `.env` e preenche.

> [!ATENCAO]
> Um segredo que já foi para o repositório está **vazado**, mesmo que você apague o arquivo depois (a história guarda tudo). Troque a chave imediatamente.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f00/f00-env-dotenv/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f00-env-dotenv
```

## Erros comuns

- **Commitar o `.env`.** Confira o `.gitignore` *antes* do primeiro commit.
- **Esquecer a conversão de tipo:** `process.env.DEBUG` com `"false"` ainda é verdadeiro, pois é um texto não vazio.
- **Valor padrão perigoso:** usar uma senha "de teste" como padrão que acaba rodando em produção.
- **Imprimir a configuração inteira em logs.** Variáveis podem conter segredos.
- **Variável com espaço ou aspas erradas** no `.env`: `A = 1` pode não ser lida como esperado.

## Teste-se

1. Por que o mesmo código pode rodar em três ambientes sem mudar?
2. Qual o tipo de `process.env.PORT`, e por que isso importa?
3. Por que existe `.env.example` se o `.env` fica fora do Git?
4. O que fazer ao perceber que uma chave foi commitada?
5. Por que validar as variáveis na partida do programa?

## Para registrar no seu resumo

Anote a regra "código ≠ configuração" e o trio `.env` / `.env.example` / `.gitignore`. No mapa mental, ligue *sistema → processo → `process.env`* e *segredo → fora do Git*.

## Gabarito

1. Porque o que muda entre ambientes (URL do banco, chaves, portas) fica fora do código, em variáveis de ambiente lidas na partida.
2. É sempre `string` (ou `undefined`). `"3000" + 1` vira `"30001"`; é preciso converter e validar antes de usar.
3. Ele documenta quais variáveis existem e um valor de exemplo, sem segredos, para quem clona saber o que configurar.
4. Considerar a chave vazada: revogar e gerar outra no provedor imediatamente. Apagar do histórico não basta, porque alguém pode já ter copiado.
5. Para falhar logo, com mensagem clara, em vez de quebrar minutos depois no meio de uma requisição por um valor ausente ou inválido.
