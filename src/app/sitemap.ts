import type { MetadataRoute } from "next";
import { empreendimento as e } from "@/content";
import { absoluta, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const hoje = new Date();
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: hoje,
      changeFrequency: "weekly",
      priority: 1,
      images: [absoluta(e.imagemCompartilhamento.src), ...e.galeria.imagens.map((i) => absoluta(i.src.src))],
    },
    { url: `${SITE_URL}/privacidade`, lastModified: hoje, changeFrequency: "yearly", priority: 0.2 },
  ];
}
