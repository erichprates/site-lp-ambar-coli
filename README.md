# Âmbar Residencial | Landing page

**Link de teste:** https://lp-ambar.vercel.app (atualizado em 07/12/2026 às 17:47)

O link de teste está fora dos buscadores (veja "Indexação").

Landing page do Âmbar Residencial, na Praia das Toninhas, em Ubatuba. Realização Coli. Feita a partir do modelo da LP do Diamond Residencial, com a mesma estrutura e os mesmos componentes.

## O que a página tem hoje

Uma página de rolagem longa, pensada primeiro para o celular, em que cada seção leva a uma conversa com o time comercial.

| Seção | Componente | O que mostra |
| --- | --- | --- |
| Topo | `Cabecalho` | Logo e botão de WhatsApp fixos |
| Abertura | `Hero` | Fachada em tela cheia com movimento sutil, recorte vertical próprio no celular |
| Confiança | `Confianca` | Projeto aprovado, incorporação registrada e três números da Coli |
| O lugar | `Lugar`, `Mapa` | Praia das Toninhas e mapa estilizado com pontos de referência |
| O projeto | `Projeto` | Conceito, dormitórios, metragens e opções de planta |
| Galeria | `SecaoGaleria`, `Galeria` | 5 perspectivas e a implantação da cobertura, com tela cheia e gesto de arrastar |
| Plantas | `SecaoPlantas`, `Plantas` | 5 plantas; material completo liberado após cadastro |
| Lazer | `Lazer` | Piscina, salão de jogos infantil, spa, deck e lounge |
| Realização | `Realizacao` | Histórico da Coli em Ubatuba |
| Contato | `Contato`, `FormularioLead` | Formulário, WhatsApp e perguntas frequentes |
| Rodapé | `Rodape` | Dados legais, avisos, privacidade e Instagram |
| Ações fixas | `AcoesFixas` | Barra com dois botões no celular e botão flutuante no computador |

A seção de andamento da obra (`Obra`) existe no modelo e fica desligada enquanto não houver fotos reais: basta preencher `obra` em `src/content/ambar.ts`.

Páginas de apoio: `/obrigado` (depois do cadastro), `/privacidade` e página de endereço não encontrado.

## Conversão e medição

- Formulário curto (nome, WhatsApp com máscara, e-mail opcional, consentimento), com campo armadilha contra robôs.
- `POST /api/lead` valida e registra o cadastro. Se `LEAD_WEBHOOK_URL` estiver preenchida, repassa para esse endereço. A integração com o CRM está marcada com `TODO(CRM)` em `src/app/api/lead/route.ts`.
- Origem do visitante (UTMs, gclid, fbclid e referência) é guardada na sessão e enviada junto com o cadastro.
- Google Tag Manager e Meta Pixel entram só se os IDs estiverem nas variáveis de ambiente. Eventos: `Lead` no envio do formulário e `Contact` no clique de WhatsApp.

## SEO

- Título, descrição, Open Graph e imagem de compartilhamento por página.
- Dados estruturados gerados do conteúdo (`src/lib/dadosEstruturados.ts`): organização, site, página, empreendimento com plantas e lazer, e perguntas frequentes.
- `sitemap.xml` com as imagens, `robots.txt`, manifesto e ícones.

### Indexação

`NEXT_PUBLIC_BLOQUEAR_INDEXACAO=1` tira o endereço dos buscadores. Use em links de teste. **Ao colocar o domínio final, remova essa variável, preencha `NEXT_PUBLIC_SITE_URL` e publique de novo.**

## Rodar

```bash
npm install
cp .env.example .env.local   # ajuste as variáveis
npm run dev                  # http://localhost:3000
```

## Estrutura

- `src/content/ambar.ts`: todo o conteúdo da página (textos, números, imagens, plantas, FAQ).
- `src/content/tipos.ts`: formato do conteúdo de um empreendimento.
- `src/content/index.ts`: escolhe qual empreendimento a LP exibe e guarda os dados da Coli.
- `src/components/`: seções e componentes.
- `src/lib/`: WhatsApp, rastreamento, origem do visitante, endereço do site e dados estruturados.
- `src/app/api/lead/route.ts`: recebe, valida e registra os cadastros.
- `src/assets/ambar/`: imagens já otimizadas (perspectivas, plantas, lugar).
- `public/marca/`: logos do Âmbar e da Coli e ícones da marca.
- `scripts/otimizar-imagens.mjs`: gera as imagens otimizadas a partir dos originais, que ficam fora do repositório.

Tecnologia: Next.js (App Router), TypeScript, Tailwind CSS, Motion, Lenis e DM Sans.

## Variáveis de ambiente

| Variável | Para que serve |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Endereço final do site |
| `NEXT_PUBLIC_WHATSAPP` | Número do comercial, só dígitos com 55 |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel |
| `NEXT_PUBLIC_MATERIAL_URL` | Link do material completo liberado após o cadastro |
| `NEXT_PUBLIC_COLI_SITE_URL` | Site institucional da Coli |
| `LEAD_WEBHOOK_URL` | Destino dos cadastros |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Verificação do Google Search Console |
| `NEXT_PUBLIC_BLOQUEAR_INDEXACAO` | `1` tira o endereço dos buscadores |

## Revisão

```bash
npm run build && npx next start -p 3111
node scripts/screenshots.mjs     # capturas de cada seção em 390 e 1440 (pasta screenshots/, fora do git)
node scripts/teste-fluxos.mjs    # formulário, modal das plantas, tela cheia da galeria e API de cadastros
```

## O que ainda depende de confirmação

Aparecem na página como marcações `[A CONFIRMAR: ...]`: razão social da incorporadora e CRECI. Também faltam definir o número de WhatsApp do comercial, os IDs de medição, o destino dos cadastros e o link do material completo.

## Nova LP a partir desta

1. Copie o projeto para uma pasta nova (sem `node_modules`, `.next`, `.vercel` e `.git`).
2. Duplique `src/content/ambar.ts` com o nome do novo empreendimento e troque textos, números e imagens.
3. Coloque as imagens otimizadas em `src/assets/<empreendimento>/` (ajuste `scripts/otimizar-imagens.mjs`).
4. Aponte `src/content/index.ts` para o novo conteúdo e troque os logos em `public/marca/`.
5. Revise mapa, imagem de compartilhamento (`public/og-*.jpg`), manifesto e textos de SEO.
