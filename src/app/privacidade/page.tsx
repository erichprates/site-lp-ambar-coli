import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { empreendimento as e, marca } from "@/content";

const descricao = `Como a Coli trata os dados enviados pelos formulários do ${e.nome}: quais dados são coletados, para que são usados e quais são os seus direitos.`;

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: descricao,
  alternates: { canonical: "/privacidade" },
  openGraph: { title: `Política de Privacidade | ${e.nome}`, description: descricao, url: "/privacidade", type: "article", locale: "pt_BR" },
};

const BLOCOS = [
  {
    t: "Quais dados coletamos",
    p: "Nome, WhatsApp e, se você informar, e-mail. Também registramos a origem da visita (por exemplo, o anúncio ou a página que trouxe você até aqui) para entender quais canais funcionam melhor.",
  },
  {
    t: "Para que usamos",
    p: `Para que um consultor da Coli entre em contato sobre o ${e.nome}, envie o material solicitado e responda às suas dúvidas. Não vendemos nem cedemos seus dados a terceiros para outras finalidades.`,
  },
  {
    t: "Base legal",
    p: "O tratamento é feito com o seu consentimento, dado ao marcar a autorização no formulário, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018).",
  },
  {
    t: "Cookies e medição",
    p: "Esta página pode usar ferramentas de medição de audiência e de anúncios para contar visitas e conversões.",
  },
  {
    t: "Seus direitos",
    p: "Você pode pedir a confirmação, a correção ou a exclusão dos seus dados, e também retirar o consentimento, a qualquer momento. Basta falar com o time da Coli pelos canais de atendimento desta página.",
  },
];

export default function Privacidade() {
  return (
    <main id="conteudo" className="min-h-[100svh] bg-areia">
      <div className="container-lp max-w-3xl py-14 md:py-20">
        <Link href="/" aria-label="Voltar para a página inicial">
          <Image src={marca.logo} alt={e.nome} width={160} height={80} unoptimized className="h-16 w-auto" />
        </Link>
        <p className="olho mt-14">Privacidade</p>
        <h1 className="titulo mt-5">Política de Privacidade</h1>
        <p className="texto mt-6">Esta página explica, de forma direta, como a Coli trata os dados enviados pelos formulários do {e.nome}.</p>
        <div className="mt-10 divide-y divide-linha border-y border-linha">
          {BLOCOS.map((b) => (
            <section key={b.t} className="py-7">
              <h2 className="text-xl font-medium">{b.t}</h2>
              <p className="texto mt-3">{b.p}</p>
            </section>
          ))}
        </div>
        <p className="mt-8 text-sm text-grafite-suave">
          Controlador dos dados e contato do encarregado: <span className="marcacao">[A CONFIRMAR: razão social, CNPJ e e-mail do encarregado]</span>
        </p>
        <Link href="/" className="botao botao-azul mt-10">
          Voltar para a página
        </Link>
      </div>
    </main>
  );
}
