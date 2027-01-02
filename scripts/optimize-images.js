/**
 * Makes smaller WebP copies of the large images in public/, in the sizes the
 * site displays. Originals are never changed.
 *
 *   npm run images
 *
 * After adding a large local image, list it below and run this again.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import sharp from "sharp";

// High quality settings: these must look the same as the originals.
const PHOTO = { quality: 94, smartSubsample: true };
const HERO = { widths: [640, 960, 1440, 1920, 2560], webp: PHOTO };
const CARD = { widths: [400, 800, 1200], webp: PHOTO };
const HERO_AND_CARD = { ...HERO, widths: [400, ...HERO.widths] };
// Logos and flat graphics stay lossless so edges and text remain crisp.
const graphic = (...widths) => ({ widths, webp: { lossless: true } });

const images = {
  "/fieldwork/slider3.jpg": HERO,
  "/fieldwork/projectRahat3.jpg": HERO_AND_CARD,
  "/fieldwork/projectRahat1.jpg": CARD,
  "/fieldwork/projectRahat2.jpg": CARD,
  "/fieldwork/projectRahat4.jpg": CARD,
  "/fieldwork/stigma1.jpg": CARD,
  "/fieldwork/stigma2.jpg": CARD,
  "/fieldwork/stigma3.jpg": CARD,
  "/fieldwork/stigma4.jpg": CARD,
  "/event/posh.jpg": CARD,
  "/research/1.png": CARD,
  "/research/2.png": CARD,
  "/research/3.png": CARD,
  "/research/4.png": CARD,
  "/research/5.png": CARD,
  "/logos/her-haq-logo-beige.png": graphic(80, 160, 240),
  "/logos/Her_Haq.png": graphic(100, 200, 300),
  "/logos/SDGLogo.png": graphic(400, 800, 1200),
  "/sdgs/3.png": graphic(200, 400, 600),
  "/sdgs/4.png": graphic(200, 400, 600),
  "/sdgs/5.png": graphic(200, 400, 600),
  "/sdgs/16.png": graphic(200, 400, 600),
};

const manifest = Object.fromEntries(
  await Promise.all(
    Object.entries(images).map(async ([src, { widths, webp }]) => {
      const variants = await Promise.all(
        widths.map(async (width) => {
          const out = `/optimized${src.replace(/\.\w+$/, "")}-${width}.webp`;
          await mkdir(dirname(`public${out}`), { recursive: true });
          const info = await sharp(`public${src}`)
            .rotate()
            .resize({ width, withoutEnlargement: true })
            .webp({ effort: 6, ...webp })
            .toFile(`public${out}`);
          return { src: out, width: info.width, bytes: info.size };
        }),
      );
      console.log(src, variants.map((v) => `${v.width}w ${Math.round(v.bytes / 1024)}KB`).join(", "));
      return [src, variants.map(({ src, width }) => ({ src, width }))];
    }),
  ),
);
await writeFile("src/data/optimizedImages.json", JSON.stringify(manifest, null, 2) + "\n");

// Preview image for links shared on WhatsApp, LinkedIn and X.
await sharp("public/home-page.png")
  .flatten({ background: "#000" })
  .resize(1200, 630, { fit: "cover" })
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile("public/social-preview.jpg");
