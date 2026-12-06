import type { ITerminalOptions } from "@xterm/xterm";
import { Box, mountInkInXterm, Text } from "ink-web";
import { useEffect, useRef } from "react";

export type DirectoryOption = { label: string; selected: boolean };

const options: ITerminalOptions = {
  fontFamily: '"JetBrains Mono Variable", Consolas, monospace',
  fontSize: 13,
  lineHeight: 1,
  disableStdin: true,
  scrollback: 0,
  theme: { background: "#151515", foreground: "#e8e8e8" },
};

function DirectoryRows({ entries }: { entries: DirectoryOption[] }) {
  return (
    <Box flexDirection="column">
      {entries.map(({ label, selected }) => (
        <Text key={label} wrap="truncate-middle" bold={selected} color={selected ? "#101810" : "#e8e8e8"}
          backgroundColor={selected ? "#a7dfa0" : undefined}>
          {selected ? " › " : "   "}{label}{" "}
        </Text>
      ))}
    </Box>
  );
}

export function DirectoryMenuInk({ entries }: { entries: DirectoryOption[] }) {
  const host = useRef<HTMLDivElement>(null);
  const ink = useRef<ReturnType<typeof mountInkInXterm> | null>(null);
  const rows = useRef(entries);

  useEffect(() => {
    rows.current = entries;
    ink.current?.rerender(<DirectoryRows entries={entries} />);
  }, [entries]);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active || !host.current) return;
      ink.current = mountInkInXterm(<DirectoryRows entries={rows.current} />, {
        container: host.current, focus: false, termOptions: options,
      });
    });
    return () => {
      active = false;
      void ink.current?.unmount();
      ink.current = null;
    };
  }, []);

  return <div className="forge-directory-ink" ref={host} style={{ height: entries.length * 18 + 6 }} />;
}
