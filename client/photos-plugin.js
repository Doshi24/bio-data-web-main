// Reads every photo in public/photos, makes small web copies in public/_photos,
// and works out each photo's main colour for the website theme.
import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ID = 'virtual:photos';
const RESOLVED = '\0' + ID;
const FOLDERS = ['hero', 'me', 'reel'];
const IMAGE = /\.(jpe?g|png|webp|avif)$/i;

// The strongest real colour in the photo (greys, black and white are ignored).
async function mainColour(input) {
  const { data } = await sharp(input).resize(48, 48, { fit: 'cover' }).removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
  const buckets = Array.from({ length: 24 }, () => ({ weight: 0, hue: 0, sat: 0 }));

  for (let i = 0; i < data.length; i += 3) {
    const [r, g, b] = [data[i] / 255, data[i + 1] / 255, data[i + 2] / 255];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const chroma = max - min;
    const light = (max + min) / 2;
    if (chroma < 0.12 || light < 0.12 || light > 0.9) continue;

    let hue = max === r ? ((g - b) / chroma) % 6 : max === g ? (b - r) / chroma + 2 : (r - g) / chroma + 4;
    hue = (hue * 60 + 360) % 360;
    const sat = chroma / (1 - Math.abs(2 * light - 1));
    const bucket = buckets[Math.floor(hue / 15) % 24];
    bucket.weight += chroma;
    bucket.hue += hue * chroma;
    bucket.sat += sat * chroma;
  }

  const best = buckets.reduce((a, b) => (b.weight > a.weight ? b : a));
  if (!best.weight) return { hue: 342, sat: 60 };
  return { hue: Math.round(best.hue / best.weight), sat: Math.round((best.sat / best.weight) * 100) };
}

// Browns and olives look muddy as a background, so move them to a richer shade nearby.
function richer({ hue }) {
  if (hue >= 12 && hue < 55) return { hue: 345, sat: 62 }; // warm photos: maroon
  if (hue >= 55 && hue < 180) return { hue: 162, sat: 58 }; // greenery: emerald
  if (hue >= 180 && hue < 255) return { hue: 222, sat: 58 }; // sky: royal blue
  return { hue, sat: 58 };
}

async function build(root) {
  const source = path.join(root, 'public', 'photos');
  const output = path.join(root, 'public', '_photos');
  await fs.mkdir(output, { recursive: true });

  const result = {};
  const keep = new Set();

  for (const folder of FOLDERS) {
    const dir = path.join(source, folder);
    const names = (await fs.readdir(dir).catch(() => [])).sort();
    result[folder] = [];

    for (const name of names) {
      if (!IMAGE.test(name)) {
        if (!name.startsWith('.')) console.warn(`[photos] skipped ${folder}/${name}: use jpg, png or webp`);
        continue;
      }
      try {
        const input = await fs.readFile(path.join(dir, name));
        const id = createHash('sha1').update(input).digest('hex').slice(0, 12);
        const files = {};
        for (const width of [480, 1200]) {
          const file = `${id}-${width}.webp`;
          files[width] = file;
          keep.add(file);
          const target = path.join(output, file);
          if (!(await fs.stat(target).catch(() => null))) {
            await sharp(input).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(target);
          }
        }
        const colour = await mainColour(input);
        // Optional: end a file name with ~number (0-359) to choose its colour, e.g. beach~210.jpg
        const chosen = name.match(/~(\d{1,3})\.\w+$/);
        if (!chosen) Object.assign(colour, richer(colour));
        if (chosen) Object.assign(colour, { hue: Number(chosen[1]) % 360, sat: 55 });
        result[folder].push({ id, small: files[480], large: files[1200], ...colour });
      } catch (error) {
        console.warn(`[photos] could not read ${folder}/${name}: ${error.message}`);
      }
    }
  }

  for (const file of await fs.readdir(output)) {
    if (!keep.has(file)) await fs.rm(path.join(output, file));
  }
  return result;
}

export default function photosPlugin() {
  let config;
  return {
    name: 'photos',
    configResolved(value) {
      config = value;
    },
    resolveId(id) {
      return id === ID ? RESOLVED : null;
    },
    async load(id) {
      if (id !== RESOLVED) return null;
      const data = await build(config.root);
      for (const list of Object.values(data)) {
        for (const photo of list) {
          photo.small = `${config.base}_photos/${photo.small}`;
          photo.large = `${config.base}_photos/${photo.large}`;
        }
      }
      return `export default ${JSON.stringify(data)};`;
    },
    // While "npm run dev" is running, pick up added and removed photos.
    configureServer(server) {
      const source = path.join(server.config.root, 'public', 'photos');
      const refresh = (file) => {
        if (!file.startsWith(source)) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', refresh).on('unlink', refresh).on('change', refresh);
    },
  };
}
