import { access, readFile } from 'node:fs/promises';
import sharp from 'sharp';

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
  'src/data/certifications.json',
  'Asset/img/certifications/12.webp',
  'Asset/img/certifications/11.webp',
  'Asset/img/certifications/10.webp',
  'Asset/img/certifications/09.webp',
  'Asset/img/certifications/08.webp',
  'Asset/img/certifications/07.webp',
  'Asset/img/certifications/06.webp',
  'Asset/img/certifications/05.webp',
  'Asset/img/certifications/04.webp',
  'Asset/img/certifications/03.webp',
  'Asset/img/certifications/02.webp',
  'Asset/img/certifications/01.webp',
  'Asset/img/certifications/00.webp',
  'buat-cv-gratis/index.html',
  'buat-cv-gratis/cv-builder.css',
  'buat-cv-gratis/cv-builder.js',
  'api/translate.js',
  'CV_TRANSLATION_SETUP.md',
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
  'Firgi Ahmad Suryaman',
  'firgi-portrait.webp',
  '/Asset/dist/locale.js',
]) {
  if (!html.includes(token)) {
    console.error(`Missing HTML metadata or asset reference: ${token}`);
    process.exitCode = 1;
  }
}

const app = await readFile('src/app.jsx', 'utf8');
for (const token of [
  'CREATE YOUR CV ONLINE',
  'Create a professional CV for free',
  'FREE CV BUILDER / OPEN TO EVERYONE',
  '/buat-cv-gratis/',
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
for (const token of ['type="range"', 'onChange={e => setCut(Number(e.target.value))}', 'value={cut}']) {
  if (!app.includes(token)) {
    console.error(`Missing interactive idea/product comparison control: ${token}`);
    process.exitCode = 1;
  }
}

const preview = await readFile('Asset/dist/app.js', 'utf8');
for (const token of ['--idea-center', '--product-center', 'DRAG TO COMPARE']) {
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
for (const token of ['firgi-language', 'Pariwisata', 'Mahasiswa Program Studi Informatika', 'BUAT CV GRATIS ONLINE', 'contoh CV fresh graduate', 'satu halaman yang sama']) {
  if (!locale.includes(token)) {
    console.error(`Missing bilingual setting/content: ${token}`);
    process.exitCode = 1;
  }
}

for (const token of ["function Certifications()", "['certifications', 'Certifications']", "<Certifications/>", "VIEW & VERIFY", "certifications-grid.webp?v=20261214", "certification-preview-image", "onError={() => setFailed(true)}"]) {
  if (!app.includes(token)) {
    console.error('Missing certification section behaviour: ' + token);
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


const certifications = JSON.parse(await readFile('src/data/certifications.json', 'utf8'));
if (certifications.length !== 13) {
  console.error(`Expected 13 public credentials, found ${certifications.length}.`);
  process.exitCode = 1;
}
const credentialTitles = new Set();
const credentialPreviewIndexes = new Set();
const trustedCredentialHosts = new Set(['cognitiveclass.ai', 'www.life-global.org', 'www.kaggle.com', 'www.credly.com']);
for (const credential of certifications) {
  let validUrl = false;
  try {
    const url = new URL(credential.url);
    validUrl = url.protocol === 'https:' && trustedCredentialHosts.has(url.hostname);
  } catch {}
  if (!credential.title || !credential.platform || !credential.category || !credential.type || !Number.isInteger(credential.previewIndex) || credential.previewIndex < 0 || credential.previewIndex > 12 || !validUrl || credentialTitles.has(credential.title)) {
    console.error('Invalid or duplicate public credential entry: ' + credential.title);
    process.exitCode = 1;
  }
  credentialTitles.add(credential.title);
  if (credentialPreviewIndexes.has(credential.previewIndex)) {
    console.error('Duplicate certificate preview index: ' + credential.previewIndex);
    process.exitCode = 1;
  }
  credentialPreviewIndexes.add(credential.previewIndex);
}

const certificationPreviewDirectory = 'Asset/img/certifications';
for (const credential of certifications) {
  const previewPath = `${certificationPreviewDirectory}/${String(credential.previewIndex).padStart(2, '0')}.webp`;
  const preview = await sharp(previewPath).metadata();
  if (preview.width !== 450 || preview.height !== 310) {
    console.error(`Certificate preview must be 450×310: ${credential.title} (${preview.width}×${preview.height}).`);
    process.exitCode = 1;
  }
  const stats = await sharp(previewPath).stats();
  if (!stats.channels.slice(0, 3).some(channel => channel.stdev > 2)) {
    console.error(`Certificate preview is blank: ${credential.title} (index ${credential.previewIndex}).`);
    process.exitCode = 1;
  }
}


const cvHtml = await readFile('buat-cv-gratis/index.html', 'utf8');
for (const token of [
  'Buat CV profesional.',
  'https://www.firgiahmad.web.id/buat-cv-gratis/',
  'FAQPage',
  'Gratis tanpa registrasi',
  'Website tidak menyimpan CV di server',
  'Google Cloud Translation',
  'data-ui-language="id"',
  'data-ui-language="en"',
  'id="translation-review"',
  'id="translation-review-list"',
]) {
  if (!cvHtml.includes(token)) {
    console.error('Missing single-page CV builder content: ' + token);
    process.exitCode = 1;
  }
}
if (!cvHtml.includes('canonical" href="https://www.firgiahmad.web.id/buat-cv-gratis/"') ||
    !cvHtml.includes('hreflang="en"') ||
    !cvHtml.includes('https://www.firgiahmad.web.id/en/free-cv-builder/')) {
  console.error('The Indonesian CV Builder must declare its English alternate and keep its own canonical URL.');
  process.exitCode = 1;
}

const cvScript = await readFile('buat-cv-gratis/cv-builder.js', 'utf8');
try {
  new Function(cvScript);
} catch (error) {
  console.error('CV builder JavaScript has a syntax error: ' + error.message);
  process.exitCode = 1;
}
for (const token of [
  'function setInterfaceLanguage(language)',
  'function sampleForLanguage(which, language)',
  'SAMPLE_GRADUATE_EN',
  'SAMPLE_PROFESSIONAL_EN',
  'applyStaticCopy()',
  'cvData.demoType',
  'requestedSignature !== translationSignature()',
  'function renderTranslationReview()',
  'download.disabled = needed && !ready',
]) {
  if (!cvScript.includes(token)) {
    console.error('Missing bilingual language-switch or CV-builder behaviour: ' + token);
    process.exitCode = 1;
  }
}

const sitemap = await readFile('sitemap.xml', 'utf8');
if (!sitemap.includes('https://www.firgiahmad.web.id/buat-cv-gratis/')) {
  console.error('The single CV builder URL is missing from sitemap.xml.');
  process.exitCode = 1;
}
if (sitemap.includes('<loc>https://www.firgiahmad.web.id/free-cv-builder/</loc>')) {
  console.error('The retired English CV builder URL must not appear in sitemap.xml.');
  process.exitCode = 1;
}

const vercelRedirectConfig = JSON.parse(await readFile('vercel.json', 'utf8'));
if (!Array.isArray(vercelRedirectConfig.redirects) || !vercelRedirectConfig.redirects.some((rule) =>
  rule.source === '/free-cv-builder/:path*' && rule.destination === '/buat-cv-gratis/' && rule.permanent === true
)) {
  console.error('The retired English CV builder URL must permanently redirect to the single CV builder page.');
  process.exitCode = 1;
}
const translateApi = await readFile('api/translate.js', 'utf8');
try {
  new Function('module', 'process', 'fetch', 'setTimeout', 'clearTimeout', translateApi);
} catch (error) {
  console.error('Translation API JavaScript has a syntax error: ' + error.message);
  process.exitCode = 1;
}

for (const token of [
  'function renderTranslationReview()',
  'data-translation-id',
  'requestedSignature !== translationSignature()',
  'download.disabled = needed && !ready',
  'translateBeforeDownload',
]) {
  if (!cvScript.includes(token)) {
    console.error('Missing translated CV review or stale-response protection: ' + token);
    process.exitCode = 1;
  }
}

const translationSetup = await readFile('CV_TRANSLATION_SETUP.md', 'utf8');
if (!translationSetup.includes('GOOGLE_TRANSLATE_API_KEY') ||
    !translationSetup.includes('CV_TRANSLATE_ALLOWED_ORIGINS') ||
    !translationSetup.includes('Vercel')) {
  console.error('Missing Google Translation deployment instructions.');
  process.exitCode = 1;
}


const bilingualUrlPairs = [
  ['index.html', 'en/index.html', 'https://www.firgiahmad.web.id/', 'https://www.firgiahmad.web.id/en/'],
  ['artikel/index.html', 'en/articles/index.html', 'https://www.firgiahmad.web.id/artikel/', 'https://www.firgiahmad.web.id/en/articles/'],
  ['panduan/contoh-cv-mahasiswa-informatika/index.html', 'en/guides/informatics-student-cv/index.html', 'https://www.firgiahmad.web.id/panduan/contoh-cv-mahasiswa-informatika/', 'https://www.firgiahmad.web.id/en/guides/informatics-student-cv/'],
  ['buat-cv-gratis/index.html', 'en/free-cv-builder/index.html', 'https://www.firgiahmad.web.id/buat-cv-gratis/', 'https://www.firgiahmad.web.id/en/free-cv-builder/']
];
for (const [idPath, enPath, idUrl, enUrl] of bilingualUrlPairs) {
  const idHtml = await readFile(idPath, 'utf8');
  const enHtml = await readFile(enPath, 'utf8');
  if (!idHtml.includes('hreflang="en"') || !idHtml.includes(enUrl) || !idHtml.includes(idUrl)) {
    console.error('Missing Indonesian hreflang/canonical pair: ' + idPath);
    process.exitCode = 1;
  }
  if (!enHtml.includes('<html lang="en">') || !enHtml.includes('hreflang="id"') || !enHtml.includes(idUrl) || !enHtml.includes(enUrl)) {
    console.error('Missing English hreflang/canonical pair: ' + enPath);
    process.exitCode = 1;
  }
  if (!sitemap.includes('<loc>' + enUrl + '</loc>')) {
    console.error('English route missing from sitemap: ' + enUrl);
    process.exitCode = 1;
  }
}

if (!process.exitCode) console.log('Portfolio checks passed.');
