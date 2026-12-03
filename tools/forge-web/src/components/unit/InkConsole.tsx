import type { ITerminalOptions } from "@xterm/xterm";
import { Box, InkTerminalBox, Text, useInput } from "ink-web";
import "@xterm/xterm/css/xterm.css";
import "ink-web/css";

type Props = {
  busy: boolean;
  label: string;
  output?: string;
  onRun: () => void;
  onClear: () => void;
};

const terminalOptions: ITerminalOptions = {
  fontFamily: '"JetBrains Mono", Consolas, monospace',
  fontSize: 13,
  lineHeight: 1.15,
  cursorStyle: "block",
  scrollback: 250,
  theme: {
    background: "#111111",
    foreground: "#f5f5f5",
    cursor: "#ffffff",
    cursorAccent: "#111111",
    selectionBackground: "#484848",
    black: "#111111",
    white: "#f5f5f5",
    brightWhite: "#ffffff",
  },
};

function ConsoleContent({ busy, label, output, onRun, onClear }: Props) {
  useInput((input) => {
    if (busy) return;
    if (input.toLowerCase() === "r") onRun();
    if (input.toLowerCase() === "c") onClear();
  });
  // Drop control codes from learner output before writing it to xterm.
  const lines = output?.replace(/\p{Cc}/gu, (character) => character === "\n" ? "\n" : "")
    .split("\n").map((line) => line.trimEnd()).filter(Boolean).slice(0, 6);
  return (
    <Box flexDirection="column">
      <Text bold>forge&gt; {label}</Text>
      {busy ? <Text>Executando…</Text> : lines?.length
        ? lines.map((line, index) => <Text key={index}>{line}</Text>)
        : <Text color="#bdbdbd">Aguardando execução.</Text>}
      <Text color="#bdbdbd">[R] rodar   [C] limpar</Text>
    </Box>
  );
}

export function InkConsole(props: Props) {
  return (
    <div className="forge-ink-console" aria-label="Console interativo de testes">
      <div className="forge-ink-caption">Console Ink Web</div>
      <InkTerminalBox rows={11} focus={false} termOptions={terminalOptions} padding={11}>
        <ConsoleContent {...props} />
      </InkTerminalBox>
    </div>
  );
}
