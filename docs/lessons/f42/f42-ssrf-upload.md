# URL, arquivo e dependência: o que entra pela porta dos fundos

> **Pergunta central:** o organizador cola o endereço do pôster. E se ele colar um endereço de dentro do seu servidor?

## Ideia central

Se o servidor busca um endereço que a pessoa escolheu, ele vira uma ponte: alcança o banco, o painel interno e, na nuvem, o serviço que entrega credenciais em `169.254.169.254`. O nome disso é **SSRF**.

O arquivo enviado engana de outro jeito: `poster.png` pode ser um HTML com script. E a planilha que você **exporta** pode executar fórmula no computador de quem abre.

## Modelo mental

```mermaid
flowchart LR
  U[endereço ou arquivo] --> H{https e host da lista?}
  H -->|não| X[400]
  H -->|sim| I{IP público?}
  I -->|não| X
  I -->|sim| B{bytes de imagem e tamanho certo?}
  B -->|não| X
  B -->|sim| S[guarda com nome sorteado]
```

## Na prática

**Endereço**
1. Lista de hosts permitidos, com igualdade. Se só existe o TMDB, só o TMDB passa.
2. Confira o IP que o nome resolve, e conecte **naquele** IP: o nome pode mudar de endereço entre conferir e buscar.
3. Não siga redirecionamento sozinho. Cada salto passa pela mesma conferência.

**Arquivo**
1. Olhe os primeiros bytes. Nome e `Content-Type` são escolhidos por quem envia.
2. Limite o tamanho **antes** de ler tudo. Recuse SVG, que aceita script.
3. Nome sorteado, armazenamento fora do servidor da API e outro domínio para servir.

**Dependência**

| Risco | Defesa |
|---|---|
| falha conhecida | `npm audit` e `pip-audit` no CI |
| versão nova maliciosa | arquivo de trava no Git e `npm ci`; espere alguns dias antes de atualizar |
| pacote que a IA inventou | confira se existe, quem mantém e há quanto tempo |

O último é novo: o modelo às vezes sugere um nome que não existe, e alguém registra esse nome com código ruim.

> [!ATENCAO]
> `url.startsWith("https://image.tmdb.org")` aceita `https://image.tmdb.org.mal.com`. Compare o host inteiro, depois de `new URL`.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f42/f42-ssrf-upload/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f42-ssrf-upload
```

## Erros comuns

- Bloquear só a palavra `localhost`: há dezenas de jeitos de escrever o mesmo endereço.
- Confiar na extensão do arquivo.
- Aceitar o `npm install` do agente sem olhar o pacote.

## Teste-se

1. Por que conferir o IP, se o host já está na lista?
2. Por que SVG é recusado?
3. O que fazer com um pacote que a IA sugeriu e você não conhece?

## Para registrar no seu resumo

- Lista de permitidos ganha de lista de proibidos.
- Bytes dizem o tipo; nome sorteado guarda.
- Dependência nova é código de estranho.

## Gabarito

1. O nome pode apontar para um endereço interno, por erro ou de propósito.
2. Porque é um documento que pode carregar script, e não só uma imagem.
3. Conferir se existe, quem mantém, há quanto tempo e se dá para viver sem ele.
