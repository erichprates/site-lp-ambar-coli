"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { empreendimento } from "@/content";
import { lerOrigem } from "@/lib/origem";
import { rastrearLead } from "@/lib/rastreamento";
import { linkWhatsApp, mascaraTelefone, telefoneValido } from "@/lib/whatsapp";
import { IconeSeta } from "./Icones";

type Props = {
  /** Identifica de qual ponto da página veio o cadastro. */
  origem: string;
  rotuloBotao?: string;
  tema?: "claro" | "escuro";
  /** Se informado, mantém o visitante na página em vez de ir para /obrigado. */
  aoConcluir?: () => void;
};

export function FormularioLead({ origem, rotuloBotao = "Receber apresentação", tema = "claro", aoConcluir }: Props) {
  const id = useId();
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [aceite, setAceite] = useState(false);
  const [armadilha, setArmadilha] = useState("");
  const [erros, setErros] = useState<Record<string, string>>({});
  const [enviando, setEnviando] = useState(false);

  const escuro = tema === "escuro";
  const campo = `mt-2 block w-full rounded-xl border px-4 py-3.5 text-base outline-none transition-colors placeholder:text-grafite-suave/70 focus:border-azul focus:ring-2 focus:ring-azul/25 ${
    escuro ? "border-white bg-white text-grafite" : "border-linha bg-white text-grafite"
  }`;
  const rotulo = `block text-sm font-medium ${escuro ? "text-white" : "text-grafite"}`;
  const erro = `mt-1.5 text-sm font-medium ${escuro ? "text-[#ffd9c9]" : "text-[#a32a12]"}`;

  async function enviar(ev: React.FormEvent) {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (nome.trim().length < 2) e.nome = "Informe seu nome.";
    if (!telefoneValido(whatsapp)) e.whatsapp = "Informe um WhatsApp com DDD.";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = "Confira o e-mail.";
    if (!aceite) e.aceite = "É preciso aceitar para enviar.";
    setErros(e);
    if (Object.keys(e).length) {
      document.getElementById(`${id}-${Object.keys(e)[0]}`)?.focus();
      return;
    }

    setEnviando(true);
    const dados = {
      nome: nome.trim(),
      whatsapp,
      email: email.trim(),
      consentimento: true,
      empresa: armadilha,
      origem,
      empreendimento: empreendimento.slug,
      pagina: window.location.href,
      ...lerOrigem(),
    };

    let registrado = false;
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(dados) });
      registrado = r.ok;
    } catch {}

    rastrearLead({ origem });

    // Se a rota de cadastro estiver indisponível, o contato segue pelo WhatsApp com os dados preenchidos.
    if (!registrado) {
      const msg = `Olá! Quero receber a apresentação do ${empreendimento.nome}.\nNome: ${dados.nome}\nWhatsApp: ${dados.whatsapp}${dados.email ? `\nE-mail: ${dados.email}` : ""}`;
      window.open(linkWhatsApp(msg), "_blank", "noopener");
    }

    try {
      localStorage.setItem("lp_cadastro", "1");
    } catch {}
    setEnviando(false);
    if (aoConcluir) aoConcluir();
    else router.push(`/obrigado?origem=${encodeURIComponent(origem)}`);
  }

  return (
    <form onSubmit={enviar} noValidate className="grid gap-5">
      <div>
        <label htmlFor={`${id}-nome`} className={rotulo}>
          Nome
        </label>
        <input id={`${id}-nome`} name="nome" autoComplete="name" value={nome} onChange={(e) => setNome(e.target.value)} className={campo} placeholder="Seu nome" aria-invalid={!!erros.nome} aria-describedby={erros.nome ? `${id}-nome-erro` : undefined} />
        {erros.nome && <p id={`${id}-nome-erro`} className={erro}>{erros.nome}</p>}
      </div>
      <div>
        <label htmlFor={`${id}-whatsapp`} className={rotulo}>
          WhatsApp
        </label>
        <input id={`${id}-whatsapp`} name="whatsapp" type="tel" inputMode="tel" autoComplete="tel-national" value={whatsapp} onChange={(e) => setWhatsapp(mascaraTelefone(e.target.value))} className={campo} placeholder="(00) 00000-0000" aria-invalid={!!erros.whatsapp} aria-describedby={erros.whatsapp ? `${id}-whatsapp-erro` : undefined} />
        {erros.whatsapp && <p id={`${id}-whatsapp-erro`} className={erro}>{erros.whatsapp}</p>}
      </div>
      <div>
        <label htmlFor={`${id}-email`} className={rotulo}>
          E-mail <span className={`font-normal ${escuro ? "text-white" : "text-grafite-suave"}`}>(opcional)</span>
        </label>
        <input id={`${id}-email`} name="email" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={campo} placeholder="voce@email.com" aria-invalid={!!erros.email} aria-describedby={erros.email ? `${id}-email-erro` : undefined} />
        {erros.email && <p id={`${id}-email-erro`} className={erro}>{erros.email}</p>}
      </div>

      {/* Campo invisível contra robôs */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Empresa
          <input tabIndex={-1} autoComplete="off" name="empresa" value={armadilha} onChange={(e) => setArmadilha(e.target.value)} />
        </label>
      </div>

      <div>
        <label className={`flex cursor-pointer items-start gap-3 text-sm leading-relaxed ${escuro ? "text-white" : "text-grafite-suave"}`}>
          <input id={`${id}-aceite`} type="checkbox" checked={aceite} onChange={(e) => setAceite(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-azul)]" aria-invalid={!!erros.aceite} />
          <span>
            Autorizo a Coli a entrar em contato pelos dados informados, conforme a{" "}
            <a href="/privacidade" target="_blank" className="font-medium underline underline-offset-2">
              Política de Privacidade
            </a>
            .
          </span>
        </label>
        {erros.aceite && <p className={erro}>{erros.aceite}</p>}
      </div>

      <button type="submit" disabled={enviando} className={`botao w-full disabled:opacity-70 ${escuro ? "botao-branco" : "botao-azul"}`}>
        {enviando ? "Enviando" : rotuloBotao}
        {!enviando && <IconeSeta />}
      </button>
    </form>
  );
}
