import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { empreendimento } from "@/content";
import { Rastreamento } from "@/components/Rastreamento";
import { RolagemSuave } from "@/components/RolagemSuave";
import { INDEXAVEL, SITE_URL } from "@/lib/site";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: empreendimento.seo.titulo, template: `%s | ${empreendimento.nome}` },
  description: empreendimento.seo.descricao,
  applicationName: empreendimento.nome,
  authors: [{ name: "Coli Empreendimentos" }],
  publisher: "Coli Empreendimentos",
  category: "Imóveis",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: empreendimento.nome,
    title: empreendimento.seo.titulo,
    description: empreendimento.seo.descricao,
    images: [{ url: empreendimento.imagemCompartilhamento.src, width: 1200, height: 630, type: "image/jpeg", alt: empreendimento.imagemCompartilhamento.alt }],
  },
  twitter: { card: "summary_large_image", title: empreendimento.seo.titulo, description: empreendimento.seo.descricao, images: [empreendimento.imagemCompartilhamento.src] },
  robots: INDEXAVEL
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
    : { index: false, follow: false },
  // Código de verificação do Google Search Console (opcional).
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#273a93",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={dmSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.setAttribute('data-js','')" }} />
      </head>
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-azul"
        >
          Ir para o conteúdo
        </a>
        {children}
        <RolagemSuave />
        <Rastreamento />
      </body>
    </html>
  );
}
