"use client";

import { useEffect, useRef } from "react";
import { drapeShape, paintDrape } from "@/lib/drape";

/** Room drawn beyond the box: above it, beside it and below it. */
const ABOVE = 60;
const BELOW = 30;

/** One length of glossy red cloth round the top and sides of its box, redrawn to the box's size. */
export default function VelvetDrapery() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      const el = canvas.current!;
      const context = el.getContext("2d");
      if (!context || w <= 0 || h <= 0) return;
      const narrow = w < 640;
      const beside = narrow ? 14 : 32;
      const scale = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.round((w + beside * 2) * scale);
      el.height = Math.round((h + ABOVE + BELOW) * scale);
      Object.assign(el.style, {
        left: `${-beside}px`, top: `${-ABOVE}px`, width: `${w + beside * 2}px`, height: `${h + ABOVE + BELOW}px`,
      });
      const image = context.createImageData(el.width, el.height);
      paintDrape(image.data, el.width, el.height, drapeShape(w, h), {
        radius: narrow ? 22 : 36, scale, left: -beside, top: -ABOVE,
      });
      context.putImageData(image, 0, 0);
    });
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} aria-hidden="true" className="drapery">
      <canvas ref={canvas} />
    </div>
  );
}
