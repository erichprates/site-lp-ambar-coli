import { AcoesFixas } from "@/components/AcoesFixas";
import { Cabecalho } from "@/components/Cabecalho";
import { Confianca } from "@/components/Confianca";
import { Contato } from "@/components/Contato";
import { Hero } from "@/components/Hero";
import { Lazer } from "@/components/Lazer";
import { Lugar } from "@/components/Lugar";
import { Obra } from "@/components/Obra";
import { Projeto } from "@/components/Projeto";
import { Realizacao } from "@/components/Realizacao";
import { Rodape } from "@/components/Rodape";
import { SecaoGaleria } from "@/components/SecaoGaleria";
import { SecaoPlantas } from "@/components/SecaoPlantas";
import { dadosEstruturados } from "@/lib/dadosEstruturados";

export default function Pagina() {
  const dados = dadosEstruturados();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />
      <Cabecalho />
      <main id="conteudo">
        <Hero />
        <Confianca />
        <Lugar />
        <Projeto />
        <SecaoGaleria />
        <SecaoPlantas />
        <Lazer />
        <Obra />
        <Realizacao />
        <Contato />
      </main>
      <Rodape />
      <AcoesFixas />
    </>
  );
}
