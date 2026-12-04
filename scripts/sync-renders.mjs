import { mkdir, readFile, unlink, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const filenames = [
  'can-black.png', 'can-vanilla.png', 'can-mocha.png', 'can-trio-hero.png',
  'glass-pour.png', 'beans-pile.png', 'bean-macro.png', 'bag-250g.png', 'pack-12.png',
];
const site = fileURLToPath(new URL('../', import.meta.url));

export async function syncRenders({
  source = join(site, '../assets/renders'),
  destination = join(site, 'public/renders'),
  manifestPath = join(site, 'src/generated/render-manifest.json'),
} = {}) {
  await mkdir(destination, { recursive: true });
  await mkdir(dirname(manifestPath), { recursive: true });
  const manifest = {};
  for (const filename of filenames) {
    const target = join(destination, filename);
    let staged = false;
    let valid = false;
    try {
      const bytes = await readFile(join(source, filename)).catch(error => {
        if (error.code !== 'ENOENT') throw error;
        staged = true;
        return readFile(target);
      });
      const image = sharp(bytes, { failOn: 'warning', limitInputPixels: 16_777_216 });
      const { format, width, height, pages } = await image.metadata();
      const [expectedWidth, expectedHeight] = filename === 'can-trio-hero.png' ? [1600, 1200] : [1024, 1024];
      if (format !== 'png' || width !== expectedWidth || height !== expectedHeight || (pages ?? 1) !== 1) {
        throw new Error(`Expected a single-frame ${expectedWidth}x${expectedHeight} PNG`);
      }
      await image.raw().toBuffer();
      valid = true;
      if (!staged) await writeFile(target, bytes);
    } catch (error) {
      if (valid) throw error;
      if (error.code !== 'ENOENT') console.warn(`Render rejected: ${filename} (${error.message})`);
    }
    if (!valid) await unlink(target).catch(error => { if (error.code !== 'ENOENT') throw error; });
    manifest[filename] = valid;
  }
  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  return manifest;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const manifest = await syncRenders();
  console.log(`Renders staged: ${Object.values(manifest).filter(Boolean).length}/${filenames.length}`);
}
