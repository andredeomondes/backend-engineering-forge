// Tipos mínimos para o front importar o calendário de algoritmos.
export type AlgorithmSession = {
  day: number;
  stage: string;
  block: string;
  practiceId: string;
  concept: string;
  objective: string;
  lesson?: { title: string; url: string; exercises?: string };
};

export declare const algorithmCalendar: AlgorithmSession[];
