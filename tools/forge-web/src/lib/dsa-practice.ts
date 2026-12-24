import { algorithmCalendar } from "../../../forge-core/algorithm-calendar.js";
import companions from "../../../forge-core/algorithm-companions.json";
import type { AlgorithmsData } from "../types";

export const practiceLanguages = ["cpp", "python", "java", "javascript"] as const;
export type PracticeLanguage = typeof practiceLanguages[number];

/** Número de sessões do roteiro de algoritmos, para validar caminhos do terminal. */
export const algorithmSessionCount = algorithmCalendar.length;

export const companionByDay = new Map(companions.map(({ day, id }) => [day, id]));

export function dsaSelection(data: AlgorithmsData, day: number, slot?: string) {
  const session = data.calendar[day - 1];
  const id = slot === "2" ? companionByDay.get(day) : session?.practiceId;
  return { session, practice: data.practices.find((entry) => entry.id === id) };
}

/** Sessão a abrir: o próximo essencial; depois dos 40, a próxima do banco. */
export function nextDsaDay(data: AlgorithmsData) {
  return data.essentials.nextDay ?? data.currentDay ?? data.calendar.length;
}

/** Dados de uma submissão aceita, enviados ao servidor como tentativa resolvida. */
export type DsaAccepted = { language: PracticeLanguage; passed: number; total: number; timeMs: number; minutes: number };

const acceptedKey = "forge-dsa-accepted-v1";

export function readDsaAccepted(): Set<string> {
  try {
    const saved = JSON.parse(localStorage.getItem(acceptedKey) ?? "[]");
    return new Set(Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : []);
  } catch {
    return new Set();
  }
}

export function saveDsaAccepted(id: string) {
  const accepted = readDsaAccepted();
  accepted.add(id);
  try {
    localStorage.setItem(acceptedKey, JSON.stringify([...accepted]));
  } catch {
    /* o registro no servidor continua valendo */
  }
}

/** Resolvido: submissão aceita neste dispositivo ou tentativa registrada como resolvida. */
export function dsaSolved(practice: { id: string; result: string }, accepted = readDsaAccepted()) {
  return accepted.has(practice.id) || practice.result === "autonomous" || practice.result === "helped";
}

export function dsaSessionPractices(data: AlgorithmsData, day: number) {
  return ["1", "2"].flatMap((slot) => dsaSelection(data, day, slot).practice ?? []);
}

/** No essencial, um problema fecha a sessão; a variação é treino a mais. */
export function dsaRequired(data: AlgorithmsData, day: number) {
  const practices = dsaSessionPractices(data, day);
  return data.essentials.patterns.some((pattern) => pattern.days.includes(day)) ? practices.slice(0, 1) : practices;
}

export function dsaDayOf(data: AlgorithmsData, practiceId: string) {
  return data.calendar.find((entry) => dsaSessionPractices(data, entry.day).some((practice) => practice.id === practiceId))?.day;
}

export const practiceLanguageLabels: Record<PracticeLanguage, string> = {
  cpp: "C++", python: "Python", java: "Java", javascript: "JavaScript",
};

export const practiceFiles: Record<PracticeLanguage, { filename: string; command: string; template: string }> = {
  cpp: {
    filename: "solution.cpp",
    command: "g++ -std=gnu++17 -O2 solution.cpp && ./a.out",
    template: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // Escreva sua tentativa aqui.
    return 0;
}
`,
  },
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
