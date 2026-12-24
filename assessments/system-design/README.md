# Desenhos de arquitetura

São 8 desenhos no caminho principal, 2 por etapa: um do projeto e um clássico. Use o quadro
Excalidraw da aba **Mapa mental** no app.

| Etapa | Do projeto | Clássico | Enunciado |
|---|---|---|---|
| 1 | API do TicketAtlas | encurtador de URL | [pronto](../../docs/lessons/f53/f53-desenhos.md) |
| 2 | pico de chamados com fila | rate limiter | perto da etapa |
| 3 | ingestão e busca do RAG | sistema de notificações | perto da etapa |
| 4 | agente com permissões | chat em tempo real | perto da etapa |

## Rubrica

Todo apontamento cita **uma caixa ou uma seta** do desenho.

| Nível | Quando usar | Exemplo |
|---|---|---|
| **Erro** | descumpre o enunciado | "A seta do cache para a API devolve link apagado por 1 hora; o limite é 1 minuto." |
| **Risco** | pode funcionar, mas pede justificativa | "A caixa do banco é única. O que o usuário vê se ela cair?" |
| **Escolha** | há mais de uma boa resposta | "Por que código aleatório, e não sequencial?" Não vale nota. |

O desenho está pronto quando não há **erro** e todo **risco** tem resposta escrita.

## Roteiro de revisão

- [ ] Cada requisito aponta para uma caixa ou seta.
- [ ] A conta de carga mostra as suposições e o pico.
- [ ] Toda seta diz o que passa por ela.
- [ ] Está escrito o que acontece quando cada caixa cai.
- [ ] Três decisões têm alternativa recusada e motivo.
- [ ] Você explica tudo em 5 minutos, sem ler.

## Pedir revisão a uma IA

Só depois da sua versão pronta. Mande a imagem, o enunciado e esta rubrica, e peça: "Aponte erros
e riscos citando a caixa ou a seta. Não redesenhe nem proponha a solução." Confira cada
apontamento contra o enunciado antes de aceitar.
