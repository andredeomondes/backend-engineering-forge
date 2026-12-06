import { Excalidraw, serializeAsJSON } from "@excalidraw/excalidraw";
import "@excalidraw/excalidraw/index.css";
import { useEffect, useRef, useState, type ComponentProps } from "react";

type BoardProps = ComponentProps<typeof Excalidraw>;

export default function ExerciseBoard({ exercise }: { exercise: string }) {
  const host = useRef<HTMLDivElement>(null);
  const storageKey = "forge-drawing:" + exercise;
  const [error, setError] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [initialData] = useState<BoardProps["initialData"]>(() => {
    try { return JSON.parse(localStorage.getItem(storageKey) ?? "null"); }
    catch { return null; }
  });
  const latest = useRef("");
  useEffect(() => {
    const app = host.current?.closest("main");
    if (!app) return;
    const update = () => setTheme(app.dataset.mode === "light" ? "light" : "dark");
    update();
    const observer = new MutationObserver(update);
    observer.observe(app, { attributes: true, attributeFilter: ["data-mode"] });
    return () => observer.disconnect();
  }, []);

  return <div className="exercise-board" ref={host}>
    {error && <p role="alert">O desenho excedeu o espaço disponível para salvar neste dispositivo.</p>}
    <Excalidraw langCode="pt-BR" theme={theme} initialData={initialData} onChange={(elements, state, files) => {
      const drawing = serializeAsJSON(elements, state, files, "local");
      if (drawing === latest.current) return;
      latest.current = drawing;
      try { localStorage.setItem(storageKey, drawing); setError(false); }
      catch { setError(true); }
    }} />
  </div>;
}
