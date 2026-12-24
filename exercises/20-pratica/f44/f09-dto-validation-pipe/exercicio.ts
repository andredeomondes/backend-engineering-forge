import { ValidationPipe } from "@nestjs/common";
import { Transform } from "class-transformer";
import { IsIn, IsOptional, IsString, Length } from "class-validator";

export class OpenTicketDto {
title!: string;
}

export const criarPipe = () =>
new ValidationPipe();
