import Image from "next/image";
import { empreendimento as e } from "@/content";
import { BotaoWhatsApp } from "./BotaoWhatsApp";
import { Mapa } from "./Mapa";
import { Revelar } from "./Revelar";

export function Lugar() {
  const l = e.lugar;
  return (
    <section id="lugar" className="secao bg-areia">
      <div className="container-lp">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-end lg:gap-20">
          <Revelar>
            <p className="olho">{l.olho}</p>
            <h2 className="titulo mt-5">{l.titulo}</h2>
          </Revelar>
          <Revelar atraso={120} className="space-y-4">
            {l.paragrafos.map((p) => (
              <p key={p} className="texto">
                {p}
              </p>
            ))}
          </Revelar>
        </div>

        <Revelar como="figure" className="relative mt-12 overflow-hidden rounded-[1.25rem] md:mt-16">
          <Image src={l.imagens[0].src} alt={l.imagens[0].alt} sizes="(min-width: 1312px) 1232px, 100vw" quality={70} placeholder="blur" className="aspect-[4/5] w-full object-cover sm:aspect-[16/9] lg:aspect-[21/9]" />
          <figcaption className="legenda-imagem absolute bottom-4 left-5 text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">{l.imagens[0].legenda}</figcaption>
        </Revelar>

        <ul className="mt-8 grid gap-px overflow-hidden rounded-[1.25rem] bg-linha sm:grid-cols-3">
          {l.destaques.map((d, i) => (
            <Revelar como="li" key={d.rotulo} atraso={i * 90} className="bg-white px-6 py-7 md:px-8 md:py-9">
              <span className="block text-[clamp(1.5rem,2.4vw,2rem)] font-light tracking-[-0.02em] text-azul">{d.valor}</span>
              <span className="mt-1 block text-[0.95rem] text-grafite-suave">{d.rotulo}</span>
            </Revelar>
          ))}
        </ul>

        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16">
          <Revelar className="overflow-hidden rounded-[1.25rem] border border-linha">
            <Mapa pontos={l.pontos} nome={e.nome} local={e.local} />
          </Revelar>
          <Revelar atraso={120}>
            <h3 className="text-2xl font-light tracking-[-0.02em] md:text-[1.75rem]">Pontos de referência</h3>
            <ol className="mt-6 divide-y divide-linha border-y border-linha">
              {l.pontos.map((p) => (
                <li key={p.n} className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-bronze text-sm font-semibold">{p.n}</span>
                  <span>
                    <span className="block font-medium">{p.nome}</span>
                    <span className="block text-[0.95rem] text-grafite-suave">{p.detalhe}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[0.8rem] text-grafite-suave">
              {e.endereco}. Mapa ilustrativo, sem escala.
            </p>
            <BotaoWhatsApp mensagem={l.cta.mensagem} local="lugar" className="botao botao-azul mt-8 w-full sm:w-auto">
              {l.cta.rotulo}
            </BotaoWhatsApp>
          </Revelar>
        </div>
      </div>
    </section>
  );
}
