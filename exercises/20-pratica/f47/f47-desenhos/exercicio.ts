type Provedor = { segundosPorJob: number; limiteProvedor: number };

export function capacidadePorMinuto({ workers, segundosPorJob, limiteProvedor }: Provedor & { workers: number }): number {
throw new Error("Escreva esta parte");
}
export function workersUteis({ segundosPorJob, limiteProvedor }: Provedor): number {
throw new Error("Escreva esta parte");
}
export function filaNoFimDoPico({ chegadaPorMinuto, minutos, capacidade }: { chegadaPorMinuto: number; minutos: number; capacidade: number }): number {
throw new Error("Escreva esta parte");
}
export function minutosParaEsvaziar({ naFila, chegadaPorMinuto, capacidade }: { naFila: number; chegadaPorMinuto: number; capacidade: number }): number {
throw new Error("Escreva esta parte");
}
