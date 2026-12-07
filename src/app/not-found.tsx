import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { empreendimento as e, marca } from "@/content";

export const metadata: Metadata = { title: "Página não encontrada", robots: { index: false, follow: true } };

export default function NaoEncontrada() {
  return (
    <main id="conteudo" className="flex min-h-[100svh] flex-col items-center justify-center bg-areia px-5 py-20 text-center">
      <Image src={marca.logo} alt={e.nome} width={200} height={100} unoptimized className="h-20 w-auto" />
      <h1 className="titulo mt-12">Página não encontrada.</h1>
      <p className="texto mt-5 max-w-md">O endereço pode ter mudado. A página do {e.nome} continua no ar.</p>
      <Link href="/" className="botao botao-azul mt-9">
        Ir para a página inicial
      </Link>
    </main>
  );
}
