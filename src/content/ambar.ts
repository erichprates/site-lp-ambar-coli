// Conteúdo do Âmbar Residencial.
// Para criar a LP de outro empreendimento, duplique este arquivo, troque textos e imagens
// e aponte src/content/index.ts para o novo conteúdo.
import type { Empreendimento } from "./tipos";

import fachada from "@/assets/ambar/perspectivas/fachada.webp";
import fachadaVertical from "@/assets/ambar/perspectivas/fachada-vertical.webp";
import living from "@/assets/ambar/perspectivas/living.webp";
import varanda from "@/assets/ambar/perspectivas/varanda.webp";
import piscina from "@/assets/ambar/perspectivas/piscina.webp";
import jogosInfantil from "@/assets/ambar/perspectivas/jogos-infantil.webp";

import p6745 from "@/assets/ambar/plantas/planta-67-45.webp";
import p6872 from "@/assets/ambar/plantas/planta-68-72.webp";
import p7368 from "@/assets/ambar/plantas/planta-73-68.webp";
import p7433 from "@/assets/ambar/plantas/planta-74-33.webp";
import p7985 from "@/assets/ambar/plantas/planta-79-85.webp";
import implantacaoCobertura from "@/assets/ambar/plantas/implantacao-cobertura.webp";

import toninhasPraia from "@/assets/ambar/lugar/toninhas-praia.webp";
import toninhasCosteira from "@/assets/ambar/lugar/toninhas-costeira.webp";

const PA = "Perspectiva artística";

export const ambar: Empreendimento = {
  slug: "ambar",
  nome: "Âmbar Residencial",
  nomePartes: ["Âmbar", "Residencial"],
  nomeCurto: "Âmbar",
  local: "Praia das Toninhas, Ubatuba",
  endereco: "Bairro das Toninhas, Ubatuba, SP",
  enderecoPendencia: "[A CONFIRMAR: rua e número]",
  enderecoEstruturado: { rua: "Bairro das Toninhas", cidade: "Ubatuba", uf: "SP" },
  imagemCompartilhamento: { src: "/og-ambar.jpg", alt: "Perspectiva artística da fachada do Âmbar Residencial" },
  seo: {
    titulo: "Âmbar Residencial | Apartamentos nas Toninhas, Ubatuba",
    descricao:
      "Apartamentos de 2 suítes ou 3 dormitórios, de 67 a 79 m², com varanda gourmet, na Praia das Toninhas, em Ubatuba (SP). Lazer na cobertura. Realização Coli.",
  },
  whatsapp: { mensagemPadrao: "Olá! Quero saber mais sobre o Âmbar Residencial." },

  hero: {
    selo: "Incorporação registrada",
    frase: "Apartamentos de 2 suítes ou 3 dormitórios, com varanda gourmet e lazer na cobertura.",
    imagem: { src: fachada, alt: "Fachada do Âmbar Residencial, na Praia das Toninhas", legenda: `${PA} da fachada`, foco: "62% 70%" },
    imagemVertical: fachadaVertical,
  },

  confianca: {
    titulo: "Projeto aprovado e incorporação registrada.",
    texto:
      "O Âmbar Residencial tem projeto aprovado na Prefeitura de Ubatuba, alvará de construção e incorporação registrada em cartório. Realização de quem entrega em Ubatuba desde 1989.",
    numeros: [
      { valor: "+40", rotulo: "anos de história" },
      { valor: "+30", rotulo: "empreendimentos entregues" },
      { valor: "+1.900", rotulo: "unidades entregues" },
    ],
  },

  lugar: {
    olho: "O lugar",
    titulo: "Toninhas. Praia para todos os dias.",
    paragrafos: [
      "A Praia das Toninhas é praia de família, de surf e de trilhas, com boa estrutura de quiosques. O nome vem da toninha, golfinho comum na região.",
      "O Âmbar Residencial fica no bairro das Toninhas, a poucas quadras da areia e a cerca de 20 minutos do centro de Ubatuba, com acessos pela Rodovia Rio-Santos.",
    ],
    destaques: [
      { valor: "Poucas quadras", rotulo: "até a Praia das Toninhas" },
      { valor: "Cerca de 20 min", rotulo: "do centro de Ubatuba" },
      { valor: "Rio-Santos", rotulo: "acessos pela rodovia" },
    ],
    imagens: [
      { src: toninhasPraia, alt: "Vista aérea da Praia das Toninhas, em Ubatuba", legenda: "Praia das Toninhas, Ubatuba" },
      { src: toninhasCosteira, alt: "Costeira e mar de Ubatuba vistos do alto", legenda: "Litoral de Ubatuba" },
    ],
    pontos: [
      { n: 1, nome: "Praia das Toninhas", detalhe: "A poucas quadras", x: 598, y: 322 },
      { n: 2, nome: "Acessos à praia", detalhe: "Pelas ruas do bairro", x: 540, y: 440 },
      { n: 3, nome: "Mirante Toninhas e Praia Grande", detalhe: "Na Rodovia Rio-Santos", x: 612, y: 150 },
      { n: 4, nome: "Rodovia Rio-Santos", detalhe: "Ligação com o centro, a cerca de 20 minutos", x: 437, y: 236 },
    ],
    cta: { rotulo: "Agendar uma visita", mensagem: "Olá! Quero agendar uma visita ao Âmbar Residencial, na Praia das Toninhas." },
  },

  projeto: {
    olho: "O projeto",
    titulo: "Plantas bem resolvidas, varanda gourmet e o padrão construtivo Coli.",
    paragrafos: [
      "O Âmbar Residencial reúne 54 apartamentos em cinco opções de planta, de 67,45 m² a 79,85 m². São apartamentos de 2 suítes ou de 3 dormitórios, com 1 suíte e 2 demi-suítes, todos com lavabo.",
      "Em todas as plantas, cozinha e sala se integram à varanda gourmet. Na cobertura do prédio ficam a piscina, o spa e o lounge, com vista para a serra.",
    ],
    numeros: [
      { valor: "2 suítes", rotulo: "ou 3 dormitórios, com 1 suíte e 2 demi-suítes", icone: "casa" },
      { valor: "54", rotulo: "apartamentos", icone: "edificio" },
      { valor: "67,45 a 79,85 m²", rotulo: "nas metragens das plantas", icone: "trena" },
      { valor: "5", rotulo: "opções de planta", icone: "planta" },
    ],
    diferenciais: [
      "Varanda gourmet em todas as plantas",
      "Cozinha e sala integradas à varanda",
      "Lavabo em todas as plantas",
      "Suíte com closet",
      "Medição individual de água, gás e energia elétrica",
      "Bacias com sistema dual flush",
      "Portaria com área reclusa",
      "Acessibilidade nas áreas comuns",
    ],
    imagem: { src: living, alt: "Living integrado à cozinha e à varanda gourmet", legenda: `${PA} do living` },
    cta: { rotulo: "Falar com um consultor", mensagem: "Olá! Quero conhecer o projeto do Âmbar Residencial." },
  },

  galeria: {
    olho: "Galeria",
    titulo: "Um passeio pelo Âmbar Residencial.",
    texto: "Fachada, apartamentos e áreas comuns. Toque em uma imagem para ampliar.",
    imagens: [
      { src: fachada, alt: "Fachada do Âmbar Residencial", legenda: `${PA} da fachada` },
      { src: living, alt: "Living do apartamento", legenda: `${PA} do living` },
      { src: varanda, alt: "Varanda gourmet com vista para a serra", legenda: `${PA} da varanda gourmet` },
      { src: piscina, alt: "Piscina na cobertura", legenda: `${PA} da piscina` },
      { src: jogosInfantil, alt: "Salão de jogos infantil", legenda: `${PA} do salão de jogos infantil` },
      { src: implantacaoCobertura, alt: "Implantação da cobertura, com piscina, spa e lounge", legenda: "Ilustração artística da implantação da cobertura" },
    ],
  },

  plantas: {
    olho: "Plantas",
    titulo: "Cinco plantas, todas com varanda gourmet.",
    texto: "De 67,45 m² a 79,85 m². Escolha uma opção para ver a planta e receba o material completo no seu WhatsApp.",
    aviso:
      "Perspectivas artísticas das plantas. Móveis, utensílios e equipamentos são sugestões de decoração e não fazem parte do memorial descritivo. Metragens sujeitas a alterações.",
    itens: [
      { id: "67-45", grupo: "apartamentos", area: "67,45 m²", titulo: "2 suítes", finais: "Finais 6 e 8", dormitorios: "2 suítes", extras: "Lavabo e varanda gourmet", imagem: p6745 },
      { id: "68-72", grupo: "apartamentos", area: "68,72 m²", titulo: "2 suítes", finais: "Finais 3, 4, 9 e 10", dormitorios: "2 suítes", extras: "Lavabo e varanda gourmet", imagem: p6872 },
      { id: "73-68", grupo: "apartamentos", area: "73,68 m²", titulo: "2 suítes", finais: "Finais 2 e 12", dormitorios: "2 suítes", extras: "Lavabo e varanda gourmet", imagem: p7368 },
      { id: "74-33", grupo: "apartamentos", area: "74,33 m²", titulo: "2 suítes", finais: "Finais 1 e 11", dormitorios: "2 suítes", extras: "Lavabo e varanda gourmet", imagem: p7433 },
      { id: "79-85", grupo: "apartamentos", area: "79,85 m²", titulo: "1 suíte e 2 demi-suítes", finais: "Finais 5 e 7", dormitorios: "3 dormitórios: 1 suíte e 2 demi-suítes", extras: "Lavabo e varanda gourmet", imagem: p7985 },
    ],
  },

  lazer: {
    olho: "Lazer",
    titulo: "O lazer fica na cobertura.",
    texto: "Piscina, spa e lounge no alto do prédio, com a serra de Ubatuba ao fundo.",
    itens: [
      { nome: "Piscina adulto e infantil", icone: "piscina", imagem: { src: piscina, alt: "Piscina na cobertura do Âmbar Residencial", legenda: PA } },
      { nome: "Salão de jogos infantil", icone: "jogos", imagem: { src: jogosInfantil, alt: "Salão de jogos infantil", legenda: PA } },
      { nome: "Spa para 5 pessoas", icone: "spa" },
      { nome: "Deck molhado", icone: "deck" },
      { nome: "Lounge em terraço descoberto", icone: "arlivre" },
    ],
    cta: { rotulo: "Quero conhecer o lazer", mensagem: "Olá! Quero conhecer as áreas de lazer do Âmbar Residencial." },
  },

  realizacao: {
    olho: "Realização Coli",
    titulo: "Quem compra Coli compra um histórico, não uma promessa.",
    paragrafos: [
      "São mais de 40 anos de construção, mais de 30 empreendimentos entregues e mais de 1.900 unidades, no Vale do Paraíba e no Litoral Norte.",
      "Em Ubatuba, a história começa em 1989 e segue por mais de 20 empreendimentos entregues. Construímos o que permanece.",
    ],
    entregues: [
      { nome: "Regina", ano: "1989" },
      { nome: "Costa Esmeralda", ano: "2007" },
      { nome: "Mata Atlântica", ano: "2008 a 2014" },
      { nome: "Jerivá e Jacarandá", ano: "2011" },
      { nome: "Safira", ano: "2017" },
      { nome: "Rubi", ano: "2018" },
      { nome: "Ágata", ano: "2021" },
    ],
    notaEntregues: "Alguns dos empreendimentos entregues pela Coli em Ubatuba.",
  },

  contato: {
    olho: "Fale com a Coli",
    titulo: "Receba a apresentação do Âmbar Residencial.",
    texto: "Deixe seu contato. Um consultor da Coli Vendas envia o material e tira suas dúvidas pelo WhatsApp.",
  },

  faq: [
    {
      pergunta: "Posso financiar a compra?",
      resposta:
        "As formas de pagamento e as possibilidades de financiamento são apresentadas pelo consultor, de acordo com o seu perfil. Fale com o time comercial para receber uma orientação individual.",
    },
    {
      pergunta: "Posso visitar o Âmbar Residencial?",
      resposta: "Sim. A visita é agendada com o consultor, que acompanha você no local e apresenta a região da Praia das Toninhas.",
    },
    {
      pergunta: "Como está a documentação do empreendimento?",
      resposta:
        "O projeto foi aprovado na Prefeitura de Ubatuba e a incorporação está registrada em cartório. O consultor apresenta a documentação completa, incluindo o registro de incorporação e o memorial descritivo.",
    },
    {
      pergunta: "Em que momento está a obra?",
      resposta: "O consultor informa o estágio atual da construção e compartilha os registros mais recentes do canteiro sempre que você quiser.",
    },
  ],

  rodape: {
    creci: "[A CONFIRMAR: CRECI]",
    registro: "R3 da matrícula 56.028, Cartório de Registro de Imóveis de Ubatuba (SP). Projeto aprovado na Prefeitura de Ubatuba, SAU 6834/2021. Alvará de construção 028/2022.",
    incorporacao: "[A CONFIRMAR: razão social]",
    avisos: [
      "Imagens meramente ilustrativas. Metragens e imagens sujeitas a alterações.",
      "Móveis, utensílios e equipamentos não fazem parte do memorial descritivo. O detalhamento de serviços, equipamentos e acabamentos consta no memorial descritivo.",
    ],
  },
};
