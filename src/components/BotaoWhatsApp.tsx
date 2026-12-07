"use client";

import { linkWhatsApp } from "@/lib/whatsapp";
import { rastrearContato } from "@/lib/rastreamento";
import { IconeWhatsApp } from "./Icones";

type Props = {
  mensagem: string;
  local: string;
  children: React.ReactNode;
  className?: string;
  icone?: boolean;
  rotuloAcessivel?: string;
};

export function BotaoWhatsApp({ mensagem, local, children, className = "botao botao-azul", icone = true, rotuloAcessivel }: Props) {
  return (
    <a
      href={linkWhatsApp(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={rotuloAcessivel}
      onClick={() => rastrearContato({ local })}
    >
      {icone && <IconeWhatsApp />}
      {children}
    </a>
  );
}
