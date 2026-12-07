"use client";

import { useEffect, useRef } from "react";

type Props = { children: React.ReactNode; className?: string; atraso?: number; como?: "div" | "li" | "section" | "figure" };

export function Revelar({ children, className = "", atraso = 0, como = "div" }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("visivel");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Tag = como as "div";
  return (
    <Tag ref={ref as React.Ref<HTMLDivElement>} className={`revelar ${className}`} style={{ "--atraso": `${atraso}ms` } as React.CSSProperties}>
      {children}
    </Tag>
  );
}
