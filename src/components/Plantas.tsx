"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Planta } from "@/content/tipos";
import { linkWhatsApp } from "@/lib/whatsapp";
import { rastrearContato } from "@/lib/rastreamento";
import { Dialogo } from "./Dialogo";
import { FormularioLead } from "./FormularioLead";
import { IconeFechar, IconeSeta, IconeWhatsApp } from "./Icones";

const MATERIAL = process.env.NEXT_PUBLIC_MATERIAL_URL;
const GRUPOS = [
  { id: "apartamentos", rotulo: "Apartamentos" },
  { id: "coberturas", rotulo: "Coberturas" },
] as const;

export function Plantas({ itens, nome, aviso }: { itens: Planta[]; nome: string; aviso: string }) {
  const [grupo, setGrupo] = useState<(typeof GRUPOS)[number]["id"]>("apartamentos");
  const [selecionada, setSelecionada] = useState(itens[0].id);
  const [modal, setModal] = useState(false);
  const [liberado, setLiberado] = useState(false);

  useEffect(() => {
    try {
      setLiberado(localStorage.getItem("lp_cadastro") === "1");
    } catch {}
  }, []);

  const grupos = GRUPOS.filter((g) => itens.some((p) => p.grupo === g.id));
  const doGrupo = itens.filter((p) => p.grupo === grupo);
  const planta = itens.find((p) => p.id === selecionada) ?? itens[0];
  const pedido = `Olá! Fiz meu cadastro e quero receber o material completo do ${nome}. Tenho interesse na planta de ${planta.area}.`;

  return (
    <>
      <div className={`mt-10 gap-2 md:mt-14 ${grupos.length > 1 ? "flex" : "hidden"}`} role="tablist" aria-label="Tipo de unidade">
        {grupos.map((g) => (
          <button
            key={g.id}
            role="tab"
            type="button"
            aria-selected={grupo === g.id}
            onClick={() => {
              setGrupo(g.id);
              setSelecionada(itens.find((p) => p.grupo === g.id)!.id);
            }}
            className={`min-h-12 rounded-full px-6 text-[0.95rem] font-medium transition-colors ${grupo === g.id ? "bg-azul text-white" : "bg-white text-grafite hover:bg-pedra"}`}
          >
            {g.rotulo}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-10">
        <ul className="sem-barra -mx-5 flex gap-3 overflow-x-auto px-5 pb-1 lg:mx-0 lg:block lg:space-y-2 lg:overflow-visible lg:px-0">
          {doGrupo.map((p) => {
            const ativa = p.id === planta.id;
            return (
              <li key={p.id} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={ativa}
                  onClick={() => setSelecionada(p.id)}
                  className={`flex w-full min-w-[11.5rem] items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-colors lg:min-w-0 ${
                    ativa ? "border-azul bg-azul text-white" : "border-linha bg-white text-grafite hover:border-azul"
                  }`}
                >
                  <span>
                    <span className="block text-xl font-light tracking-[-0.02em]">{p.area}</span>
                    <span className={`block text-[0.85rem] ${ativa ? "text-white" : "text-grafite-suave"}`}>{p.titulo}</span>
                  </span>
                  <IconeSeta className={`hidden h-4 w-4 shrink-0 lg:block ${ativa ? "opacity-100" : "opacity-40"}`} />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="overflow-hidden rounded-[1.25rem] border border-linha bg-white">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-linha px-6 py-5 md:px-8">
            <div>
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-bronze-texto">{planta.finais}</p>
              <p className="mt-1 text-[clamp(1.8rem,3.4vw,2.6rem)] font-light leading-none tracking-[-0.03em] text-azul">{planta.area}</p>
            </div>
            <ul className="flex flex-wrap gap-2 text-[0.85rem]">
              {[planta.dormitorios, planta.vagas, planta.extras].filter(Boolean).map((t) => (
                <li key={t} className="rounded-full bg-areia px-3.5 py-1.5">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative flex h-[62vh] max-h-[640px] min-h-[340px] items-center justify-center p-5 md:p-8">
            <Image key={planta.id} src={planta.imagem} alt={`Planta de ${planta.area}, ${planta.titulo}`} sizes="(min-width: 1024px) 60vw, 92vw" quality={75} className="h-full w-full object-contain" />
          </div>
          <div className="flex flex-col gap-3 border-t border-linha px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8">
            {liberado ? (
              <>
                <p className="text-[0.95rem] text-grafite-suave">Cadastro recebido. O material completo está liberado.</p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a href={planta.imagem.src} download={`planta-${planta.id}.webp`} className="botao botao-linha !min-h-12">
                    Baixar esta planta
                  </a>
                  {MATERIAL ? (
                    <a href={MATERIAL} target="_blank" rel="noopener noreferrer" className="botao botao-azul !min-h-12">
                      Baixar material completo
                    </a>
                  ) : (
                    <a href={linkWhatsApp(pedido)} target="_blank" rel="noopener noreferrer" onClick={() => rastrearContato({ local: "plantas-material" })} className="botao botao-azul !min-h-12">
                      <IconeWhatsApp />
                      Receber no WhatsApp
                    </a>
                  )}
                </div>
              </>
            ) : (
              <>
                <p className="text-[0.95rem] text-grafite-suave">Todas as plantas em um único material.</p>
                <button type="button" onClick={() => setModal(true)} className="botao botao-azul !min-h-12">
                  Receber material completo
                  <IconeSeta />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      <p className="mt-5 max-w-3xl text-[0.8rem] leading-relaxed text-grafite-suave">{aviso}</p>

      <Dialogo aberto={modal} aoFechar={() => setModal(false)} rotulo="Cadastro para receber o material completo">
        <div className="flex min-h-full items-end justify-center sm:items-center sm:p-6" onClick={(e) => e.target === e.currentTarget && setModal(false)}>
          <div className="relative w-full max-w-md rounded-t-[1.5rem] bg-areia p-6 pb-8 sm:rounded-[1.5rem] sm:p-9">
            <button type="button" onClick={() => setModal(false)} aria-label="Fechar" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full text-grafite hover:bg-pedra">
              <IconeFechar />
            </button>
            <p className="olho">Material completo</p>
            <h3 className="mt-4 text-[1.7rem] font-light leading-tight tracking-[-0.02em]">Receba todas as plantas do {nome}.</h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-grafite-suave">Preencha para liberar o material. Um consultor fica à disposição pelo WhatsApp.</p>
            <div className="mt-6">
              <FormularioLead
                origem={`plantas-${planta.id}`}
                rotuloBotao="Liberar material"
                aoConcluir={() => {
                  setLiberado(true);
                  setModal(false);
                }}
              />
            </div>
          </div>
        </div>
      </Dialogo>
    </>
  );
}
