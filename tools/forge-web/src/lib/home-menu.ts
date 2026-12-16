type Series = { id: string; title: string; optional?: boolean };

const seriesRow = ({ id, title }: Series, index: number) =>
  `$ cd /conteudo/${id.padEnd(12)} ${String(index + 1).padStart(2, "0")}  ${title}`;

/** Tela inicial: trilha primeiro; Java/Spring só em OPCIONAIS. */
export function homeMenu(series: readonly Series[]): string[] {
  const main = series.filter((entry) => !entry.optional);
  const optional = series.filter((entry) => entry.optional);
  return [
    ">> TRILHA AI ENGINEER",
    "$ cd /trilha             Níveis, estações e progresso",
    "$ cd /semana             Metas semanais por frente",
    "$ cd /algoritmos         DSA · C++ competitivo, 2 sessões por dia",
    "$ cd /competencias       Módulos, tópicos e evidências por frente", "",
    ">> SÉRIES DE AULAS E CARROSSÉIS",
    "Cada série acompanha a trilha e reaproveita o que você estuda.", "",
    ...main.map(seriesRow), "",
    "$ cd /unidade             Exercícios por linguagem",
    "$ cd /conteudo/trilhas    Pautas por frente de estudo", "",
    ">> OPCIONAIS",
    ...optional.map((entry, index) => seriesRow(entry, main.length + index)),
    "$ cd /roteiro            Roteiro por dia (legado)",
  ];
}
