# Telas do front

Desenhos das telas que você vai construir, com os estados de cada uma. Funcionam como um arquivo de Figma: siga o
conteúdo, a ordem e os estados. A plate.ia tem visual próprio, o **Ribalta**. Os outros projetos usam o padrão antigo.

## plate.ia

O projeto final, em 53 telas: sala escura, cartaz de verdade, vermelho de veludo e luz dourada. Os cartazes têm fonte em
[CREDITOS.md](cartazes/CREDITOS.md). O motivo está no [ADR 0017](../adr/0017-formatos-de-sala-e-ribalta.md).

| Nome | Cor | Onde |
|---|---|---|
| Coxia | `#0a0808` | fundo de tudo |
| Painel e tablado | `#120f0e` e `#1a1614` | painel, campo, balão de quem fala |
| Linha | `rgba(255,232,208,.10)` | separa; no campo e no botão, `.18` |
| Veludo | `#b3152e` | ação principal e escolha; a cadeira livre usa `#7f1426` |
| Ribalta | `#e6b866` | só a IA e o que é seu |
| Programa e meia-luz | `#f7f0e7` e `#aa9e92` | texto e apoio |
| Acessível | `#2f5f9e` | cadeira de rodas, acompanhante e mobilidade reduzida |

| Peça | Medida |
|---|---|
| Letras | Inter Tight 600 em títulos; Inter no resto, 15 px, apoio de 13, nunca menor que 12 |
| Botão e campo | 44 px de altura, canto 10; um botão vermelho por tela |
| Painel | canto 12, linha de 1 px, sem sombra |
| Cartaz | 2 por 3, com o nome embaixo, nunca por cima |
| Cortina | só na entrada, no topo do início e nestas medidas |
| Classificação | selo de 22 px ao lado do nome: L verde, 10 azul, 12 amarelo, 14 laranja, 16 vermelho, 18 preto |
| Topo do site | logo, cidade, menu, busca e conta |
| Compra | quatro etapas à vista: lugares, ingressos, pagamento, pronto |
| Cadeira no mapa | 24 px ou mais no computador; no celular, primeiro o setor, depois a cadeira |

### Comece por aqui

![Mapa do fluxo](plateia-fluxo.png)

![Cores, letras, ícones e medidas](plateia-medidas.png)

### Celular

![Abertura](plateia-abertura.png)

![Entrar](plateia-entrar-celular.png)

![Início](plateia-celular.png)

![Achar pelo clima, com IA](plateia-clima.png)

![Espaço no celular](plateia-espaco-celular.png)

![Evento](plateia-evento-celular.png)

![Escolher lugar](plateia-lugares-celular.png)

![Celular: primeiro o setor](plateia-setores-celular.png)

![Celular: depois a cadeira](plateia-cadeiras-celular.png)

![Celular: inteira ou meia](plateia-ingressos-celular.png)

![Reserva com prazo](plateia-reserva-celular.png)

![Ingresso](plateia-ingresso.png)

![Conversa com o Ponto](plateia-assistente-celular.png)

![Depois da sessão](plateia-depois-da-peca.png)

### Site: descobrir e entrar

![Página inicial](plateia-landing.png)

![Início de quem entrou](plateia-inicio.png)

![Busca por conversa e filtros](plateia-busca.png)

![Um espaço, várias salas](plateia-espaco.png)

![Página do evento](plateia-evento.png)

![Entrar, com erro](plateia-entrar.png)

![Criar conta](plateia-cadastro.png)

![Recuperar senha](plateia-recuperar.png)

### Site: escolher o lugar, por formato de sala

![Lugares: sala pequena, 60 lugares](plateia-lugares.png)

![Lugares: cinema de shopping](plateia-lugares-cinema.png)

![Lugares: teatro italiano](plateia-lugares-teatro.png)

![Lugares: arena](plateia-lugares-arena.png)

### Site: pagar e receber

![Inteira ou meia](plateia-ingressos.png)

![Reserva com prazo correndo](plateia-resumo.png)

![Pagamento de teste (v3)](plateia-pagamento.png)

![Confirmado](plateia-confirmado.png)

![Meus ingressos](plateia-meus-ingressos.png)

### IA e suporte de cada pessoa

![Ponto, a conversa de cada pessoa (v2)](plateia-assistente.png)

![Suporte: IA primeiro, pessoa quando precisa](plateia-suporte.png)

![Preferências e memória (v4)](plateia-preferencias.png)

### Organizador: espaços, salas e sessões

![Organizador: espaços e salas](plateia-espacos-salas.png)

![Organizador: escolher o formato](plateia-modelos-sala.png)

![Organizador: montar a sala](plateia-sala.png)

![Organizador: programação por sala](plateia-programacao.png)

![Novo evento, com ajuda da IA](plateia-novo-evento.png)

### Organizador: venda e público, com copiloto

![Painel do evento](plateia-painel.png)

![Copiloto do organizador: propõe, você aprova](plateia-copiloto.png)

![Importar planilha, com a IA ligando as colunas](plateia-importar.png)

![Participantes](plateia-participantes.png)

![Dúvidas do público, com resposta pronta](plateia-duvidas.png)

![Opiniões resumidas depois da sessão](plateia-opinioes.png)

![Portaria no celular](plateia-portaria.png)

### Administração, com IA

![Assistente do admin: pergunta aos dados](plateia-admin-ia.png)

![Pessoas e papéis](plateia-pessoas.png)

![Qualidade da IA (v3)](plateia-qualidade-ia.png)

![Registro de ações (v3)](plateia-registro.png)

### Base

![Quando algo não está pronto](plateia-estados.png)

## Padrão dos outros projetos

| Peça do padrão | Como é |
|---|---|
| Fundo | degradê escuro, da cor do projeto até quase preto |
| Letras | Big Shoulders Display em títulos e números; Inter no resto, com 16 px |
| Botão | 54 px de altura, com o ícone em caixa própria |
| Ícone | contorno claro sobre sombra cheia, do Lucide |
| Cartaz | proporção 2 por 3, com degradê embaixo do título |
| IA | sempre na segunda cor, com fonte ao lado e botão de confirmar |

## TicketAtlas, o sistema de treino

![Entrar](ticketatlas-entrar.png)

![Lista de chamados](ticketatlas-lista.png)

![Detalhe, com resumo da IA](ticketatlas-detalhe.png)

![Abrir chamado: erro e envio](ticketatlas-abrir.png)

![Lista no celular](ticketatlas-celular.png)

### Guias, aprovação e base

![Perguntar aos guias](ticketatlas-respostas.png)

![Aprovar proposta do agente](ticketatlas-aprovacao.png)

![Estados](ticketatlas-estados.png)

![Cores, letras, ícones e medidas](ticketatlas-medidas.png)

## Projetos grandes

### NotaCerta

![NotaCerta · 1 · Entrar](notacerta-entrada.png)

![NotaCerta · 2 · Foto da nota](notacerta-celular.png)

![NotaCerta · 3 · Notas](notacerta-lista.png)

![NotaCerta · 4 · Revisão](notacerta-revisao.png)

![NotaCerta · 5 · Perguntar às políticas](notacerta-pergunta.png)

![NotaCerta · 6 · Aprovações](notacerta-aprovacao.png)

![NotaCerta · 7 · Qualidade](notacerta-qualidade.png)

### PatchLab

![PatchLab · 1 · Entrar](patchlab-entrada.png)

![PatchLab · 2 · Execuções](patchlab-lista.png)

![PatchLab · 3 · Revisar o diff](patchlab-execucao.png)

![PatchLab · 4 · Vale a pena ter agente?](patchlab-comparacao.png)

### DiárioVivo

![DiárioVivo · 1 · Entrar](diariovivo-entrada.png)

![DiárioVivo · 2 · Pergunta com data](diariovivo-pergunta.png)

![DiárioVivo · 3 · Alertas](diariovivo-alertas.png)

![DiárioVivo · 4 · Confirmar relações](diariovivo-relacoes.png)

### RotaViva

![RotaViva · 1 · Entrar](rotaviva-entrada.png)

![RotaViva · 2 · Hoje no mapa](rotaviva-mapa.png)

![RotaViva · 3 · Mudar o plano](rotaviva-plano.png)

![RotaViva · 4 · Motorista](rotaviva-motorista.png)

## Miniprojetos

Tela opcional: o mini é de backend, e a nota não depende dela. Serve para ver a ideia funcionando.

### Miniprojetos dos blocos 1 e 2

![Balcão Express](mini-express.png)

![Balcão Nest](mini-nest.png)

![Limitador Redis](mini-redis.png)

![Fila de resumos](mini-bullmq.png)

### Avaliação e mensagens

![Avaliador Python](mini-avaliador.png)

![Guias com RabbitMQ](mini-rabbitmq.png)

![Histórico com Kafka](mini-kafka.png)

## Opcionais e pausados

### Agendamentos, treino e carteira

![Agendamentos · 1 · Escolher horário](agendamentos-inicio.png)

![App de treino · 1 · Hoje](treino-inicio.png)

![App de treino · 2 · Agente](treino-agente.png)

![LedgerFlow · 1 · Conta](ledgerflow-inicio.png)

![LedgerFlow · 2 · Transferir](ledgerflow-transferir.png)

Os nomes, datas e números são fictícios. Os filmes e a peça dos cartazes existem.
