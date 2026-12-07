import { empreendimento as e } from "@/content";
import { Plantas } from "./Plantas";
import { Revelar } from "./Revelar";

export function SecaoPlantas() {
  const p = e.plantas;
  return (
    <section id="plantas" className="secao bg-pedra">
      <div className="container-lp">
        <Revelar className="grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-20">
          <div>
            <p className="olho">{p.olho}</p>
            <h2 className="titulo mt-5">{p.titulo}</h2>
          </div>
          <p className="texto">{p.texto}</p>
        </Revelar>
        <Plantas itens={p.itens} nome={e.nome} aviso={p.aviso} />
      </div>
    </section>
  );
}
