// Gera as imagens otimizadas do site a partir da pasta local de originais (fora do git).
// Uso: npm run imagens  (variável BRUTOS aponta para a pasta de originais; padrão: ./_brutos)
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const BRUTOS = process.env.BRUTOS || "_brutos";
const SAIDA = "src/assets/ambar";
sharp.cache(false);

async function salvar(img, destino, { largura = 2400, qualidade = 80 } = {}) {
  await mkdir(path.dirname(destino), { recursive: true });
  const info = await img.resize({ width: largura, withoutEnlargement: true }).webp({ quality: qualidade, effort: 6 }).toFile(destino);
  console.log(destino, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
}

// Fachada: o original é um recorte sem fundo. Entra sobre um céu claro em degradê.
const fachada = path.join(BRUTOS, "ambar", "fachada-psd.png");
const { width: L, height: H } = await sharp(fachada).metadata();
const CEU = 520; // faixa de céu acrescentada acima do prédio
const ceu = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${H + CEU}"><defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb9d6"/><stop offset="0.55" stop-color="#c3dbe8"/><stop offset="0.85" stop-color="#eaf2f3"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#c)"/></svg>`,
);
const cena = await sharp(ceu).composite([{ input: fachada, left: 0, top: CEU }]).png().toBuffer();
await salvar(sharp(cena), path.join(SAIDA, "perspectivas", "fachada.webp"), { largura: 2880 });
{
  // Hero no celular: tela em pé (9:16) com o bloco da direita do prédio e mais céu acima.
  const largura = Math.round(L * 0.47);
  const altura = Math.round((largura * 16) / 9);
  const predio = await sharp(fachada).extract({ left: L - largura, top: 0, width: largura, height: H }).toBuffer();
  const ceuVertical = await sharp(ceu).resize(largura, altura, { fit: "fill" }).png().toBuffer();
  const vertical = await sharp(ceuVertical).composite([{ input: predio, left: 0, top: altura - H }]).png().toBuffer();
  await salvar(sharp(vertical), path.join(SAIDA, "perspectivas", "fachada-vertical.webp"), { largura: 1440 });
  await sharp(cena).resize(1200, 630, { fit: "cover", position: "south" }).jpeg({ quality: 84, mozjpeg: true }).toFile("public/og-ambar.jpg");
  console.log("public/og-ambar.jpg");
}

// Perspectivas extraídas do book (legendas reescritas em HTML na página).
const PERSPECTIVAS = { "b2_2.png": "living", "b2_1.png": "varanda", "b4_2.png": "piscina", "b5_3.png": "jogos-infantil" };
for (const [arq, nome] of Object.entries(PERSPECTIVAS)) {
  await salvar(sharp(path.join(BRUTOS, "extraidas", arq)), path.join(SAIDA, "perspectivas", `${nome}.webp`));
}

// Plantas e implantações: desenho sem fundo, em branco, com margem.
const PLANTAS = {
  "b3_3.png": "planta-67-45",
  "b3_2.png": "planta-68-72",
  "b3_1.png": "planta-73-68",
  "b4_1.png": "planta-74-33",
  "b4_4.png": "planta-79-85",
  "b5_2.png": "implantacao-cobertura",
  "b5_1.png": "implantacao-terreo",
};
for (const [arq, nome] of Object.entries(PLANTAS)) {
  const img = sharp(path.join(BRUTOS, "extraidas", arq)).flatten({ background: "#fff" }).extend({ top: 40, bottom: 40, left: 40, right: 40, background: "#fff" });
  await salvar(img, path.join(SAIDA, "plantas", `${nome}.webp`), { largura: 1800, qualidade: 84 });
}
