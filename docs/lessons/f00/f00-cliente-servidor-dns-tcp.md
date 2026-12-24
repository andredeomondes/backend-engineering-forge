# Cliente/servidor, DNS e TCP em nível conceitual

> **Pergunta central:** o que acontece, antes de qualquer dado útil trafegar, quando você digita um endereço no navegador?

## Ideia central

Quase toda a web é uma conversa entre dois papéis. O **cliente** (navegador, app, o seu `fetch`) *pede*; o **servidor** (um programa sempre ligado e escutando numa porta) *responde*. Para a conversa começar, três problemas precisam ser resolvidos, nesta ordem:

1. **Onde está o servidor?** O **DNS** traduz o nome (`exemplo.com`) em um endereço IP.
2. **Como chegar lá de forma confiável?** O **TCP** abre uma conexão e garante que os bytes cheguem inteiros e em ordem.
3. **Como falar?** Um protocolo de aplicação, como o **HTTP**, define o formato dos pedidos e respostas (tema da próxima página).

## Modelo mental

```mermaid
sequenceDiagram
  participant C as Cliente
  participant D as DNS
  participant S as Servidor
  C->>D: qual o IP de api.exemplo.com?
  D-->>C: 203.0.113.7
  C->>S: SYN
  S-->>C: SYN + ACK
  C->>S: ACK (conexão aberta)
  C->>S: bytes do pedido, em um ou mais pedaços
  S-->>C: bytes da resposta
```

```text
 Navegador                         DNS                      Servidor
    │  "qual o IP de exemplo.com?"  │                           │
    │──────────────────────────────▶│                           │
    │◀──────── 93.184.216.34 ───────│                           │
    │                                                           │
    │──────────── SYN ─────────────────────────────────────────▶│  (1) posso conectar?
    │◀─────────── SYN + ACK ────────────────────────────────────│  (2) pode, e você?
    │──────────── ACK ─────────────────────────────────────────▶│  (3) também. Conectados.
    │                                                           │
    │──────────── pedido HTTP ─────────────────────────────────▶│
    │◀─────────── resposta HTTP ────────────────────────────────│
```

Pense em uma **ligação telefônica**: o DNS é a lista telefônica (nome → número), o TCP é discar e esperar alguém atender ("alô?" "alô!"), e o HTTP é a conversa em si.

## Endereços, portas e nomes

- **IP:** endereço de uma máquina na rede (`93.184.216.34`, ou IPv6 `2606:2800::1`). `127.0.0.1` / `localhost` é *a própria máquina*.
- **Porta:** número de 0 a 65535 que escolhe *qual programa* na máquina atende. HTTP usa 80, HTTPS usa 443; em desenvolvimento, `3000` e `8080` são comuns.
- **Nome de domínio:** o texto que humanos lembram, resolvido pelo DNS.

Um servidor "escutando na porta 3000" é um processo que pediu ao sistema operacional: *"mande para mim tudo que chegar na 3000"*. Duas aplicações não podem escutar a mesma porta ao mesmo tempo, e é daí que vem o erro "porta em uso".

## DNS em um parágrafo

O DNS é um sistema distribuído de consulta. Seu computador pergunta a um **resolvedor** (do provedor ou configurado, como `1.1.1.1`); se ele não souber, pergunta a servidores raiz, depois ao do `.com`, depois ao servidor do domínio. A resposta tem um **TTL** (tempo de validade) e fica em **cache**, por isso uma mudança de DNS "demora para propagar".

```bash
nslookup exemplo.com     # ou: dig exemplo.com
```

## TCP em um parágrafo

O TCP transforma uma rede que pode perder, duplicar e embaralhar pacotes em um **canal confiável de bytes**. Ele numera os bytes, confirma o recebimento (ACK), reenvia o que se perdeu e reduz a velocidade quando a rede congestiona. O custo é a viagem de ida e volta do aperto de mãos de três vias antes do primeiro dado. Por isso conexões são **reaproveitadas** (keep-alive).

> [!DICA]
> O **UDP** é o primo sem garantias: não conecta, não reenvia, mas é rápido. Vídeo ao vivo e jogos preferem perder um pacote a esperar por ele.

## Na prática

Subir um servidor e falar com ele pelo terminal mostra as camadas:

```bash
node servidor.js           # escuta na porta 3000
curl -v http://localhost:3000/saude
```

O `-v` imprime a resolução do nome, a conexão TCP e depois o pedido e a resposta HTTP, tudo na ordem do diagrama.

> [!NA PRATICA]
> "Não consigo acessar a API" quase sempre cai em uma destas perguntas: o **nome** resolve? (DNS) A **porta** está aberta e o processo escutando? (TCP) O **protocolo** está certo, HTTP e não HTTPS? (aplicação). Investigue em ordem.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f00/f00-cliente-servidor-dns-tcp/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f00-cliente-servidor-dns-tcp
```

## Erros comuns

- **Confundir "ping responde" com "serviço funciona".** O ping testa a máquina, não a porta nem a aplicação.
- **Usar `localhost` dentro de um contêiner** esperando alcançar a máquina de fora: dentro do contêiner `localhost` é o próprio contêiner.
- **Culpar o código por uma mudança de DNS ainda não propagada.**
- **Esquecer que a porta precisa estar liberada** em firewalls e em grupos de segurança na nuvem.

## Teste-se

1. Quais são os dois papéis de uma conversa cliente/servidor?
2. O que o DNS resolve e o que o TCP garante?
3. Por que existe o aperto de mãos de três vias, e qual seu custo?
4. O que significa um servidor "escutar" na porta 3000?
5. Diante de "connection refused", em que ordem você investiga?

## Leitura de apoio

Todos os capítulos estão na biblioteca privada (use a skill `forge-knowledge`):

- *Computer Networking*, cap. 2, seção **2.5 DNS — The Internet's Directory Service**.
- *Computer Networking*, cap. 3, seção **3.5 Connection-Oriented Transport: TCP**.

## Para registrar no seu resumo

Redesenhe a linha do tempo: DNS → TCP (3 passos) → HTTP. Escreva, em uma frase cada, o que o DNS, o IP, a porta e o TCP respondem. No mapa mental, comece por *"digitei um endereço"* e abra uma ramificação por camada.

## Gabarito

1. O cliente inicia o pedido e o servidor escuta e responde. Um mesmo programa pode ser servidor para uns e cliente de outros (a API é cliente do banco).
2. O DNS traduz o nome (`api.exemplo.com`) para um endereço IP. O TCP garante que os bytes chegam completos, na ordem e sem duplicação, reenviando o que se perde.
3. Os dois lados combinam números de sequência e confirmam que conseguem se ouvir (SYN, SYN-ACK, ACK). O custo é uma ida e volta de rede antes do primeiro byte de dados, por isso conexões são reaproveitadas (keep-alive).
4. Um processo pediu ao sistema operacional para receber as conexões que chegam naquela porta TCP daquele endereço. Só um processo por vez pode escutar a mesma porta e endereço.
5. Do mais perto ao mais longe: o processo está rodando? Está escutando na porta e no endereço certos (`127.0.0.1` vs `0.0.0.0`)? O cliente aponta para o host e a porta certos? Há firewall ou container no meio?
