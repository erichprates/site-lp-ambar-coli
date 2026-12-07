import type { MetadataRoute } from "next";
import { empreendimento as e } from "@/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: e.nome,
    short_name: e.nomeCurto,
    description: e.seo.descricao,
    lang: "pt-BR",
    start_url: "/",
    display: "browser",
    background_color: "#f7f5f0",
    theme_color: "#273a93",
    icons: [
      { src: "/icone-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icone-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
