// Testa os fluxos de conversão: formulário final, modal das plantas, lightbox e links de WhatsApp.
import { chromium } from "playwright";
const URL = process.argv[2] || "http://localhost:3111";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
const page = await ctx.newPage();
const erros = [];
page.on("pageerror", (e) => erros.push(String(e)));
page.on("console", (m) => m.type() === "error" && erros.push(m.text()));
await page.goto(URL + "/?utm_source=teste&utm_campaign=revisao", { waitUntil: "networkidle" });

// WhatsApp
const wa = await page.locator('a[href*="wa.me"]').evaluateAll((as) => [...new Set(as.map((a) => a.href))]);
console.log("links WhatsApp distintos:", wa.length, decodeURIComponent(wa[0]));

// Lightbox
await page.locator("#galeria figure button").first().click();
await page.waitForTimeout(500);
console.log("lightbox aberto:", await page.locator("dialog[open]").count());
await page.screenshot({ path: "screenshots/390-lightbox.jpg", type: "jpeg", quality: 70 });
await page.keyboard.press("Escape");
await page.waitForTimeout(300);
console.log("lightbox fechado:", (await page.locator("dialog[open]").count()) === 0);

// Plantas: troca de aba e modal com cadastro
await page.getByRole("button", { name: /79,85/ }).click();
await page.getByRole("button", { name: /Receber material completo/ }).click();
await page.waitForTimeout(400);
await page.screenshot({ path: "screenshots/390-modal-plantas.jpg", type: "jpeg", quality: 70 });
const modal = page.locator("dialog[open]");
await modal.getByRole("button", { name: /Liberar material/ }).click();
console.log("erros de validação exibidos:", await modal.locator("p[id$='-erro'], form p.mt-1\\.5").count());
await modal.getByLabel("Nome").fill("Teste Revisão");
await modal.getByLabel("WhatsApp").fill("12999990000");
console.log("máscara:", await modal.getByLabel("WhatsApp").inputValue());
await modal.getByRole("checkbox").check();
const [resp] = await Promise.all([page.waitForResponse((r) => r.url().includes("/api/lead")), modal.getByRole("button", { name: /Liberar material/ }).click()]);
console.log("api/lead (plantas):", resp.status(), await resp.text());
await page.waitForTimeout(400);
console.log("material liberado:", await page.getByText("Baixar esta planta").count());

// Formulário final
const f = page.locator("#contato form");
await f.getByLabel("Nome").fill("Teste Final");
await f.getByLabel("WhatsApp").fill("11988887777");
await f.getByLabel(/E-mail/).fill("teste@exemplo.com");
await f.getByRole("checkbox").check();
await Promise.all([page.waitForURL(/obrigado/), f.getByRole("button", { name: /Receber apresentação/ }).click()]);
console.log("obrigado:", page.url(), await page.locator("h1").innerText());
await page.screenshot({ path: "screenshots/390-obrigado.jpg", type: "jpeg", quality: 70 });

// API: validação
const ruim = await page.request.post(URL + "/api/lead", { data: { nome: "x", whatsapp: "123" } });
console.log("api inválido:", ruim.status(), await ruim.text());
await page.goto(URL + "/privacidade");
await page.screenshot({ path: "screenshots/390-privacidade.jpg", type: "jpeg", quality: 70 });
console.log("erros de console:", erros);
await browser.close();
