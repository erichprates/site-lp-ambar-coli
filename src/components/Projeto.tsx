import Image from "next/image";
import { empreendimento as e } from "@/content";
import { BotaoWhatsApp } from "./BotaoWhatsApp";
import { Revelar } from "./Revelar";

export function Projeto() {
  const p = e.projeto;
  return (
    <section id="projeto" className="secao bg-white">
      <div className="container-lp">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Revelar como="figure" className="relative overflow-hidden rounded-[1.25rem]">
            <Image src={p.imagem.src} alt={p.imagem.alt} sizes="(min-width: 1024px) 50vw, 100vw" quality={70} placeholder="blur" className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]" />
            <figcaption className="legenda-imagem absolute bottom-4 left-5 text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">{p.imagem.legenda}</figcaption>
          </Revelar>
          <Revelar atraso={120}>
            <p className="olho">{p.olho}</p>
            <h2 className="titulo mt-5">{p.titulo}</h2>
            <div className="mt-7 space-y-4">
              {p.paragrafos.map((t) => (
                <p key={t} className="texto">
                  {t}
                </p>
              ))}
            </div>
            <BotaoWhatsApp mensagem={p.cta.mensagem} local="projeto" className="botao botao-azul mt-9 w-full sm:w-auto">
              {p.cta.rotulo}
            </BotaoWhatsApp>
          </Revelar>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[1.25rem] bg-linha md:mt-24 lg:grid-cols-4">
          {p.numeros.map((n, i) => (
            <Revelar como="li" key={n.rotulo} atraso={i * 90} className={`bg-areia px-5 py-8 md:px-8 md:py-10 ${n.valor.length > 10 || n.rotulo.length > 30 ? "col-span-2 lg:col-span-1" : ""}`}>
              <Image src={`/marca/icones/${n.icone}.svg`} alt="" width={44} height={44} unoptimized className="h-11 w-11" />
              <span className="mt-5 block whitespace-nowrap text-[clamp(1.45rem,2vw,1.8rem)] font-light leading-tight tracking-[-0.02em] text-azul">{n.valor}</span>
              <span className="mt-1.5 block text-[0.92rem] leading-snug text-grafite-suave">{n.rotulo}</span>
            </Revelar>
          ))}
        </ul>

        <Revelar className="mt-14 grid gap-8 md:mt-20 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <h3 className="text-2xl font-light tracking-[-0.02em] md:text-[1.75rem]">
            Padrão Coli,
            <br />
            item por item.
          </h3>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {p.diferenciais.map((d) => (
              <li key={d} className="flex items-center gap-4 border-b border-linha py-4 text-[1.02rem]">
                <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-bronze" aria-hidden="true" />
                {d}
              </li>
            ))}
          </ul>
        </Revelar>
      </div>
    </section>
  );
}
