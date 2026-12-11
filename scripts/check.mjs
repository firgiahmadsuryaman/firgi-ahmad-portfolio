import { access, readFile } from 'node:fs/promises';

const requiredFiles = [
  'index.html',
  'vercel.json',
  'PUSH_TO_GITHUB.md',
  'DEPLOY_TO_VERCEL.md',
  'Asset/dist/app.js',
  'Asset/dist/app.css',
  'Asset/dist/locale.js',
  'Asset/img/firgi-portrait.webp',
  'Asset/img/projects/motoledger-overview.webp',
  'Asset/img/projects/motoledger-analytics.webp',
  'Asset/img/projects/motoledger-management.webp',
  'Asset/img/projects/wealthpilot-market-monitor.webp',
  'Asset/img/projects/attendance-admin.webp',
  'Asset/img/projects/attendance-login.webp',
  'Asset/img/projects/attendance-programs.webp',
  'Asset/img/projects/wisataku-home.webp',
  'Asset/img/projects/wisataku-explore.webp',
  'Asset/img/projects/wisataku-analytics.webp',
  'src/app.jsx',
  'src/styles.css',
  'src/data/projects.json',
  'buat-cv-gratis/index.html',
  'buat-cv-gratis/cv-builder.css',
  'buat-cv-gratis/cv-builder.js',
];

for (const file of requiredFiles) {
  try {
    await access(file);
    console.log(`OK  ${file}`);
  } catch {
    console.error(`MISSING  ${file}`);
    process.exitCode = 1;
  }
}

const html = await readFile('index.html', 'utf8');
for (const token of [
  'FIRGI AHMAD SURYAMAN',
  'firgi-portrait.webp',
  './Asset/dist/locale.js',
]) {
  if (!html.includes(token)) {
    console.error(`Missing HTML metadata or asset reference: ${token}`);
    process.exitCode = 1;
  }
}

const app = await readFile('src/app.jsx', 'utf8');
for (const token of [
  'Firgi Ahmad Suryaman',
  'Universitas Teknokrat Indonesia',
  'https://www.instagram.com/_firgiahmad',
  'FROM IDEA.',
  'TO PRODUCT.',
  'comparisonStyle',
  '--idea-center',
  '--product-center',
]) {
  if (!app.includes(token)) {
    console.error(`Missing portfolio content: ${token}`);
    process.exitCode = 1;
  }
}


const preview = await readFile('Asset/dist/app.js', 'utf8');
for (const token of ['function updateComparison(value)', '--idea-center', '--product-center', 'comparison-ratio']) {
  if (!preview.includes(token)) {
    console.error(`Missing interactive comparison behaviour in static preview: ${token}`);
    process.exitCode = 1;
  }
}

const vercel = JSON.parse(await readFile('vercel.json', 'utf8'));
if (vercel.framework !== null || vercel.outputDirectory !== '.') {
  console.error('Vercel must deploy the project root as a static site.');
  process.exitCode = 1;
}

const locale = await readFile('Asset/dist/locale.js', 'utf8');
if (!locale.includes('observer.observe(root, { childList: true, subtree: true })')) {
  console.error('The language observer must not watch its own text/attribute translations.');
  process.exitCode = 1;
}
for (const token of ['firgi-language', 'Pariwisata', 'Mahasiswa Program Studi Informatika']) {
  if (!locale.includes(token)) {
    console.error(`Missing bilingual setting/content: ${token}`);
    process.exitCode = 1;
  }
}

const projects = JSON.parse(await readFile('src/data/projects.json', 'utf8'));
const projectNames = new Set(projects.map(project => project.title));
for (const expected of ['MotoLedger', 'WealthPilot', 'Attendance UTI', 'WisataKu']) {
  if (!projectNames.has(expected)) {
    console.error(`Missing featured project: ${expected}`);
    process.exitCode = 1;
  }
}
if (projectNames.has('BABGILS AI')) {
  console.error('The retired BABGILS AI project is still listed.');
  process.exitCode = 1;
}
for (const project of projects) {
  if (!project.image || !project.gallery?.length || !project.url) {
    console.error(`Incomplete project card: ${project.title}`);
    process.exitCode = 1;
  }
}


const cvHtml = await readFile('buat-cv-gratis/index.html', 'utf8');
for (const token of [
  'Buat CV profesional.',
  'https://www.firgiahmad.web.id/buat-cv-gratis/',
  'FAQPage',
  'Tidak perlu akun',
  'tidak ada proses unggah CV ke server',
]) {
  if (!cvHtml.includes(token)) {
    console.error('Missing free CV builder page content: ' + token);
    process.exitCode = 1;
  }
}

const cvScript = await readFile('buat-cv-gratis/cv-builder.js', 'utf8');
try {
  new Function(cvScript);
} catch (error) {
  console.error('CV builder JavaScript has a syntax error: ' + error.message);
  process.exitCode = 1;
}

const sitemap = await readFile('sitemap.xml', 'utf8');
if (!sitemap.includes('https://www.firgiahmad.web.id/buat-cv-gratis/')) {
  console.error('The free CV builder URL is missing from sitemap.xml.');
  process.exitCode = 1;
}

if (!process.exitCode) console.log('Portfolio checks passed.');
