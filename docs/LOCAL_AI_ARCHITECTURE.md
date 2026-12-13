# AI BELAJAR V2 — Local AI implementation plan

## Approved product decisions
- The AI model is bundled with the Android application; no cloud inference or paid API fallback.
- User-imported documents remain on the user's device and are the primary knowledge source.
- Any answer content not supported by the imported documents must be explicitly marked **Pengetahuan tambahan**.
- Initial target device: Android with at least 6 GB RAM. This is a test target, not a guarantee until measured on physical devices.
- Quality and responsiveness should be balanced.

## Initial model candidate
- Base model: Qwen/Qwen3.5-2B (Instruct).
- Runtime format: GGUF, Q4_K_M.
- Target runtime: llama.cpp, compiled for Android arm64-v8a with Android NDK.
- Initial context window: 4,096 tokens; do not use the model's maximum advertised context on 6 GB devices.
- Initial generation limit: 900 tokens; temperature 0.3.
- Text-only inference in the first milestone. The existing local OCR/PDF pipeline remains responsible for scanned pages and images.
- GGUF artifact: `gguf/Qwen3.5-2B-GGUF` at revision `19bb3a8fe3d2976d563e3c61e69c75e61806f2bc`; file size 1,312,164,352 bytes; SHA-256 `9a3d0aa6c920f096441139b6a254542da855223fdad06855ea00c6c087fd713d`.
- Runtime: `ggml-org/llama.cpp` commit `e0f142d5ddc1461ce721644d92af33db23545105` (b12005). CI fetches this exact revision and verifies the model checksum before packaging.

## Runtime architecture
1. Capacitor UI calls the JavaScript adapter in `local-ai.js`.
2. The adapter calls a Capacitor native plugin named `LocalAi`.
3. The Android plugin owns model availability, load/unload, generation and status. Generation is serialized in the native engine; cancellation is not implemented yet.
4. llama.cpp runs in-process through JNI. No local HTTP server is required.
5. The model is stored in app-private storage and is never uploaded.
6. The model should load on demand and unload when the user leaves AI Tutor or memory pressure is detected.

## Retrieval-augmented generation (RAG)
1. Extract PDF/DOCX/PPTX/text and OCR scanned pages locally.
2. Preserve archive name, document name, page and section metadata during extraction.
3. Retrieve only a small number of relevant chunks for each question.
4. Send the question and retrieved source chunks to the local model.
5. Ask the model to answer from the provided sources, state when evidence is insufficient, and separate supplementary knowledge.
6. Render source references next to the answer. Never invent page numbers or citations.

The first milestone uses the existing local keyword search as a retrieval baseline. Semantic embeddings and reranking are later improvements; do not add another model until the memory/performance budget is measured.

## Memory and performance safeguards
- Start with a 4K context, max 900 output tokens and no parallel generations.
- Load the model only when needed; expose loading, ready, error and unloading states.
- Keep inference cancellable and release native resources when appropriate.
- Measure model load time, first-token latency, tokens/second, peak RAM and thermal throttling on at least one 6 GB Android device and one stronger device.
- Do not claim 6 GB compatibility until these tests pass. Android may terminate the process under memory pressure.

## APK packaging decision
The product decision is to bundle the model with the Android APK. The GGUF is approximately 1.3–1.4 GB, so the APK will be unusually large. Before enabling release packaging, test Android package installation, available storage, CI artifact limits and update size. Do not silently switch to a cloud download or a separately downloaded model; ask the product owner before changing the approved bundled-model decision.

## Implementation milestones
- [x] Record the approved model/runtime contract and add a no-fabrication JavaScript adapter.
- [x] Add a pinned llama.cpp Android CMake/JNI build path; compilation still needs CI verification.
- [x] Add the Capacitor LocalAi plugin, model asset handling and native load/generate/unload entry points; compilation and device runtime remain unverified.
- [x] Add CI download, exact SHA-256/size verification and bundled Apache-2.0/llama.cpp license notices; final APK packaging remains unverified.
- [x] Pass retrieved chunks and available document/page metadata through the native plugin prompt; improve page-level extraction/citation accuracy in later tests.
- [x] Connect status UI to native plugin status; final device verification remains.
- [ ] Validate learning explanations, formulas, code and source citations on physical devices.
