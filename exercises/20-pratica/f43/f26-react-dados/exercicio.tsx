import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";

export type Api = { list(status: string): Promise<unknown>; close(id: number): Promise<void> };

export const ticketSchema =
z.any();

export function useTickets(api: Api, status: string) {
throw new Error("Escreva esta parte");
}

export function useCloseTicket(api: Api) {
throw new Error("Escreva esta parte");
}
