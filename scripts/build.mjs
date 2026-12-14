import { build } from 'esbuild';
import sharp from 'sharp';

// Build the certificate sprite from the tracked per-certificate source previews.
// This keeps the HD gallery asset reproducible in CI and Vercel deployments.
const certificateSpritePath = 'Asset/img/certifications-hd-grid.webp';
const certificateTiles = await Promise.all(Array.from({ length: 13 }, async (_, index) => {
  const source = `Asset/img/certifications/${String(index).padStart(2, '0')}.webp`;
  const input = await sharp(source)
    .resize(600, 414, { fit: 'fill', kernel: 'lanczos3' })
    .webp({ quality: 82, effort: 6 })
    .toBuffer();
  return { input, left: (index % 4) * 600, top: Math.floor(index / 4) * 414 };
}));
await sharp({
  create: { width: 2400, height: 1656, channels: 3, background: '#ffffff' }
})
  .composite(certificateTiles)
  .webp({ quality: 82, effort: 6 })
  .toFile(certificateSpritePath);

// Generate Google-compatible raster favicons from the single-source FA SVG mark.
const faviconSource = 'Asset/img/favicon.svg';
await Promise.all([
  sharp(faviconSource).resize(96, 96).png().toFile('Asset/img/favicon-96.png'),
  sharp(faviconSource).resize(180, 180).png().toFile('Asset/img/apple-touch-icon.png')
]);

await build({ entryPoints: ['src/app.jsx'], bundle: true, minify: true, sourcemap: true, outfile: 'Asset/dist/app.js', loader: { '.jsx': 'jsx' }, jsx: 'automatic', target: ['es2020'], define: { 'process.env.NODE_ENV': '"production"' } });
console.log('Portfolio built: raster favicons + index.html + Asset/dist/app.js + Asset/dist/app.css');
