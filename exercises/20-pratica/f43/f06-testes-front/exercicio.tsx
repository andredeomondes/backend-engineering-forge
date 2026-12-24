import assert from "node:assert/strict";
import type { ComponentType } from "react";
import { act, fireEvent, render } from "@testing-library/react";

type Props = { ticketId: number; onClose: (id: number) => Promise<void> };

/** Lança erro se o componente descumprir algum dos cinco pontos. */
export async function verificar(CloseButton: ComponentType<Props>): Promise<void> {
throw new Error("Escreva esta parte");
}
