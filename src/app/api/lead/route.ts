import { NextResponse } from "next/server";

export const runtime = "nodejs";

const limpar = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let corpo: Record<string, unknown>;
  try {
    corpo = await req.json();
  } catch {
    return NextResponse.json({ ok: false, erro: "Requisição inválida." }, { status: 400 });
  }

  // Campo-armadilha preenchido indica robô: responde ok e descarta.
  if (limpar(corpo.empresa)) return NextResponse.json({ ok: true });

  const nome = limpar(corpo.nome, 120);
  const telefone = limpar(corpo.whatsapp, 30).replace(/\D/g, "");
  const email = limpar(corpo.email, 160).toLowerCase();

  const erros: Record<string, string> = {};
  if (nome.length < 2) erros.nome = "Informe seu nome.";
  if (telefone.length < 10 || telefone.length > 11) erros.whatsapp = "Informe um WhatsApp com DDD.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) erros.email = "E-mail inválido.";
  if (corpo.consentimento !== true) erros.consentimento = "Consentimento obrigatório.";
  if (Object.keys(erros).length) return NextResponse.json({ ok: false, erros }, { status: 422 });

  const lead = {
    nome,
    whatsapp: `55${telefone}`,
    email: email || null,
    consentimento: true,
    consentimento_em: new Date().toISOString(),
    empreendimento: limpar(corpo.empreendimento, 60),
    origem: limpar(corpo.origem, 60),
    pagina: limpar(corpo.pagina, 500),
    pagina_entrada: limpar(corpo.pagina_entrada, 200),
    referrer: limpar(corpo.referrer, 500),
    utm_source: limpar(corpo.utm_source),
    utm_medium: limpar(corpo.utm_medium),
    utm_campaign: limpar(corpo.utm_campaign),
    utm_term: limpar(corpo.utm_term),
    utm_content: limpar(corpo.utm_content),
    gclid: limpar(corpo.gclid),
    fbclid: limpar(corpo.fbclid),
  };

  // Registro mínimo: fica nos logs do servidor até a integração definitiva existir.
  console.log("[lead]", JSON.stringify(lead));

  // TODO(CRM): integrar com o CRM da Coli. Enquanto isso, se LEAD_WEBHOOK_URL estiver definida,
  // o lead é repassado por POST JSON (serve para planilha, automação ou o próprio CRM).
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      const r = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead), signal: AbortSignal.timeout(8000) });
      if (!r.ok) console.error("[lead] webhook respondeu", r.status);
    } catch (e) {
      console.error("[lead] falha no webhook", e);
    }
  }

  return NextResponse.json({ ok: true });
}
