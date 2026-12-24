import { useRef, useState } from "react";

type Fonte = { titulo: string; url: string };
export type Parte = { tipo: "texto"; texto: string } | { tipo: "fontes"; fontes: Fonte[] } | { tipo: "fim"; id: string };
type Props = { perguntar(texto: string, sinal: AbortSignal): AsyncIterable<Parte>; avaliar(id: string, util: boolean): void };

export function Chat({ perguntar, avaliar }: Props) {
return null;
}
