/**
 * Genera las imágenes de producto (PNG con fondo transparente) a partir de un
 * SVG vectorial de una chaqueta puffer, una por variante de color.
 *
 * Uso: npm run generate:images
 * Requiere Playwright con Chromium disponible en el entorno.
 */
import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
// Playwright puede estar instalado global o localmente.
const { chromium } = require("playwright");

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "images");

const variants = {
  orange: { light: "#ff9b52", base: "#e8651a", dark: "#7d2c05", trim: "#5c2004", zip: "#2b1205" },
  black: { light: "#56565d", base: "#26262b", dark: "#08080a", trim: "#050506", zip: "#8a8a90" },
  cream: { light: "#fffaf1", base: "#e6d7c1", dark: "#9c8a72", trim: "#8a7861", zip: "#5e5041" },
};

function jacketSvg(c) {
  const W = 800;
  const H = 1000;
  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="puff" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${c.dark}"/>
      <stop offset="0.12" stop-color="${c.base}"/>
      <stop offset="0.38" stop-color="${c.light}"/>
      <stop offset="0.7" stop-color="${c.base}"/>
      <stop offset="1" stop-color="${c.dark}"/>
    </linearGradient>
    <pattern id="bands" width="${W}" height="78" patternUnits="userSpaceOnUse">
      <rect width="${W}" height="78" fill="url(#puff)"/>
    </pattern>
    <pattern id="bandsL" width="${W}" height="70" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
      <rect width="${W}" height="70" fill="url(#puff)"/>
    </pattern>
    <pattern id="bandsR" width="${W}" height="70" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
      <rect width="${W}" height="70" fill="url(#puff)"/>
    </pattern>
    <linearGradient id="sideShade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity="0.45"/>
      <stop offset="0.22" stop-color="#000" stop-opacity="0"/>
      <stop offset="0.5" stop-color="#fff" stop-opacity="0.08"/>
      <stop offset="0.78" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.45"/>
    </linearGradient>
    <linearGradient id="sleeveShade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity="0.4"/>
      <stop offset="0.5" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.35"/>
    </linearGradient>
    <linearGradient id="trimGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${c.base}"/>
      <stop offset="1" stop-color="${c.trim}"/>
    </linearGradient>
    <clipPath id="bodyClip"><path id="bodyPath" d="M330 150 C290 170 255 190 238 215 C226 300 222 560 224 838 C300 862 500 862 576 838 C578 560 574 300 562 215 C545 190 510 170 470 150 Z"/></clipPath>
    <clipPath id="sleeveLClip"><path d="M262 205 C200 214 165 262 152 340 C138 470 122 640 112 770 C150 790 190 792 214 786 C226 660 238 520 252 410 Z"/></clipPath>
    <clipPath id="sleeveRClip"><path d="M538 205 C600 214 635 262 648 340 C662 470 678 640 688 770 C650 790 610 792 586 786 C574 660 562 520 548 410 Z"/></clipPath>
  </defs>

  <!-- Mangas -->
  <g clip-path="url(#sleeveLClip)">
    <rect width="${W}" height="${H}" fill="url(#bandsL)"/>
    <rect width="${W}" height="${H}" x="0" fill="url(#sleeveShade)" transform="translate(110 0) scale(0.18 1)"/>
  </g>
  <g clip-path="url(#sleeveRClip)">
    <rect width="${W}" height="${H}" fill="url(#bandsR)"/>
    <rect width="${W}" height="${H}" fill="url(#sleeveShade)" transform="translate(545 0) scale(0.18 1)"/>
  </g>
  <!-- Puños -->
  <path d="M110 762 C150 784 192 786 216 780 L213 818 C188 826 146 824 107 804 Z" fill="url(#trimGrad)"/>
  <path d="M690 762 C650 784 608 786 584 780 L587 818 C612 826 654 824 693 804 Z" fill="url(#trimGrad)"/>

  <!-- Cuerpo -->
  <g clip-path="url(#bodyClip)">
    <rect width="${W}" height="${H}" fill="url(#bands)"/>
    <rect x="222" y="0" width="356" height="${H}" fill="url(#sideShade)"/>
  </g>
  <!-- Costuras de bolsillos -->
  <path d="M262 560 L300 680" stroke="${c.dark}" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
  <path d="M538 560 L500 680" stroke="${c.dark}" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
  <!-- Bajo -->
  <path d="M224 812 C300 836 500 836 576 812 L576 846 C500 870 300 870 224 846 Z" fill="url(#trimGrad)"/>

  <!-- Cuello alto -->
  <path d="M318 170 C312 120 334 86 400 82 C466 86 488 120 482 170 C450 190 350 190 318 170 Z" fill="url(#puff)"/>
  <path d="M318 170 C312 120 334 86 400 82 C466 86 488 120 482 170 C450 190 350 190 318 170 Z" fill="url(#sideShade)"/>
  <path d="M340 104 C360 120 440 120 460 104 C450 92 430 86 400 86 C370 86 350 92 340 104 Z" fill="${c.trim}" opacity="0.85"/>
  <path d="M318 170 C350 190 450 190 482 170" stroke="${c.dark}" stroke-width="4" fill="none" opacity="0.6"/>

  <!-- Cremallera -->
  <line x1="400" y1="112" x2="400" y2="866" stroke="${c.zip}" stroke-width="7" stroke-linecap="round"/>
  <line x1="400" y1="112" x2="400" y2="866" stroke="#fff" stroke-opacity="0.18" stroke-width="2" stroke-dasharray="3 5"/>
  <rect x="392" y="196" width="16" height="44" rx="6" fill="${c.zip}"/>
  <rect x="396" y="226" width="8" height="10" rx="3" fill="#fff" fill-opacity="0.35"/>
</svg>`;
}

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 800, height: 1000 } });
for (const [name, colors] of Object.entries(variants)) {
  await page.setContent(
    `<html><body style="margin:0;background:transparent">${jacketSvg(colors)}</body></html>`,
  );
  const file = path.join(outDir, `puffer-${name}.png`);
  await page.locator("svg").screenshot({ path: file, omitBackground: true });
  console.log("✓", path.relative(root, file));
}
await browser.close();
