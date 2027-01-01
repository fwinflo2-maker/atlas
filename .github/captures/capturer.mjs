// Photographie un site de haut en bas, écran par écran, comme un visiteur le
// parcourt, puis recolle les vues. Les scènes 3D restent ainsi à leur taille.
//   node capturer.mjs <adresse> <nom> <dossier>
import { chromium } from "playwright-core";
import sharp from "sharp";

const [, , adresse, nom, dossier] = process.argv;
const ECRANS = [["", 1440, 900], ["-telephone", 390, 844]];
const fautes = [];

const navigateur = await chromium.launch({ channel: "chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
for (const [suite, width, height] of ECRANS) {
  const page = await navigateur.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
  page.on("pageerror", (e) => fautes.push(`${nom}${suite} : ${e.message}`));
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text()) && !m.location().url.endsWith("/favicon.ico") && fautes.push(`${nom}${suite} : ${m.text()}`));
  await page.goto(adresse, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  // La commande qui arrête la scène n'a pas de sens sur une image fixe.
  await page.evaluate(() => {
    for (const s of document.querySelectorAll("atlas-scene")) s.shadowRoot?.append(Object.assign(document.createElement("style"), { textContent: "button { display: none }" }));
  });
  const { haut, large } = await page.evaluate(() => ({ haut: document.documentElement.scrollHeight, large: document.documentElement.scrollWidth }));
  if (large > width) fautes.push(`${nom}${suite} : la page déborde de ${large - width} px`);
  const vues = [];
  for (let y = 0; y < haut; y += height) {
    const place = Math.max(0, Math.min(y, haut - height));
    await page.evaluate((v) => scrollTo({ top: v, behavior: "instant" }), place);
    await page.waitForTimeout(900);
    const vue = await page.screenshot({ style: "::-webkit-scrollbar { display: none }" });
    const saute = y - place;
    vues.push({ input: saute ? await sharp(vue).extract({ left: 0, top: saute, width, height: height - saute }).toBuffer() : vue, left: 0, top: y });
  }
  const total = Math.max(haut, height);
  await sharp({ create: { width, height: total, channels: 3, background: "#fff" } }).composite(vues).webp({ quality: 86, effort: 5, smartSubsample: true }).toFile(`${dossier}/${nom}${suite}.webp`);
  console.log(`${nom}${suite} : ${width} × ${total}`);
  await page.close();
}
await navigateur.close();
if (fautes.length) {
  console.error(fautes.join("\n"));
  process.exitCode = 1;
}
