import { Excalidraw, serializeAsJSON } from "@excalidraw/excalidraw";
import "@excalidraw/excalidraw/index.css";
import { useEffect, useRef, useState, type ComponentProps } from "react";

type BoardProps = ComponentProps<typeof Excalidraw>;

const SAVE_DELAY_MS = 900;

function parse(value: string): BoardProps["initialData"] {
  try {
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

/** Mapa mental em Excalidraw salvo no banco (debounce), um por página de teoria. */
export default function MindMapBoard({
  initial,
  template = null,
  onSave,
}: {
  initial: string;
  /** Modelo mostrado enquanto o quadro está vazio. Só é gravado depois da primeira mudança. */
  template?: string | null;
  onSave: (drawing: string) => Promise<unknown>;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [initialData] = useState(() => parse(initial || template || ""));
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [status, setStatus] = useState<"salvo" | "salvando" | "erro">("salvo");
  const latest = useRef(initial);
  const opened = useRef(false);
  const pending = useRef<ReturnType<typeof setTimeout>>(undefined);
  const save = useRef(onSave);
  useEffect(() => {
    save.current = onSave;
  });

  useEffect(() => {
    const app = host.current?.closest("main");
    if (!app) return;
    const update = () => setTheme(app.dataset.mode === "light" ? "light" : "dark");
    update();
    const observer = new MutationObserver(update);
    observer.observe(app, { attributes: true, attributeFilter: ["data-mode"] });
    return () => observer.disconnect();
  }, []);

  // Ao sair da aba com mudança pendente, grava na hora em vez de perder o desenho.
  useEffect(
    () => () => {
      if (pending.current) {
        clearTimeout(pending.current);
        void save.current(latest.current).catch(() => undefined);
      }
    },
    [],
  );

  return (
    <div className="theory-board" ref={host}>
      <p className="theory-save-status" role="status" data-state={status}>
        {status === "salvo"
          ? "Mapa salvo"
          : status === "salvando"
            ? "Salvando…"
            : "Não foi possível salvar o mapa"}
      </p>
      <Excalidraw
        langCode="pt-BR"
        theme={theme}
        initialData={initialData}
        onChange={(elements, state, files) => {
          const drawing = serializeAsJSON(elements, state, files, "database");
          if (!opened.current) {
            // Abrir o quadro não é uma mudança: guarda o ponto de partida sem gravar.
            opened.current = true;
            latest.current = drawing;
            return;
          }
          if (drawing === latest.current) return;
          latest.current = drawing;
          setStatus("salvando");
          clearTimeout(pending.current);
          pending.current = setTimeout(() => {
            pending.current = undefined;
            save.current(drawing).then(
              () => setStatus("salvo"),
              () => setStatus("erro"),
            );
          }, SAVE_DELAY_MS);
        }}
      />
    </div>
  );
}
