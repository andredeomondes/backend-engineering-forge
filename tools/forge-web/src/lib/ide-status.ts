const two = (value: number) => String(value).padStart(2, "0");

export function formatStudyDuration(seconds: number) {
  const total = Math.max(0, Math.floor(seconds));
  return [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60].map(two).join(":");
}

export function formatFocus(seconds: number) {
  const total = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(total / 3600);
  const rest = `${two(Math.floor((total % 3600) / 60))}:${two(total % 60)}`;
  return hours ? `${hours}:${rest}` : rest;
}

/** Dia do calendário local (AAAA-MM-DD); UTC viraria o dia às 21h em UTC-03. */
export function localDay(date: Date) {
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}

/** Rodar pelo terminal mantém o terminal à vista; o resumo já sai nele. */
export function panelAfterRun(current: "testes" | "dsa" | "terminal") {
  return current === "terminal" ? "terminal" : "testes";
}

export function osMenus(): Array<{ label: string; path?: string; panel?: "terminal" }> {
  return [
    { label: "Trilha", path: "/trilha" },
    { label: "Exercícios", path: "/unidade" },
    { label: "DSA", path: "/algoritmos" },
    { label: "Terminal", panel: "terminal" },
  ];
}

export function systemBar(input: { levelName: string; percent: number; dsaToday: number; focusSeconds: number; now: Date; next?: string }) {
  const clock = `${two(input.now.getHours())}:${two(input.now.getMinutes())}`;
  return {
    left: `▣ ForgeOS · ${input.levelName} ${Math.round(input.percent)}%${input.next ? ` → ${input.next}` : ""}`,
    right: `⏱ ${formatFocus(input.focusSeconds)} · DSA ${Math.min(input.dsaToday, 2)}/2 · ${clock}`,
  };
}

export function paletteCommands(): Array<{ id: string; label: string; path: string }> {
  return [
    { id: "inicio", label: "Início", path: "/" },
    { id: "typescript-fundamentos", label: "Primeiros passos em TypeScript", path: "/unidade/ts-01" },
    { id: "ticketatlas-pratica", label: "TicketAtlas · primeira API em TypeScript", path: "/unidade/ts-09" },
    { id: "trilha", label: "Trilha · níveis e estações", path: "/trilha" },
    { id: "semana", label: "Semana · metas por frente", path: "/semana" },
    { id: "algoritmos", label: "DSA · exercícios do dia", path: "/algoritmos" },
    { id: "unidade", label: "Exercícios por linguagem", path: "/unidade" },
    { id: "projetos", label: "Projetos", path: "/projetos" },
    { id: "competencias", label: "Competências por frente", path: "/competencias" },
    { id: "conteudo", label: "Conteúdo · séries e pautas", path: "/conteudo" },
    { id: "mapa", label: "Mapa do ForgeOS", path: "/mapa" },
    { id: "roteiro", label: "Roteiro por dia (legado)", path: "/roteiro" },
  ];
}
