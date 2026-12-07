import { empreendimento as e } from "@/content";
import { Galeria } from "./Galeria";
import { Revelar } from "./Revelar";

export function SecaoGaleria() {
  const g = e.galeria;
  return (
    <section id="galeria" className="sobre-escuro secao overflow-hidden bg-azul text-white">
      <Revelar className="container-lp mb-10 md:mb-14">
        <p className="olho olho-claro">{g.olho}</p>
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-20">
          <h2 className="titulo">{g.titulo}</h2>
          <p className="texto !text-white">{g.texto}</p>
        </div>
      </Revelar>
      <Galeria imagens={g.imagens} />
    </section>
  );
}
