// Endereço público do site. Em produção, defina NEXT_PUBLIC_SITE_URL com o domínio final.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

// Coloque NEXT_PUBLIC_BLOQUEAR_INDEXACAO=1 para manter um endereço de teste fora do Google.
export const INDEXAVEL = process.env.NEXT_PUBLIC_BLOQUEAR_INDEXACAO !== "1";

export const absoluta = (caminho: string) => (caminho.startsWith("http") ? caminho : `${SITE_URL}${caminho}`);
