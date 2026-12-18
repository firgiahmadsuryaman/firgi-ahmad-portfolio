import { access, readFile } from "node:fs/promises";

const requiredFiles = [
  "tools/index.html",
  "tools/assets/tools.css",
  "tools/assets/converter.js",
  "tools/pdf-to-jpg/index.html",
  "tools/jpg-to-pdf/index.html",
  "alat/index.html",
  "alat/pdf-ke-jpg/index.html",
  "alat/jpg-ke-pdf/index.html"
];

for (const file of requiredFiles) {
  try { await access(file); }
  catch { console.error("Missing Firgi Tools file: " + file); process.exitCode = 1; }
}

const pages = await Promise.all(requiredFiles.filter(path => path.endsWith(".html")).map(path => readFile(path, "utf8")));
for (const [index, html] of pages.entries()) {
  for (const token of ['<title>', 'name="description"', 'rel="canonical"', 'application/ld+json', 'hreflang=', 'name="robots"']) {
    if (!html.includes(token)) {
      console.error("Missing SEO element " + token + " in Firgi Tools HTML page " + index + ".");
      process.exitCode = 1;
    }
  }
}

const enLanding = await readFile("tools/index.html", "utf8");
const idLanding = await readFile("alat/index.html", "utf8");
const toolNames = [
  ["PDF to JPG", "PDF to PowerPoint", "PDF to Excel", "Word to PDF", "PowerPoint to PDF", "Excel to PDF", "JPG to PDF"],
  ["PDF ke JPG", "PDF ke PowerPoint", "PDF ke Excel", "Word ke PDF", "PowerPoint ke PDF", "Excel ke PDF", "JPG ke PDF"]
];
for (const name of toolNames[0]) {
  if (!enLanding.includes(name)) {
    console.error("Missing planned English tool: " + name);
    process.exitCode = 1;
  }
}
for (const name of toolNames[1]) {
  if (!idLanding.includes(name)) {
    console.error("Missing planned Indonesian tool: " + name);
    process.exitCode = 1;
  }
}

const converter = await readFile("tools/assets/converter.js", "utf8");
const converterPages = [
  ["tools/pdf-to-jpg/index.html", "Cancel selection", "Download ZIP"],
  ["tools/jpg-to-pdf/index.html", "Cancel selection", "Download PDF"],
  ["alat/pdf-ke-jpg/index.html", "Batal pilihan", "Unduh ZIP"],
  ["alat/jpg-ke-pdf/index.html", "Batal pilihan", "Unduh PDF"]
];
for (const [file, cancelLabel, downloadLabel] of converterPages) {
  const html = await readFile(file, "utf8");
  for (const token of [
    'id="clearButton"',
    'id="downloadButton"',
    cancelLabel,
    downloadLabel,
    'id="processButton"'
  ]) {
    if (!html.includes(token)) {
      console.error("Missing manual file selection/download control in " + file + ": " + token);
      process.exitCode = 1;
    }
  }
  if (!html.includes('id="downloadButton" type="button" hidden')) {
    console.error("Download must remain hidden until conversion completes in " + file + ".");
    process.exitCode = 1;
  }
}
try { new Function(converter); }
catch (error) {
  console.error("Converter JavaScript syntax error: " + error.message);
  process.exitCode = 1;
}
for (const token of [
  "pdfjs-dist@6.5.438",
  "jszip@3.10.1",
  "pdf-lib@1.17.1",
  "getDocument",
  "loadingTask.destroy()",
  "page.render",
  "embedJpg",
  "function hasJpegSignature(bytes)",
  "async function rasterizeJpeg(file)",
  "async function prepareJpegForPdf(file)",
  "pdf.embedJpg(prepared.bytes)",
  "canvas.toBlob",
  "0xff",
  "refreshControls",
  "input.disabled = busy || hasSelection",
  "clearPendingDownload",
  "prepareDownload",
  'downloadButton?.addEventListener("click"',
  "download started successfully",
  "Unduhan ",
  "selectedFiles = [];",
  'fileName.textContent = isIndonesian ? "Belum ada file dipilih" : "No file selected"',
  "Cancel selection",
  "Batal pilihan",
  "30 * 1024 * 1024",
  "60 * 1024 * 1024",
  "conversion_succeeded",
  "conversion_failed"
]) {
  if (!converter.includes(token)) {
    console.error("Missing converter functionality or guardrail: " + token);
    process.exitCode = 1;
  }
}
if (/fetch\s*\(/.test(converter)) {
  console.error("The converter must not upload or transmit selected document files.");
  process.exitCode = 1;
}
if (converter.includes("pdf.destroy()")) {
  console.error("PDF.js 6 does not expose PDFDocumentProxy.destroy(); clean up the loadingTask instead.");
  process.exitCode = 1;
}
if (/triggerDownload\((?:archive|output),/.test(converter)) {
  console.error("Conversions must prepare a result first and wait for an explicit user download click.");
  process.exitCode = 1;
}
const downloadHandlerStart = converter.indexOf('downloadButton?.addEventListener("click"');
const downloadHandlerEnd = converter.indexOf('  });\\n  clearPendingDownload();', downloadHandlerStart);
const downloadHandler = converter.slice(downloadHandlerStart, downloadHandlerEnd);
if (downloadHandlerStart < 0 ||
    !downloadHandler.includes("triggerDownload(pendingDownload.blob, pendingDownload.name)") ||
    !downloadHandler.includes("selectedFiles = [];") ||
    !downloadHandler.includes("fileName.textContent") ||
    !downloadHandler.includes("refreshControls()") ||
    !downloadHandler.includes('"success"')) {
  console.error("A successful download click must confirm the download and reset the converter for the next file.");
  process.exitCode = 1;
}
if (converter.includes("remove.addEventListener")) {
  console.error("Selected batches must be replaced only through the explicit Cancel selection action.");
  process.exitCode = 1;
}

const sitemap = await readFile("sitemap.xml", "utf8");
for (const route of [
  "/tools/",
  "/tools/pdf-to-jpg/",
  "/tools/jpg-to-pdf/",
  "/alat/",
  "/alat/pdf-ke-jpg/",
  "/alat/jpg-ke-pdf/"
]) {
  if (!sitemap.includes("https://www.firgiahmad.web.id" + route)) {
    console.error("Missing live URL in sitemap: " + route);
    process.exitCode = 1;
  }
}
for (const notLive of ["/tools/pdf-to-word/", "/tools/pdf-to-powerpoint/", "/tools/pdf-to-excel/", "/tools/word-to-pdf/", "/tools/powerpoint-to-pdf/", "/tools/excel-to-pdf/"]) {
  if (sitemap.includes(notLive)) {
    console.error("A planned converter must not be indexed before it is functional: " + notLive);
    process.exitCode = 1;
  }
}

const app = await readFile("src/app.jsx", "utf8");
const locale = await readFile("Asset/dist/locale.js", "utf8");
const rootHtml = await readFile("index.html", "utf8");
const packageJson = JSON.parse(await readFile("package.json", "utf8"));
const navProjectsIndex = app.indexOf("['portfolio', 'Projects']");
const navToolsIndex = app.indexOf("['tools', 'Tools']");
const navCvIndex = app.indexOf("['cv-tool', 'Free CV Builder']");
if (navProjectsIndex < 0 || navToolsIndex < 0 || navCvIndex < 0 || !(navProjectsIndex < navToolsIndex && navToolsIndex < navCvIndex)) {
  console.error("Homepage navigation must follow Projects, Tools, then Free CV Builder.");
  process.exitCode = 1;
}
if (app.includes('className="language-toggle"') || app.includes("const toggleLanguage")) {
  console.error("The EN/ID switcher must remain owned by the existing locale.js layer.");
  process.exitCode = 1;
}
try { new Function(locale); }
catch (error) {
  console.error("Locale JavaScript syntax error: " + error.message);
  process.exitCode = 1;
}
if (!locale.includes("button.addEventListener('click'") || !locale.includes("button.className = 'language-toggle'")) {
  console.error("The original locale layer must create and wire the EN/ID switcher.");
  process.exitCode = 1;
}
for (const [index, html] of pages.entries()) {
  if (!html.includes('src="/Asset/img/fa-monogram.svg"')) {
    console.error("Firgi Tools page " + index + " must use the portfolio FA monogram.");
    process.exitCode = 1;
  }
}
for (const [file, token] of [
  ["src/app.jsx", "['tools', 'Tools']"],
  ["src/app.jsx", "'/tools/'"],
  ["Asset/dist/locale.js", "'Tools': 'Alat'"],
  ["Asset/dist/locale.js", "'/tools/': '/alat/'"],
  ["index.html", 'href="/alat/"'],
]) {
  const content = file === "src/app.jsx" ? app : file === "Asset/dist/locale.js" ? locale : rootHtml;
  if (!content.includes(token)) {
    console.error("Missing portfolio integration in " + file + ": " + token);
    process.exitCode = 1;
  }
}
if (packageJson.scripts.check !== "node scripts/check.mjs && node scripts/check-tools.mjs") {
  console.error("The npm check script must include Firgi Tools checks.");
  process.exitCode = 1;
}


const portfolioCss = await readFile("src/styles.css", "utf8");
const toolCardsHtml = [enLanding, idLanding].join("\n");
if (portfolioCss.includes(".desktop-nav{display:none}.menu-toggle{display:inline-flex}")) {
  console.error("Firgi Tools styles must not override the original portfolio navigation breakpoint.");
  process.exitCode = 1;
}
for (const token of [
  "function ToolsPromo()",
  '<section id="tools" className="tools-promo section-wrap"',
  "<ToolsPromo/>",
  "PDF TO POWERPOINT",
  "POWERPOINT TO PDF",
  "tools-promo-card"
]) {
  if (!app.includes(token)) {
    console.error("Missing homepage Tools showcase integration: " + token);
    process.exitCode = 1;
  }
}
for (const token of [
  "tools-promo-grid",
  "tools-promo-card",
  "tools-format-flow",
  "@media(max-width:1100px)"
]) {
  if (!portfolioCss.includes(token)) {
    console.error("Missing responsive Tools showcase styling: " + token);
    process.exitCode = 1;
  }
}
for (const token of [
  "'PDF TO JPG': 'PDF KE JPG'",
  "'JPG TO PDF': 'JPG KE PDF'",
  "'AVAILABLE NOW': 'SUDAH TERSEDIA'",
  "'IN DEVELOPMENT': 'SEDANG DIKEMBANGKAN'",
  "'/tools/pdf-to-jpg/': '/alat/pdf-ke-jpg/'",
  "'/tools/jpg-to-pdf/': '/alat/jpg-ke-pdf/'"
]) {
  if (!locale.includes(token)) {
    console.error("Missing bilingual Tools synchronization: " + token);
    process.exitCode = 1;
  }
}
for (const extension of ["pdf", "jpg", "docx", "pptx", "xlsx"]) {
  if (!toolCardsHtml.includes("format-" + extension)) {
    console.error("Missing professional format icon for " + extension.toUpperCase());
    process.exitCode = 1;
  }
}
const svgIconCount = (html) => (html.match(/class="conversion-mark"/g) || []).length;
if (svgIconCount(enLanding) !== 8 || svgIconCount(idLanding) !== 8) {
  console.error("Every converter card must have its own format-to-format SVG icon.");
  process.exitCode = 1;
}

if (process.exitCode) process.exit(process.exitCode);
console.log("Firgi Tools checks passed: SEO pages, bilingual routes, browser converters, sitemap and portfolio integration.");
