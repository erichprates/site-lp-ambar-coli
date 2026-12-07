// Captura cada seção em 390 e 1440 para revisão visual. Uso: node scripts/screenshots.mjs [url]
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const URL = process.argv[2] || "http://localhost:3111";
const SECOES = ["topo", "confianca", "lugar", "projeto", "galeria", "plantas", "lazer", "coli", "contato", "duvidas"];
await mkdir("screenshots", { recursive: true });
const browser = await chromium.launch();
for (const largura of [390, 1440]) {
  const ctx = await browser.newContext({ viewport: { width: largura, height: largura === 390 ? 844 : 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.addInitScript(() => { const s = document.createElement("style"); s.textContent = "header.fixed,.fixed.bottom-0,.fixed.bottom-7{visibility:hidden!important}"; document.addEventListener("DOMContentLoaded", () => document.head.appendChild(s)); });
  const erros = [];
  page.on("console", (m) => m.type() === "error" && erros.push(m.text()));
  page.on("pageerror", (e) => erros.push(String(e)));
  await page.goto(URL, { waitUntil: "networkidle" });
  // percorre a página para carregar imagens preguiçosas
  const altura = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < altura; y += 600) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(120);
  }
  await page.waitForTimeout(600);
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(300); await page.screenshot({ path: `screenshots/${largura}-00-primeira-tela.jpg`, type: "jpeg", quality: 72 });
  for (const id of SECOES) {
    const el = page.locator(`#${id}`);
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await el.screenshot({ path: `screenshots/${largura}-${id}.jpg`, type: "jpeg", quality: 70 });
  }
  await page.locator("footer").screenshot({ path: `screenshots/${largura}-rodape.jpg`, type: "jpeg", quality: 70 });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(largura, "altura", altura, "overflow-x", overflow, "erros", erros);
  await ctx.close();
}
await browser.close();
