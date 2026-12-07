import Image from "next/image";
import { empreendimento as e } from "@/content";
import { Revelar } from "./Revelar";

export function Confianca() {
  const c = e.confianca;
  return (
    <section id="confianca" className="sobre-escuro bg-azul text-white">
      <div className="container-lp grid gap-12 py-16 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
        <Revelar>
          <h2 className="text-[clamp(1.9rem,3.6vw,2.9rem)] font-light leading-tight tracking-[-0.02em]">{c.titulo}</h2>
          <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-white">{c.texto}</p>
          <p className="mt-7 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-white">
            Realização
            <Image src="/marca/coli-branco.svg" alt="Coli" width={64} height={51} unoptimized className="h-10 w-auto" />
          </p>
        </Revelar>
        <ul className="grid grid-cols-3 divide-x divide-white/25 border-y border-white/25 py-7">
          {c.numeros.map((n, i) => (
            <Revelar como="li" key={n.rotulo} atraso={i * 110} className="px-2 text-center sm:px-6">
              <span className="block text-[clamp(1.7rem,4.4vw,3.2rem)] font-light leading-none tracking-[-0.03em]">{n.valor}</span>
              <span className="mt-2 block text-[0.78rem] leading-snug text-white sm:text-sm">{n.rotulo}</span>
            </Revelar>
          ))}
        </ul>
      </div>
    </section>
  );
}
