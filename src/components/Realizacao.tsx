import Image from "next/image";
import { coli, empreendimento as e } from "@/content";
import { IconeSeta } from "./Icones";
import { Revelar } from "./Revelar";

export function Realizacao() {
  const r = e.realizacao;
  return (
    <section id="coli" className="secao bg-pedra">
      <div className="container-lp grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        <Revelar>
          <p className="olho">{r.olho}</p>
          <Image src="/marca/coli.svg" alt="Coli" width={120} height={96} unoptimized className="mt-8 h-20 w-auto" />
          <h2 className="titulo mt-8">{r.titulo}</h2>
          <div className="mt-7 space-y-4">
            {r.paragrafos.map((t) => (
              <p key={t} className="texto">
                {t}
              </p>
            ))}
          </div>
          <a href={coli.site} target="_blank" rel="noopener noreferrer" className="botao botao-linha mt-9">
            Conhecer a Coli
            <IconeSeta />
          </a>
        </Revelar>

        <Revelar atraso={120}>
          <p className="text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-bronze-texto">Entregues em Ubatuba</p>
          <ol className="mt-5 border-t border-grafite/20">
            {r.entregues.map((o) => (
              <li key={o.nome} className="flex items-baseline justify-between gap-6 border-b border-grafite/20 py-4">
                <span className="text-[clamp(1.25rem,2.2vw,1.7rem)] font-light tracking-[-0.02em]">{o.nome}</span>
                <span className="shrink-0 text-sm tabular-nums text-grafite-suave">{o.ano}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[0.85rem] text-grafite-suave">{r.notaEntregues}</p>
        </Revelar>
      </div>
    </section>
  );
}
