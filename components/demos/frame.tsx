"use client";

import { useEffect, useRef, useState } from "react";

/** A screen at its real size, scaled down to fit the column. */
export function Frame({ src, title, width, height }: { src: string; title: string; width: number; height: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, entry!.contentRect.width / width)));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, [width]);
  return (
    <div ref={box} style={{ maxWidth: width }}>
      <div className="relative overflow-hidden rounded-xl shadow-float" style={{ height: height * scale, width: width * scale }}>
        {scale > 0 && <iframe src={src} title={title} loading="lazy" className="origin-top-left bg-background" style={{ width, height, transform: `scale(${scale})` }} />}
      </div>
    </div>
  );
}
