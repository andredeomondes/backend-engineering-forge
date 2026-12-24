# Exercício · Testes de serviço no NestJS

Aqui o service está pronto, e você escreve o **teste**. `CloseTicketService.close(id)` deve:

1. buscar o chamado e lançar `NotFoundException` se não existir;
2. gravar o status `closed`;
3. avisar o solicitante **depois** de gravar.

Escreva `verificar(Service)`: monte um módulo com `Test.createTestingModule`, troque `TICKETS` e `NOTIFIER` por versões falsas e confira os três pontos. Sua função roda sobre a versão correta, que precisa passar, e sobre três versões com defeito, que precisam falhar.

## Rodar

```sh
cd exercises/20-pratica
npm run teste -- f09-testes-nest
```

Você edita só `exercicio.ts`. O arquivo de teste mostra o que se espera.

## Dicas

1. Que coisa observável muda quando a ordem está errada?
2. Faça os dois falsos escreverem numa mesma lista: `["save", "notify"]`.
3. Teste também o caminho em que `save` falha: nenhum aviso pode ter saído.

## Leve para o projeto

Cada service da Plateia ganha um teste assim, sem banco e sem HTTP.
