// Ponto único de troca do empreendimento exibido pela LP.
import { ambar } from "./ambar";

export const empreendimento = ambar;

export const marca = {
  logo: "/marca/ambar.svg",
  logoBranco: "/marca/ambar-branco.svg",
  logoProporcao: 341 / 128.3,
};

export const coli = {
  nome: "Coli",
  site: process.env.NEXT_PUBLIC_COLI_SITE_URL || "https://www.coliimoveis.com.br",
  instagram: "https://www.instagram.com/coliempreendimentos",
};
