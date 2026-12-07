import Image from "next/image";
import { empreendimento as e } from "@/content";
import { BotaoWhatsApp } from "./BotaoWhatsApp";
import { Revelar } from "./Revelar";

export function Obra() {
  const o = e.obra;
  if (!o) return null;
  return (
    <section id="obra" className="secao bg-white">
      <div className="container-lp grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
        <Revelar>
          <p className="olho">{o.olho}</p>
          <h2 className="titulo mt-5">{o.titulo}</h2>
          <div className="mt-7 space-y-4">
            {o.paragrafos.map((t) => (
              <p key={t} className="texto">
                {t}
              </p>
            ))}
          </div>
          <div className="mt-8 flex items-center gap-4 rounded-2xl bg-areia p-5">
            <Image src="/marca/icones/guindaste.svg" alt="" width={48} height={48} unoptimized className="h-12 w-12 shrink-0" />
            <p className="text-[0.98rem] leading-snug">
              <strong className="font-semibold">{o.status.destaque}</strong> {o.status.texto}
            </p>
          </div>
          <BotaoWhatsApp mensagem={o.cta.mensagem} local="obra" className="botao botao-azul mt-8 w-full sm:w-auto">
            {o.cta.rotulo}
          </BotaoWhatsApp>
        </Revelar>

        <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-3 md:gap-4">
          {o.fotos.map((f, i) => (
            <Revelar como="figure" key={f.alt} atraso={i * 100} className={`relative overflow-hidden rounded-xl ${i === 0 ? "col-span-2" : ""}`}>
              <Image src={f.src} alt={f.alt} sizes={i === 0 ? "(min-width: 1024px) 36rem, 92vw" : "(min-width: 1024px) 18rem, 46vw"} quality={60} placeholder="blur" className={`w-full object-cover ${i === 0 ? "aspect-[16/9]" : "aspect-[4/3]"}`} />
              <figcaption className="legenda-imagem absolute bottom-2.5 left-3 text-[0.6rem] text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.8)]">{f.legenda}</figcaption>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  );
}
