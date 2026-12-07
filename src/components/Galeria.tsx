"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { Imagem } from "@/content/tipos";
import { Dialogo } from "./Dialogo";
import { IconeFechar, IconeSeta } from "./Icones";

export function Galeria({ imagens }: { imagens: Imagem[] }) {
  const trilho = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);
  const [aberta, setAberta] = useState<number | null>(null);
  const [direcao, setDirecao] = useState(1);

  // Indicador de posição do carrossel
  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    const aoRolar = () => {
      const filhos = Array.from(el.children) as HTMLElement[];
      const centro = el.scrollLeft + el.clientWidth / 2;
      let melhor = 0;
      let dist = Infinity;
      filhos.forEach((f, i) => {
        const d = Math.abs(f.offsetLeft + f.offsetWidth / 2 - centro);
        if (d < dist) {
          dist = d;
          melhor = i;
        }
      });
      setAtual(melhor);
    };
    el.addEventListener("scroll", aoRolar, { passive: true });
    return () => el.removeEventListener("scroll", aoRolar);
  }, []);

  const irPara = (i: number) => {
    const el = trilho.current;
    const alvo = el?.children[Math.max(0, Math.min(imagens.length - 1, i))] as HTMLElement | undefined;
    if (el && alvo) el.scrollTo({ left: alvo.offsetLeft - (el.clientWidth - alvo.offsetWidth) / 2, behavior: "smooth" });
  };

  const trocar = useCallback(
    (passo: number) => {
      setDirecao(passo);
      setAberta((a) => (a === null ? a : (a + passo + imagens.length) % imagens.length));
    },
    [imagens.length],
  );

  useEffect(() => {
    if (aberta === null) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") trocar(1);
      if (e.key === "ArrowLeft") trocar(-1);
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [aberta, trocar]);

  const img = aberta !== null ? imagens[aberta] : null;

  return (
    <>
      <div
        ref={trilho}
        role="region"
        aria-label="Galeria de perspectivas"
        tabIndex={0}
        className="sem-barra flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 md:gap-6 md:px-[max(2.5rem,calc((100vw-82rem)/2+2.5rem))]"
      >
        {imagens.map((im, i) => (
          <figure key={im.legenda} className="relative w-[86vw] shrink-0 snap-center overflow-hidden rounded-[1.25rem] sm:w-[70vw] lg:w-[58vw] lg:max-w-[980px]">
            <button type="button" onClick={() => setAberta(i)} className="group block w-full cursor-zoom-in" aria-label={`Ampliar: ${im.legenda}`}>
              <Image
                src={im.src}
                alt={im.alt}
                sizes="(min-width: 1024px) 58vw, (min-width: 640px) 70vw, 86vw"
                quality={70}
                placeholder="blur"
                className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04] md:aspect-[16/10]"
              />
            </button>
            <figcaption className="legenda-imagem pointer-events-none absolute bottom-4 left-5 text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.7)]">{im.legenda}</figcaption>
          </figure>
        ))}
      </div>

      <div className="container-lp mt-7 flex items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-sm tabular-nums text-white">
          <span className="font-medium">{String(atual + 1).padStart(2, "0")}</span>
          <span className="relative block h-px w-24 bg-white/35 sm:w-40" aria-hidden="true">
            <span className="absolute inset-y-0 left-0 bg-white transition-[width] duration-500" style={{ width: `${((atual + 1) / imagens.length) * 100}%` }} />
          </span>
          <span>{String(imagens.length).padStart(2, "0")}</span>
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={() => irPara(atual - 1)} disabled={atual === 0} aria-label="Imagem anterior" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60 text-white transition-colors hover:bg-white hover:text-azul disabled:opacity-35">
            <IconeSeta className="h-4 w-4 rotate-180" />
          </button>
          <button type="button" onClick={() => irPara(atual + 1)} disabled={atual === imagens.length - 1} aria-label="Próxima imagem" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60 text-white transition-colors hover:bg-white hover:text-azul disabled:opacity-35">
            <IconeSeta className="h-4 w-4" />
          </button>
        </div>
      </div>

      <Dialogo aberto={aberta !== null} aoFechar={() => setAberta(null)} rotulo="Imagem ampliada" className="sobre-escuro !bg-noite">
        {img && aberta !== null && (
          <div className="flex h-full w-full flex-col text-white">
            <div className="flex items-center justify-between px-5 py-4 md:px-8">
              <p className="text-sm tabular-nums">
                {String(aberta + 1).padStart(2, "0")} / {String(imagens.length).padStart(2, "0")}
              </p>
              <button type="button" onClick={() => setAberta(null)} aria-label="Fechar" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60 hover:bg-white hover:text-azul">
                <IconeFechar />
              </button>
            </div>
            <div className="relative min-h-0 flex-1 overflow-hidden">
              <AnimatePresence initial={false} custom={direcao} mode="popLayout">
                <motion.div
                  key={aberta}
                  custom={direcao}
                  initial={{ opacity: 0, x: direcao * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direcao * -60 }}
                  transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.35}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -70) trocar(1);
                    else if (info.offset.x > 70) trocar(-1);
                  }}
                  className="absolute inset-0 flex cursor-grab items-center justify-center px-3 active:cursor-grabbing md:px-24"
                >
                  <Image src={img.src} alt={img.alt} sizes="100vw" quality={85} draggable={false} className="max-h-full w-auto max-w-full rounded-lg object-contain" />
                </motion.div>
              </AnimatePresence>
              <button type="button" onClick={() => trocar(-1)} aria-label="Imagem anterior" className="absolute left-6 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 hover:bg-white hover:text-azul md:flex">
                <IconeSeta className="h-4 w-4 rotate-180" />
              </button>
              <button type="button" onClick={() => trocar(1)} aria-label="Próxima imagem" className="absolute right-6 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 hover:bg-white hover:text-azul md:flex">
                <IconeSeta className="h-4 w-4" />
              </button>
            </div>
            <p className="legenda-imagem px-5 py-5 text-center md:px-8">{img.legenda}</p>
          </div>
        )}
      </Dialogo>
    </>
  );
}
