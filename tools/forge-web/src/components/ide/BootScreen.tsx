import { useEffect, useState } from "react";

import { localDay } from "../../lib/ide-status";

const bootKey = "forge-boot-day-v1";
const today = () => localDay(new Date());

export function shouldBoot() {
  try { return localStorage.getItem(bootKey) !== today(); } catch { return false; }
}

/** Primeira abertura do dia: até 1,5 s, pulável com qualquer tecla ou clique. */
export function BootScreen({ lines, onDone }: { lines: string[]; onDone: () => void }) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    try { localStorage.setItem(bootKey, today()); } catch { /* sem armazenamento: só não lembra */ }
    const finish = () => { setVisible(false); onDone(); };
    const timer = window.setTimeout(finish, 1500);
    window.addEventListener("keydown", finish, { once: true });
    return () => { window.clearTimeout(timer); window.removeEventListener("keydown", finish); };
  }, [onDone]);
  if (!visible) return null;
  return (
    <div className="ide-boot" role="status" onClick={onDone}>
      <pre aria-hidden="true">{[
        "FFFF  OOO  RRR   GGG  EEEE",
        "F    O   O R  R G     E",
        "FFF  O   O RRR  G GG  EEE",
        "F    O   O R R  G  G  E",
        "F     OOO  R  R  GGG  EEEE",
      ].join("\n")}</pre>
      {lines.slice(0, 3).map((line) => <p key={line}>{line}</p>)}
    </div>
  );
}
