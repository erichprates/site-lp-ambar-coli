"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { empreendimento, marca } from "@/content";
import { BotaoWhatsApp } from "./BotaoWhatsApp";

const NAV = [
  { href: "#lugar", rotulo: "O lugar" },
  { href: "#projeto", rotulo: "O projeto" },
  { href: "#galeria", rotulo: "Galeria" },
  { href: "#plantas", rotulo: "Plantas" },
  { href: "#lazer", rotulo: "Lazer" },
  ...(empreendimento.obra ? [{ href: "#obra", rotulo: "Obra" }] : [{ href: "#coli", rotulo: "A Coli" }]),
];

export function Cabecalho() {
  const [solido, setSolido] = useState(false);
  useEffect(() => {
    const aoRolar = () => setSolido(window.scrollY > 60);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
        solido ? "bg-white shadow-[0_1px_0_0_var(--color-linha)]" : "sobre-escuro bg-transparent"
      }`}
    >
      <div className="container-lp flex h-16 items-center justify-between gap-6 md:h-20">
        <a href="#topo" aria-label={`${empreendimento.nome}, início`} className="relative block h-11 shrink-0 md:h-14" style={{ aspectRatio: marca.logoProporcao }}>
          <Image src={marca.logoBranco} alt="" fill unoptimized className={`object-contain transition-opacity duration-500 ${solido ? "opacity-0" : "opacity-100"}`} />
          <Image src={marca.logo} alt="" fill unoptimized className={`object-contain transition-opacity duration-500 ${solido ? "opacity-100" : "opacity-0"}`} />
        </a>

        <nav aria-label="Seções da página" className="hidden lg:block">
          <ul className={`flex items-center gap-7 text-[0.9rem] font-medium transition-colors duration-500 ${solido ? "text-grafite" : "text-white"}`}>
            {NAV.map((i) => (
              <li key={i.href}>
                <a href={i.href} className="relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100">
                  {i.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <span className={`hidden items-center gap-2.5 text-[0.65rem] font-medium uppercase tracking-[0.16em] transition-colors duration-500 sm:flex ${solido ? "text-grafite-suave" : "text-white"}`}>
            Realização
            <span className="relative block h-7 w-9">
              <Image src="/marca/coli-branco.svg" alt="Coli" fill unoptimized className={`object-contain transition-opacity duration-500 ${solido ? "opacity-0" : "opacity-100"}`} />
              <Image src="/marca/coli.svg" alt="" fill unoptimized className={`object-contain transition-opacity duration-500 ${solido ? "opacity-100" : "opacity-0"}`} />
            </span>
          </span>
          <BotaoWhatsApp
            mensagem={empreendimento.whatsapp.mensagemPadrao}
            local="cabecalho"
            className={`botao !min-h-11 !px-5 !text-sm ${solido ? "botao-azul" : "botao-branco"}`}
          >
            <span className="hidden sm:inline">Falar no WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </BotaoWhatsApp>
        </div>
      </div>
    </header>
  );
}
