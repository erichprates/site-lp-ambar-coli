// Captura UTMs, identificadores de clique e origem na primeira visita da sessão.
const CHAVE = "lp_origem";
const CAMPOS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"] as const;

export type Origem = Partial<Record<(typeof CAMPOS)[number] | "referrer" | "pagina_entrada", string>>;

export function capturarOrigem() {
  try {
    const p = new URLSearchParams(window.location.search);
    const temCampanha = CAMPOS.some((c) => p.get(c));
    if (sessionStorage.getItem(CHAVE) && !temCampanha) return;
    const origem: Origem = { referrer: document.referrer || "direto", pagina_entrada: window.location.pathname };
    for (const c of CAMPOS) {
      const v = p.get(c);
      if (v) origem[c] = v.slice(0, 200);
    }
    sessionStorage.setItem(CHAVE, JSON.stringify(origem));
  } catch {}
}

export function lerOrigem(): Origem {
  try {
    return JSON.parse(sessionStorage.getItem(CHAVE) || "{}");
  } catch {
    return {};
  }
}
