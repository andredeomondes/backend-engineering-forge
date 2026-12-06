import companions from "../../../forge-core/algorithm-companions.json";
import type { AlgorithmsData } from "../types";

export const practiceLanguages = ["python", "java", "javascript"] as const;
export type PracticeLanguage = typeof practiceLanguages[number];

export const companionByDay = new Map(companions.map(({ day, id }) => [day, id]));

export function dsaSelection(data: AlgorithmsData, day: number, slot?: string) {
  const session = data.calendar[day - 1];
  const id = slot === "2" ? companionByDay.get(day) : session?.practiceId;
  return { session, practice: data.practices.find((entry) => entry.id === id) };
}

export const practiceFiles: Record<PracticeLanguage, { filename: string; command: string; template: string }> = {
  python: {
    filename: "solution.py",
    command: "python solution.py",
    template: `import sys

data = sys.stdin.read().split()
# Escreva sua tentativa aqui.
`,
  },
  java: {
    filename: "Main.java",
    command: "java Main",
    template: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        // Escreva sua tentativa aqui.
    }
}
`,
  },
  javascript: {
    filename: "solution.mjs",
    command: "node solution.mjs",
    template: `let input = "";
process.stdin.setEncoding("utf8");
for await (const chunk of process.stdin) input += chunk;

// Escreva sua tentativa aqui.
`,
  },
};

/** Rascunhos antigos em Java ficam na chave sem sufixo. */
export function practiceDraftKey(practiceId: string, language: PracticeLanguage) {
  return `forge-algorithm-draft-v1:${practiceId}${language === "java" ? "" : `:${language}`}`;
}
