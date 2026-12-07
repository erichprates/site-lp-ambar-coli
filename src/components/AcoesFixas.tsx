"use client";

import { useEffect, useState } from "react";
import { empreendimento as e } from "@/content";
import { BotaoWhatsApp } from "./BotaoWhatsApp";
import { IconeWhatsApp } from "./Icones";

// Celular: barra fixa com os dois CTAs. Telas maiores: botão flutuante de WhatsApp.
export function AcoesFixas() {
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > window.innerHeight * 0.6);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  return (
    <>
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-linha bg-white px-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 transition-transform duration-500 md:hidden ${
          visivel ? "translate-y-0" : "translate-y-full"
        }`}
        aria-hidden={!visivel}
      >
        <div className="grid grid-cols-[1.3fr_1fr] gap-2">
          <a href="#contato" tabIndex={visivel ? 0 : -1} className="botao botao-linha !min-h-12 whitespace-nowrap !px-2 !text-[0.85rem]">
            Receber apresentação
          </a>
          <BotaoWhatsApp mensagem={e.whatsapp.mensagemPadrao} local="barra-fixa" className="botao botao-azul !min-h-12 whitespace-nowrap !px-2 !text-[0.85rem]">
            WhatsApp
          </BotaoWhatsApp>
        </div>
      </div>

      <BotaoWhatsApp
        mensagem={e.whatsapp.mensagemPadrao}
        local="flutuante"
        icone={false}
        rotuloAcessivel="Falar no WhatsApp"
        className={`fixed bottom-7 right-7 z-40 hidden h-16 w-16 items-center justify-center rounded-full bg-azul text-white shadow-[0_10px_30px_-8px_rgba(20,28,74,0.55)] transition-[transform,opacity,background-color] duration-500 hover:scale-105 hover:bg-noite md:flex ${
          visivel ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <IconeWhatsApp className="h-7 w-7" />
      </BotaoWhatsApp>
    </>
  );
}
