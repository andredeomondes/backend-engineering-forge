# O que o time de segurança do cliente pergunta

Todo cliente grande manda algo assim. Responda com o que **existe hoje**, e ligue cada resposta a uma prova.

| Pergunta | Sua resposta | Prova |
|---|---|---|
| Entra com a conta da empresa? Tem segundo fator? | | `aceite/seguranca.test.ts` |
| Quando alguém sai da empresa, em quanto tempo perde o acesso? | | duração da sessão |
| Como um cliente fica separado do outro? | | matriz de papéis e RLS |
| Quem da sua equipe vê os nossos dados? | | auditoria |
| Onde os dados ficam, e por quanto tempo? | | região e prazo de guarda |
| Está cifrado no caminho e no disco? Quem tem a chave? | | configuração do provedor |
| Quais dados vão para o modelo de IA? Ele guarda ou treina com isso? | | contrato do fornecedor e máscara |
| O que a IA consegue fazer sozinha? | | lista de tools |
| Vocês testam ataques contra a IA? | | `docs/redteam.md` |
| O que acontece num vazamento? Em quanto tempo avisam? | | `docs/incidente.md` |
| Conseguem apagar tudo que é nosso? | | aceite da v4 |
| Têm SOC 2 ou ISO 27001? | não temos | |

**SOC 2** é um relatório de auditor sobre os controles da empresa. **ISO 27001** é um certificado de gestão de segurança. Um
projeto pessoal não tem nenhum dos dois, e dizer "usa um provedor certificado" não é o mesmo que ter.

## A conversa, em 5 frases

1. O que o sistema faz e quais dados toca.
2. Onde a confiança muda, com o desenho.
3. A pior coisa que pode acontecer e o que a impede.
4. O que ainda não está coberto.
5. O que você precisa deles: grupo do SSO, endereço liberado na rede e uma pessoa de contato.

A frase 4 é a que mais gera confiança.
