import { empreendimento as e } from "@/content";
import { BotaoWhatsApp } from "./BotaoWhatsApp";
import { FormularioLead } from "./FormularioLead";
import { IconeMais } from "./Icones";
import { Revelar } from "./Revelar";

export function Contato() {
  const c = e.contato;
  return (
    <>
      <section id="contato" className="sobre-escuro secao bg-azul text-white">
        <div className="container-lp grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-24">
          <Revelar>
            <p className="olho olho-claro">{c.olho}</p>
            <h2 className="titulo mt-5">{c.titulo}</h2>
            <p className="texto mt-6 max-w-lg !text-white">{c.texto}</p>
            <div className="mt-9 hidden lg:block">
              <p className="text-sm text-white">Prefere conversar agora?</p>
              <BotaoWhatsApp mensagem={e.whatsapp.mensagemPadrao} local="contato" className="botao botao-linha-clara mt-3">
                Falar no WhatsApp
              </BotaoWhatsApp>
            </div>
          </Revelar>
          <Revelar atraso={120} className="rounded-[1.5rem] bg-noite p-6 md:p-10">
            <FormularioLead origem="contato-final" tema="escuro" />
            <div className="mt-6 border-t border-white/25 pt-6 lg:hidden">
              <BotaoWhatsApp mensagem={e.whatsapp.mensagemPadrao} local="contato" className="botao botao-linha-clara w-full">
                Falar no WhatsApp
              </BotaoWhatsApp>
            </div>
          </Revelar>
        </div>
      </section>

      <section id="duvidas" className="secao bg-areia">
        <div className="container-lp grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <Revelar>
            <p className="olho">Dúvidas</p>
            <h2 className="titulo mt-5">Perguntas frequentes.</h2>
            <p className="texto mt-6">Para todo o resto, o consultor responde na hora.</p>
            <BotaoWhatsApp mensagem={`Olá! Tenho uma dúvida sobre o ${e.nome}.`} local="faq" className="botao botao-azul mt-8">
              Tirar dúvida no WhatsApp
            </BotaoWhatsApp>
          </Revelar>
          <Revelar atraso={120} className="border-t border-linha">
            {e.faq.map((f) => (
              <details key={f.pergunta} className="group border-b border-linha">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-[1.15rem] font-medium md:text-[1.3rem]">
                  {f.pergunta}
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-linha text-azul transition-transform duration-300 group-open:rotate-45">
                    <IconeMais />
                  </span>
                </summary>
                <p className="texto max-w-2xl pb-7">{f.resposta}</p>
              </details>
            ))}
          </Revelar>
        </div>
      </section>
    </>
  );
}
