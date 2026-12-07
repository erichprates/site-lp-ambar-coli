"use client";

import { useEffect } from "react";

// Rolagem suave com Lenis, apenas em telas com mouse e sem preferência por menos movimento.
export function RolagemSuave() {
  useEffect(() => {
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduzido || !mouse) return;

    let parar = () => {};
    let cancelado = false;
    import("lenis").then(({ default: Lenis }) => {
      if (cancelado) return;
      const lenis = new Lenis({ duration: 1.1, anchors: { offset: -72 }, autoRaf: true });
      (window as unknown as { __lenis?: unknown }).__lenis = lenis;
      parar = () => lenis.destroy();
    });
    return () => {
      cancelado = true;
      parar();
    };
  }, []);
  return null;
}
