// Os 40 problemas essenciais: 10 padrões, 4 sessões do calendário em cada um.
// As outras sessões continuam como banco opcional para a maratona.
export const essentialPatterns = [
  { id: "base", title: "Base em C++", days: [1, 3, 6, 13] },
  { id: "contagem", title: "Contagem e conjuntos", days: [27, 37, 109, 115] },
  { id: "prefixo-janela", title: "Soma de prefixo e janela", days: [45, 116, 120, 131] },
  { id: "busca-binaria", title: "Busca binária", days: [49, 52, 123, 124] },
  { id: "guloso", title: "Ordenação e guloso", days: [110, 111, 114, 125] },
  { id: "pilha-fila-heap", title: "Pilha, fila e heap", days: [128, 130, 113, 127] },
  { id: "busca-completa", title: "Busca completa e recursão", days: [74, 75, 76, 77] },
  { id: "grafos", title: "Grafos: largura e profundidade", days: [186, 188, 189, 190] },
  { id: "caminhos", title: "Grafos: caminho, ordem e união", days: [193, 199, 203, 204] },
  { id: "dp", title: "Programação dinâmica", days: [251, 252, 256, 257] },
];

export const essentialDays = essentialPatterns.flatMap((pattern) => pattern.days);

/** Progresso nos essenciais e a próxima sessão, na ordem dos padrões. */
export function essentialProgress(completedDays = []) {
  const completed = new Set(completedDays);
  return {
    done: essentialDays.filter((day) => completed.has(day)).length,
    total: essentialDays.length,
    nextDay: essentialDays.find((day) => !completed.has(day)) ?? null,
  };
}
