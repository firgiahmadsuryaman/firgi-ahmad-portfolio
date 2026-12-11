import { build } from 'esbuild';
import sharp from 'sharp';

// Generate Google-compatible raster favicons from the single-source FA SVG mark.
const faviconSource = 'Asset/img/favicon.svg';
await Promise.all([
  sharp(faviconSource).resize(96, 96).png().toFile('Asset/img/favicon-96.png'),
  sharp(faviconSource).resize(180, 180).png().toFile('Asset/img/apple-touch-icon.png')
]);

await build({ entryPoints: ['src/app.jsx'], bundle: true, minify: true, sourcemap: true, outfile: 'Asset/dist/app.js', loader: { '.jsx': 'jsx' }, jsx: 'automatic', target: ['es2020'], define: { 'process.env.NODE_ENV': '"production"' } });
console.log('Portfolio built: raster favicons + index.html + Asset/dist/app.js + Asset/dist/app.css');
