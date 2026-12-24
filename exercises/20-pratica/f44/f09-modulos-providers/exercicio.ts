import { Body, Controller, Get, Injectable, Module, Post } from "@nestjs/common";

export type Ticket = { id: number; title: string; status: "open" };

export class TicketsService {}

export class TicketsController {}

// Ligue o controller e o service aqui.
@Module({})
export class TicketsModule {}
