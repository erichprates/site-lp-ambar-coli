import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BotaoWhatsApp } from "@/components/BotaoWhatsApp";
import { empreendimento as e, marca } from "@/content";

export const metadata: Metadata = { title: "Recebemos seu contato", robots: { index: false, follow: false } };

export default function Obrigado() {
  return (
    <main id="conteudo" className="sobre-escuro flex min-h-[100svh] flex-col items-center justify-center bg-azul px-5 py-20 text-center text-white">
      <Image src={marca.logoBranco} alt={e.nome} width={220} height={110} unoptimized className="h-24 w-auto" />
      <h1 className="mt-12 max-w-2xl text-[clamp(2.2rem,6vw,3.6rem)] font-light leading-[1.05] tracking-[-0.03em]">Recebemos seu contato.</h1>
      <p className="mt-6 max-w-md text-[1.1rem] leading-relaxed">
        Um consultor da Coli Vendas fala com você em breve pelo WhatsApp informado. Se preferir, comece a conversa agora.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <BotaoWhatsApp mensagem={`Olá! Acabei de me cadastrar no site do ${e.nome}.`} local="obrigado" className="botao botao-branco">
          Falar no WhatsApp
        </BotaoWhatsApp>
        <Link href="/" className="botao botao-linha-clara">
          Voltar para a página
        </Link>
      </div>
      <p className="mt-16 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em]">
        Realização
        <Image src="/marca/coli-branco.svg" alt="Coli" width={64} height={51} unoptimized className="h-10 w-auto" />
      </p>
    </main>
  );
}
