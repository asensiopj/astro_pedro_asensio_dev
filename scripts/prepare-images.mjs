/**
 * Prepara las imágenes del sitio a partir de las fotos originales (images/, fuera de git).
 *  - src/assets/portrait.jpg  → recorte a busto 4:5, 1000×1250, sin metadatos (Astro genera AVIF/WebP en build)
 *  - public/og.jpg            → tarjeta social 1200×630
 *
 * Uso: npm run images
 */
import sharp from 'sharp';
import { existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = resolve(root, 'images/4Z4A0737-REDU.jpg');
const PORTRAIT = resolve(root, 'src/assets/portrait.jpg');
const OG = resolve(root, 'public/og.jpg');

if (!existsSync(SRC)) {
  console.error(`No se encuentra la foto original: ${SRC}`);
  process.exit(1);
}
mkdirSync(dirname(PORTRAIT), { recursive: true });

// Encuadre de retrato (coordenadas sobre el original 3648×5472), criterio fotográfico:
//  - ojos sobre el tercio superior y ~11 % de aire sobre la cabeza
//  - cara ligeramente a la derecha del centro: aire en la dirección de la mirada
//  - hombro izquierdo con margen (sin tangentes), hombro derecho cortado con decisión
//  - corte inferior a media altura del pecho, lejos de codos y manos
const crop = { left: 470, top: 240, width: 2040, height: 2550 };

await sharp(SRC)
  .rotate() // respeta orientación EXIF antes de descartarla
  .extract(crop)
  .resize(1000, 1250, { kernel: 'lanczos3' })
  .sharpen({ sigma: 0.6 })
  .jpeg({ quality: 82, mozjpeg: true, progressive: true })
  .toFile(PORTRAIT);

// Tarjeta OG: fondo tinta + foto a la derecha + texto
const W = 1200;
const H = 630;
const photoW = 504; // 4:5 → 504×630
const photo = await sharp(SRC)
  .rotate()
  .extract(crop)
  .resize(photoW, H, { kernel: 'lanczos3' })
  .sharpen({ sigma: 0.6 })
  .toBuffer();

const svg = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#23252f"/>
  <rect x="72" y="150" width="56" height="6" rx="3" fill="#f7b27a"/>
  <text x="72" y="235" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="62" font-weight="700" fill="#ffffff">Pedro José</text>
  <text x="72" y="305" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="62" font-weight="300" fill="#ffffff">Asensio Gálvez</text>
  <text x="72" y="375" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="30" fill="#f7b27a">Senior Data Engineer · Analytics &amp; BI</text>
  <text x="72" y="425" font-family="Consolas, Menlo, monospace" font-size="22" fill="#a9adc1">dbt · BigQuery · Python · Power BI · Fabric</text>
  <text x="72" y="540" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="26" font-weight="600" fill="#ffffff">pedroasensio.dev</text>
</svg>`;

await sharp(Buffer.from(svg))
  .composite([{ input: photo, left: W - photoW, top: 0 }])
  .jpeg({ quality: 82, mozjpeg: true, progressive: true })
  .toFile(OG);

for (const f of [PORTRAIT, OG]) {
  const m = await sharp(f).metadata();
  const { size } = await import('node:fs').then((fs) => fs.statSync(f));
  console.log(`✔ ${f.replace(root, '.')} — ${m.width}×${m.height}, ${(size / 1024).toFixed(0)} KB`);
}
