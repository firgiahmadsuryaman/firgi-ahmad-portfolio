import { readFile, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';
import sharp from 'sharp';

// Repair the certification sprite's stale RIFF/VP8 length fields before optimization.
// The tracked image is short by exactly 11 bytes while both headers still declare
// the previous length. Keep this narrowly scoped so unexpected corruption fails loudly.
const certificationSpritePath = 'Asset/img/certifications-grid.webp';
const certificationSpriteBytes = await readFile(certificationSpritePath);
if (
  certificationSpriteBytes.toString('ascii', 0, 4) === 'RIFF' &&
  certificationSpriteBytes.toString('ascii', 8, 12) === 'WEBP' &&
  certificationSpriteBytes.toString('ascii', 12, 16) === 'VP8 '
) {
  const declaredRiffLength = certificationSpriteBytes.readUInt32LE(4);
  const declaredChunkLength = certificationSpriteBytes.readUInt32LE(16);
  const actualRiffLength = certificationSpriteBytes.length - 8;
  const actualChunkLength = certificationSpriteBytes.length - 20;
  const riffOverhang = declaredRiffLength - actualRiffLength;
  const chunkOverhang = declaredChunkLength - actualChunkLength;

  if (riffOverhang !== 0 || chunkOverhang !== 0) {
    if (riffOverhang !== 11 || chunkOverhang !== 11) {
      throw new Error(
        `Unexpected certification WebP length mismatch (RIFF: ${riffOverhang}, VP8: ${chunkOverhang}).`
      );
    }

    certificationSpriteBytes.writeUInt32LE(actualRiffLength, 4);
    certificationSpriteBytes.writeUInt32LE(actualChunkLength, 16);
    await writeFile(certificationSpritePath, certificationSpriteBytes);
    console.log('Repaired certification WebP length headers.');
  }
}

// Generate Google-compatible raster favicons from the single-source FA SVG mark.
const faviconSource = 'Asset/img/favicon.svg';
await Promise.all([
  sharp(faviconSource).resize(96, 96).png().toFile('Asset/img/favicon-96.png'),
  sharp(faviconSource).resize(180, 180).png().toFile('Asset/img/apple-touch-icon.png')
]);

await build({ entryPoints: ['src/app.jsx'], bundle: true, minify: true, sourcemap: true, outfile: 'Asset/dist/app.js', loader: { '.jsx': 'jsx' }, jsx: 'automatic', target: ['es2020'], define: { 'process.env.NODE_ENV': '"production"' } });
console.log('Portfolio built: raster favicons + index.html + Asset/dist/app.js + Asset/dist/app.css');
