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

const palettes = {
  orange: { light: "#ff9b52", base: "#e8651a", dark: "#7d2c05", trim: "#5c2004", zip: "#2b1205" },
  black: { light: "#56565d", base: "#26262b", dark: "#08080a", trim: "#050506", zip: "#8a8a90" },
  cream: { light: "#fffaf1", base: "#e6d7c1", dark: "#9c8a72", trim: "#8a7861", zip: "#5e5041" },
  olive: { light: "#a3aa66", base: "#6b7238", dark: "#2c3010", trim: "#262a0e", zip: "#1a1c0a" },
  sand: { light: "#f4e2c2", base: "#cdb085", dark: "#7d6440", trim: "#6b5536", zip: "#3d3020" },
  camel: { light: "#e6b072", base: "#b5763a", dark: "#5e3612", trim: "#4a2a0e", zip: "#2a1806" },
  red: { light: "#ff7070", base: "#c8202c", dark: "#5e0a10", trim: "#4a070c", zip: "#220406" },
  lilac: { light: "#eadcfd", base: "#a98fd0", dark: "#5a4380", trim: "#4b3870", zip: "#2c2045" },
  forest: { light: "#66ad81", base: "#2f6b4a", dark: "#0f2a1b", trim: "#0b2015", zip: "#c9d6cc" },
};

/** Tipos de prenda: mangas, altura del bajo (y) y capucha. */
const styles = {
  puffer: { sleeves: true, hem: 838, hood: false },
  vest: { sleeves: false, hem: 820, hood: false },
  parka: { sleeves: true, hem: 940, hood: true },
  cropped: { sleeves: true, hem: 660, hood: false },
  hooded: { sleeves: true, hem: 838, hood: true },
};

/** Archivo → [estilo, paleta] */
const outputs = {
  "puffer-orange": ["puffer", "orange"],
  "puffer-black": ["puffer", "black"],
  "puffer-cream": ["puffer", "cream"],
  "vest-olive": ["vest", "olive"],
  "vest-sand": ["vest", "sand"],
  "parka-black": ["parka", "black"],
  "parka-camel": ["parka", "camel"],
  "cropped-red": ["cropped", "red"],
  "cropped-lilac": ["cropped", "lilac"],
  "hooded-forest": ["hooded", "forest"],
};

function jacketSvg(c, { sleeves, hem, hood }) {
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
    <clipPath id="bodyClip"><path id="bodyPath" d="M330 150 C290 170 255 190 238 215 C226 300 222 560 224 ${hem} C300 ${hem + 24} 500 ${hem + 24} 576 ${hem} C578 560 574 300 562 215 C545 190 510 170 470 150 Z"/></clipPath>
    <clipPath id="sleeveLClip"><path d="M262 205 C200 214 165 262 152 340 C138 470 122 640 112 770 C150 790 190 792 214 786 C226 660 238 520 252 410 Z"/></clipPath>
    <clipPath id="sleeveRClip"><path d="M538 205 C600 214 635 262 648 340 C662 470 678 640 688 770 C650 790 610 792 586 786 C574 660 562 520 548 410 Z"/></clipPath>
  </defs>

  ${sleeves ? `  <!-- Mangas -->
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

  ` : ""}
  <!-- Cuerpo -->
  <g clip-path="url(#bodyClip)">
    <rect width="${W}" height="${H}" fill="url(#bands)"/>
    <rect x="222" y="0" width="356" height="${H}" fill="url(#sideShade)"/>
  </g>
  <!-- Costuras de bolsillos -->
  <path d="M262 ${hem - 278} L300 ${hem - 158}" stroke="${c.dark}" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
  <path d="M538 ${hem - 278} L500 ${hem - 158}" stroke="${c.dark}" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
  <!-- Bajo -->
  <path d="M224 ${hem - 26} C300 ${hem - 2} 500 ${hem - 2} 576 ${hem - 26} L576 ${hem + 8} C500 ${hem + 32} 300 ${hem + 32} 224 ${hem + 8} Z" fill="url(#trimGrad)"/>
  ${sleeves ? "" : `<path d="M238 215 C230 280 228 360 232 420" stroke="${c.trim}" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M562 215 C570 280 572 360 568 420" stroke="${c.trim}" stroke-width="12" stroke-linecap="round" fill="none"/>`}

  ${hood ? `<path d="M296 196 C270 90 330 22 400 20 C470 22 530 90 504 196 C470 170 330 170 296 196 Z" fill="url(#puff)"/>
  <path d="M296 196 C270 90 330 22 400 20 C470 22 530 90 504 196 C470 170 330 170 296 196 Z" fill="url(#sideShade)"/>
  <path d="M332 150 C330 90 360 56 400 54 C440 56 470 90 468 150 Z" fill="${c.trim}" opacity="0.9"/>` : ""}
  <!-- Cuello alto -->
  <path d="M318 170 C312 120 334 86 400 82 C466 86 488 120 482 170 C450 190 350 190 318 170 Z" fill="url(#puff)"/>
  <path d="M318 170 C312 120 334 86 400 82 C466 86 488 120 482 170 C450 190 350 190 318 170 Z" fill="url(#sideShade)"/>
  <path d="M340 104 C360 120 440 120 460 104 C450 92 430 86 400 86 C370 86 350 92 340 104 Z" fill="${c.trim}" opacity="0.85"/>
  <path d="M318 170 C350 190 450 190 482 170" stroke="${c.dark}" stroke-width="4" fill="none" opacity="0.6"/>

  <!-- Cremallera -->
  <line x1="400" y1="112" x2="400" y2="${hem + 28}" stroke="${c.zip}" stroke-width="7" stroke-linecap="round"/>
  <line x1="400" y1="112" x2="400" y2="${hem + 28}" stroke="#fff" stroke-opacity="0.18" stroke-width="2" stroke-dasharray="3 5"/>
  <rect x="392" y="196" width="16" height="44" rx="6" fill="${c.zip}"/>
  <rect x="396" y="226" width="8" height="10" rx="3" fill="#fff" fill-opacity="0.35"/>
</svg>`;
}

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 800, height: 1000 } });
for (const [name, [style, palette]] of Object.entries(outputs)) {
  await page.setContent(
    `<html><body style="margin:0;background:transparent">${jacketSvg(palettes[palette], styles[style])}</body></html>`,
  );
  const file = path.join(outDir, `${name}.png`);
  await page.locator("svg").screenshot({ path: file, omitBackground: true });
  console.log("✓", path.relative(root, file));
}
await browser.close();
