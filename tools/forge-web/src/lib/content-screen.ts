import type { AlgorithmsData, DashboardData } from "../types";
import { contentIdeas } from "./content-ideas";
import { contentLesson, contentNotesKey, contentSeries, frontLessons, plansAt, seriesLessons } from "./content-series";
import { readLocal, studyDomains } from "./forge-directories";
import { readBrowserFormationDays } from "./roadmap-progress";

type ContentDraft = { evidence?: string; ready?: boolean };
type ContentScreen = [title: string, ...body: string[]];

export const contentSeriesRows = () => contentSeries.map(({ id, title }, index) =>
  `$ cd /conteudo/${id.padEnd(12)} ${String(index + 1).padStart(2, "0")}  ${title}`);

export function contentDrafts() {
  return readLocal<Record<string, ContentDraft>>(contentNotesKey, {});
}

export function contentKey(item: string, entry?: string, lesson?: string) {
  const session = contentLesson(item, entry, lesson);
  if (session) return `estudo/${session.number}`;
  return entry ? `${item}/${entry}` : item;
}

const designModules = new Set<string>(studyDomains.find(({ id }) => id === "system-design")?.modules);
const dsaModules = new Set<string>(studyDomains.find(({ id }) => id === "dsa")?.modules);

function carousel(title: string, demonstration: string, contrast: string, conceptual: boolean) {
  if (conceptual) return [
    ">> LINKEDIN / ROTEIRO DE CARROSSEL CONCEITUAL",
    `1. Capa · ${title}`,
    "2. Conceito · explique a ideia com suas palavras e diga quando ela aparece.",
    `3. Cenário · ${demonstration}`,
    `4. Limite ou decisão · ${contrast}`,
    "5. Fechamento · retome o que o leitor deve conseguir explicar e aponte para a aula.",
  ];
  return [
    ">> LINKEDIN / ROTEIRO DE CARROSSEL",
    `1. Capa · ${title}`,
    "2. Contexto · mostre a entrada, o comportamento esperado e onde aparece o problema.",
    `3. Demonstração · ${demonstration}`,
    `4. Comparação · ${contrast}`,
    "5. Fechamento · resuma a decisão e aponte para a aula ou a prática no site.",
  ];
}

export function renderContent(data: DashboardData, item?: string, entry?: string, lesson?: string, algorithms?: AlgorithmsData): ContentScreen {
  const { series, episode, legacy } = plansAt(item, entry);
  const session = contentLesson(item, entry, lesson);
  const drafts = contentDrafts();
  const statuses = new Map(data.units.map((unit) => [unit.id, unit.status]));
  const completedDays = new Set(readBrowserFormationDays());
  const selectedUnit = item === "unidades" && entry ? data.units.find((unit) => unit.id === entry) : undefined;
  const algorithm = item === "algoritmos" && entry ? algorithms?.calendar[Number(entry) - 1] : undefined;
  const practice = algorithm ? algorithms?.practices.find((candidate) => candidate.id === algorithm.practiceId) : undefined;
  const title = episode?.title ?? session?.focus ?? selectedUnit?.title ?? legacy?.title ?? algorithm?.concept;
  const unitsInOrder = (units: DashboardData["units"]) => [...units].sort((left, right) => left.number - right.number);
  const seriesUnits = series ? unitsInOrder(data.units.filter((unit) =>
    series.id === "postgresql" ? unit.track === "sql" && unit.number >= 4
      : series.id === "sql" ? unit.track === "sql" && unit.number <= 3 : unit.track === series.id)) : [];
  const studiedLesson = (day: NonNullable<typeof session>) =>
    completedDays.has(day.number) || (day.unitIds.length > 0 &&
      day.unitIds.every((id) => statuses.get(id) === "completed"));

  if (title && item) {
    const day = episode?.day ?? session?.number ?? legacy?.day;
    const unit = episode?.unit ?? selectedUnit?.id ?? (legacy && "unit" in legacy ? legacy.unit : undefined);
    const practiced = Boolean(session && studiedLesson(session) || day && completedDays.has(day) || unit && statuses.get(unit) === "completed" ||
      algorithm && algorithms?.completedDays.includes(algorithm.day));
    const draft = drafts[contentKey(item, entry, lesson)];
    const conceptual = series?.id === "arquitetura" || episode?.id === "tokens-inferencia" ||
      Boolean(session && !session.unitIds.length && designModules.has(session.moduleIds[0]));
    const isDsa = Boolean(algorithm || selectedUnit?.track === "dsa" ||
      (item === "trilhas" && entry === "dsa") || (session && dsaModules.has(session.moduleIds[0])));
    const demo = episode?.demo ?? session?.practice ?? legacy?.youtube ?? algorithm?.objective ??
      "Escolha um exercício da unidade e use um exemplo pequeno que você consiga reproduzir.";
    const contrast = episode?.comparison ?? (conceptual
      ? "Use um diagrama ou um exemplo para mostrar onde a ideia se aplica e o que muda sob outra condição."
      : "Mostre um caso que funciona e um contraexemplo, com a evidência que diferencia os dois.");
    const nextLesson = session && series
      ? seriesLessons(series.id).find(({ number }) => number > session.number)
      : undefined;
    const nextUnit = selectedUnit && unitsInOrder(data.units).find((unit) =>
      unit.track === selectedUnit.track && unit.number > selectedUnit.number);
    return [title, `${practiced ? "Estudo registrado" : "Estudo previsto"} · ${draft?.ready ? "Roteiro revisado" : "Pauta"}`, "",
      ">> AULA NO SITE", ...[day ? `$ cd /roteiro/${day}` : "", unit ? `$ cd /unidade/${unit}` : ""].filter(Boolean),
      ...(session?.topics.length ? [`Tópicos · ${session.topics.join(", ")}`] : []),
      ...(algorithm ? [`$ cd /algoritmos/${algorithm.day}`, ...(practice ? [practice.title] : [])] : []),
      ...(session?.unitIds.filter((id) => id !== unit).map((id) => `$ cd /unidade/${id}`) ?? []),
      demo,
      ...(isDsa ? ["", ">> YOUTUBE / ROTEIRO DE DSA",
        "1. Por que importa · abra com o problema e diga o que fica difícil quando a entrada cresce.",
        "2. Como fazer · trace uma entrada pequena, passo a passo, usando um diagrama ou pseudocódigo.",
        "3. Onde aplicar · traga um caso real e diga em que condições essa abordagem faz sentido.",
        "4. Performance · explique o que n representa, o tempo e a memória extra. Compare com uma alternativa e mostre um caso limite."] : []),
      "", ...carousel(title, demo, contrast, conceptual),
      ...(legacy ? ["", ">> REEL / SHORT", legacy.reel, "", ">> YOUTUBE", legacy.youtube] : []),
      ...(draft?.evidence ? ["", ">> SUA EVIDÊNCIA", draft.evidence] : []),
      "", conceptual ? "$ evidence <explicação, diagrama ou exemplo>   $ check   $ uncheck"
        : "$ evidence <exemplo ou resultado>   $ check   $ uncheck",
      ...(nextUnit ? ["", `$ cd /conteudo/unidades/${nextUnit.id}   Próxima unidade da trilha`] : []),
      ...(nextLesson ? ["", `$ cd /conteudo/${series?.id}/${nextLesson.number}   Próxima aula da trilha`] : [])];
  }

  const lessonRows = (days: ReturnType<typeof seriesLessons>) => days.map((day) =>
    `${studiedLesson(day) ? "[x]" : "[ ]"} ${String(day.number).padStart(3)}  ${day.focus}   $ cd ${day.number}`);
  if (item === "trilhas") {
    const front = studyDomains.find(({ id }) => id === entry);
    return front ? [front.title, "Aulas na ordem do roteiro. Cada número abre a pauta da aula correspondente.", "",
      ...(front.id === "dsa" ? ["$ cd /algoritmos   Abrir exercícios no site", "$ cd /conteudo/algoritmos   Playlist e pautas", ""] : []),
      ...lessonRows(frontLessons(entry))]
      : ["Trilhas de conteúdo", "Cada frente agrupa as aulas do Forge na ordem do roteiro.", "",
        ...studyDomains.map((domain) => `$ cd ${domain.id.padEnd(15)} ${domain.title} · ${frontLessons(domain.id).length} aulas`)];
  }
  if (series) return [series.title, "Siga as aulas na ordem. Cada aula tem uma prática e uma pauta de carrossel.", "",
    ...(seriesUnits.length ? [">> UNIDADES DA TRILHA", ...seriesUnits.map((unit) =>
      `${unit.status === "completed" ? "[x]" : "[ ]"} ${unit.id} · ${unit.title}   $ cd /conteudo/unidades/${unit.id}`), ""] : []),
    ">> AULAS DO ROTEIRO", ...lessonRows(seriesLessons(series.id)), "", ">> PAUTAS EM DESTAQUE",
    ...series.episodes.map((idea) => {
      const studied = completedDays.has(idea.day) || ("unit" in idea && statuses.get(idea.unit) === "completed");
      return `${studied ? "[x]" : "[ ]"} ${idea.title}   $ cd ${idea.id}`;
    })];
  if (item === "fila") {
    const episodes = contentSeries.flatMap((track) => track.episodes.map((idea) => ({
      ...idea, path: `${track.id}/${idea.id}`,
      studied: completedDays.has(idea.day) || ("unit" in idea && statuses.get(idea.unit) === "completed"),
    })));
    const queue = episodes.filter((idea) => !drafts[idea.path]?.ready)
      .sort((left, right) => Number(right.studied) - Number(left.studied) || left.day - right.day);
    return ["Fila de carrosséis", "Primeiro vêm as práticas já registradas. Cada grupo segue o roteiro de estudos.", "",
      ...queue.map((idea) => `${idea.studied ? "[x]" : "[ ]"} ${idea.title}   $ cd /conteudo/${idea.path}`)];
  }
  if (item === "estudo") return ["Todas as aulas do Forge", "Use ls ou cd + Tab para escolher uma das 540 aulas. A numeração segue o roteiro.", "$ cd 17"];
  if (item === "algoritmos") return ["Playlist / DSA e algoritmos",
    ">> ORDEM DOS VÍDEOS",
    "Big O → Arrays e strings → Hashing → Dois ponteiros → Busca binária",
    "Pilhas e filas → Árvores e grafos → Programação dinâmica", "",
    ">> ROTEIRO DE CADA VÍDEO",
    "Por que importa → Como fazer → Onde aplicar → Performance (tempo e memória)", "",
    "Use cd + Tab para abrir a pauta de uma sessão.",
    "$ cd 1   Entrada e saída", "$ cd /algoritmos   Abrir exercícios no site"];
  if (item === "unidades") return ["Pauta de qualquer unidade", ...data.units.map((unit) =>
    `${unit.status === "completed" ? "[x]" : "[ ]"} ${unit.title}   $ cd ${unit.id}`)];
  return ["Séries de estudo e carrosséis", "Use a aula para preparar conteúdo para o site e o LinkedIn. A evidência pode ser uma explicação, um diagrama ou uma prática.", "",
    ">> ORDEM DAS SÉRIES", ...contentSeriesRows(), "",
    "$ cd trilhas      Todas as frentes, aula por aula",
    "$ cd fila         Próximas pautas, com o estudo registrado primeiro",
    "$ cd unidades     Pauta a partir de qualquer unidade",
    "$ cd estudo       Pauta a partir de qualquer sessão do roteiro",
    "", ">> PAUTAS DE VÍDEO", ...contentIdeas.map((idea) => `$ cd ${idea.id}   ${idea.title}`)];
}
