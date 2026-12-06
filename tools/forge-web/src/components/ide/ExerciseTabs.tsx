import { Code2, Pencil } from "lucide-react";
import { lazy, Suspense, useState, type ReactNode } from "react";

const Board = lazy(() => {
  Object.assign(window, { EXCALIDRAW_ASSET_PATH: new URL("/excalidraw/", window.location.href).href });
  return import("./ExerciseBoard");
});

export function ExerciseTabs({ exercise, children }: { exercise: string; children: ReactNode }) {
  const [drawing, setDrawing] = useState(false);
  const [opened, setOpened] = useState(false);
  function select(next: boolean) {
    setDrawing(next);
    if (next) setOpened(true);
  }
  return <div className="exercise-workspace">
    <div className="exercise-workspace-tabs" role="tablist" aria-label="Área de trabalho" onKeyDown={(event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === "Home" ? false : event.key === "End" ? true : !drawing;
      select(next);
      event.currentTarget.querySelectorAll("button")[Number(next)]?.focus();
    }}>
      <button type="button" role="tab" id="exercise-code" aria-controls="exercise-code-panel" aria-selected={!drawing} tabIndex={drawing ? -1 : 0} onClick={() => select(false)}><Code2 size={16} /> Código</button>
      <button type="button" role="tab" id="exercise-board" aria-controls="exercise-board-panel" aria-selected={drawing} tabIndex={drawing ? 0 : -1} onClick={() => select(true)}><Pencil size={16} /> Excalidraw</button>
    </div>
    <div id="exercise-code-panel" role="tabpanel" aria-labelledby="exercise-code" hidden={drawing}>{children}</div>
    <div id="exercise-board-panel" role="tabpanel" aria-labelledby="exercise-board" hidden={!drawing}>
      {opened && <Suspense fallback={<p role="status">Carregando Excalidraw…</p>}><Board exercise={exercise} /></Suspense>}
    </div>
  </div>;
}
