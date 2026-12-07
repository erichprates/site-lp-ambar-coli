"use client";

import { useEffect, useRef } from "react";
import { travarRolagem } from "@/lib/travaRolagem";

type Props = { aberto: boolean; aoFechar: () => void; rotulo: string; className?: string; children: React.ReactNode };

// Janela modal nativa: foco preso, Esc fecha e leitores de tela anunciam o diálogo.
export function Dialogo({ aberto, aoFechar, rotulo, className = "", children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (aberto && !d.open) {
      d.showModal();
      travarRolagem(true);
    }
    if (!aberto && d.open) d.close();
    return () => {
      if (aberto) travarRolagem(false);
    };
  }, [aberto]);

  return (
    <dialog
      ref={ref}
      aria-label={rotulo}
      data-lenis-prevent
      onClose={aoFechar}
      onClick={(e) => {
        if (e.target === ref.current) aoFechar();
      }}
      className={`m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-noite/90 ${className}`}
    >
      {aberto && children}
    </dialog>
  );
}
