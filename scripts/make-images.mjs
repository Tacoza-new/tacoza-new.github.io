// Makes the responsive image sizes in public/images from image-originals,
// each as AVIF (smaller) and WebP (for older browsers).
// Run: node scripts/make-images.mjs            (everything)
//      node scripts/make-images.mjs menu bakery (only these)
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const app = ["order", "tables", "payment", "orders", "menu"];
const photos = { fine_dine: "jpg", food_courts: "jpg", cloud_kitchen: "png", large_chain: "png", bakery: "jpg" };
await mkdir("public/images/app", { recursive: true });
await mkdir("public/images/outlets", { recursive: true });

const jobs = [];
for (const name of app)
  for (const w of [480, 800, 1000, 1200, 1440, 1920])
    jobs.push([`image-originals/app/${name}.png`, `public/images/app/${name}-${w}`, w, Math.round((w * 10) / 16), 80, 55]);
for (const [name, ext] of Object.entries(photos))
  for (const w of [480, 800, 1000, 1200])
    jobs.push([`image-originals/${name}.${ext}`, `public/images/outlets/${name}-${w}`, w, w / 2, 72, 48]);

const only = process.argv.slice(2);
const queue = jobs.filter(([, out]) => !only.length || only.some((name) => out.includes(`/${name}-`)));

const work = async () => {
  for (let job; (job = queue.shift()); ) {
    const [src, out, width, height, webp, avif] = job;
    const image = sharp(src).resize(width, height, { fit: "cover" });
    const a = await image.clone().avif({ quality: avif, effort: 5 }).toFile(`${out}.avif`);
    const w = await image.clone().webp({ quality: webp, effort: 6 }).toFile(`${out}.webp`);
    console.log(out, `avif ${Math.round(a.size / 1024)} KB, webp ${Math.round(w.size / 1024)} KB`);
  }
};
await Promise.all([work(), work(), work()]);
