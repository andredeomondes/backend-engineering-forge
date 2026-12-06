import { useEffect, useRef, type RefObject } from "react";

import type { InkStroke } from "../types";

export const inkColors = ["#f7c948", "#7bd88f", "#6cb6ff", "#ff7b9c", "#f2f2f2"] as const;

type Props = {
  /** Elemento cujo tamanho o desenho acompanha. */
  target: RefObject<HTMLElement | null>;
  strokes: InkStroke[];
  active: boolean;
  color: string;
  width: number;
  eraser: boolean;
  onChange: (strokes: InkStroke[]) => void;
};

/**
 * Camada de desenho livre sobre o capítulo. Pontos ficam em fração da largura (x) e
 * em pixels (y), por isso o desenho só aparece no mesmo zoom em que foi feito.
 */
export function BookInk({ target, strokes, active, color, width, eraser, onChange }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawing = useRef<InkStroke | null>(null);
  const latest = useRef(strokes);
  useEffect(() => {
    latest.current = strokes;
  }, [strokes]);

  const paint = () => {
    const element = canvas.current;
    const host = target.current;
    if (!element || !host) return;
    const ratio = window.devicePixelRatio || 1;
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (element.width !== Math.round(w * ratio) || element.height !== Math.round(h * ratio)) {
      element.width = Math.round(w * ratio);
      element.height = Math.round(h * ratio);
      element.style.width = `${w}px`;
      element.style.height = `${h}px`;
    }
    const context = element.getContext("2d");
    if (!context) return;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, w, h);
    context.lineCap = "round";
    context.lineJoin = "round";
    const all = drawing.current ? [...latest.current, drawing.current] : latest.current;
    for (const stroke of all) {
      context.strokeStyle = stroke.c;
      context.lineWidth = stroke.w;
      context.globalAlpha = stroke.c === inkColors[0] ? 0.55 : 1;
      context.beginPath();
      for (let i = 0; i < stroke.p.length; i += 2) {
        const x = stroke.p[i] * w;
        const y = stroke.p[i + 1];
        if (i === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      if (stroke.p.length === 2) context.lineTo(stroke.p[0] * w + 0.01, stroke.p[1]);
      context.stroke();
    }
    context.globalAlpha = 1;
  };

  useEffect(() => {
    paint();
    const host = target.current;
    if (!host) return;
    const observer = new ResizeObserver(paint);
    observer.observe(host);
    return () => observer.disconnect();
  });

  const point = (event: React.PointerEvent) => {
    const host = target.current!;
    const box = host.getBoundingClientRect();
    return [(event.clientX - box.left) / box.width, event.clientY - box.top] as const;
  };

  const erase = (x: number, y: number) => {
    const host = target.current;
    if (!host) return;
    const w = host.clientWidth;
    const reach = 12;
    const kept = latest.current.filter((stroke) => {
      for (let i = 0; i < stroke.p.length; i += 2) {
        if (Math.hypot(stroke.p[i] * w - x * w, stroke.p[i + 1] - y) < reach) return false;
      }
      return true;
    });
    if (kept.length !== latest.current.length) {
      latest.current = kept;
      onChange(kept);
    }
  };

  const down = (event: React.PointerEvent) => {
    if (!active) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const [x, y] = point(event);
    if (eraser) return erase(x, y);
    drawing.current = { c: color, w: width, p: [x, y] };
    paint();
  };
  const move = (event: React.PointerEvent) => {
    if (!active) return;
    const [x, y] = point(event);
    if (eraser && event.buttons) return erase(x, y);
    const stroke = drawing.current;
    if (!stroke) return;
    stroke.p.push(x, y);
    paint();
  };
  const up = () => {
    const stroke = drawing.current;
    drawing.current = null;
    if (stroke) onChange([...latest.current, stroke]);
  };

  return (
    <canvas
      ref={canvas}
      className={`books-ink${active ? " is-active" : ""}${eraser ? " is-eraser" : ""}`}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
    />
  );
}
