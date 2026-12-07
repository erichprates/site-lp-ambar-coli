import type { MetadataRoute } from "next";
import { INDEXAVEL, SITE_URL } from "@/lib/site";

// /obrigado não é bloqueada aqui de propósito: ela leva a tag noindex, e o Google só enxerga a tag se puder ler a página.
export default function robots(): MetadataRoute.Robots {
  if (!INDEXAVEL) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/"] }, sitemap: `${SITE_URL}/sitemap.xml` };
}
