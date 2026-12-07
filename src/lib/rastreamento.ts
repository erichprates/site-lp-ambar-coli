// Ganchos de rastreamento. Só disparam quando os IDs estão configurados nas variáveis de ambiente.
type Dados = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: Dados[];
    fbq?: (...args: unknown[]) => void;
  }
}

function enviar(eventoGtm: string, eventoMeta: string, dados: Dados = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventoGtm, ...dados });
  window.fbq?.("track", eventoMeta, dados);
}

/** Envio de formulário concluído. */
export const rastrearLead = (dados: Dados = {}) => enviar("lead", "Lead", dados);

/** Clique em qualquer botão de WhatsApp. */
export const rastrearContato = (dados: Dados = {}) => enviar("contact", "Contact", dados);
