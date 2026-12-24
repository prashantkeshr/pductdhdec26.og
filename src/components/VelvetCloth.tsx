"use client";

import { useEffect, useRef } from "react";
import { clothShape, paintCloth } from "@/lib/velvet";

/** Height drawn, and how far of it sits above the box's top edge. */
const HEIGHT = 112;
const ABOVE = 64;

/** A length of dark red velvet draped along the top of its box, redrawn to the box's width. */
export default function VelvetCloth() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      const context = canvas.current!.getContext("2d");
      if (!context || w <= 0) return;
      const narrow = w < 640;
      const past = narrow ? 8 : 16;
      const scale = window.devicePixelRatio || 1;
      const el = canvas.current!;
      el.width = Math.round((w + past * 2) * scale);
      el.height = Math.round(HEIGHT * scale);
      el.style.width = `${w + past * 2}px`;
      el.style.left = `${-past}px`;
      const image = context.createImageData(el.width, el.height);
      paintCloth(image.data, el.width, el.height, clothShape(w, past), {
        radius: narrow ? 13 : 18, scale, left: -past, top: -ABOVE,
      });
      context.putImageData(image, 0, 0);
    });
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} aria-hidden="true" className="velvet-cloth">
      <canvas ref={canvas} height={HEIGHT} style={{ top: -ABOVE, height: HEIGHT }} />
    </div>
  );
}
