// Dados estruturados (schema.org) gerados a partir do conteúdo do empreendimento.
import { coli, empreendimento as e, marca } from "@/content";
import { absoluta, SITE_URL } from "./site";

const numero = (area: string) => Number(area.replace(/[^\d,]/g, "").replace(",", "."));

export function dadosEstruturados() {
  const pagina = `${SITE_URL}/`;
  const imagemPrincipal = absoluta(e.imagemCompartilhamento.src);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${pagina}#coli`,
        name: "Coli Empreendimentos",
        alternateName: "Coli",
        url: coli.site,
        logo: absoluta("/marca/coli.svg"),
        sameAs: [coli.instagram],
      },
      {
        "@type": "WebSite",
        "@id": `${pagina}#site`,
        url: pagina,
        name: e.nome,
        inLanguage: "pt-BR",
        publisher: { "@id": `${pagina}#coli` },
      },
      {
        "@type": "WebPage",
        "@id": `${pagina}#pagina`,
        url: pagina,
        name: e.seo.titulo,
        description: e.seo.descricao,
        inLanguage: "pt-BR",
        isPartOf: { "@id": `${pagina}#site` },
        about: { "@id": `${pagina}#empreendimento` },
        primaryImageOfPage: { "@type": "ImageObject", url: imagemPrincipal, width: 1200, height: 630 },
      },
      {
        "@type": "ApartmentComplex",
        "@id": `${pagina}#empreendimento`,
        name: e.nome,
        description: e.seo.descricao,
        url: pagina,
        logo: absoluta(marca.logo),
        image: [imagemPrincipal, ...e.galeria.imagens.slice(1, 6).map((i) => absoluta(i.src.src))],
        address: {
          "@type": "PostalAddress",
          streetAddress: e.enderecoEstruturado.rua,
          addressLocality: e.enderecoEstruturado.cidade,
          addressRegion: e.enderecoEstruturado.uf,
          addressCountry: "BR",
        },
        brand: { "@id": `${pagina}#coli` },
        amenityFeature: e.lazer.itens.map((i) => ({ "@type": "LocationFeatureSpecification", name: i.nome, value: true })),
        accommodationFloorPlan: e.plantas.itens.map((p) => ({
          "@type": "FloorPlan",
          name: `${p.grupo === "coberturas" ? "Cobertura" : "Apartamento"} de ${p.area}`,
          floorSize: { "@type": "QuantitativeValue", value: numero(p.area), unitCode: "MTK" },
          numberOfBedrooms: p.dormitorios.startsWith("2") ? 2 : 3,
          image: absoluta(p.imagem.src),
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${pagina}#duvidas`,
        mainEntity: e.faq.map((f) => ({ "@type": "Question", name: f.pergunta, acceptedAnswer: { "@type": "Answer", text: f.resposta } })),
      },
    ],
  };
}
