import {
  Boxes, Braces, Cloud, GitFork, MessagesSquare, Server, Sparkles,
} from "lucide-react";

export const studyDomains = [
  {
    id: "dsa", title: "DSA", icon: Braces, modules: ["m05", "m50"],
    description: "Estruturas de dados, padrões de resolução e complexidade.",
    evidence: "Resolva uma variação sem consulta e explique a complexidade e os casos limite.",
  },
  {
    id: "system-design", title: "System Design", icon: GitFork,
    modules: ["m12", "m41", "m42", "m51", "m52", "m53", "m55"],
    description: "Redes, arquitetura, sistemas distribuídos, desempenho e confiabilidade.",
    evidence: "Desenhe o fluxo, explique uma falha e justifique uma decisão técnica.",
  },
  {
    id: "backend", title: "Backend", icon: Server,
    modules: [
      "m06", "m07", "m08", "m09", "m10", "m13", "m14", "m15", "m16",
      "m17", "m21", "m22", "m23", "m24", "m25", "m26", "m27", "m28",
      "m29", "m30", "m31", "m32", "m33", "m39", "m40",
    ],
    description: "APIs, banco, linguagens, testes e segurança. Java/Spring e TypeScript/NestJS.",
    evidence: "Mostre uma operação válida e outra rejeitada pelo teste ou pelo banco.",
  },
  {
    id: "cloud", title: "Cloud", icon: Cloud,
    modules: ["m02", "m03", "m34", "m35", "m36", "m37", "m38", "m54"],
    description: "Linux, containers, CI/CD, infraestrutura e observabilidade.",
    evidence: "Reproduza o ambiente e demonstre deploy, rollback ou recuperação quando chegar à etapa de operação.",
  },
  {
    id: "ai", title: "IA / LLM", icon: Sparkles,
    modules: ["m43", "m44", "m45", "m46", "m47", "m48"],
    description: "Python aplicado, automação, integração com LLM, RAG e avaliação.",
    evidence: "Use casos fixos para demonstrar quando a resposta cita fontes ou admite falta de evidência.",
  },
  {
    id: "projects", title: "Projetos", icon: Boxes,
    modules: ["m04", "m11", "m18", "m19", "m20", "m49", "m59", "m60"],
    description: "Entregas integradas, do primeiro fluxo web do TicketAtlas ao LedgerFlow em produção.",
    evidence: "Demonstre o marco e mostre como outra pessoa pode reproduzi-lo.",
  },
  {
    id: "interviews", title: "Entrevistas", icon: MessagesSquare,
    modules: ["m01", "m56", "m57", "m58"],
    description: "Comunicação, inglês técnico, portfólio e simulações.",
    evidence: "Explique uma decisão, uma alternativa e o resultado, sem consultar as notas.",
  },
] as const;

export type StudyDomainId = (typeof studyDomains)[number]["id"];
