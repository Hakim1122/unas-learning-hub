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
- On-device AI foundation using llama.cpp and the approved Qwen3.5 2B Instruct Q4_K_M model.
- Chat retrieves relevant excerpts from imported local documents and passes source metadata to the local model for grounded answers.
- AI inference and document processing are designed to run locally; documents are not uploaded to a cloud AI service.
- Android app display name is AI BELAJAR; existing application ID is retained to support updates over the previous app.

## Important limitations

- OCR runs locally using bundled Indonesian and English language data. OCR quality still depends on scan clarity, resolution, and document layout.
- PDF extraction is a lightweight text-layer parser, not a full PDF rendering/layout engine; complex fonts, columns, tables, and some compressed/object-stream PDFs may extract incompletely.
- ZIP64, encrypted ZIPs, unsupported compression methods, and nested archives are not supported.
- Flashcards and recall prompts are mechanical transformations of extracted text, not pedagogically reviewed AI-generated content.
- The Qwen model has passed a Linux-host inference smoke test. Android device inference, memory use, installation, and real-world response quality still require physical-device validation. Desktop AI can connect to a locally running llama.cpp server on 127.0.0.1:8080; the desktop model/runtime are not bundled and must be installed locally.
- The newest APK is a development build, not a stable release. Some import, OCR, retrieval, and AI flows still require end-to-end testing.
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

Then open `http://localhost:4173`. The preparation step copies PDF.js, Tesseract.js, the WebAssembly core, and Indonesian/English OCR data into the desktop `vendor/` folder. It also prepares the same assets under `www/vendor/` for Android.\n\n### Enable local AI on Windows desktop\n\nThe browser app connects only to a loopback llama.cpp server; it never sends prompts or documents to a cloud service. Install a Windows `llama-server.exe` build from [llama.cpp releases](https://github.com/ggml-org/llama.cpp/releases), and download the approved [Qwen3.5 2B Instruct Q4_K_M GGUF model](https://huggingface.co/gguf/Qwen3.5-2B-GGUF/resolve/19bb3a8fe3d2976d563e3c61e69c75e61806f2bc/qwen3.5-2b-Q4_K_M.gguf?download=true). Place the model at `models/Qwen3.5-2B-Q4_K_M.gguf` and `llama-server.exe` at `tools/llama.cpp/llama-server.exe`, then run `powershell -ExecutionPolicy Bypass -File scripts/start-desktop-ai.ps1`. Keep the server window open. The script binds to `127.0.0.1:8080`; the web app checks `/health` and sends inference to `/v1/chat/completions`. Desktop inference requires a local model file and llama.cpp executable; unlike Android APK, these are not bundled.\n\nFor Android, use the GitHub Actions workflow **Build Android APK**. Pushes to the V2 development branch build an APK artifact; publishing the `android-latest` release remains restricted to `main`.

## Android

Capacitor application ID remains `com.hakim.unaslearninghub` so an updated build can replace the previously installed app. The displayed app name is AI BELAJAR.

## Bundled third-party engines

- Tesseract.js 7 and its Tesseract.js Core WebAssembly runtime are packaged locally for OCR.
- Indonesian (`ind`) and English (`eng`) traineddata are bundled for offline OCR.
- PDF.js 4.10.38 is bundled locally for PDF text extraction and page rendering.
- Third-party license texts are copied into `www/vendor/licenses/` in the Android package.

## Download Android APK

| Pilihan unduhan | Keterangan | Unduh |
|---|---|---|
| **APK terbaru** | Model Qwen3.5 2B sudah disertakan · Build pengembangan | [**Download APK terbaru**](https://github.com/Hakim1122/unas-learning-hub/actions/runs/49088751419/artifacts/16665859433) |
| APK sebelumnya | Rilis Android sebelumnya | [Download APK sebelumnya](https://github.com/Hakim1122/unas-learning-hub/releases/download/android-latest/unas-learning-hub-android.apk) |

**Catatan APK terbaru:** Ukuran unduhan sekitar 1,32 GB. Unduhan artifact GitHub memerlukan login GitHub dan tersedia sampai **13 Maret 2027**. Ini masih build pengembangan; uji instalasi dan performa pada perangkat Android fisik belum selesai.

Untuk melihat detail proses build, buka [GitHub Actions #123](https://github.com/Hakim1122/unas-learning-hub/actions/runs/49088751419).
