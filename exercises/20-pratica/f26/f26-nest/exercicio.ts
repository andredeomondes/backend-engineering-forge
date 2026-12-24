import { Catch, HttpException, type ArgumentsHost, type ExceptionFilter } from "@nestjs/common";

@Catch()
export class ContratoDeErro implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
// Escreva a resposta aqui.
  }
}
