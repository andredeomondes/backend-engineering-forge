import { BookOpen, Globe, Network } from "lucide-react";
import type { ComponentType } from "react";
import {
  siC,
  siCplusplus,
  siClaude,
  siCss,
  siDotenv,
  siGit,
  siGithub,
  siGnubash,
  siHtml5,
  siJavascript,
  siNodedotjs,
  siNpm,
  siPostgresql,
  siPython,
  siTypescript,
} from "simple-icons";

type SimpleIcon = { title: string; path: string; hex: string };

const brand: Record<string, SimpleIcon> = {
  claude: siClaude,
  bash: siGnubash,
  c: siC,
  cpp: siCplusplus,
  css: siCss,
  dotenv: siDotenv,
  git: siGit,
  github: siGithub,
  html: siHtml5,
  javascript: siJavascript,
  node: siNodedotjs,
  npm: siNpm,
  python: siPython,
  sql: siPostgresql,
  typescript: siTypescript,
};

const generic: Record<string, ComponentType<{ size?: number }>> = {
  http: Globe,
  network: Network,
};

/** Tema (item da trilha ou trilha de unidades) → ícone da tecnologia. */
const byTopic: Record<string, string> = {
  "f00-terminal": "bash",
  "f00-git-github": "git",
  "f00-npm-package-json": "npm",
  "f00-env-dotenv": "dotenv",
  "f00-cliente-servidor-dns-tcp": "network",
  "f00-http": "http",
  javascript: "javascript",
  typescript: "typescript",
  node: "node",
  sql: "sql",
  dsa: "cpp",
};

/** Cores de marca muito escuras somem no tema escuro; nesses casos usa a cor do texto. */
function legible(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.28;
}

const byPrefix: [RegExp, string][] = [
  [/^f28-html/, "html"],
  [/^f28-css/, "css"],
  [/^f28-/, "javascript"],
  [/^f31-/, "typescript"],
  [/^f08-/, "claude"],
];

export function techFor(key: string): string | undefined {
  return byTopic[key] ?? byPrefix.find(([pattern]) => pattern.test(key))?.[1];
}

/** Ícone oficial da tecnologia (Simple Icons) com cor da marca; cai num ícone genérico quando não há. */
export function TechIcon({
  name,
  size = 18,
  mono = false,
}: {
  name?: string;
  size?: number;
  mono?: boolean;
}) {
  const icon = name ? brand[name] : undefined;
  if (icon) {
    return (
      <svg
        className="tech-icon"
        role="img"
        aria-label={icon.title}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={mono || !legible(icon.hex) ? "currentColor" : `#${icon.hex}`}
      >
        <path d={icon.path} />
      </svg>
    );
  }
  const Fallback = (name && generic[name]) || BookOpen;
  return <Fallback size={size} />;
}
