# AI BELAJAR

AI BELAJAR is a personal, Android-first learning workspace. Users can import their own study archives, read extracted documents, search source text, and create study aids from the imported content.

## Current development branch

`feature/ai-belajar-v2-foundation`

## Current capabilities

- Personal workspace UI with desktop, tablet, and mobile responsive layouts.
- Chat-like conversation interface with local conversation history.
- Import-first learning workflow: users must successfully import a ZIP or PDF before course, practice, and exam navigation appears.
- Direct PDF upload (up to 100 MB) and ZIP archive upload (up to 250 MB), stored locally using IndexedDB.
- Course spaces are grouped from the first folder in a ZIP, the ZIP filename, or a standalone PDF filename.
- ZIP central-directory parsing and extraction for stored/deflate entries.
- Basic archive safety checks: traversal paths, symlinks, encrypted entries, file count, per-file size, total expanded size, and compression ratio.
- Text extraction for TXT, Markdown, CSV, JSON, XML, HTML, RTF, DOCX and PPTX.
- PDF.js-based PDF text extraction with page numbers and local OCR fallback for scanned pages.
- Offline Tesseract OCR bundled with Indonesian and English language data for scanned PDFs and PNG/JPG/JPEG/WEBP/BMP images.
- Local document chunks, source filenames/sections, and keyword search.
- Reader, source-derived flashcards, scored recall exercises, timed document-based exam simulations, and progress analytics; all are based on imported user documents.
- Editable weekly class schedule with add/edit/delete actions, stored locally on the device.
- System sans-serif typography for consistent rendering across Android and desktop.
- Chat can surface matching local document excerpts while clearly stating that no AI answer was generated.
- No remote AI endpoint is used by the chat.
- Android app display name is AI BELAJAR; existing application ID is retained to support updates over the previous app.

## Important limitations

- OCR runs locally using bundled Indonesian and English language data. OCR quality still depends on scan clarity, resolution, and document layout.
- PDF extraction is a lightweight text-layer parser, not a full PDF rendering/layout engine; complex fonts, columns, tables, and some compressed/object-stream PDFs may extract incompletely.
- ZIP64, encrypted ZIPs, unsupported compression methods, and nested archives are not supported.
- Flashcards and recall prompts are mechanical transformations of extracted text, not pedagogically reviewed AI-generated content.
- Local AI model/runtime is intentionally not integrated yet. Chat history and local search work without claiming to answer as an AI.
- Data is local to the app/browser installation. There is no account sign-in or cross-device sync yet.
- A real device test is still required for Android WebView ZIP decompression, direct PDF parsing/OCR, storage quota, schedule persistence, and performance on large archives.

## Run locally (desktop)

Use a local HTTP server so browser modules, Web Workers, and WebAssembly can load correctly. Do not open `index.html` directly with `file://`.

```bash
npm install
npm run web:prepare
npm run check
npm run web:serve
```

Then open `http://localhost:4173`. The preparation step copies PDF.js, Tesseract.js, the WebAssembly core, and Indonesian/English OCR data into the desktop `vendor/` folder. It also prepares the same assets under `www/vendor/` for Android. For Android, use the GitHub Actions workflow **Build Android APK**. Pushes to the V2 development branch build an APK artifact; publishing the `android-latest` release remains restricted to `main`.

## Android

Capacitor application ID remains `com.hakim.unaslearninghub` so an updated build can replace the previously installed app. The displayed app name is AI BELAJAR.


## Bundled third-party engines

- Tesseract.js 7 and its Tesseract.js Core WebAssembly runtime are packaged locally for OCR.
- Indonesian (`ind`) and English (`eng`) traineddata are bundled for offline OCR.
- PDF.js 4.10.38 is bundled locally for PDF text extraction and page rendering.
- Third-party license texts are copied into `www/vendor/licenses/` in the Android package.
