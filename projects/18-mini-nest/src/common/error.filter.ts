import { Catch, type ArgumentsHost, type ExceptionFilter } from "@nestjs/common";

/** Mantém o contrato { "error": "mensagem" } do Balcão Express. */
@Catch()
export class ErrorFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    host.switchToHttp().getResponse().status(500).send({});
  }
}
