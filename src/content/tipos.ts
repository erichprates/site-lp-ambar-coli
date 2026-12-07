import type { StaticImageData } from "next/image";

export type Imagem = { src: StaticImageData; alt: string; legenda?: string; foco?: string };

export type Planta = {
  id: string;
  grupo: "apartamentos" | "coberturas";
  area: string;
  titulo: string;
  finais: string;
  dormitorios: string;
  vagas?: string;
  extras?: string;
  imagem: StaticImageData;
};

export type ItemLazer = { nome: string; icone: string; imagem?: Imagem };

export type PontoMapa = { n: number; nome: string; detalhe: string; x: number; y: number };

export type Empreendimento = {
  slug: string;
  nome: string;
  /** Nome dividido em duas partes para o título da abertura. */
  nomePartes: [string, string];
  nomeCurto: string;
  imagemCompartilhamento: { src: string; alt: string };
  enderecoEstruturado: { rua: string; cidade: string; uf: string };
  local: string;
  endereco: string;
  /** Marcação visível enquanto o endereço completo não for confirmado. */
  enderecoPendencia?: string;
  seo: { titulo: string; descricao: string };
  whatsapp: { mensagemPadrao: string };
  hero: { selo: string; frase: string; imagem: Imagem; imagemVertical: StaticImageData };
  confianca: { titulo: string; texto: string; numeros: { valor: string; rotulo: string }[] };
  lugar: {
    olho: string;
    titulo: string;
    paragrafos: string[];
    destaques: { valor: string; rotulo: string }[];
    imagens: Imagem[];
    pontos: PontoMapa[];
    cta: { rotulo: string; mensagem: string };
  };
  projeto: {
    olho: string;
    titulo: string;
    paragrafos: string[];
    numeros: { valor: string; rotulo: string; icone: string }[];
    diferenciais: string[];
    imagem: Imagem;
    cta: { rotulo: string; mensagem: string };
  };
  galeria: { olho: string; titulo: string; texto: string; imagens: Imagem[] };
  plantas: { olho: string; titulo: string; texto: string; itens: Planta[]; aviso: string };
  lazer: { olho: string; titulo: string; texto: string; itens: ItemLazer[]; cta: { rotulo: string; mensagem: string } };
  /** Seção opcional: só entra quando há fotos reais da obra. */
  obra?: { olho: string; titulo: string; paragrafos: string[]; status: { destaque: string; texto: string }; fotos: Imagem[]; cta: { rotulo: string; mensagem: string } };
  realizacao: {
    olho: string;
    titulo: string;
    paragrafos: string[];
    entregues: { nome: string; ano: string }[];
    notaEntregues: string;
  };
  contato: { olho: string; titulo: string; texto: string };
  faq: { pergunta: string; resposta: string }[];
  rodape: { creci: string; registro: string; incorporacao: string; avisos: string[] };
};
