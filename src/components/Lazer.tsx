import Image from "next/image";
import { empreendimento as e } from "@/content";
import { BotaoWhatsApp } from "./BotaoWhatsApp";
import { IconeLazer } from "./Icones";
import { Revelar } from "./Revelar";

export function Lazer() {
  const l = e.lazer;
  const comImagem = l.itens.filter((i) => i.imagem);
  const semImagem = l.itens.filter((i) => !i.imagem);
  const poucas = comImagem.length <= 2;
  return (
    <section id="lazer" className="secao bg-areia">
      <div className="container-lp">
        <Revelar className="grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-20">
          <div>
            <p className="olho">{l.olho}</p>
            <h2 className="titulo mt-5">{l.titulo}</h2>
          </div>
          <p className="texto">{l.texto}</p>
        </Revelar>

        <ul className={`mt-10 grid grid-cols-2 gap-3 md:mt-14 md:gap-5 ${poucas ? "" : "lg:grid-cols-4"}`}>
          {comImagem.map((item, i) => (
            <Revelar
              como="li"
              key={item.nome}
              atraso={(i % 4) * 80}
              className={`group relative overflow-hidden rounded-2xl bg-noite ${poucas ? "col-span-2 md:col-span-1" : `${i === 0 ? "col-span-2 lg:row-span-2" : ""} ${i === comImagem.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}`}
            >
              <Image
                src={item.imagem!.src}
                alt={item.imagem!.alt}
                sizes={poucas || i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                quality={60}
                placeholder="blur"
                className={`h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06] ${poucas ? "aspect-[16/10]" : i === 0 ? "aspect-[16/10] lg:aspect-auto" : i === comImagem.length - 1 ? "aspect-[16/10] lg:aspect-[4/5]" : "aspect-[4/5]"}`}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,28,74,0)_52%,rgba(20,28,74,0.82)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white md:p-5">
                <span>
                  <IconeLazer nome={item.icone} className="h-6 w-6 md:h-7 md:w-7" />
                  <span className={`mt-2 block font-medium leading-tight ${poucas || i === 0 ? "text-xl md:text-2xl" : "text-[0.95rem] md:text-lg"}`}>{item.nome}</span>
                </span>
              </div>
              <span className="legenda-imagem absolute right-3 top-3 text-[0.6rem] text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.7)]">{item.imagem!.legenda}</span>
            </Revelar>
          ))}
        <Revelar como="li" className={`col-span-2 flex flex-col justify-between gap-8 rounded-2xl bg-white p-6 md:p-8 ${poucas ? "" : "lg:col-span-3"}`}>
          <ul className="flex flex-wrap gap-x-8 gap-y-4 lg:gap-x-10">
            <li className="w-full text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-bronze-texto md:w-auto md:self-center">E mais</li>
            {semImagem.map((item) => (
              <li key={item.nome} className="flex items-center gap-3 text-[1.02rem]">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-areia text-azul">
                  <IconeLazer nome={item.icone} />
                </span>
                {item.nome}
              </li>
            ))}
          </ul>
          <BotaoWhatsApp mensagem={l.cta.mensagem} local="lazer" className="botao botao-azul w-full shrink-0 sm:w-auto sm:self-start">
            {l.cta.rotulo}
          </BotaoWhatsApp>
        </Revelar>
        </ul>
      </div>
    </section>
  );
}
