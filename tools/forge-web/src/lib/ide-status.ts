const two = (value: number) => String(value).padStart(2, "0");

export function formatFocus(seconds: number) {
  const total = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(total / 3600);
  const rest = `${two(Math.floor((total % 3600) / 60))}:${two(total % 60)}`;
  return hours ? `${hours}:${rest}` : rest;
}

export function systemBar(input: { levelName: string; percent: number; dsaToday: number; focusSeconds: number; now: Date }) {
  const clock = `${two(input.now.getHours())}:${two(input.now.getMinutes())}`;
  return {
    left: `▣ ForgeOS · ${input.levelName} ${Math.round(input.percent)}%`,
    right: `⏱ ${formatFocus(input.focusSeconds)} · DSA ${Math.min(input.dsaToday, 2)}/2 · ${clock}`,
  };
}

export function paletteCommands(): Array<{ id: string; label: string; path: string }> {
  return [
    { id: "inicio", label: "Início", path: "/" },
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
