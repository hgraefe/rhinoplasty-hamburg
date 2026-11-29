// Erzeugt das Vorschaubild für geteilte Links (WhatsApp, Facebook, LinkedIn …): public/og-image.jpg
// Aufruf: node scripts/og-image.mjs
import sharp from "sharp";

const W = 1200, H = 630;
const background = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="30%" cy="35%" r="70%">
      <stop offset="0" stop-color="#D1BC98" stop-opacity="0.10"/>
      <stop offset="1" stop-color="#D1BC98" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="#0c241d"/>
  <rect width="100%" height="100%" fill="url(#glow)"/>
</svg>`);

const logo = await sharp("public/assets/logo-graefe-v2.webp").resize({width: 680}).toBuffer();
const {height: logoH} = await sharp(logo).metadata();

await sharp(background)
    .composite([{input: logo, left: Math.round((W - 680) / 2), top: Math.round((H - logoH) / 2)}])
    .jpeg({quality: 88})
    .toFile("public/og-image.jpg");

console.log("public/og-image.jpg erstellt");
