import { getImageProps } from "next/image";
import { empreendimento as e } from "@/content";
import { BotaoWhatsApp } from "./BotaoWhatsApp";

export function Hero() {
  // Direção de arte: recorte vertical no celular, horizontal nas telas largas.
  const comum = { alt: e.hero.imagem.alt, quality: 70 } as const;
  const { props: vertical } = getImageProps({ ...comum, src: e.hero.imagemVertical, sizes: "100vw" });
  const { props: horizontal } = getImageProps({ ...comum, src: e.hero.imagem.src, sizes: "100vw" });

  return (
    <section id="topo" className="sobre-escuro relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-noite text-white">
      <div className="absolute inset-0 -z-10">
        <picture>
          <source media="(max-width: 767px) and (orientation: portrait)" srcSet={vertical.srcSet} sizes={vertical.sizes} />
          <source srcSet={horizontal.srcSet} sizes={horizontal.sizes} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={horizontal.src}
            alt={comum.alt}
            fetchPriority="high"
            decoding="async"
            className="hero-movimento absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: e.hero.imagem.foco }}
          />
        </picture>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,28,74,0.6)_0%,rgba(20,28,74,0)_26%,rgba(20,28,74,0.35)_50%,rgba(20,28,74,0.94)_100%)] md:bg-[linear-gradient(180deg,rgba(20,28,74,0.5)_0%,rgba(20,28,74,0)_22%,rgba(20,28,74,0)_58%,rgba(20,28,74,0.72)_100%)]" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(20,28,74,0.7)_0%,rgba(20,28,74,0.36)_30%,rgba(20,28,74,0)_54%)] md:block" />
      </div>

      <div className="container-lp pb-28 pt-32 md:pb-24">
        <div className="max-w-3xl">
          <p className="hero-surgir inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-azul">
            <span className="h-1.5 w-1.5 rounded-full bg-bronze" aria-hidden="true" />
            {e.hero.selo}
          </p>
          <p className="hero-surgir mt-7 text-sm font-medium uppercase tracking-[0.22em] text-white" style={{ "--atraso": "120ms" } as React.CSSProperties}>
            {e.local}
          </p>
          <h1 className="hero-surgir mt-3 text-[clamp(2.9rem,8.4vw,6.25rem)] font-light leading-[0.98] tracking-[-0.035em]" style={{ "--atraso": "200ms" } as React.CSSProperties}>
            {e.nomePartes[0]} <span className="font-medium">{e.nomePartes[1]}</span>
          </h1>
          <p className="hero-surgir mt-6 max-w-xl text-[clamp(1.1rem,1.9vw,1.4rem)] font-light leading-snug text-white" style={{ "--atraso": "320ms" } as React.CSSProperties}>
            {e.hero.frase}
          </p>
          <div className="hero-surgir mt-9 flex flex-col gap-3 sm:flex-row" style={{ "--atraso": "440ms" } as React.CSSProperties}>
            <BotaoWhatsApp mensagem={e.whatsapp.mensagemPadrao} local="hero" className="botao botao-branco">
              Falar no WhatsApp
            </BotaoWhatsApp>
            <a href="#contato" className="botao botao-linha-clara">
              Receber apresentação
            </a>
          </div>
        </div>
      </div>

      <p className="legenda-imagem absolute bottom-6 right-5 text-white md:right-10">{e.hero.imagem.legenda}</p>
      <a href="#confianca" aria-label="Rolar para o conteúdo" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block">
        <span className="dica-rolar block h-10 w-px bg-white" />
      </a>
    </section>
  );
}
