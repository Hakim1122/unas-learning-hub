import { cpSync, copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const nodeModules = resolve(root, "node_modules");
const destinations = [resolve(root, "vendor"), resolve(root, "www/vendor")];

function copy(source, relativeTarget) {
  const from = resolve(nodeModules, source);
  if (!existsSync(from)) throw new Error(`Aset dependensi tidak ditemukan: ${source}. Jalankan npm install terlebih dahulu.`);
  for (const destination of destinations) {
    const target = resolve(destination, relativeTarget);
    mkdirSync(dirname(target), { recursive: true });
    cpSync(from, target, { recursive: true, force: true });
  }
}

for (const destination of destinations) {
  mkdirSync(destination, { recursive: true });
  for (const folder of ["tesseract", "tesseract-core", "tessdata", "pdfjs", "licenses"]) {
    mkdirSync(resolve(destination, folder), { recursive: true });
  }
}

// Bundle the Capacitor plugin bridge for the app's static (no-bundler) frontend.
copy("@capacitor/core/dist", "capacitor-core");
const pluginEntry = resolve(root, "packages/capacitor-local-ai/src/index.js");
if (!existsSync(pluginEntry)) throw new Error("Entry plugin AI lokal tidak ditemukan.");
const pluginBridge = readFileSync(pluginEntry, "utf8")
  .replace("from '@capacitor/core'", "from './capacitor-core/index.js'")
  .replace("export const LocalAi = registerPlugin('LocalAi');", "const LocalAi = registerPlugin('LocalAi');\\nwindow.AIBelajarLocalAIPlugin = { LocalAi };\\nexport { LocalAi };");
for (const destination of destinations) writeFileSync(resolve(destination, "local-ai-plugin.mjs"), pluginBridge);

copy("tesseract.js/dist/tesseract.esm.min.js", "tesseract/tesseract.esm.min.js");
copy("tesseract.js/dist/tesseract.min.js", "tesseract/tesseract.min.js");
copy("tesseract.js/dist/worker.min.js", "tesseract/worker.min.js");
copy("tesseract.js-core", "tesseract-core");
copy("@tesseract.js-data/ind/4.0.0_best_int/ind.traineddata.gz", "tessdata/ind.traineddata.gz");
copy("@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz", "tessdata/eng.traineddata.gz");
copy("pdfjs-dist/build/pdf.mjs", "pdfjs/pdf.mjs");
copy("pdfjs-dist/build/pdf.worker.mjs", "pdfjs/pdf.worker.mjs");
copy("pdfjs-dist/cmaps", "pdfjs/cmaps");
copy("pdfjs-dist/standard_fonts", "pdfjs/standard_fonts");

const licenseFiles = [
  ["pdfjs-dist/LICENSE", "PDFjs-LICENSE"],
  ["tesseract.js/LICENSE", "Tesseract-JS-LICENSE"],
  ["tesseract.js-core/LICENSE", "Tesseract-Core-LICENSE"]
];
for (const [source, targetName] of licenseFiles) {
  const from = resolve(nodeModules, source);
  if (existsSync(from)) {
    for (const destination of destinations) copyFileSync(from, resolve(destination, "licenses", targetName));
  }
}
const dataLicense = resolve(root, "docs/licenses/MIT.txt");
if (existsSync(dataLicense)) {
  for (const destination of destinations) {
    copyFileSync(dataLicense, resolve(destination, "licenses/Indonesian-Traineddata-LICENSE"));
    copyFileSync(dataLicense, resolve(destination, "licenses/English-Traineddata-LICENSE"));
  }
}
console.log("Aset PDF.js dan OCR lokal siap untuk desktop (vendor/) dan Android (www/vendor/).");
