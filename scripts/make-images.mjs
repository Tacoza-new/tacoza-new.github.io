// Makes the responsive image sizes in public/images from image-originals.
// Run: node scripts/make-images.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const app = ["order", "tables", "payment", "orders", "menu"];
const photos = { fine_dine: "jpg", food_courts: "jpg", cloud_kitchen: "png", large_chain: "png", bakery: "jpg" };
await mkdir("public/images/app", { recursive: true });
await mkdir("public/images/outlets", { recursive: true });

const jobs = [];
for (const name of app)
  for (const w of [480, 800, 1200, 1920])
    jobs.push([`image-originals/app/${name}.png`, `public/images/app/${name}-${w}.webp`, w, Math.round((w * 10) / 16), 80]);
for (const [name, ext] of Object.entries(photos))
  for (const w of [480, 800, 1200])
    jobs.push([`image-originals/${name}.${ext}`, `public/images/outlets/${name}-${w}.webp`, w, w / 2, 72]);

for (const [src, out, width, height, quality] of jobs) {
  const { size } = await sharp(src).resize(width, height, { fit: "cover" }).webp({ quality, effort: 6 }).toFile(out);
  console.log(out, Math.round(size / 1024) + " KB");
}
