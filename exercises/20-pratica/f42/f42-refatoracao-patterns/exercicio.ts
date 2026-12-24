export type Chamado = { prioridade: string; plano: string; abertoEm: number };
const HORA = 60 * 60 * 1000;

export const prazos: Record<string, Record<string, number>> = {};

export function prazoEm(chamado: Chamado): number {
 let horas = 120;
 if (chamado.prioridade === "high") {
   if (chamado.plano === "pro") horas = 4;
   else horas = 8;
 } else {
   if (chamado.prioridade === "normal") {
     if (chamado.plano === "pro") horas = 24;
     else horas = 48;
   } else if (chamado.plano === "pro") horas = 72;
 }
 return chamado.abertoEm + horas * HORA;
}

export function vencido(chamado: Chamado, agora: number): boolean {
 return agora >= prazoEm(chamado);
}
