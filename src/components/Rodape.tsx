import Image from "next/image";
import { coli, empreendimento as e, marca } from "@/content";
import { IconeInstagram } from "./Icones";

function Marcado({ texto }: { texto: string }) {
  return texto.startsWith("[A CONFIRMAR") ? <span className="marcacao">{texto}</span> : <>{texto}</>;
}

export function Rodape() {
  const r = e.rodape;
  const dados = [
    { rotulo: "Incorporação", valor: <Marcado texto={r.incorporacao} /> },
    { rotulo: "Registro de incorporação", valor: <Marcado texto={r.registro} /> },
    { rotulo: "Vendas", valor: <>Coli Vendas. <Marcado texto={r.creci} /></> },
  ];
  return (
    <footer className="bg-white pb-24 pt-9 text-grafite md:pb-14 md:pt-20">
      <div className="container-lp">
        <div className="flex items-center justify-between gap-6 md:items-end">
          <Image src={marca.logo} alt={e.nome} width={190} height={95} unoptimized className="h-14 w-auto md:h-20" />
          <a href={coli.site} target="_blank" rel="noopener noreferrer" className="flex shrink-0 items-center gap-3 text-[0.62rem] font-medium uppercase tracking-[0.16em] text-grafite-suave md:gap-4 md:text-[0.7rem]">
            Realização
            <Image src="/marca/coli.svg" alt="Coli" width={90} height={72} unoptimized className="h-10 w-auto md:h-16" />
          </a>
        </div>
        <p className="mt-4 border-b border-linha pb-6 text-[0.85rem] leading-relaxed text-grafite-suave md:mt-5 md:pb-12 md:text-[0.95rem]">{e.endereco}{e.enderecoPendencia && <> <Marcado texto={e.enderecoPendencia} /></>}</p>

        <dl className="grid gap-x-6 gap-y-3.5 border-b border-linha py-5 text-[0.8rem] leading-snug sm:grid-cols-3 md:py-10 md:text-[0.9rem]">
          {dados.map((d) => (
            <div key={d.rotulo}>
              <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-bronze-texto md:text-[0.7rem]">{d.rotulo}</dt>
              <dd className="mt-1 sm:mt-2">{d.valor}</dd>
            </div>
          ))}
        </dl>

        <p className="py-5 text-[0.72rem] leading-relaxed text-grafite-suave md:py-8 md:text-[0.8rem]">{r.avisos.join(" ")}</p>

        <div className="flex flex-col gap-2.5 text-[0.75rem] text-grafite-suave sm:flex-row sm:items-center sm:justify-between md:text-[0.8rem]">
          <div className="flex items-center justify-between gap-5 sm:order-2 sm:justify-end">
            <a href="/privacidade" className="inline-block py-1 underline underline-offset-4 hover:text-azul">Política de Privacidade</a>
            <a
              href={coli.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Coli"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-linha text-azul transition-colors hover:border-azul hover:bg-azul hover:text-white"
            >
              <IconeInstagram />
            </a>
          </div>
          <p>© {new Date().getFullYear()} Coli Empreendimentos. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
